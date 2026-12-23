"use client"

// ─── Promo bar (Christmas 2026: 90-day free trial) ────────────────────────────
// Rendered INSIDE the sticky <header> in navigation.tsx, directly under the
// nav row, so it sticks to the navbar and slides away/back with it.
// A click opens the free-trial registration modal (xmas-trial-modal.tsx). The
// bar is still a real link to the contact form, so it works before JS loads,
// with JS disabled, and on middle-click / open-in-new-tab.
//
// Built as live HTML, not the 1920×242 artwork as one <img>: that image keeps
// its 8:1 ratio, so it is either ~160px tall on desktop (too thick, pushes the
// slideshow down) or ~47px tall on a phone with ~6px text (unreadable). Here the
// height is fixed (PROMO_BAR.height, 48px) at every width, the text is real text
// (readable, crisp, translatable, indexable), and only the decorative pieces of
// the artwork are used as images: the snowman and the "Free Trial" sign, cut
// from the original banner with its navy background removed
// (public/promo/xmas-*.webp).
//
// Layout by width:
//   < sm   sign + 2-line text + "Sign up" pill
//   sm+    "90 Days" + sign | one-line text + "Sign up now" pill
//   lg+    + snowman peeking in from the left edge
//
// The height must stay equal to PROMO_BAR.height: HEADER_HEIGHT (site-chrome.ts)
// and globals.css scroll-padding-top are computed from it.

import dynamic from "next/dynamic"
import Image from "next/image"
import Link from "next/link"
import { useCallback, useState, type MouseEvent } from "react"

import { PROMO_BAR } from "@/src/lib/site-chrome"

// Loaded only when first opened: keeps the modal's code out of every page's
// initial bundle (the bar itself renders on every marketing page).
const XmasTrialModal = dynamic(() => import("@/src/components/xmas-trial-modal").then((m) => m.XmasTrialModal), {
  ssr: false,
})

export function PromoBanner() {
  const [open, setOpen] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const closeModal = useCallback(() => setOpen(false), [])

  const openModal = (e: MouseEvent<HTMLAnchorElement>) => {
    // Let modified clicks (new tab / window) fall through to the contact link.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    e.preventDefault()
    setLoaded(true)
    setOpen(true)
  }

  if (!PROMO_BAR.enabled) return null

  return (
    <>
    <Link
      href={PROMO_BAR.href}
      onClick={openModal}
      aria-haspopup="dialog"
      className="group relative block overflow-hidden text-white outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
      style={{
        height: PROMO_BAR.height,
        background: "linear-gradient(90deg, #08183a 0%, #0c2a57 55%, #163c69 100%)",
      }}
    >
      <div className="relative mx-auto flex h-full max-w-7xl items-center justify-center gap-2.5 px-3 sm:gap-4 sm:px-10 lg:px-16">
        {/* Snowman: decorative, desktop only (lg+), anchored to the bar's bottom edge */}
        <Image
          src="/promo/xmas-snowman.webp"
          alt=""
          width={169}
          height={100}
          priority
          className="pointer-events-none absolute bottom-0 left-6 hidden h-12 w-auto select-none lg:block lg:left-16"
        />

        {/* Offer */}
        <span className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <span className="hidden font-serif text-[22px] font-medium leading-none tracking-tight sm:inline">90 Days</span>
          <Image
            src="/promo/xmas-sign.webp"
            alt="Free trial"
            width={150}
            height={80}
            priority
            className="h-7 w-auto select-none sm:h-9"
          />
        </span>

        <span aria-hidden className="hidden h-7 w-px shrink-0 bg-white/45 sm:block" />

        {/* Message: two lines on phones, one line from sm up */}
        <span className="min-w-0 font-serif leading-tight">
          <span className="block text-[12.5px] sm:hidden">
            <span className="font-semibold">90 days free trial</span> on Firmity
            <br />
            Visitor &amp; Complaints Management
          </span>
          <span className="hidden text-[16px] sm:inline lg:text-[17px]">
            On Firmity Visitor &amp; Complaints Management.
          </span>
        </span>

        {/* CTA (visual only: the whole bar is the link) */}
        <span className="shrink-0 rounded-md bg-[#1a7cf5] px-2.5 py-1.5 text-[12px] font-semibold leading-none shadow-sm transition-colors group-hover:bg-[#0f6ae0] sm:px-4 sm:py-2 sm:text-[13.5px]">
          <span className="sm:hidden">Sign up</span>
          <span className="hidden sm:inline">Sign up now</span>
        </span>
      </div>
    </Link>
    {loaded && <XmasTrialModal open={open} onClose={closeModal} />}
    </>
  )
}
