// Glue for the nine footer routes (/cmms-software, …). Each route keeps its original hand-coded page as
// legacy-page.tsx; page.tsx asks the database first and renders the studio version when one is PUBLISHED,
// otherwise the legacy page, so a draft, a missing row or a database problem never changes the live site.
import type { ReactNode } from "react"
import type { Metadata } from "next"
import { PageView } from "@/src/components/page-blocks/page-view"
import { pageMetadata } from "@/src/lib/page-seo"
import { buildPageMetadata } from "@/src/lib/seo-store"
import type { FooterSlug } from "@/src/lib/page-blocks"
import { getPublishedFooterPage } from "@/src/lib/site-pages"

export async function renderFooterPage(slug: FooterSlug, legacy: ReactNode) {
  const page = await getPublishedFooterPage(slug)
  return page ? <PageView page={page} /> : legacy
}

/** <head> for a footer route: the studio page's own SEO when published, else the PAGE_SEO + page_seo defaults. */
export async function footerPageMetadata(slug: FooterSlug): Promise<Metadata> {
  const page = await getPublishedFooterPage(slug)
  return page ? pageMetadata(page) : buildPageMetadata(`/${slug}`)
}

/** Renders its children only while the route is still showing the legacy page (the studio page emits its own JSON-LD). */
export async function LegacyOnly({ slug, children }: { slug: FooterSlug; children: ReactNode }) {
  const page = await getPublishedFooterPage(slug)
  return page ? null : <>{children}</>
}
