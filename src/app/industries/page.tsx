// Industries hub: the "Industries" menu item now has a destination, and the four industry pages are linked
// from one crawlable page. Built from blocks in src/lib/static-pages.ts (no database).
import { PageView } from "@/src/components/page-blocks/page-view"
import { pageMetadata } from "@/src/lib/page-seo"
import { INDUSTRIES_PAGE } from "@/src/lib/static-pages"

export const metadata = pageMetadata(INDUSTRIES_PAGE)

export default function IndustriesPage() {
  return <PageView page={INDUSTRIES_PAGE} />
}
