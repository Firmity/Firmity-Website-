// Studio-managed pages (page builder) — data layer. Server-only: uses the service-role key.
//
// Rollout safety: every PUBLIC read fails open (returns null / []), so a missing table (migration
// not run yet) or a Supabase outage can never break the nine footer URLs: they fall back to the
// built-in pages. Admin reads and writes fail loudly instead, so the Studio shows the real error.
import "server-only"
import { cache } from "react"
import sanitizeHtml from "sanitize-html"
import { SANITIZE_OPTIONS } from "@/src/lib/blog-sanitize-config"
import { getSupabaseAdmin } from "@/src/lib/supabase-admin"
import { slugify } from "@/src/lib/blog"
import {
  FOOTER_PAGES, isFooterSlug, isReservedSlug, normalizeBlocks, normalizeSettings, pagePath, SLUG_RE,
  type PageBlock, type PageSettings,
} from "@/src/lib/page-blocks"

export type PageKind = "linked" | "footer"
export type PageStatus = "draft" | "published"

export interface SitePage {
  id: string
  kind: PageKind
  slug: string
  title: string
  status: PageStatus
  blocks: PageBlock[]
  settings: PageSettings
  footer_label: string | null
  published_at: string | null
  created_at: string
  updated_at: string
}

/** What the Studio sends when saving. */
export interface SitePageInput {
  id?: string
  kind: PageKind
  slug?: string
  title: string
  status: PageStatus
  blocks: unknown
  settings: unknown
  footer_label?: string | null
}

/** Summary row for lists, sitemap, llms.txt, link picker (no block bodies). */
export interface SitePageSummary {
  id: string
  kind: PageKind
  slug: string
  title: string
  status: PageStatus
  footer_label: string | null
  path: string
  description: string
  noindex: boolean
  updated_at: string
}

const TABLE = "site_pages"
const SUMMARY_COLUMNS = "id,kind,slug,title,status,footer_label,settings,updated_at"

const sanitizeRich = (html: string) => sanitizeHtml(html, SANITIZE_OPTIONS)

type Row = Omit<SitePage, "blocks" | "settings"> & { blocks: unknown; settings: unknown }

/** Re-normalises on read as well as on write: rows edited by hand in Supabase can never reach the renderer malformed. */
function hydrate(row: Row): SitePage {
  return {
    ...row,
    blocks: normalizeBlocks(row.blocks, sanitizeRich),
    settings: normalizeSettings(row.settings),
  }
}

function toSummary(row: { id: string; kind: PageKind; slug: string; title: string; status: PageStatus; footer_label: string | null; settings: unknown; updated_at: string }): SitePageSummary {
  const settings = normalizeSettings(row.settings)
  return {
    id: row.id,
    kind: row.kind,
    slug: row.slug,
    title: row.title,
    status: row.status,
    footer_label: row.footer_label,
    path: pagePath(row.kind, row.slug),
    description: settings.meta_description,
    noindex: settings.noindex,
    updated_at: row.updated_at,
  }
}

// ── Public reads (fail open) ────────────────────────────────────────────────────────────────────

async function fetchPublished(kind: PageKind, slug: string): Promise<SitePage | null> {
  try {
    const { data, error } = await getSupabaseAdmin()
      .from(TABLE)
      .select("*")
      .eq("kind", kind)
      .eq("slug", slug)
      .eq("status", "published")
      .maybeSingle()
    if (error) {
      console.error("[PAGES_DB_ERR] fetchPublished", kind, slug, error.message)
      return null
    }
    return data ? hydrate(data as Row) : null
  } catch (err) {
    console.error("[PAGES_DB_ERR] fetchPublished threw", kind, slug, (err as Error).message)
    return null
  }
}

/** Per-request memo: generateMetadata, the layout and the page all ask for the same row. */
export const getPublishedLinkedPage = cache((slug: string) => fetchPublished("linked", slug))
export const getPublishedFooterPage = cache((slug: string) => fetchPublished("footer", slug))

export async function listPublishedLinked(): Promise<SitePageSummary[]> {
  try {
    const { data, error } = await getSupabaseAdmin()
      .from(TABLE)
      .select(SUMMARY_COLUMNS)
      .eq("kind", "linked")
      .eq("status", "published")
      .order("updated_at", { ascending: false })
    if (error) {
      console.error("[PAGES_DB_ERR] listPublishedLinked", error.message)
      return []
    }
    // A legacy row whose slug now collides with a real route is unreachable (the route wins), so keep it
    // out of the sitemap / llms.txt / static params rather than advertise a URL that shows another page.
    return (data ?? []).map((r) => toSummary(r as never)).filter((p) => !isReservedSlug(p.slug))
  } catch (err) {
    console.error("[PAGES_DB_ERR] listPublishedLinked threw", (err as Error).message)
    return []
  }
}

/** Published footer pages as { path, label } — label falls back to the built-in one. Fails open to []. */
export async function listFooterLabels(): Promise<{ slug: string; path: string; label: string; published: boolean }[]> {
  let rows: { slug: string; title: string; footer_label: string | null }[] = []
  try {
    const { data, error } = await getSupabaseAdmin()
      .from(TABLE)
      .select("slug,title,footer_label")
      .eq("kind", "footer")
      .eq("status", "published")
    if (error) console.error("[PAGES_DB_ERR] listFooterLabels", error.message)
    else rows = (data ?? []) as typeof rows
  } catch (err) {
    console.error("[PAGES_DB_ERR] listFooterLabels threw", (err as Error).message)
  }
  const bySlug = new Map(rows.map((r) => [r.slug, r]))
  return FOOTER_PAGES.map((p) => {
    const row = bySlug.get(p.slug)
    return {
      slug: p.slug,
      path: `/${p.slug}`,
      label: row ? row.footer_label?.trim() || row.title.trim() || p.label : p.label,
      published: Boolean(row),
    }
  })
}

// ── Admin reads / writes (fail loudly) ──────────────────────────────────────────────────────────

export async function listAllPages(): Promise<SitePageSummary[]> {
  const { data, error } = await getSupabaseAdmin()
    .from(TABLE)
    .select(SUMMARY_COLUMNS)
    .order("updated_at", { ascending: false })
  if (error) throw new Error(`[PAGES_DB_ERR] listAll: ${error.message}`)
  return (data ?? []).map((r) => toSummary(r as never))
}

export async function getPageById(id: string): Promise<SitePage | null> {
  const { data, error } = await getSupabaseAdmin().from(TABLE).select("*").eq("id", id).maybeSingle()
  if (error) throw new Error(`[PAGES_DB_ERR] getById: ${error.message}`)
  return data ? hydrate(data as Row) : null
}

export async function getFooterPageRow(slug: string): Promise<SitePage | null> {
  const { data, error } = await getSupabaseAdmin().from(TABLE).select("*").eq("kind", "footer").eq("slug", slug).maybeSingle()
  if (error) throw new Error(`[PAGES_DB_ERR] getFooterPageRow: ${error.message}`)
  return data ? hydrate(data as Row) : null
}

export class PageInputError extends Error {}

/** Validates and saves. Footer pages: slug must be one of the nine and there is one row per slug. */
export async function upsertPage(input: SitePageInput): Promise<SitePage> {
  const db = getSupabaseAdmin()

  if (input.kind !== "linked" && input.kind !== "footer") throw new PageInputError("invalid kind")
  if (input.status !== "draft" && input.status !== "published") throw new PageInputError("invalid status")
  const title = (input.title ?? "").trim().slice(0, 160)
  if (!title) throw new PageInputError("title is required")

  const existing = input.id ? await getPageById(input.id) : null
  if (input.id && !existing) throw new PageInputError("page not found")
  if (existing && existing.kind !== input.kind) throw new PageInputError("a page's type cannot be changed")

  let slug: string
  if (input.kind === "footer") {
    slug = (existing?.slug ?? input.slug ?? "").trim()
    if (!isFooterSlug(slug)) throw new PageInputError("footer pages can only use the nine fixed footer URLs")
  } else {
    slug = slugify(input.slug || title)
    if (!SLUG_RE.test(slug)) throw new PageInputError("invalid slug")
    // Linked pages live at /<slug>: refuse any URL a real route already owns (see RESERVED_SLUGS).
    if (isReservedSlug(slug)) throw new PageInputError(`/${slug} is already used by the site. Choose a different URL.`)
  }

  const blocks = normalizeBlocks(input.blocks, sanitizeRich)
  const settings = normalizeSettings(input.settings)
  if (input.status === "published" && blocks.length === 0) throw new PageInputError("add at least one block before publishing")

  const base = {
    kind: input.kind,
    slug,
    title,
    status: input.status,
    blocks,
    settings,
    footer_label: input.kind === "footer" ? (input.footer_label ?? "").trim().slice(0, 60) || null : null,
  }

  if (existing) {
    const published_at = input.status === "published" ? existing.published_at ?? new Date().toISOString() : existing.published_at
    const { data, error } = await db
      .from(TABLE)
      .update({ ...base, published_at, updated_at: new Date().toISOString() })
      .eq("id", existing.id)
      .select("*")
      .single()
    if (error) throw new Error(`[PAGES_DB_ERR] update: ${error.message}`)
    return hydrate(data as Row)
  }

  const { data, error } = await db
    .from(TABLE)
    .insert({ ...base, published_at: input.status === "published" ? new Date().toISOString() : null })
    .select("*")
    .single()
  if (error) throw new Error(`[PAGES_DB_ERR] insert: ${error.message}`)
  return hydrate(data as Row)
}

export async function setPageStatus(id: string, status: PageStatus): Promise<SitePage> {
  const page = await getPageById(id)
  if (!page) throw new PageInputError("page not found")
  if (status === "published" && page.blocks.length === 0) throw new PageInputError("add at least one block before publishing")
  const { data, error } = await getSupabaseAdmin()
    .from(TABLE)
    .update({
      status,
      published_at: status === "published" ? page.published_at ?? new Date().toISOString() : page.published_at,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select("*")
    .single()
  if (error) throw new Error(`[PAGES_DB_ERR] status: ${error.message}`)
  return hydrate(data as Row)
}

export async function deletePage(id: string): Promise<void> {
  const { error } = await getSupabaseAdmin().from(TABLE).delete().eq("id", id)
  if (error) throw new Error(`[PAGES_DB_ERR] delete: ${error.message}`)
}
