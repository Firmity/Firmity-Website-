// Public render of a studio "linked" page at /<slug> (moved from /p/<slug>; old URLs 301 here, see
// next.config.mjs). These pages are reachable only by link: nothing in the nav, footer, search or any
// listing points at them. They ARE in the sitemap and llms.txt (unless the editor ticks "noindex"), so
// search engines and AI crawlers can find what the links lead to.
//
// Routing note: Next resolves every static folder under src/app BEFORE this dynamic route, so real pages
// (/contact, /blog, /security ...) always win. RESERVED_SLUGS (page-blocks.ts) stops the studio from
// creating a page whose URL a real route already owns; isCandidate() below applies the same rule on read.
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { PageView } from "@/src/components/page-blocks/page-view"
import { isReservedSlug, SLUG_RE } from "@/src/lib/page-blocks"
import { pageMetadata } from "@/src/lib/page-seo"
import { getPublishedLinkedPage, listPublishedLinked } from "@/src/lib/site-pages"

// Safety-net TTL; publishing/unpublishing/deleting purges the page on demand (revalidatePages).
export const revalidate = 86400

const NOT_FOUND: Metadata = { title: "Page not found", robots: { index: false, follow: false } }

/**
 * Cheap pre-check so junk URLs (/wp-login, /.env, bot probes) never cost a database round trip:
 * only well-formed, non-reserved slugs are looked up.
 */
function isCandidate(slug: string): boolean {
  return slug.length <= 80 && SLUG_RE.test(slug) && !isReservedSlug(slug)
}

export async function generateStaticParams() {
  return (await listPublishedLinked()).map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  if (!isCandidate(slug)) return NOT_FOUND
  const page = await getPublishedLinkedPage(slug)
  if (!page) return NOT_FOUND
  return pageMetadata(page)
}

export default async function LinkedPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  if (!isCandidate(slug)) notFound()
  const page = await getPublishedLinkedPage(slug)
  if (!page) notFound()
  return <PageView page={page} />
}
