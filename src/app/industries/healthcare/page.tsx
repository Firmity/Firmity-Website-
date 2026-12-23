// Healthcare industry page. Built from blocks in src/lib/static-pages.ts (no database).
import { PageView } from "@/src/components/page-blocks/page-view"
import { pageMetadata } from "@/src/lib/page-seo"
import { HEALTHCARE_PAGE } from "@/src/lib/static-pages"

export const metadata = pageMetadata(HEALTHCARE_PAGE)

export default function HealthcarePage() {
  return <PageView page={HEALTHCARE_PAGE} />
}
