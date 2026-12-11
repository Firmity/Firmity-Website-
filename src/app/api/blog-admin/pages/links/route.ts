import { NextResponse } from "next/server"
import { isBlogAuthed } from "@/src/lib/blog-guard"
import { listPublished } from "@/src/lib/blog"
import { FOOTER_PAGES } from "@/src/lib/page-blocks"
import { SEO_ROUTES } from "@/src/lib/seo"
import { listPublishedLinked } from "@/src/lib/site-pages"

// Feeds the "link to a page" picker in the rich-text editor (blog posts and page-builder text blocks).
// Response: { links: [{ group, label, path }] }. Only things that are LIVE: published studio pages,
// the nine product pages, public site pages and published blog posts.
export const dynamic = "force-dynamic"

// Utility / legal pages that make poor link targets for marketing copy.
const SKIP = new Set(["/unsubscribe", "/notices/website-and-demo-enquiries", "/notices/newsletter-signup"])

export async function GET() {
  if (!(await isBlogAuthed())) return NextResponse.json({ error: "unauthorized" }, { status: 401 })
  try {
    const [studio, posts] = await Promise.all([listPublishedLinked(), listPublished()])
    const footerPaths = new Set(FOOTER_PAGES.map((p) => `/${p.slug}`))
    const links = [
      ...studio.map((p) => ({ group: "Studio pages", label: p.title, path: p.path })),
      ...FOOTER_PAGES.map((p) => ({ group: "Product pages", label: p.label, path: `/${p.slug}` })),
      ...SEO_ROUTES.filter((r) => !footerPaths.has(r.path) && !SKIP.has(r.path)).map((r) => ({ group: "Site pages", label: r.label, path: r.path })),
      ...posts.slice(0, 300).map((p) => ({ group: "Blog posts", label: p.title, path: `/blog/${p.slug}` })),
    ]
    return NextResponse.json({ links })
  } catch (e) {
    console.error("[PAGES_LINKS_ERR]", e)
    return NextResponse.json({ error: "could not load links" }, { status: 502 })
  }
}
