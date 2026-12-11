import { NextResponse } from "next/server"
import { listFooterLabels } from "@/src/lib/site-pages"

// Public: link labels for the nine footer pages (the Company column in footer.tsx). The footer is a client
// component used all over the site, so it fetches this once and falls back to its built-in labels if it fails.
// Response: { pages: [{ slug, path, label }] }. Always all nine, in footer order.
export const revalidate = 3600

export async function GET() {
  const pages = (await listFooterLabels()).map(({ slug, path, label }) => ({ slug, path, label }))
  return NextResponse.json({ pages }, { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" } })
}
