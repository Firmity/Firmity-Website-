// Security & compliance page. Built from blocks in src/lib/static-pages.ts (no database), rendered with the
// page-builder renderer so it gets the same mobile layout, breadcrumbs and JSON-LD as studio pages.
import { PageView } from "@/src/components/page-blocks/page-view"
import { pageMetadata } from "@/src/lib/page-seo"
import { SECURITY_PAGE } from "@/src/lib/static-pages"

export const metadata = pageMetadata(SECURITY_PAGE)

export default function SecurityPage() {
  return <PageView page={SECURITY_PAGE} />
}
