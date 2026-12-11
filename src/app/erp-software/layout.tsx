import type { ReactNode } from "react"
import { footerPageMetadata, LegacyOnly } from "@/src/lib/footer-page-route"
import { PageJsonLd } from "@/src/components/seo-json-ld"
import { JsonLd } from "@/src/components/json-ld"
import { serviceJsonLd } from "@/src/lib/seo"

export const revalidate = 86400

export async function generateMetadata() {
  return footerPageMetadata("erp-software")
}

// Same layout.tsx pattern as cafm-software/layout.tsx (2026-09-24 audit
// pattern) — built 2026-09-30 for the new /erp-software pillar page.
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      {/* Hand-coded page only: a published studio page emits its own JSON-LD. */}
      <LegacyOnly slug="erp-software">
        <PageJsonLd path="/erp-software" />
        <JsonLd
          data={serviceJsonLd(
            "ERP Software",
            "Firmity ERP software connects assets, maintenance, inventory, employees, expenses, and compliance in one platform.",
            "/erp-software",
          )}
        />
      </LegacyOnly>
      {children}
    </>
  )
}
