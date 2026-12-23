"use client"

// ─── Christmas free-trial registration modal ──────────────────────────────────
// Opened by the promo bar (promo-banner.tsx). Collects name, email and phone and
// posts to the SAME /api/contact route as the contact forms, so each entry lands
// in the team notification email AND the linked Google Sheet, gets the DPDP
// consent log, and triggers the visitor's thank-you email (variant "free-trial"
// in contact-ack-email.ts).
//
// Payload contract (route: src/app/api/contact/route.ts):
//   form: "xmas-trial"          → phone becomes required server-side
//   requestType: "free-trial"   → shows in the email subject and the sheet row
//   companyName: ""             → route records "(not provided)"
// Response shape unchanged: { success, error? }; only 400s carry a user-safe error.
//
// Palette: pine green / cranberry / gold / snow. Rendered in a portal on <body>
// so no header stacking context or transform can clip it.
// A11y: role="dialog" + aria-modal, labelled by the title, focus moves in on
// open and returns to the trigger on close, Tab is trapped, Esc closes, page
// scroll is locked while open.

import Image from "next/image"
import { useCallback, useEffect, useId, useRef, useState, type FormEvent } from "react"
import { createPortal } from "react-dom"
import { AlertCircle, Loader2, X } from "lucide-react"

import { ConsentNotice } from "@/src/components/consent-notice"
import { EMAIL_RE, isPlausiblePhone } from "@/src/lib/dpdp-constants"

const MIN_SUBMIT_MS = 1500 // same bot floor as the other lead forms
/** Success illustration (800×600 WebP, ~105 KB). Preloaded when the modal opens. */
const THANKS_IMAGE = "/promo/xmas-signup-thanks.webp"
const OFFER_NOTE = "Registered via the Christmas promo: 90-day free trial, Firmity Visitor & Complaints Management."

const C = {
  pine: "#0f3b2c",
  pineLight: "#1a5a42",
  cranberry: "#b3202f",
  cranberryDark: "#8f1824",
  gold: "#d6aa4f",
  snow: "#fffaf2",
  line: "#e6dcc8",
  ink: "#1f2a24",
  muted: "#5d6b63",
} as const

type Status = "idle" | "sending" | "done"

interface XmasTrialModalProps {
  open: boolean
  onClose: () => void
}

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([tabindex="-1"]), [tabindex]:not([tabindex="-1"])'

export function XmasTrialModal({ open, onClose }: XmasTrialModalProps) {
  const titleId = useId()
  const dialogRef = useRef<HTMLDivElement>(null)
  const firstFieldRef = useRef<HTMLInputElement>(null)
  const returnFocusRef = useRef<HTMLElement | null>(null)
  const doneCloseRef = useRef<HTMLButtonElement>(null)
  const openedAt = useRef(0)

  const [mounted, setMounted] = useState(false)
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [website, setWebsite] = useState("") // honeypot: must stay empty
  const [marketingConsent, setMarketingConsent] = useState(false)
  const [status, setStatus] = useState<Status>("idle")
  const [error, setError] = useState("")

  useEffect(() => setMounted(true), [])

  // Reset after a finished registration so the next open starts clean.
  const close = useCallback(() => {
    if (status === "sending") return // don't orphan an in-flight request
    onClose()
    if (status === "done") {
      setFullName("")
      setEmail("")
      setPhone("")
      setMarketingConsent(false)
      setStatus("idle")
    }
    setError("")
  }, [onClose, status])

  // The key handler reads the latest close() through a ref, so the effect below
  // runs once per open (not on every status change, which would re-steal focus).
  const closeRef = useRef(close)
  useEffect(() => {
    closeRef.current = close
  }, [close])

  // Open/close side effects: focus, scroll lock, Esc + Tab trap.
  useEffect(() => {
    if (!open) return
    openedAt.current = Date.now()
    // Warm the cache so the thank-you illustration appears the instant they register.
    const preload = new window.Image()
    preload.src = THANKS_IMAGE
    returnFocusRef.current = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const t = window.setTimeout(() => firstFieldRef.current?.focus(), 30)

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault()
        closeRef.current()
        return
      }
      if (e.key !== "Tab" || !dialogRef.current) return
      const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null,
      )
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener("keydown", onKey)

    return () => {
      window.clearTimeout(t)
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = prevOverflow
      returnFocusRef.current?.focus?.()
    }
  }, [open])

  // The submit button unmounts on success: keep keyboard focus inside the dialog.
  useEffect(() => {
    if (status === "done") doneCloseRef.current?.focus()
  }, [status])

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    // Bot checks fail quietly, same as the contact forms.
    if (website.trim() || Date.now() - openedAt.current < MIN_SUBMIT_MS) return

    const name = fullName.trim()
    const mail = email.trim()
    const tel = phone.trim()
    if (!name) return setError("Please enter your name.")
    if (!EMAIL_RE.test(mail)) return setError("Please enter a valid email address.")
    if (!isPlausiblePhone(tel)) return setError("Please enter a valid phone number.")

    setError("")
    setStatus("sending")
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: name,
          email: mail,
          phone: tel,
          companyName: "",
          requestType: "free-trial",
          message: OFFER_NOTE,
          website,
          marketingConsent,
          form: "xmas-trial",
        }),
      })
      if (!res.ok) {
        // Only 400s carry a user-safe message (validation); 5xx messages are internal.
        const data = res.status === 400 ? await res.json().catch(() => null) : null
        throw new Error(typeof data?.error === "string" ? data.error : "Could not register right now. Please try again.")
      }
      setStatus("done")
    } catch (err) {
      console.error("[XMAS_TRIAL_SUBMIT_ERR]", (err as Error).message)
      setError(err instanceof Error ? err.message : "Could not register right now. Please try again.")
      setStatus("idle")
    }
  }

  if (!open || !mounted) return null

  const inputClass =
    "w-full rounded-lg border bg-white px-3.5 py-2.5 text-base sm:text-[14px] text-[#1f2a24] placeholder:text-[#9aa59f] outline-none transition-colors focus:border-[#1a5a42] focus:ring-2 focus:ring-[#1a5a42]/25"
  const inputStyle = { borderColor: C.line } as const

  return createPortal(
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      style={{ background: "rgba(6, 20, 15, 0.68)", backdropFilter: "blur(3px)" }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close() // click on the backdrop
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="xmas-modal-in relative w-full max-w-[440px] overflow-y-auto rounded-2xl shadow-2xl"
        style={{ background: C.snow, maxHeight: "calc(100svh - 2rem)", boxShadow: `0 24px 60px rgba(0,0,0,.35), 0 0 0 1px ${C.gold}55` }}
      >
        {/* ── Header: pine green, falling-dot texture, gold hairline (form state only) ── */}
        {status !== "done" && (
        <>
        <div
          className="relative overflow-hidden px-6 pb-5 pt-6 text-white"
          style={{
            background: `radial-gradient(circle at 12% 20%, rgba(255,255,255,.18) 0 1.5px, transparent 2px) 0 0/38px 38px,
              radial-gradient(circle at 70% 60%, rgba(255,255,255,.12) 0 1.2px, transparent 1.8px) 0 0/27px 27px,
              linear-gradient(135deg, ${C.pine} 0%, ${C.pineLight} 100%)`,
          }}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-3 top-3 z-10 rounded-full p-1.5 text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ outlineColor: C.gold }}
          >
            <X size={18} />
          </button>

          <Image
            src="/promo/xmas-snowman.webp"
            alt=""
            width={169}
            height={100}
            className="pointer-events-none absolute -bottom-1 right-2 h-[56px] w-auto select-none opacity-95 sm:right-3 sm:h-[72px]"
          />

          <div className="relative flex items-center gap-2">
            <Image src="/promo/xmas-sign.webp" alt="" width={150} height={80} className="h-8 w-auto select-none" />
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em]" style={{ color: C.gold }}>
              Christmas offer
            </span>
          </div>
          <h2 id={titleId} className="relative mt-3 max-w-[80%] font-serif text-[26px] leading-[1.15]">
            90 days free trial on Firmity
          </h2>
          <p className="relative mt-1.5 max-w-[68%] text-[13px] leading-snug text-white/85 sm:max-w-[72%]">
            Visitor &amp; Complaints Management. Register and our team will set it up for you.
          </p>
        </div>
        <div aria-hidden className="h-[3px]" style={{ background: `linear-gradient(90deg, ${C.gold}, #f1d58f, ${C.gold})` }} />
        </>
        )}

        {/* ── Body ── */}
        {status === "done" ? (
          <div aria-live="polite">
            <div className="relative">
              <Image
                src={THANKS_IMAGE}
                alt="Santa, a penguin and woodland friends celebrating Christmas with Firmity on a phone and a laptop"
                width={800}
                height={600}
                className="block h-auto w-full rounded-t-2xl"
              />
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="absolute right-3 top-3 rounded-full bg-white/85 p-1.5 shadow transition-colors hover:bg-white"
                style={{ color: C.ink }}
              >
                <X size={18} />
              </button>
            </div>
            <div aria-hidden className="h-[3px]" style={{ background: `linear-gradient(90deg, ${C.gold}, #f1d58f, ${C.gold})` }} />
            <div className="px-6 pb-6 pt-5 text-center">
              <h2 id={titleId} className="font-serif text-[24px] leading-tight" style={{ color: C.pine }}>
                Thank you for signing up!
              </h2>
              <p className="mx-auto mt-2 max-w-[340px] text-[14px] leading-relaxed" style={{ color: C.ink }}>
                Your credentials will be sent to you via email at{" "}
                <span className="inline-block max-w-full font-semibold [overflow-wrap:anywhere]">{email.trim()}</span>.
              </p>
              <p className="mt-1.5 text-[12.5px]" style={{ color: C.muted }}>
                Merry Christmas from all of us at Firmity.
              </p>
              <button
                ref={doneCloseRef}
                type="button"
                onClick={close}
                className="mt-5 rounded-lg px-6 py-2.5 text-[13.5px] font-semibold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{ background: C.cranberry, outlineColor: C.gold }}
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-3.5 px-6 pb-6 pt-5">
            {/* Honeypot: invisible to people, tempting to bots */}
            <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label>
                Website
                <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
              </label>
            </div>

            <label className="block">
              <span className="mb-1 block text-[12px] font-semibold" style={{ color: C.ink }}>Full name</span>
              <input
                ref={firstFieldRef}
                type="text"
                name="name"
                autoComplete="name"
                required
                maxLength={120}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Rajesh Kumar"
                className={inputClass}
                style={inputStyle}
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-[12px] font-semibold" style={{ color: C.ink }}>Registration email</span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                inputMode="email"
                required
                maxLength={254}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className={inputClass}
                style={inputStyle}
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-[12px] font-semibold" style={{ color: C.ink }}>Phone number</span>
              <input
                type="tel"
                name="tel"
                autoComplete="tel"
                inputMode="tel"
                required
                maxLength={22}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className={inputClass}
                style={inputStyle}
              />
            </label>

            {error && (
              <div role="alert" className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-2.5">
                <AlertCircle size={15} className="flex-shrink-0 text-red-600" />
                <p className="text-[12.5px] text-red-700">{error}</p>
              </div>
            )}

            <ConsentNotice checked={marketingConsent} onChange={setMarketingConsent} />

            <button
              type="submit"
              disabled={status === "sending"}
              className="flex w-full items-center justify-center gap-2 rounded-lg py-3 text-[14.5px] font-semibold text-white shadow-md transition-colors disabled:cursor-not-allowed disabled:opacity-70"
              style={{ background: status === "sending" ? C.cranberryDark : C.cranberry }}
              onMouseEnter={(e) => (e.currentTarget.style.background = C.cranberryDark)}
              onMouseLeave={(e) => (e.currentTarget.style.background = C.cranberry)}
            >
              {status === "sending" ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Registering…
                </>
              ) : (
                "Register user"
              )}
            </button>
          </form>
        )}
      </div>

      {/* Entrance: short fade + rise. Skipped for reduced-motion users. */}
      <style>{`
        @keyframes xmasModalIn { from { opacity: 0; transform: translateY(10px) scale(.98) } to { opacity: 1; transform: none } }
        .xmas-modal-in { animation: xmasModalIn .22s ease-out }
        @media (prefers-reduced-motion: reduce) { .xmas-modal-in { animation: none } }
      `}</style>
    </div>,
    document.body,
  )
}
