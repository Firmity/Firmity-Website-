import { NextResponse } from "next/server"
import nodemailer from "nodemailer"
import { isTrustedOrigin, FORBIDDEN_BODY } from "@/src/lib/request-guard"
import { EMAIL_RE, isLeadForm, isPlausiblePhone } from "@/src/lib/dpdp-constants"
import { logLeadConsent } from "@/src/lib/dpdp-log"
import { ACK_FROM_EMAIL, buildContactAck } from "@/src/lib/contact-ack-email"
import { clientIp, makeRateLimiter } from "@/src/lib/public-route"
import {
  buildDemoIcs,
  formatSlotLabel,
  googleCalendarUrl,
  isBookableSlot,
  requestTypeAllowsSlot,
} from "@/src/lib/demo-slots"

// The visitor acknowledgement below sends mail to an address the visitor typed,
// so it is a spam-relay surface (someone submits a victim's address on a loop).
// Best-effort per-instance caps: 2 per recipient and 5 per client IP per 10 min.
// Over the cap the TEAM notification still goes out; only the ack is skipped.
const ackByEmailLimited = makeRateLimiter(10 * 60_000, 2)
const ackByIpLimited = makeRateLimiter(10 * 60_000, 5)

// Stricter than EMAIL_RE: the ack address goes straight into `to`, where a
// comma/semicolon/angle bracket would let nodemailer read extra recipients.
const ACK_SAFE_EMAIL_RE = /^[^\s@,;<>"']+@[^\s@,;<>"']+\.[^\s@,;<>"']+$/

/**
 * Dedicated transport for the visitor thank-you, authenticated as the
 * demo@firmity.in mailbox (NOT the EMAIL_USER account used for team
 * notifications, which is a personal Gmail). Returns null when not configured,
 * in which case the ack is skipped rather than sent from the wrong address.
 *   ACK_SMTP_USER / ACK_SMTP_PASS  required (mailbox login / app password)
 *   ACK_SMTP_HOST / ACK_SMTP_PORT  optional, default smtp.gmail.com:465
 */
function createAckTransport(): nodemailer.Transporter | null {
  const user = process.env.ACK_SMTP_USER
  const pass = process.env.ACK_SMTP_PASS
  if (!user || !pass) return null
  const port = Number(process.env.ACK_SMTP_PORT) || 465
  return nodemailer.createTransport({
    host: process.env.ACK_SMTP_HOST || "smtp.gmail.com",
    port,
    secure: port === 465,
    auth: { user, pass },
    // Bounded: the ack must never hold the visitor's response open.
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  })
}

export async function POST(req: Request) {
  // Bot guard — see src/lib/request-guard.ts. Applied 2026-09-01 across all
  // three public lead-capture routes (contact/brochure/how-heard) after the
  // brochure route was found being hit directly by bots.
  if (!isTrustedOrigin(req)) {
    return NextResponse.json(FORBIDDEN_BODY, { status: 403 })
  }

  try {
    const { fullName, email, phone, companyName, manpower, message, requestType, website, marketingConsent, form, preferredDate, preferredSlot } =
      await req.json()
    // DPDP: marketing consent is ONLY ever true when the visitor ticked the
    // separate, unticked-by-default box. Anything other than literal `true` is "no".
    const marketingOptIn = marketingConsent === true

    // Honeypot — see how-did-you-hear-form.tsx / brochure-download-form.tsx
    // comment for the same field. Silently "succeed" so a bot can't tell.
    if (typeof website === "string" && website.trim().length > 0) {
      return NextResponse.json({ success: true })
    }

    if (
      typeof fullName !== "string" || fullName.trim().length === 0 ||
      typeof email !== "string" || !EMAIL_RE.test(email.trim())
    ) {
      return NextResponse.json({ success: false, error: "Missing or invalid fields" }, { status: 400 })
    }

    // companyName is required-in-practice for the homepage/Contact page
    // forms (both always send one) but the new blog CTA form
    // (blog-cta-form.tsx, 2026-09-23) has no company field at all, so this
    // is optional here rather than gated behind a caller flag — every
    // existing caller still always sends a non-empty value, so this is
    // purely additive, not a loosening of validation for them.
    const safeCompanyName = typeof companyName === "string" && companyName.trim() ? companyName.trim() : "(not provided)"
    const safePhone = typeof phone === "string" ? phone.trim() : ""

    // Christmas free-trial registration (promo bar modal, xmas-trial-modal.tsx):
    // name + email + phone only, and the phone is required there.
    const isTrialOffer = form === "xmas-trial"
    if (isTrialOffer && !isPlausiblePhone(safePhone)) {
      return NextResponse.json({ success: false, error: "Please enter a valid phone number." }, { status: 400 })
    }

    // Optional preferred demo slot (src/lib/demo-slots.ts). Validated here, not
    // trusted from the client: must be both fields or neither, a real IST slot
    // in the bookable window. Ignored for non-demo request types. Anything that
    // fails is a 400 with a user-safe message (the form shows it) — never a
    // silent drop, so the visitor does not think a time was booked.
    const rawDate = typeof preferredDate === "string" ? preferredDate.trim() : ""
    const rawSlot = typeof preferredSlot === "string" ? preferredSlot.trim() : ""
    let slot: { date: string; time: string; label: string } | null = null
    if (requestTypeAllowsSlot(requestType) && (rawDate || rawSlot)) {
      if (!isBookableSlot(rawDate, rawSlot, new Date())) {
        console.warn("[INVALID_INPUT] contact: preferred slot rejected")
        return NextResponse.json(
          { success: false, error: "That time slot is no longer available. Please pick another." },
          { status: 400 },
        )
      }
      slot = { date: rawDate, time: rawSlot, label: formatSlotLabel(rawDate, rawSlot) }
    }

    // Proof of notice / consent (DPDP). Never blocks the enquiry; see dpdp-log.ts.
    await logLeadConsent(req, {
      email,
      fullName,
      form: isLeadForm(form) ? form : "contact-page",
      marketingOptIn,
    })

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    })

    // Calendar artefacts for the team's inbox: an .ics (Gmail/Outlook show an
    // "Add to calendar" card) plus a plain link in the body. Tentative, no
    // attendees — nothing is ever sent to the visitor from here.
    const now = new Date()
    const requestId = `${now.getTime().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
    const ics = slot
      ? buildDemoIcs({
          date: slot.date,
          time: slot.time,
          fullName: String(fullName).trim(),
          companyName: safeCompanyName,
          email: email.trim(),
          phone: typeof phone === "string" ? phone.trim() : "",
          requestType,
          uid: requestId,
          now,
        })
      : null
    const calLink = slot
      ? googleCalendarUrl(slot.date, slot.time, `Firmity demo (proposed) - ${String(fullName).trim()}`)
      : null

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      replyTo: email,
      to: process.env.CONTACT_NOTIFICATION_RECIPIENTS || process.env.RECEIVER_EMAIL,
      subject: `New ${requestType} Request from ${fullName}${slot ? ` - wants ${slot.label}` : ""}`,
      ...(ics ? { icalEvent: { method: "PUBLISH", content: ics } } : {}),
      text: `
New contact request received:

Name: ${fullName}
Email: ${email}
Phone: ${safePhone || "(not provided)"}
Company: ${safeCompanyName}
Team Size: ${typeof manpower === "string" && manpower ? manpower : "(not provided)"}
Request Type: ${requestType}${isTrialOffer ? "\nOffer: Christmas 90-day free trial, Firmity Visitor & Complaints Management" : ""}
Preferred slot: ${slot ? `${slot.label} (proposed by the visitor, confirm with them)` : "Not specified"}${calLink ? `\nAdd to Google Calendar: ${calLink}` : ""}
Marketing consent: ${marketingOptIn ? "YES (ticked the optional box)" : "No"}
Message: ${typeof message === "string" && message.trim() ? message : "(none)"}
      `,
    })

    // Thank-you email to the visitor (src/lib/contact-ack-email.ts). Runs AFTER
    // the team notification and can never fail the request: the enquiry is
    // already safely delivered, so a bounce or SMTP hiccup here is only logged.
    const ackTo = email.trim()
    const byEmail = ackByEmailLimited(ackTo.toLowerCase())
    const byIp = ackByIpLimited(clientIp(req))
    const ackTransport = createAckTransport()
    if (!ackTransport) {
      console.warn("[CONFIG] contact ack skipped: ACK_SMTP_USER / ACK_SMTP_PASS not set")
    } else if (!ACK_SAFE_EMAIL_RE.test(ackTo)) {
      console.warn("[INVALID_INPUT] contact ack skipped: unsafe recipient format")
    } else if (byEmail || byIp) {
      console.warn("[RATE_LIMIT] contact ack skipped")
    } else {
      try {
        const ack = buildContactAck({
          fullName: String(fullName),
          companyName: safeCompanyName,
          requestType: typeof requestType === "string" ? requestType : "",
          hasPhone: typeof phone === "string" && phone.trim().length > 0,
          slotLabel: slot ? slot.label : null,
        })
        await ackTransport.sendMail({
          from: `"Firmity" <${ACK_FROM_EMAIL}>`,
          replyTo: ACK_FROM_EMAIL,
          to: ackTo,
          subject: ack.subject,
          text: ack.text,
          html: ack.html,
        })
      } catch (ackErr) {
        console.error("[MAIL_ERR] contact ack failed:", (ackErr as Error).message)
      }
    }

    if (process.env.GOOGLE_SHEET_WEBHOOK_URLS) {
      await fetch(process.env.GOOGLE_SHEET_WEBHOOK_URLS, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          companyName: safeCompanyName,
          manpower,
          message,
          requestType,
          preferredSlot: slot ? slot.label : "",
          marketingConsent: marketingOptIn,
          timestamp: new Date().toISOString(),
        }),
      })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    const err = error as Error
    console.error("Contact request error:", err)
    return NextResponse.json({ success: false, error: err.message }, { status: 500 })
  }
}
