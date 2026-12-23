// ─── "Thanks for contacting Firmity" acknowledgement email ────────────────────
// Sent to the visitor right after /api/contact has notified the team. Pure
// builder: takes already-validated values, returns { subject, html, text }.
// No I/O, no env access, so it can be unit-tested and previewed offline.
//
// Content rules (do not loosen without checking the site):
//   * Every factual claim here already appears on /contact: reply within 24
//     hours, 30-minute personalised demo, Q&A with facility experts, phone
//     +91-92173 40884, Mon–Sat 9am–6pm IST. Sent from / replies to demo@firmity.in.
//   * Transactional only. No promotional content, so it needs no marketing
//     consent (DPDP): it confirms the visitor's own request.
//   * A proposed slot is NEVER described as booked. It is a request we confirm.
//   * Every interpolated value is HTML-escaped; the visitor controls all of them.

import { DPO_EMAIL } from "./dpdp-constants"

const SITE = "https://www.firmity.in"
const LOGO_URL = `${SITE}/firmity.png` // PNG, not the .webp: Outlook desktop can't render webp
const PHONE_DISPLAY = "+91-92173 40884"
const PHONE_TEL = "+919217340884"
/** Sender AND reply-to for this email. Never the shared notification Gmail account. */
export const ACK_FROM_EMAIL = "demo@firmity.in"
const BRAND = "#114dac"
const INK = "#1a202c"
const MUTED = "#5a6578"

export interface ContactAckInput {
  fullName: string
  companyName: string // "(not provided)" is treated as absent
  requestType: string // demo | trial | question | custom (anything else → generic)
  hasPhone: boolean
  /** Already-formatted proposed slot, e.g. "Mon, 14 Dec 2026, 3:00 PM IST", or null. */
  slotLabel: string | null
}

export interface ContactAckEmail {
  subject: string
  html: string
  text: string
}

const escapeHtml = (s: string): string =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;")

/** First word of the name, control chars stripped, capped. Falls back to "there". */
export function firstNameOf(fullName: string): string {
  const cleaned = fullName.replace(/[\u0000-\u001f\u007f]/g, " ").trim()
  const first = cleaned.split(/\s+/)[0] ?? ""
  return first.slice(0, 40) || "there"
}

interface Variant {
  what: string // "demo request"
  intro: string
  steps: string[]
}

function variantFor(input: ContactAckInput): Variant {
  switch (input.requestType) {
    case "demo":
      return {
        what: "demo request",
        intro: "Your demo request has reached our team, and one of us will reply within 24 hours.",
        steps: [
          input.slotLabel
            ? "We reply to confirm your time, or to suggest the closest one that works."
            : "We reply with a couple of times that suit you.",
          "A 30-minute demo, personalised to how your facility runs.",
          "Time for your questions with our facility experts.",
        ],
      }
    case "trial":
      return {
        what: "callback request",
        intro: "Your callback request has reached our team, and one of us will get back to you within 24 hours.",
        steps: [
          input.hasPhone
            ? "We call you on the number you shared."
            : "We write to you by email, since no phone number was shared.",
          "A short conversation about what you need to manage.",
          "If it looks like a fit, we set up a demo.",
        ],
      }
    case "free-trial":
      return {
        what: "free trial registration",
        intro:
          "You are signed up for the 90-day free trial of Firmity Visitor & Complaints Management. Your login credentials will be sent to this email address.",
        steps: [
          "We set up Firmity Visitor & Complaints Management for you.",
          "Your login credentials arrive at this email address.",
          "Your 90-day free trial begins.",
        ],
      }
    case "question":
      return {
        what: "question",
        intro: "Your question has reached our team, and one of us will reply within 24 hours.",
        steps: ["A person on our team reads your message.", "We reply with an answer, or with a question of our own if we need more detail."],
      }
    default:
      return {
        what: "enquiry",
        intro: "Your enquiry has reached our team, and one of us will reply within 24 hours.",
        steps: ["A person on our team reads your message.", "We reply with an answer, or point you to the right person."],
      }
  }
}

export function buildContactAck(input: ContactAckInput): ContactAckEmail {
  const first = firstNameOf(input.fullName)
  const v = variantFor(input)
  const company = input.companyName && input.companyName !== "(not provided)" ? input.companyName.slice(0, 120) : ""

  const subject = `Thank you for contacting Firmity, ${first.replace(/[\r\n]+/g, " ")}`
  const preheader = `We have your ${v.what}. Expect a reply within 24 hours.`

  const slotNote = input.slotLabel
    ? `You asked for ${input.slotLabel}. That time is not locked in yet. We confirm it when we reply.`
    : ""

  // ── plain-text alternative ──────────────────────────────────────────────
  const text = [
    `Hi ${first},`,
    "",
    `Thank you for contacting Firmity. ${v.intro}`,
    ...(slotNote ? ["", slotNote] : []),
    "",
    "What happens next",
    ...v.steps.map((s, i) => `${i + 1}. ${s}`),
    "",
    `Need us sooner? Call ${PHONE_DISPLAY} (Mon-Sat, 9am-6pm IST), or just reply to this email.`,
    "",
    "Team Firmity",
    "UFIRM Technologies (P) Limited",
    SITE,
    "",
    "---",
    `You are receiving this one-time confirmation because this address was used on the contact form at firmity.in. It is not a marketing email. If that was not you, ignore it or write to ${DPO_EMAIL}. Privacy policy: ${SITE}/privacy-policy`,
  ].join("\n")

  // ── HTML ────────────────────────────────────────────────────────────────
  const stepRows = v.steps
    .map(
      (s, i) => `
              <tr>
                <td width="34" valign="top" style="padding:0 0 14px 0;">
                  <div style="width:24px;height:24px;line-height:24px;border-radius:12px;background:#e8effb;color:${BRAND};font:600 12px/24px Arial,Helvetica,sans-serif;text-align:center;">${i + 1}</div>
                </td>
                <td valign="top" style="padding:2px 0 14px 0;font:400 15px/1.55 Arial,Helvetica,sans-serif;color:${INK};">${escapeHtml(s)}</td>
              </tr>`,
    )
    .join("")

  const detailRow = (label: string, value: string): string => `
              <tr>
                <td style="padding:6px 0;font:600 11px/1.4 Arial,Helvetica,sans-serif;letter-spacing:0.08em;text-transform:uppercase;color:${MUTED};width:135px;" valign="top">${label}</td>
                <td style="padding:6px 0;font:400 14px/1.5 Arial,Helvetica,sans-serif;color:${INK};" valign="top">${escapeHtml(value)}</td>
              </tr>`

  const details =
    detailRow("Request", v.what.charAt(0).toUpperCase() + v.what.slice(1)) +
    (company ? detailRow("Company", company) : "") +
    (input.slotLabel ? detailRow("Preferred time", `${input.slotLabel} (to be confirmed)`) : "")

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background:#eef1f6;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${escapeHtml(preheader)}&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#eef1f6;">
  <tr>
    <td align="center" style="padding:28px 12px;">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:#ffffff;border-top:4px solid ${BRAND};border-radius:6px;">
        <tr>
          <td style="padding:30px 36px 8px 36px;">
            <a href="${SITE}" style="text-decoration:none;"><img src="${LOGO_URL}" width="140" alt="Firmity" style="display:block;width:140px;height:auto;border:0;"></a>
          </td>
        </tr>
        <tr>
          <td style="padding:22px 36px 0 36px;">
            <h1 style="margin:0;font:400 26px/1.25 Georgia,'Times New Roman',serif;color:${INK};">Thank you for contacting Firmity, ${escapeHtml(first)}.</h1>
          </td>
        </tr>
        <tr>
          <td style="padding:16px 36px 0 36px;font:400 15px/1.65 Arial,Helvetica,sans-serif;color:${INK};">
            <p style="margin:0 0 14px 0;">${escapeHtml(v.intro)}</p>
            ${slotNote ? `<p style="margin:0 0 14px 0;">${escapeHtml(slotNote)}</p>` : ""}
          </td>
        </tr>
        <tr>
          <td style="padding:6px 36px 0 36px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f6f8fc;border-radius:6px;">
              <tr><td style="padding:14px 18px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${details}
                </table>
              </td></tr>
            </table>
          </td>
        </tr>
        <tr>
          <td style="padding:26px 36px 0 36px;">
            <div style="font:600 11px/1.4 Arial,Helvetica,sans-serif;letter-spacing:0.1em;text-transform:uppercase;color:${BRAND};margin:0 0 14px 0;">What happens next</div>
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${stepRows}
            </table>
          </td>
        </tr>
        <tr>
          <td style="padding:8px 36px 0 36px;font:400 15px/1.65 Arial,Helvetica,sans-serif;color:${INK};">
            <p style="margin:0;">Need us sooner? Call <a href="tel:${PHONE_TEL}" style="color:${BRAND};text-decoration:none;font-weight:600;">${PHONE_DISPLAY}</a> (Mon&ndash;Sat, 9am&ndash;6pm IST), or reply to this email and it will reach <a href="mailto:${ACK_FROM_EMAIL}" style="color:${BRAND};text-decoration:none;">${ACK_FROM_EMAIL}</a>.</p>
          </td>
        </tr>
        <tr>
          <td style="padding:24px 36px 30px 36px;font:400 15px/1.55 Arial,Helvetica,sans-serif;color:${INK};">
            Team Firmity<br>
            <span style="color:${MUTED};font-size:13px;">UFIRM Technologies (P) Limited</span>
          </td>
        </tr>
        <tr>
          <td style="padding:18px 36px 24px 36px;border-top:1px solid #e6eaf1;font:400 12px/1.6 Arial,Helvetica,sans-serif;color:${MUTED};">
            You are receiving this one-time confirmation because this address was used on the contact form at firmity.in. It is not a marketing email. If that was not you, you can ignore it, or write to <a href="mailto:${DPO_EMAIL}" style="color:${MUTED};">${DPO_EMAIL}</a>. <a href="${SITE}/privacy-policy" style="color:${MUTED};">Privacy policy</a>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>`

  return { subject, html, text }
}
