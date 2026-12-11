import { NextResponse } from "next/server"
import { isBlogAuthed } from "@/src/lib/blog-guard"
import { pagePath } from "@/src/lib/page-blocks"
import { deletePage, getPageById, PageInputError, setPageStatus } from "@/src/lib/site-pages"
import { revalidatePages } from "@/src/lib/revalidate"

type Ctx = { params: Promise<{ id: string }> }

export async function GET(_req: Request, { params }: Ctx) {
  if (!(await isBlogAuthed())) return NextResponse.json({ error: "unauthorized" }, { status: 401 })
  try {
    const { id } = await params
    const page = await getPageById(id)
    if (!page) return NextResponse.json({ error: "not found" }, { status: 404 })
    return NextResponse.json({ page })
  } catch (e) {
    console.error("[PAGES_GET_ERR]", e)
    return NextResponse.json({ error: "could not load page" }, { status: 502 })
  }
}

export async function PATCH(req: Request, { params }: Ctx) {
  if (!(await isBlogAuthed())) return NextResponse.json({ error: "unauthorized" }, { status: 401 })
  try {
    const { id } = await params
    const { status } = (await req.json()) as { status?: "draft" | "published" }
    if (status !== "draft" && status !== "published") return NextResponse.json({ error: "invalid status" }, { status: 400 })
    const page = await setPageStatus(id, status)
    revalidatePages([pagePath(page.kind, page.slug)])
    return NextResponse.json({ page })
  } catch (e) {
    if (e instanceof PageInputError) return NextResponse.json({ error: e.message }, { status: 400 })
    console.error("[PAGES_STATUS_ERR]", e)
    return NextResponse.json({ error: "status change failed" }, { status: 502 })
  }
}

/** Deleting a footer page resets that URL to the built-in page; deleting a linked page makes its URL 404. */
export async function DELETE(_req: Request, { params }: Ctx) {
  if (!(await isBlogAuthed())) return NextResponse.json({ error: "unauthorized" }, { status: 401 })
  try {
    const { id } = await params
    const existing = await getPageById(id)
    await deletePage(id)
    revalidatePages([existing ? pagePath(existing.kind, existing.slug) : null])
    return NextResponse.json({ ok: true })
  } catch (e) {
    console.error("[PAGES_DELETE_ERR]", e)
    return NextResponse.json({ error: "delete failed" }, { status: 502 })
  }
}
