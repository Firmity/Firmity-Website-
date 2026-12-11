import type { ReactNode } from "react"
import { buildPageMetadata } from "@/src/lib/seo-store"
import { PageJsonLd } from "@/src/components/seo-json-ld"

// Metadata comes from PAGE_SEO (/notices/website-and-demo-enquiries) in src/lib/seo.ts, with a Marketing Studio
// override from the page_seo table when one exists. Titles there carry no "| Firmity":
// the root layout's title.template adds it.
export const revalidate = 86400

export async function generateMetadata() {
  return buildPageMetadata("/notices/website-and-demo-enquiries")
}

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <PageJsonLd path="/notices/website-and-demo-enquiries" />
      {children}
    </>
  )
}
