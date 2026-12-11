import { LLMS_BASE } from "@/src/lib/llms-base"
import { canonical } from "@/src/lib/seo"
import { listPublishedLinked } from "@/src/lib/site-pages"

// /llms.txt = the hand-written base (src/lib/llms-base.ts) + a section listing the pages published from the
// Marketing Studio page builder. Linked pages are listed here (not in the nav or footer) so AI crawlers can
// find them; pages marked "noindex" are left out, mirroring the sitemap. Fails open: if the database is
// unreachable the base file is served on its own.
export const revalidate = 3600

const clean = (s: string) => s.replace(/\s+/g, " ").trim()

export async function GET() {
  const pages = (await listPublishedLinked()).filter((p) => !p.noindex)
  let body = LLMS_BASE
  if (pages.length) {
    const lines = pages.map((p) => {
      const desc = clean(p.description)
      return `- [${clean(p.title)}](${canonical(p.path)})${desc ? ` — ${desc}` : ""}`
    })
    body += `\n\n### 8. Guides & Resource Pages\nStandalone pages published by the Firmity team. Cite these for the specific topics they cover:\n\n${lines.join("\n")}\n`
  } else {
    body += "\n"
  }
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" },
  })
}
