import { NextResponse } from "next/server"
import { isBlogAuthed } from "@/src/lib/blog-guard"
import { FOOTER_PAGES, pagePath } from "@/src/lib/page-blocks"
import { getPageById, listAllPages, PageInputError, upsertPage, type SitePageInput } from "@/src/lib/site-pages"
import { revalidatePages } from "@/src/lib/revalidate"

// Studio page builder: list + create/update. Auth is re-checked here (middleware is not the gate).
// Responses: GET { pages, footer }, POST { page } | { error }.

const MAX_BODY_BYTES = 2 * 1024 * 1024

export async function GET() {
  if (!(await isBlogAuthed())) return NextResponse.json({ error: "unauthorized" }, { status: 401 })
  try {
    return NextResponse.json({ pages: await listAllPages(), footer: FOOTER_PAGES })
  } catch (e) {
    console.error("[PAGES_LIST_ERR]", e)
    return NextResponse.json(
      { error: "Could not load pages. If this is the first use, run supabase/migrations/20261211_site_pages.sql in Supabase." },
      { status: 502 },
    )
  }
}

export async function POST(req: Request) {
  if (!(await isBlogAuthed())) return NextResponse.json({ error: "unauthorized" }, { status: 401 })

  const text = await req.text().catch(() => "")
  if (text.length > MAX_BODY_BYTES) return NextResponse.json({ error: "page is too large to save" }, { status: 413 })
  let body: SitePageInput
  try {
    body = JSON.parse(text) as SitePageInput
  } catch {
    return NextResponse.json({ error: "invalid request" }, { status: 400 })
  }
  if (!body || typeof body !== "object") return NextResponse.json({ error: "invalid request" }, { status: 400 })

  try {
    const previous = body.id ? await getPageById(body.id) : null
    const page = await upsertPage(body)
    revalidatePages([pagePath(page.kind, page.slug), previous ? pagePath(previous.kind, previous.slug) : null])
    return NextResponse.json({ page })
  } catch (e) {
    if (e instanceof PageInputError) return NextResponse.json({ error: e.message }, { status: 400 })
    const msg = e instanceof Error ? e.message : ""
    console.error("[PAGES_SAVE_ERR]", msg)
    if (msg.includes("duplicate") || msg.includes("unique")) {
      return NextResponse.json({ error: "A page with this URL already exists. Choose a different URL." }, { status: 409 })
    }
    return NextResponse.json({ error: "save failed" }, { status: 502 })
  }
}
