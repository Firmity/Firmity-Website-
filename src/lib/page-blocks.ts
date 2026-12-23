// Page-builder content model, shared by the Marketing Studio editor (client), the server-side
// save path and the public renderer. NO server-only imports here: the editor imports the block
// definitions to build its forms, and the server imports the very same definitions to validate
// whatever the browser sends. One schema, so the form and the validator cannot drift apart.
//
// A page is an ordered list of blocks. Each block is { id, type, data }. `data` is a flat bag of
// the fields listed in BLOCKS[type].fields (lists hold arrays of flat bags). Anything not listed
// is dropped by normalizeBlocks(), and rich text is passed through the caller's sanitizer, so a
// crafted request cannot smuggle markup, scripts or odd URLs into a published page.

export const MAX_BLOCKS = 60

/** The nine footer pages, in footer order (Company column, after "Case Studies"). The slug is the live URL. */
export const FOOTER_PAGES = [
  { slug: "cafm-software", label: "CAFM Software" },
  { slug: "cmms-software", label: "CMMS Software" },
  { slug: "erp-software", label: "ERP Software" },
  { slug: "asset-management-software", label: "Asset Management Software" },
  { slug: "complaint-management-software", label: "Complaint Management Software" },
  { slug: "visitor-management-software", label: "Visitor Management Software" },
  { slug: "employee-management-software", label: "Employee Management Software" },
  { slug: "payroll-management-software", label: "Payroll Management Software" },
  { slug: "inventory-management-software", label: "Inventory Management Software" },
] as const

export type FooterSlug = (typeof FOOTER_PAGES)[number]["slug"]

export function isFooterSlug(slug: string): slug is FooterSlug {
  return FOOTER_PAGES.some((p) => p.slug === slug)
}

/**
 * URLs a "linked" page may NOT use. Linked pages are served at the site root (/<slug>), so a slug that
 * equals an existing route would either be shadowed by it (Next resolves static routes first) or, worse,
 * look like a duplicate of it. Sources: every top-level folder under src/app, the legacy redirect sources
 * in next.config.mjs, and words we want to keep free for future pages.
 * KEEP IN SYNC: run `node scripts/check-reserved-slugs.mjs` after adding a top-level route.
 */
export const RESERVED_SLUGS: readonly string[] = [
  // top-level routes (src/app/*)
  "about", "admin", "api", "asset-management-software", "assets-spares-automation", "awards", "blog", "blog-admin",
  "cafm-software", "cmms-software", "complaint-helpdesk-automation", "complaint-management-software", "contact",
  "cookie-policy", "data-rights", "diwali-reception", "employee-management-automation", "employee-management-software",
  "erp-software", "event-booking", "facility-expense-automation-erp", "facility-survey", "facility-task-automation",
  "features", "get-app", "home", "industries", "inventory-management-software", "inventory-vendor-automation-erp",
  "login", "modern-slavery-statement", "my-surveys", "notices", "p", "payroll-automation-erp",
  "payroll-management-software", "preventive-maintenance", "pricing", "privacy", "privacy-policy", "profile", "r",
  "resources", "search", "security", "settings", "staff-login", "survey", "surveys", "terms", "unsubscribe",
  "visitor-management-automation", "visitor-management-software",
  // route handlers / metadata files
  "llms", "opengraph-image", "robots", "sitemap",
  // legacy URLs that next.config.mjs redirects (a page here would never be reached)
  "asset-management", "complaint-management", "facility-expense-management", "inventory-management",
  "payroll-management", "staff-attendance", "visitor-management",
  // kept free for future site sections
  "careers", "case-studies", "demo", "faq", "favicon", "manifest", "public", "signup", "static", "support",
] as const

const RESERVED_SET: ReadonlySet<string> = new Set(RESERVED_SLUGS)

/** True when `slug` collides with a real route and so cannot be used by a linked page. */
export function isReservedSlug(slug: string): boolean {
  return RESERVED_SET.has(slug.trim().toLowerCase())
}

/** Shape every studio page slug must have. Mirrors the site_pages_slug_format DB constraint. */
export const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/

/**
 * Public path of a studio page. Both kinds live at the site root (/<slug>): a /p/ prefix added nothing for
 * visitors or search engines. (Old /p/<slug> URLs 301 to the new ones, see next.config.mjs.) `_kind` is kept so
 * call sites stay unchanged if the kinds ever diverge again.
 */
export function pagePath(_kind: "linked" | "footer", slug: string): string {
  return `/${slug}`
}

// ── Block model ─────────────────────────────────────────────────────────────────────────────────

export type BlockType =
  | "hero" | "text" | "image_text" | "features" | "compare" | "stats" | "gallery"
  | "cards" | "table" | "faq" | "quote" | "video" | "cta" | "contact" | "divider"

export interface PageBlock {
  id: string
  type: BlockType
  data: Record<string, unknown>
}

export type FieldType = "text" | "textarea" | "richtext" | "url" | "image" | "select" | "toggle"

export interface FieldDef {
  k: string
  label: string
  t: FieldType
  max?: number
  options?: { v: string; l: string }[]
  def?: string | boolean
  help?: string
  placeholder?: string
}

export interface ListDef {
  k: string
  label: string
  t: "list"
  max: number
  itemLabel: string
  item: FieldDef[]
}

export type AnyField = FieldDef | ListDef

export interface BlockDef {
  label: string
  description: string
  fields: AnyField[]
  /** false = no "background" option (the block paints its own). */
  background?: boolean
}

const opt = (...pairs: [string, string][]) => pairs.map(([v, l]) => ({ v, l }))

const CTA_FIELDS = (prefix: string, label: string): FieldDef[] => [
  { k: `${prefix}_label`, label: `${label} text`, t: "text", max: 60 },
  { k: `${prefix}_href`, label: `${label} link`, t: "url", help: "Page path (/my-page), #section, or full https:// URL" },
]

export const BLOCKS: Record<BlockType, BlockDef> = {
  hero: {
    label: "Hero",
    description: "Top-of-page headline (the page's H1), with optional image and buttons.",
    background: false,
    fields: [
      { k: "layout", label: "Layout", t: "select", def: "split", options: opt(["split", "Text left, image right"], ["split_reverse", "Image left, text right"], ["centered", "Centered"], ["image_bg", "Full-width image behind text"]) },
      { k: "eyebrow", label: "Small label above heading", t: "text", max: 60 },
      { k: "heading", label: "Heading (H1)", t: "text", max: 160 },
      { k: "body", label: "Intro paragraph", t: "textarea", max: 600 },
      { k: "image", label: "Image", t: "image" },
      ...CTA_FIELDS("cta", "Main button"),
      ...CTA_FIELDS("cta2", "Second button"),
      { k: "note", label: "Small note under buttons", t: "text", max: 200 },
    ],
  },
  text: {
    label: "Text",
    description: "A heading and free-form rich text: paragraphs, lists, links, images, tables.",
    fields: [
      { k: "heading", label: "Heading (H2)", t: "text", max: 160 },
      { k: "body", label: "Content", t: "richtext", max: 60000 },
      { k: "align", label: "Alignment", t: "select", def: "left", options: opt(["left", "Left"], ["center", "Centered"]) },
      { k: "width", label: "Width", t: "select", def: "narrow", options: opt(["narrow", "Reading width"], ["wide", "Full width"]) },
    ],
  },
  image_text: {
    label: "Image + text",
    description: "A picture beside a heading, text and an optional button.",
    fields: [
      { k: "heading", label: "Heading (H2)", t: "text", max: 160 },
      { k: "body", label: "Content", t: "richtext", max: 20000 },
      { k: "image", label: "Image", t: "image" },
      { k: "side", label: "Image position", t: "select", def: "right", options: opt(["right", "Right"], ["left", "Left"]) },
      { k: "style", label: "Image style", t: "select", def: "rounded", options: opt(["rounded", "Rounded corners"], ["plain", "Plain"], ["shadow", "Rounded with shadow"]) },
      ...CTA_FIELDS("cta", "Button"),
    ],
  },
  features: {
    label: "Feature grid",
    description: "Cards, plain columns or numbered steps. Good for modules, benefits, how it works.",
    fields: [
      { k: "heading", label: "Heading (H2)", t: "text", max: 160 },
      { k: "intro", label: "Intro", t: "textarea", max: 500 },
      { k: "style", label: "Style", t: "select", def: "plain", options: opt(["plain", "Plain columns"], ["cards", "Cards"], ["numbered", "Numbered steps"]) },
      { k: "columns", label: "Columns", t: "select", def: "3", options: opt(["2", "2"], ["3", "3"], ["4", "4"]) },
      {
        k: "items", label: "Items", t: "list", max: 24, itemLabel: "Item",
        item: [
          { k: "title", label: "Title", t: "text", max: 120 },
          { k: "body", label: "Text", t: "textarea", max: 600 },
          { k: "image", label: "Image (optional)", t: "image" },
          { k: "href", label: "Link (optional)", t: "url" },
        ],
      },
    ],
  },
  compare: {
    label: "Two-column comparison",
    description: "Two checklists side by side, e.g. without vs with.",
    fields: [
      { k: "heading", label: "Heading (H2)", t: "text", max: 160 },
      { k: "left_title", label: "Left column title", t: "text", max: 120 },
      { k: "left_icon", label: "Left icon", t: "select", def: "cross", options: opt(["cross", "Cross"], ["check", "Tick"]) },
      { k: "left_items", label: "Left items", t: "list", max: 12, itemLabel: "Item", item: [{ k: "text", label: "Text", t: "text", max: 240 }] },
      { k: "right_title", label: "Right column title", t: "text", max: 120 },
      { k: "right_items", label: "Right items", t: "list", max: 12, itemLabel: "Item", item: [{ k: "text", label: "Text", t: "text", max: 240 }] },
    ],
  },
  stats: {
    label: "Key numbers",
    description: "Big figures with captions. Use only figures you can stand behind.",
    fields: [
      { k: "heading", label: "Heading (H2)", t: "text", max: 160 },
      { k: "items", label: "Numbers", t: "list", max: 8, itemLabel: "Number", item: [{ k: "value", label: "Value (e.g. 99.9%)", t: "text", max: 24 }, { k: "label", label: "Caption", t: "text", max: 120 }] },
    ],
  },
  gallery: {
    label: "Image gallery",
    description: "A grid of images with optional captions.",
    fields: [
      { k: "heading", label: "Heading (H2)", t: "text", max: 160 },
      { k: "columns", label: "Columns", t: "select", def: "3", options: opt(["2", "2"], ["3", "3"], ["4", "4"]) },
      { k: "items", label: "Images", t: "list", max: 24, itemLabel: "Image", item: [{ k: "image", label: "Image", t: "image" }, { k: "caption", label: "Caption", t: "text", max: 160 }] },
    ],
  },
  cards: {
    label: "Link cards",
    description: "Cards that send readers to other pages. Handy for internal linking.",
    fields: [
      { k: "heading", label: "Heading (H2)", t: "text", max: 160 },
      { k: "intro", label: "Intro", t: "textarea", max: 500 },
      { k: "columns", label: "Columns", t: "select", def: "3", options: opt(["2", "2"], ["3", "3"], ["4", "4"]) },
      {
        k: "items", label: "Cards", t: "list", max: 12, itemLabel: "Card",
        item: [
          { k: "kicker", label: "Small label", t: "text", max: 40 },
          { k: "title", label: "Title", t: "text", max: 120 },
          { k: "body", label: "Text", t: "textarea", max: 400 },
          { k: "href", label: "Link", t: "url" },
          { k: "cta", label: "Link text", t: "text", max: 40 },
        ],
      },
    ],
  },
  table: {
    label: "Table",
    description: "A comparison table. One row per line, columns separated by |.",
    fields: [
      { k: "heading", label: "Heading (H2)", t: "text", max: 160 },
      { k: "intro", label: "Intro", t: "textarea", max: 500 },
      { k: "header", label: "Column headings", t: "text", max: 300, placeholder: "Capability | Manual tracking | Firmity" },
      { k: "rows", label: "Rows", t: "textarea", max: 6000, placeholder: "Work orders | Spreadsheet | Logged and timestamped", help: "One row per line, columns separated by |" },
    ],
  },
  faq: {
    label: "FAQ",
    description: "Questions and answers. Also published as FAQ structured data for search and AI answers.",
    fields: [
      { k: "heading", label: "Heading (H2)", t: "text", max: 160 },
      { k: "items", label: "Questions", t: "list", max: 30, itemLabel: "Question", item: [{ k: "q", label: "Question", t: "text", max: 240 }, { k: "a", label: "Answer", t: "textarea", max: 1500 }] },
    ],
  },
  quote: {
    label: "Quote",
    description: "A pull quote. Only use real, attributable quotes.",
    fields: [
      { k: "quote", label: "Quote", t: "textarea", max: 600 },
      { k: "name", label: "Name", t: "text", max: 80 },
      { k: "role", label: "Role / company", t: "text", max: 120 },
      { k: "image", label: "Photo (optional)", t: "image" },
    ],
  },
  video: {
    label: "Video",
    description: "A YouTube video (privacy-friendly embed, loads lazily).",
    fields: [
      { k: "heading", label: "Heading (H2)", t: "text", max: 160 },
      { k: "url", label: "YouTube link", t: "url", placeholder: "https://www.youtube.com/watch?v=..." },
      { k: "caption", label: "Caption", t: "text", max: 200 },
    ],
  },
  cta: {
    label: "Call to action",
    description: "A highlighted banner with a button.",
    background: false,
    fields: [
      { k: "style", label: "Style", t: "select", def: "brand", options: opt(["brand", "Blue banner"], ["light", "Light panel"]) },
      { k: "heading", label: "Heading (H2)", t: "text", max: 160 },
      { k: "body", label: "Text", t: "textarea", max: 400 },
      ...CTA_FIELDS("cta", "Main button"),
      ...CTA_FIELDS("cta2", "Second button"),
    ],
  },
  contact: {
    label: "Contact form",
    description: "The standard \"Book a walkthrough\" form used across the site. No settings.",
    background: false,
    fields: [],
  },
  divider: {
    label: "Spacer / divider",
    description: "A line or blank space between sections.",
    background: false,
    fields: [{ k: "style", label: "Style", t: "select", def: "line", options: opt(["line", "Line"], ["space", "Blank space"]) }],
  },
}

export const BLOCK_ORDER: BlockType[] = [
  "hero", "text", "image_text", "features", "compare", "table", "stats", "cards",
  "gallery", "video", "quote", "faq", "cta", "contact", "divider",
]

/** Options for the "background" every block (except those that paint their own) shares. */
export const BG_OPTIONS = opt(["white", "White"], ["grey", "Light grey"], ["tint", "Light blue"], ["brand", "Brand blue"])

export function isBlockType(v: unknown): v is BlockType {
  return typeof v === "string" && Object.prototype.hasOwnProperty.call(BLOCKS, v)
}

export function newBlockId(): string {
  return `b${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`
}

/** A new block pre-filled with defaults so it renders sensibly the moment it is added. */
export function defaultBlock(type: BlockType): PageBlock {
  const data: Record<string, unknown> = {}
  for (const f of BLOCKS[type].fields) {
    if (f.t === "list") data[f.k] = []
    else if (f.t === "toggle") data[f.k] = Boolean(f.def)
    else data[f.k] = f.def ?? (f.t === "image" ? "" : "")
    if (f.t === "image") data[`${f.k}_alt`] = ""
  }
  if (BLOCKS[type].background !== false) data.bg = "white"
  data.anchor = ""
  return { id: newBlockId(), type, data }
}

// ── Normalisation (used on save; also safe to run on read) ──────────────────────────────────────

const URL_OK = /^(\/(?!\/)[^\s]*|#[A-Za-z0-9_-]+|https?:\/\/[^\s]+|mailto:[^\s]+|tel:[+0-9 ()-]+)$/i
const ANCHOR_OK = /^[a-z][a-z0-9-]{0,40}$/
const ID_OK = /^[A-Za-z0-9_-]{4,40}$/

/** Link targets: site paths, #anchors, http(s), mailto, tel. Everything else (javascript:, data:, //host) becomes "". */
export function cleanUrl(v: unknown): string {
  if (typeof v !== "string") return ""
  const s = v.trim().slice(0, 600)
  return URL_OK.test(s) ? s : ""
}

/** Image sources: our own paths or https URLs only. */
export function cleanImageUrl(v: unknown): string {
  if (typeof v !== "string") return ""
  const s = v.trim().slice(0, 600)
  return /^(\/(?!\/)[^\s]+|https:\/\/[^\s]+)$/i.test(s) ? s : ""
}

function clampStr(v: unknown, max: number, multiline = false): string {
  if (typeof v !== "string") return ""
  const s = multiline ? v.replace(/\r\n/g, "\n") : v.replace(/\s+/g, " ")
  return s.trim().slice(0, max)
}

export type RichSanitizer = (html: string) => string

function normalizeField(f: FieldDef, raw: unknown, sanitizeRich: RichSanitizer, out: Record<string, unknown>): void {
  switch (f.t) {
    case "text": out[f.k] = clampStr(raw, f.max ?? 200); break
    case "textarea": out[f.k] = clampStr(raw, f.max ?? 2000, true); break
    case "richtext": out[f.k] = sanitizeRich(typeof raw === "string" ? raw.slice(0, f.max ?? 60000) : ""); break
    case "url": out[f.k] = cleanUrl(raw); break
    case "toggle": out[f.k] = raw === true; break
    case "select": {
      const allowed = (f.options ?? []).map((o) => o.v)
      out[f.k] = typeof raw === "string" && allowed.includes(raw) ? raw : String(f.def ?? allowed[0] ?? "")
      break
    }
    case "image": out[f.k] = cleanImageUrl(raw); break
  }
}

function normalizeRecord(
  fields: AnyField[],
  raw: Record<string, unknown>,
  sanitizeRich: RichSanitizer,
): Record<string, unknown> {
  const out: Record<string, unknown> = {}
  for (const f of fields) {
    if (f.t === "list") {
      const arr = Array.isArray(raw[f.k]) ? (raw[f.k] as unknown[]) : []
      out[f.k] = arr
        .slice(0, f.max)
        .map((it) => normalizeRecord(f.item, it && typeof it === "object" ? (it as Record<string, unknown>) : {}, sanitizeRich))
        // Drop rows the editor added but never filled in: they would render as empty cards.
        .filter((row) => Object.values(row).some((v) => typeof v === "string" && v.trim() !== ""))
      continue
    }
    normalizeField(f, raw[f.k], sanitizeRich, out)
    if (f.t === "image") out[`${f.k}_alt`] = clampStr(raw[`${f.k}_alt`], 200)
  }
  return out
}

export function normalizeBlocks(raw: unknown, sanitizeRich: RichSanitizer): PageBlock[] {
  if (!Array.isArray(raw)) return []
  const seen = new Set<string>()
  const blocks: PageBlock[] = []
  for (const item of raw.slice(0, MAX_BLOCKS)) {
    if (!item || typeof item !== "object") continue
    const b = item as { id?: unknown; type?: unknown; data?: unknown }
    if (!isBlockType(b.type)) continue
    const def = BLOCKS[b.type]
    const src = b.data && typeof b.data === "object" ? (b.data as Record<string, unknown>) : {}
    const data = normalizeRecord(def.fields, src, sanitizeRich)
    if (def.background !== false) {
      data.bg = typeof src.bg === "string" && BG_OPTIONS.some((o) => o.v === src.bg) ? src.bg : "white"
    }
    const anchor = typeof src.anchor === "string" ? src.anchor.trim().toLowerCase() : ""
    data.anchor = ANCHOR_OK.test(anchor) ? anchor : ""
    let id = typeof b.id === "string" && ID_OK.test(b.id) ? b.id : newBlockId()
    while (seen.has(id)) id = newBlockId()
    seen.add(id)
    blocks.push({ id, type: b.type, data })
  }
  return blocks
}

// ── Page settings (SEO, breadcrumbs, schema) ────────────────────────────────────────────────────

export const SCHEMA_TYPES = [
  { v: "WebPage", l: "Web page (default)" },
  { v: "Article", l: "Article / guide" },
  { v: "Service", l: "Service / product page" },
  { v: "AboutPage", l: "About page" },
] as const
export type SchemaType = (typeof SCHEMA_TYPES)[number]["v"]

export interface Crumb {
  label: string
  href: string
}

export interface PageSettings {
  /** <title> and social title. Blank = the page title. The site name is appended automatically. */
  seo_title: string
  meta_description: string
  keywords: string[]
  og_image: string
  og_image_alt: string
  noindex: boolean
  schema_type: SchemaType
  /** Last breadcrumb label. Blank = the page title. */
  breadcrumb_label: string
  /** Parents between "Home" and this page, e.g. [{ label: "Resources", href: "/resources" }]. */
  breadcrumb_trail: Crumb[]
  /** Optional visible "Updated <date>" line under the hero; YYYY-MM-DD, blank = hidden. */
  updated_on: string
}

export const EMPTY_SETTINGS: PageSettings = {
  seo_title: "", meta_description: "", keywords: [], og_image: "", og_image_alt: "", noindex: false,
  schema_type: "WebPage", breadcrumb_label: "", breadcrumb_trail: [], updated_on: "",
}

export function normalizeSettings(raw: unknown): PageSettings {
  const r = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {}
  const trail = Array.isArray(r.breadcrumb_trail) ? r.breadcrumb_trail : []
  const date = typeof r.updated_on === "string" && /^\d{4}-\d{2}-\d{2}$/.test(r.updated_on) ? r.updated_on : ""
  return {
    seo_title: clampStr(r.seo_title, 120),
    meta_description: clampStr(r.meta_description, 320),
    keywords: (Array.isArray(r.keywords) ? r.keywords : []).map((k) => clampStr(k, 60)).filter(Boolean).slice(0, 20),
    og_image: cleanImageUrl(r.og_image),
    og_image_alt: clampStr(r.og_image_alt, 200),
    noindex: r.noindex === true,
    schema_type: SCHEMA_TYPES.some((s) => s.v === r.schema_type) ? (r.schema_type as SchemaType) : "WebPage",
    breadcrumb_label: clampStr(r.breadcrumb_label, 80),
    breadcrumb_trail: trail
      .slice(0, 4)
      .map((c) => {
        const o = c && typeof c === "object" ? (c as Record<string, unknown>) : {}
        return { label: clampStr(o.label, 80), href: cleanUrl(o.href) }
      })
      .filter((c) => c.label && c.href),
    updated_on: date,
  }
}

/** Plain text of the page (headings + paragraphs + list items), for word counts and fallbacks. */
export function blocksPlainText(blocks: PageBlock[]): string {
  const parts: string[] = []
  const walk = (v: unknown) => {
    if (typeof v === "string") parts.push(v.replace(/<[^>]+>/g, " "))
    else if (Array.isArray(v)) v.forEach(walk)
    else if (v && typeof v === "object") Object.values(v).forEach(walk)
  }
  for (const b of blocks) {
    for (const [k, v] of Object.entries(b.data)) {
      if (k === "bg" || k === "anchor" || k === "layout" || k === "style" || k === "columns" || k.endsWith("_href") || k.endsWith("_alt") || k === "image" || k === "href") continue
      walk(v)
    }
  }
  return parts.join(" ").replace(/\s+/g, " ").trim()
}

/** Collects every FAQ question/answer across the page (for FAQPage structured data). */
export function collectFaqs(blocks: PageBlock[]): { q: string; a: string }[] {
  const out: { q: string; a: string }[] = []
  for (const b of blocks) {
    if (b.type !== "faq") continue
    const items = Array.isArray(b.data.items) ? (b.data.items as { q?: string; a?: string }[]) : []
    for (const it of items) if (it.q && it.a) out.push({ q: it.q, a: it.a })
  }
  return out
}
