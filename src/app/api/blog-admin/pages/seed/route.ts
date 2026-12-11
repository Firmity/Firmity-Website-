import { NextResponse } from "next/server"
import { isBlogAuthed } from "@/src/lib/blog-guard"
import { isFooterSlug } from "@/src/lib/page-blocks"
import { FOOTER_SEEDS } from "@/src/lib/page-seeds"
import { getFooterPageRow, PageInputError, upsertPage } from "@/src/lib/site-pages"

// POST { slug } — creates a DRAFT for one footer slot from the content the hand-coded page had, so editors
// start from the real text. Never overwrites: 409 if the slot already has a row. Draft = nothing changes live.
export async function POST(req: Request) {
  if (!(await isBlogAuthed())) return NextResponse.json({ error: "unauthorized" }, { status: 401 })
  try {
    const { slug } = (await req.json()) as { slug?: string }
    if (!slug || !isFooterSlug(slug)) return NextResponse.json({ error: "unknown footer page" }, { status: 400 })
    if (await getFooterPageRow(slug)) return NextResponse.json({ error: "this footer page already exists" }, { status: 409 })
    const seed = FOOTER_SEEDS[slug]
    const page = await upsertPage({ kind: "footer", slug, title: seed.title, status: "draft", blocks: seed.blocks, settings: seed.settings })
    return NextResponse.json({ page })
  } catch (e) {
    if (e instanceof PageInputError) return NextResponse.json({ error: e.message }, { status: 400 })
    console.error("[PAGES_SEED_ERR]", e)
    return NextResponse.json({ error: "could not create the draft" }, { status: 502 })
  }
}
