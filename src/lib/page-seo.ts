// SEO for studio-managed pages: <head> metadata + JSON-LD, built from the page row alone.
// Pure functions (no DB, no "server-only") so they are easy to unit test.
import type { Metadata } from "next"
import { canonical, clampDescription, DEFAULT_OG_IMAGE, SITE, organizationJsonLd } from "@/src/lib/seo"
import { blocksPlainText, collectFaqs, pagePath, type PageBlock, type PageSettings } from "@/src/lib/page-blocks"

interface PageLike {
  kind: "linked" | "footer"
  slug: string
  title: string
  blocks: PageBlock[]
  settings: PageSettings
  published_at: string | null
  updated_at: string
}

/** First usable image on the page (hero image, then any other) — social-share fallback. */
export function firstImage(blocks: PageBlock[]): { url: string; alt: string } | null {
  for (const b of blocks) {
    const url = typeof b.data.image === "string" ? b.data.image : ""
    if (url) return { url, alt: typeof b.data.image_alt === "string" ? b.data.image_alt : "" }
  }
  return null
}

/** Meta description: the editor's own, else the hero intro, else the first words of the page. */
export function pageDescription(page: PageLike): string | undefined {
  if (page.settings.meta_description) return clampDescription(page.settings.meta_description)
  const hero = page.blocks.find((b) => b.type === "hero")
  const intro = hero && typeof hero.data.body === "string" ? hero.data.body : ""
  return clampDescription(intro || blocksPlainText(page.blocks))
}

export function pageMetadata(page: PageLike): Metadata {
  const path = pagePath(page.kind, page.slug)
  const url = canonical(path)
  // The root layout's title.template appends " | Firmity", so the title must not include it.
  const title = page.settings.seo_title || page.title
  const description = pageDescription(page)
  const img = page.settings.og_image
    ? { url: page.settings.og_image, alt: page.settings.og_image_alt || title }
    : firstImage(page.blocks)
  const images = img ? [{ url: img.url, alt: img.alt || title }] : [DEFAULT_OG_IMAGE]
  return {
    title,
    description,
    ...(page.settings.keywords.length ? { keywords: page.settings.keywords } : {}),
    alternates: { canonical: url },
    robots: page.settings.noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.name,
      locale: SITE.locale,
      type: page.settings.schema_type === "Article" ? "article" : "website",
      modifiedTime: page.updated_at,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images: images.map((i) => i.url) },
  }
}

/** One self-contained JSON-LD graph: the page, its entity (Service/Article), FAQPage when FAQs exist, and the Organization (with the DPDP credential). */
export function pageJsonLd(page: PageLike): Record<string, unknown> {
  const path = pagePath(page.kind, page.slug)
  const url = canonical(path)
  const name = page.settings.seo_title || page.title
  const description = pageDescription(page)
  const img = page.settings.og_image || firstImage(page.blocks)?.url
  const faqs = collectFaqs(page.blocks)
  const type = page.settings.schema_type
  const { ["@context"]: _ctx, ...org } = organizationJsonLd()
  void _ctx

  const graph: Record<string, unknown>[] = [
    org,
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      publisher: { "@id": `${SITE.url}/#organization` },
    },
    {
      // Service pages describe a WebPage that is *about* the Service node below; Article pages are the Article.
      "@type": type === "Article" ? "Article" : type === "AboutPage" ? "AboutPage" : "WebPage",
      "@id": `${url}#webpage`,
      url,
      name,
      ...(type === "Article" ? { headline: name.slice(0, 110) } : {}),
      ...(description ? { description } : {}),
      inLanguage: "en-IN",
      isPartOf: { "@id": `${SITE.url}/#website` },
      publisher: { "@id": `${SITE.url}/#organization` },
      ...(type === "Article" ? { author: { "@id": `${SITE.url}/#organization` } } : {}),
      ...(img ? { primaryImageOfPage: { "@type": "ImageObject", url: img }, ...(type === "Article" ? { image: img } : {}) } : {}),
      ...(page.published_at ? { datePublished: page.published_at } : {}),
      dateModified: page.updated_at,
      ...(type === "Service" ? { about: { "@id": `${url}#service` } } : {}),
    },
  ]

  if (type === "Service") {
    graph.push({
      "@type": "Service",
      "@id": `${url}#service`,
      name: page.title,
      ...(description ? { description } : {}),
      url,
      provider: { "@id": `${SITE.url}/#organization` },
      areaServed: { "@type": "Country", name: "India" },
    })
  }

  if (faqs.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    })
  }

  return { "@context": "https://schema.org", "@graph": graph }
}
