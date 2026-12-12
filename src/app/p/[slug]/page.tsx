// Legacy URL. Studio "linked" pages used to live at /p/<slug>; they now live at /<slug>. next.config.mjs
// already 301s /p/:slug before this file runs. This is the safety net (same pattern as
// src/app/preventive-maintenance/page.tsx) for any environment that skips the config redirect.
import { notFound, permanentRedirect } from "next/navigation"
import { isReservedSlug, SLUG_RE } from "@/src/lib/page-blocks"

export default async function LegacyLinkedPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  // Well-formed slugs only (also rules out open-redirect tricks); reserved ones never were linked pages.
  if (!SLUG_RE.test(slug) || slug.length > 80 || isReservedSlug(slug)) notFound()
  permanentRedirect(`/${slug}`)
}
