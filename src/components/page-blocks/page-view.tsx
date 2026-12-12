// Public renderer for studio-managed pages (footer pages and linked /<slug> pages).
// Server component. Every block is rendered from data that went through
// normalizeBlocks() on save AND on read (site-pages.ts::hydrate), so nothing here has to
// defend against malformed shapes beyond "a field may be empty".
//
// Heading discipline: exactly ONE <h1> per page (the first hero's heading, or the page title when
// there is no hero); every block heading is an <h2>, item titles are <h3>.
import Link from "next/link"
import type { ReactNode } from "react"
import { CheckCircle2, ChevronDown, XCircle } from "lucide-react"
import { Navigation } from "@/src/components/navigation"
import { Footer } from "@/src/components/footer"
import { ContactWalkthroughSection } from "@/src/components/contact-walkthrough-section"
import { JsonLd } from "@/src/components/json-ld"
import { BLOG_PROSE } from "@/src/lib/blog-prose"
import { pageJsonLd } from "@/src/lib/page-seo"
import { pagePath, type Crumb, type PageBlock } from "@/src/lib/page-blocks"
import type { SitePage } from "@/src/lib/site-pages"

// ── tiny helpers ────────────────────────────────────────────────────────────────────────────────

const str = (v: unknown): string => (typeof v === "string" ? v : "")
const arr = <T = Record<string, unknown>>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : [])

type Bg = "white" | "grey" | "tint" | "brand"
const bgOf = (v: unknown): Bg => (v === "grey" || v === "tint" || v === "brand" ? v : "white")

const BG_CLASS: Record<Bg, string> = {
  white: "bg-white",
  grey: "bg-[#f7f7f7]",
  tint: "bg-[#eef3f9]",
  brand: "bg-[#114dac]",
}

// Text colours per background so every block stays readable on the brand-blue panel.
function tone(bg: Bg) {
  const dark = bg === "brand"
  return {
    dark,
    h: dark ? "text-white" : "text-[#114dac]",
    body: dark ? "text-white/90" : "text-black",
    muted: dark ? "text-white/70" : "text-[#4a5568]",
    link: dark ? "text-white underline" : "text-[#2b6cb0] font-semibold hover:underline",
    accent: dark ? "text-[#dbeafe]" : "text-[#2b6cb0]",
    prose: dark
      ? "[&_h2]:!text-white [&_h3]:!text-white [&_p]:!text-white/90 [&_li]:!text-white/90 [&_a]:!text-white [&_strong]:!text-white [&_blockquote]:!text-white/80 [&_td]:!text-white/90"
      : "",
  }
}

const H2 = "font-serif text-[clamp(1.4rem,2.8vw,1.9rem)] font-light leading-tight tracking-tight mb-3"
const H3 = "font-serif text-[17px] font-light leading-snug mb-1.5"
const BODY = "text-[13.5px] font-light leading-[1.8]"
const WRAP = "max-w-5xl mx-auto px-6 sm:px-10 lg:px-16"

function Section({ block, bg, children, className = "py-10" }: { block: PageBlock; bg: Bg; children: ReactNode; className?: string }) {
  const anchor = str(block.data.anchor)
  return (
    <section id={anchor || undefined} className={`${BG_CLASS[bg]} ${className} ${anchor ? "scroll-mt-24" : ""}`}>
      <div className={WRAP}>{children}</div>
    </section>
  )
}

/** Links: site paths use next/link (prefetch), #anchors stay on the page, external links open in a new tab. */
function SmartLink({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  if (!href) return null
  if (href.startsWith("/")) return <Link href={href} className={className}>{children}</Link>
  if (href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return <a href={href} className={className}>{children}</a>
  // Same-site absolute URLs stay in the tab and pass ranking credit; others get nofollow like blog links.
  const internal = /^https?:\/\/(www\.)?firmity\.in(\/|$)/i.test(href)
  return (
    <a href={href} className={className} {...(internal ? {} : { target: "_blank", rel: "noopener noreferrer nofollow" })}>
      {children}
    </a>
  )
}

const BTN_PRIMARY = "inline-block bg-[#114dac] hover:bg-[#0e3e8a] text-white text-[13px] font-medium px-5 py-2.5 rounded-[4px] transition-colors"
const BTN_SECONDARY = "inline-block border border-[#114dac] text-[#114dac] hover:bg-[#f0f5fc] text-[13px] font-medium px-5 py-2.5 rounded-[4px] transition-colors"
const BTN_ON_DARK = "inline-block bg-white text-[#114dac] hover:bg-[#eef3f9] text-[13px] font-medium px-5 py-2.5 rounded-[4px] transition-colors"
const BTN_ON_DARK_2 = "inline-block border border-white/70 text-white hover:bg-white/10 text-[13px] font-medium px-5 py-2.5 rounded-[4px] transition-colors"

function Img({ src, alt, className, priority = false }: { src: string; alt: string; className: string; priority?: boolean }) {
  if (!src) return null
  // Plain <img>: next/image is unoptimized site-wide, and editors upload images of any size so there are no
  // intrinsic dimensions. Callers give the image a fixed aspect-ratio box, so there is no layout shift.
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} className={className} loading={priority ? "eager" : "lazy"} decoding="async" {...(priority ? { fetchPriority: "high" as const } : {})} />
  )
}

function youtubeId(url: string): string {
  const m = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/)
  return m ? m[1] : ""
}

function updatedText(iso: string): string {
  if (!iso) return ""
  try {
    return `Updated ${new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" })}`
  } catch {
    return ""
  }
}

// ── blocks ──────────────────────────────────────────────────────────────────────────────────────

function Hero({ block, h1, fallbackTitle, updated }: { block: PageBlock; h1: boolean; fallbackTitle: string; updated: string }) {
  const d = block.data
  const layout = str(d.layout) || "split"
  const heading = str(d.heading) || fallbackTitle
  const image = str(d.image)
  const alt = str(d.image_alt) || heading
  const onImage = layout === "image_bg" && Boolean(image)
  const dark = onImage
  const Heading = h1 ? "h1" : "h2"
  const anchor = str(d.anchor)

  const text = (
    <div className={layout === "centered" ? "max-w-3xl mx-auto text-center" : "max-w-3xl"}>
      {str(d.eyebrow) && (
        <p className={`text-[11px] font-semibold tracking-[0.18em] uppercase mb-3 ${dark ? "text-[#dbeafe]" : "text-[#2b6cb0]"}`}>{str(d.eyebrow)}</p>
      )}
      <Heading className={`font-serif text-[clamp(2rem,4.5vw,3.2rem)] font-light leading-tight tracking-tight mb-5 ${dark ? "text-white" : "text-[#114dac]"}`}>
        {heading}
      </Heading>
      {str(d.body) && (
        <p className={`text-[14.5px] font-light leading-[1.85] mb-6 whitespace-pre-line ${dark ? "text-white/90" : "text-black"}`}>{str(d.body)}</p>
      )}
      {(str(d.cta_label) || str(d.cta2_label)) && (
        <div className={`flex flex-wrap gap-3 mb-3 ${layout === "centered" ? "justify-center" : ""}`}>
          {str(d.cta_label) && <SmartLink href={str(d.cta_href)} className={dark ? BTN_ON_DARK : BTN_PRIMARY}>{str(d.cta_label)}</SmartLink>}
          {str(d.cta2_label) && <SmartLink href={str(d.cta2_href)} className={dark ? BTN_ON_DARK_2 : BTN_SECONDARY}>{str(d.cta2_label)}</SmartLink>}
        </div>
      )}
      {str(d.note) && <p className={`text-[12px] font-light ${dark ? "text-white/75" : "text-[#4a5568]"}`}>{str(d.note)}</p>}
      {updated && <p className={`mt-3 text-[12px] font-light ${dark ? "text-white/75" : "text-[#718096]"}`}>{updated}</p>}
    </div>
  )

  if (onImage) {
    return (
      <section id={anchor || undefined} className="relative isolate overflow-hidden bg-[#114dac]">
        <Img src={image} alt={alt} priority className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-[#0b1f4d]/70" aria-hidden="true" />
        <div className={`${WRAP} py-20 sm:py-28`}>{text}</div>
      </section>
    )
  }

  const pic = image ? (
    <Img src={image} alt={alt} priority className="w-full aspect-[4/3] object-cover rounded-2xl" />
  ) : null

  if (layout === "centered") {
    return (
      <section id={anchor || undefined} className="bg-white">
        <div className={`${WRAP} pt-14 pb-8`}>
          {text}
          {pic && <div className="mt-10 max-w-4xl mx-auto">{pic}</div>}
        </div>
      </section>
    )
  }

  return (
    <section id={anchor || undefined} className="bg-white">
      <div className={`${WRAP} pt-14 pb-8 grid gap-10 items-center ${pic ? "md:grid-cols-2" : ""}`}>
        {layout === "split_reverse" && pic}
        {text}
        {layout !== "split_reverse" && pic}
      </div>
    </section>
  )
}

function TextBlock({ block, bg }: { block: PageBlock; bg: Bg }) {
  const d = block.data
  const t = tone(bg)
  const center = str(d.align) === "center"
  const wide = str(d.width) === "wide"
  return (
    <Section block={block} bg={bg}>
      <div className={`${wide ? "" : "max-w-3xl"} ${center ? "mx-auto text-center" : ""}`}>
        {str(d.heading) && <h2 className={`${H2} ${t.h}`}>{str(d.heading)}</h2>}
        {str(d.body) && <div className={`${BLOG_PROSE} ${t.prose} [&_h2]:!mt-6`} dangerouslySetInnerHTML={{ __html: str(d.body) }} />}
      </div>
    </Section>
  )
}

function ImageText({ block, bg }: { block: PageBlock; bg: Bg }) {
  const d = block.data
  const t = tone(bg)
  const image = str(d.image)
  const left = str(d.side) === "left"
  const style = str(d.style)
  const imgClass =
    style === "plain" ? "w-full aspect-[4/3] object-cover" : style === "shadow" ? "w-full aspect-[4/3] object-cover rounded-2xl shadow-[0_18px_50px_rgba(17,29,53,0.18)]" : "w-full aspect-[4/3] object-cover rounded-2xl"
  return (
    <Section block={block} bg={bg}>
      <div className={`grid gap-10 items-center ${image ? "md:grid-cols-2" : ""}`}>
        <div className={left && image ? "md:order-2" : ""}>
          {str(d.heading) && <h2 className={`${H2} ${t.h}`}>{str(d.heading)}</h2>}
          {str(d.body) && <div className={`${BLOG_PROSE} ${t.prose} [&_h2]:!mt-6`} dangerouslySetInnerHTML={{ __html: str(d.body) }} />}
          {str(d.cta_label) && (
            <div className="mt-4">
              <SmartLink href={str(d.cta_href)} className={t.dark ? BTN_ON_DARK : BTN_PRIMARY}>{str(d.cta_label)}</SmartLink>
            </div>
          )}
        </div>
        {image && (
          <div className={left ? "md:order-1" : ""}>
            <Img src={image} alt={str(d.image_alt) || str(d.heading)} className={imgClass} />
          </div>
        )}
      </div>
    </Section>
  )
}

const COLS: Record<string, string> = {
  "2": "sm:grid-cols-2",
  "3": "sm:grid-cols-2 lg:grid-cols-3",
  "4": "sm:grid-cols-2 lg:grid-cols-4",
}

function Features({ block, bg }: { block: PageBlock; bg: Bg }) {
  const d = block.data
  const t = tone(bg)
  const items = arr<Record<string, unknown>>(d.items)
  const style = str(d.style) || "plain"
  const cols = COLS[str(d.columns)] ?? COLS["3"]
  if (!items.length && !str(d.heading)) return null
  return (
    <Section block={block} bg={bg}>
      {str(d.heading) && <h2 className={`${H2} ${t.h}`}>{str(d.heading)}</h2>}
      {str(d.intro) && <p className={`${BODY} ${t.body} max-w-3xl mb-6`}>{str(d.intro)}</p>}
      <ul className={`grid gap-x-8 gap-y-6 ${cols} ${style === "cards" ? "gap-5" : ""}`}>
        {items.map((it, i) => {
          const inner = (
            <>
              {style === "numbered" && (
                <span className={`block font-serif text-[22px] font-light mb-1 ${t.accent}`}>{String(i + 1).padStart(2, "0")}</span>
              )}
              {str(it.image) && <Img src={str(it.image)} alt={str(it.image_alt) || str(it.title)} className="w-full aspect-[16/9] object-cover rounded-xl mb-3" />}
              <h3 className={`${H3} ${style === "cards" ? "text-[#114dac]" : t.h}`}>{str(it.title)}</h3>
              <p className={`${BODY} ${style === "cards" ? "text-black" : t.body}`}>{str(it.body)}</p>
              {str(it.href) && <span className={`mt-2 inline-block text-[13px] ${style === "cards" ? "text-[#2b6cb0] font-semibold" : t.link}`}>Learn more →</span>}
            </>
          )
          const cardCls = style === "cards" ? "h-full rounded-2xl border border-[#dbe5f0] bg-white p-5 shadow-[0_2px_12px_rgba(17,29,53,0.05)]" : ""
          return (
            <li key={i}>
              {str(it.href) ? (
                <SmartLink href={str(it.href)} className={`block ${cardCls} ${style === "cards" ? "hover:border-[#2b6cb0] transition-colors" : ""}`}>{inner}</SmartLink>
              ) : (
                <div className={cardCls}>{inner}</div>
              )}
            </li>
          )
        })}
      </ul>
    </Section>
  )
}

function ListColumn({ title, items, icon, t }: { title: string; items: { text?: string }[]; icon: "check" | "cross"; t: ReturnType<typeof tone> }) {
  const Icon = icon === "cross" ? XCircle : CheckCircle2
  return (
    <div>
      {title && <h3 className={`${H3} ${t.h}`}>{title}</h3>}
      <ul className="space-y-3">
        {items.map((it, i) => (
          <li key={i} className="flex items-start gap-3">
            <Icon size={16} className={`flex-shrink-0 mt-0.5 ${icon === "cross" ? "text-[#c0392b]" : t.accent}`} strokeWidth={1.75} aria-hidden="true" />
            <span className={`text-[13.5px] font-light leading-[1.75] ${t.body}`}>{str(it.text)}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Compare({ block, bg }: { block: PageBlock; bg: Bg }) {
  const d = block.data
  const t = tone(bg)
  return (
    <Section block={block} bg={bg}>
      {str(d.heading) && <h2 className={`${H2} ${t.h} mb-6`}>{str(d.heading)}</h2>}
      <div className="grid gap-10 md:grid-cols-2">
        <ListColumn title={str(d.left_title)} items={arr(d.left_items)} icon={str(d.left_icon) === "check" ? "check" : "cross"} t={t} />
        <ListColumn title={str(d.right_title)} items={arr(d.right_items)} icon="check" t={t} />
      </div>
    </Section>
  )
}

function Stats({ block, bg }: { block: PageBlock; bg: Bg }) {
  const d = block.data
  const t = tone(bg)
  const items = arr<Record<string, unknown>>(d.items)
  if (!items.length) return null
  return (
    <Section block={block} bg={bg}>
      {str(d.heading) && <h2 className={`${H2} ${t.h} mb-6`}>{str(d.heading)}</h2>}
      <dl className="grid grid-cols-2 gap-6 md:grid-cols-4">
        {items.map((it, i) => (
          <div key={i}>
            <dd className={`font-serif text-[clamp(1.8rem,4vw,2.6rem)] font-light leading-none ${t.dark ? "text-white" : "text-[#114dac]"}`}>{str(it.value)}</dd>
            <dt className={`mt-2 text-[13px] font-light ${t.muted}`}>{str(it.label)}</dt>
          </div>
        ))}
      </dl>
    </Section>
  )
}

function Gallery({ block, bg }: { block: PageBlock; bg: Bg }) {
  const d = block.data
  const t = tone(bg)
  const items = arr<Record<string, unknown>>(d.items).filter((i) => str(i.image))
  if (!items.length) return null
  return (
    <Section block={block} bg={bg}>
      {str(d.heading) && <h2 className={`${H2} ${t.h} mb-6`}>{str(d.heading)}</h2>}
      <div className={`grid gap-4 ${COLS[str(d.columns)] ?? COLS["3"]}`}>
        {items.map((it, i) => (
          <figure key={i}>
            <Img src={str(it.image)} alt={str(it.image_alt) || str(it.caption)} className="w-full aspect-[4/3] object-cover rounded-xl" />
            {str(it.caption) && <figcaption className={`mt-2 text-[12.5px] font-light ${t.muted}`}>{str(it.caption)}</figcaption>}
          </figure>
        ))}
      </div>
    </Section>
  )
}

function Cards({ block, bg }: { block: PageBlock; bg: Bg }) {
  const d = block.data
  const t = tone(bg)
  const items = arr<Record<string, unknown>>(d.items)
  if (!items.length) return null
  return (
    <Section block={block} bg={bg}>
      {str(d.heading) && <h2 className={`${H2} ${t.h}`}>{str(d.heading)}</h2>}
      {str(d.intro) && <p className={`${BODY} ${t.body} max-w-3xl mb-6`}>{str(d.intro)}</p>}
      <div className={`grid gap-5 ${COLS[str(d.columns)] ?? COLS["3"]}`}>
        {items.map((it, i) => (
          <div key={i} className="flex h-full flex-col rounded-2xl border border-[#dbe5f0] bg-white p-5">
            {str(it.kicker) && <span className="block text-[11px] font-light text-[#4a5568] mb-1">{str(it.kicker)}</span>}
            <h3 className={`${H3} text-[#114dac]`}>{str(it.title)}</h3>
            <p className={`${BODY} text-black mb-3`}>{str(it.body)}</p>
            {str(it.href) && (
              <SmartLink href={str(it.href)} className="mt-auto text-[13px] font-semibold text-[#2b6cb0] hover:underline">
                {str(it.cta) || "Read more"} →
              </SmartLink>
            )}
          </div>
        ))}
      </div>
    </Section>
  )
}

function TableBlock({ block, bg }: { block: PageBlock; bg: Bg }) {
  const d = block.data
  const t = tone(bg)
  const split = (line: string) => line.split("|").map((c) => c.trim())
  const header = str(d.header) ? split(str(d.header)) : []
  const rows = str(d.rows).split("\n").map((l) => l.trim()).filter(Boolean).map(split)
  if (!rows.length) return null
  return (
    <Section block={block} bg={bg}>
      {str(d.heading) && <h2 className={`${H2} ${t.h}`}>{str(d.heading)}</h2>}
      {str(d.intro) && <p className={`${BODY} ${t.body} max-w-3xl mb-6`}>{str(d.intro)}</p>}
      <div className="overflow-x-auto">
        <table className={`w-full text-left border-collapse text-[13.5px] font-light ${t.body}`}>
          {header.length > 0 && (
            <thead>
              <tr className={`border-b ${t.dark ? "border-white/30 text-white" : "border-[#dbe5f0] text-[#114dac]"}`}>
                {header.map((h, i) => <th key={i} scope="col" className="py-2.5 pr-4 font-medium">{h}</th>)}
              </tr>
            </thead>
          )}
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className={`border-b ${t.dark ? "border-white/20" : "border-[#dbe5f0]"}`}>
                {r.map((c, j) => <td key={j} className="py-2.5 pr-4 align-top">{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  )
}

function Faq({ block, bg }: { block: PageBlock; bg: Bg }) {
  const d = block.data
  const items = arr<{ q?: string; a?: string }>(d.items).filter((i) => i.q && i.a)
  if (!items.length) return null
  const t = tone(bg)
  return (
    <Section block={block} bg={bg}>
      <h2 className={`font-serif font-light text-[clamp(1.6rem,4vw,2.4rem)] leading-[1.15] tracking-tight mb-6 ${t.h}`}>{str(d.heading) || "Frequently asked questions"}</h2>
      <div>
        {items.map((f, i) => (
          <details key={i} className={`group border-t ${t.dark ? "border-white/25" : "border-[#e2e8f0]"}`}>
            <summary className="cursor-pointer list-none flex items-center gap-4 py-5 text-left [&::-webkit-details-marker]:hidden">
              <ChevronDown size={18} className={`flex-shrink-0 transition-transform duration-200 -rotate-90 group-open:rotate-0 ${t.accent}`} aria-hidden="true" />
              <span className={`text-[15px] font-medium leading-snug ${t.h}`}>{f.q}</span>
            </summary>
            <div className="pb-6 pl-[34px] pr-2">
              <p className={`text-[13.5px] leading-[1.8] whitespace-pre-line ${t.body}`}>{f.a}</p>
            </div>
          </details>
        ))}
        <div className={`border-t ${t.dark ? "border-white/25" : "border-[#e2e8f0]"}`} />
      </div>
    </Section>
  )
}

function Quote({ block, bg }: { block: PageBlock; bg: Bg }) {
  const d = block.data
  const t = tone(bg)
  if (!str(d.quote)) return null
  return (
    <Section block={block} bg={bg}>
      <figure className="max-w-3xl mx-auto text-center">
        <blockquote className={`font-serif text-[clamp(1.2rem,2.6vw,1.6rem)] font-light leading-relaxed ${t.dark ? "text-white" : "text-[#114dac]"}`}>
          &ldquo;{str(d.quote)}&rdquo;
        </blockquote>
        {(str(d.name) || str(d.role)) && (
          <figcaption className="mt-5 flex items-center justify-center gap-3">
            {str(d.image) && <Img src={str(d.image)} alt={str(d.image_alt) || str(d.name)} className="h-11 w-11 rounded-full object-cover" />}
            <span className={`text-[13px] ${t.body}`}>
              <span className="font-semibold">{str(d.name)}</span>
              {str(d.name) && str(d.role) && <span className={t.muted}> · </span>}
              <span className={t.muted}>{str(d.role)}</span>
            </span>
          </figcaption>
        )}
      </figure>
    </Section>
  )
}

function Video({ block, bg }: { block: PageBlock; bg: Bg }) {
  const d = block.data
  const t = tone(bg)
  const id = youtubeId(str(d.url))
  if (!id) return null
  return (
    <Section block={block} bg={bg}>
      {str(d.heading) && <h2 className={`${H2} ${t.h}`}>{str(d.heading)}</h2>}
      <div className="max-w-3xl">
        <div className="aspect-video overflow-hidden rounded-xl bg-black">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}`}
            title={str(d.heading) || str(d.caption) || "Video"}
            loading="lazy"
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>
        {str(d.caption) && <p className={`mt-2 text-[12.5px] font-light ${t.muted}`}>{str(d.caption)}</p>}
      </div>
    </Section>
  )
}

function Cta({ block }: { block: PageBlock }) {
  const d = block.data
  const brand = str(d.style) !== "light"
  return (
    <section id={str(d.anchor) || undefined} className={`py-10 ${str(d.anchor) ? "scroll-mt-24" : ""}`}>
      <div className={WRAP}>
        <div className={`rounded-3xl px-6 py-10 sm:px-12 text-center ${brand ? "bg-[#114dac]" : "bg-[#eef3f9]"}`}>
          {str(d.heading) && <h2 className={`${H2} ${brand ? "text-white" : "text-[#114dac]"}`}>{str(d.heading)}</h2>}
          {str(d.body) && <p className={`${BODY} max-w-2xl mx-auto mb-6 whitespace-pre-line ${brand ? "text-white/90" : "text-black"}`}>{str(d.body)}</p>}
          <div className="flex flex-wrap justify-center gap-3">
            {str(d.cta_label) && <SmartLink href={str(d.cta_href)} className={brand ? BTN_ON_DARK : BTN_PRIMARY}>{str(d.cta_label)}</SmartLink>}
            {str(d.cta2_label) && <SmartLink href={str(d.cta2_href)} className={brand ? BTN_ON_DARK_2 : BTN_SECONDARY}>{str(d.cta2_label)}</SmartLink>}
          </div>
        </div>
      </div>
    </section>
  )
}

function renderBlock(block: PageBlock, index: number, ctx: { h1Index: number; title: string; updated: string }): ReactNode {
  const bg = bgOf(block.data.bg)
  switch (block.type) {
    case "hero":
      return <Hero key={block.id} block={block} h1={index === ctx.h1Index} fallbackTitle={ctx.title} updated={index === ctx.h1Index ? ctx.updated : ""} />
    case "text": return <TextBlock key={block.id} block={block} bg={bg} />
    case "image_text": return <ImageText key={block.id} block={block} bg={bg} />
    case "features": return <Features key={block.id} block={block} bg={bg} />
    case "compare": return <Compare key={block.id} block={block} bg={bg} />
    case "stats": return <Stats key={block.id} block={block} bg={bg} />
    case "gallery": return <Gallery key={block.id} block={block} bg={bg} />
    case "cards": return <Cards key={block.id} block={block} bg={bg} />
    case "table": return <TableBlock key={block.id} block={block} bg={bg} />
    case "faq": return <Faq key={block.id} block={block} bg={bg} />
    case "quote": return <Quote key={block.id} block={block} bg={bg} />
    case "video": return <Video key={block.id} block={block} bg={bg} />
    case "cta": return <Cta key={block.id} block={block} />
    case "contact":
      return (
        <div key={block.id} id={str(block.data.anchor) || "contact"} className="scroll-mt-24">
          <ContactWalkthroughSection />
        </div>
      )
    case "divider":
      return str(block.data.style) === "space" ? (
        <div key={block.id} className="h-10" aria-hidden="true" />
      ) : (
        <div key={block.id} className={WRAP}><hr className="border-[#e2e8f0]" /></div>
      )
    default:
      return null
  }
}

/** Breadcrumb trail for a studio page: Home > …editor-chosen parents… > this page. Navigation prepends "Home". */
export function pageCrumbs(page: Pick<SitePage, "kind" | "slug" | "title" | "settings">): Crumb[] {
  return [
    ...page.settings.breadcrumb_trail,
    { label: page.settings.breadcrumb_label || page.title, href: pagePath(page.kind, page.slug) },
  ]
}

/** Blocks only — the Studio preview reuses this inside its own chrome. */
export function PageBlocks({ page }: { page: Pick<SitePage, "title" | "blocks" | "settings"> }) {
  const heroIndex = page.blocks.findIndex((b) => b.type === "hero")
  const updated = updatedText(page.settings.updated_on)
  return (
    <>
      {heroIndex < 0 && (
        <section className="bg-white">
          <div className={`${WRAP} pt-14 pb-4`}>
            <h1 className="font-serif text-[clamp(2rem,4.5vw,3.2rem)] font-light text-[#114dac] leading-tight tracking-tight max-w-3xl">{page.title}</h1>
            {updated && <p className="mt-3 text-[12px] font-light text-[#718096]">{updated}</p>}
          </div>
        </section>
      )}
      {page.blocks.map((b, i) => renderBlock(b, i, { h1Index: heroIndex, title: page.title, updated }))}
    </>
  )
}

export function PageView({ page }: { page: SitePage }) {
  return (
    <>
      <JsonLd data={pageJsonLd(page)} />
      <Navigation breadcrumbOverride={pageCrumbs(page)} />
      <main className="bg-white">
        <PageBlocks page={page} />
      </main>
      <Footer />
    </>
  )
}
