import type { ReactNode } from "react"
import { footerPageMetadata, LegacyOnly } from "@/src/lib/footer-page-route"
import { PageJsonLd } from "@/src/components/seo-json-ld"
import { JsonLd } from "@/src/components/json-ld"
import { serviceJsonLd } from "@/src/lib/seo"

export const revalidate = 86400

export async function generateMetadata() {
  return footerPageMetadata("cafm-software")
}

// See facility-records/layout.tsx (now removed) / assets-spares-automation/layout.tsx
// for why this file exists (2026-09-05 audit pattern, reused here 2026-09-24
// for the new /cafm-software page).
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      {/* Hand-coded page only: a published studio page emits its own JSON-LD. */}
      <LegacyOnly slug="cafm-software">
        <PageJsonLd path="/cafm-software" />
        <JsonLd
          data={serviceJsonLd(
            "CAFM Software",
            "CAFM software (computer aided facility management) from Firmity brings maintenance, assets, compliance, and space management into one cloud platform.",
            "/cafm-software",
          )}
        />
      </LegacyOnly>
      {children}
    </>
  )
}
