// Public render of a studio "linked" page at /p/<slug>. These pages are reachable only by link: nothing in
// the nav, footer, search or any listing points at them. They ARE in the sitemap and llms.txt (unless the
// editor ticks "noindex"), so search engines and AI crawlers can find what the links lead to.
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { PageView } from "@/src/components/page-blocks/page-view"
import { pageMetadata } from "@/src/lib/page-seo"
import { getPublishedLinkedPage, listPublishedLinked } from "@/src/lib/site-pages"

// Safety-net TTL; publishing/unpublishing/deleting purges the page on demand (revalidatePages).
export const revalidate = 86400

export async function generateStaticParams() {
  return (await listPublishedLinked()).map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const page = await getPublishedLinkedPage(slug)
  if (!page) return { title: "Page not found", robots: { index: false, follow: false } }
  return pageMetadata(page)
}

export default async function LinkedPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const page = await getPublishedLinkedPage(slug)
  if (!page) notFound()
  return <PageView page={page} />
}
