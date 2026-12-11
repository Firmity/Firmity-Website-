import { NextResponse } from "next/server"
import nodemailer from "nodemailer"
import { isTrustedOrigin, FORBIDDEN_BODY } from "@/src/lib/request-guard"
import { clientIp, makeRateLimiter, readJsonBody } from "@/src/lib/public-route"
import { hashIp } from "@/src/lib/cookie-consent-store"

// Backend for the "How did you hear about Firmity?" widget (homepage section +
// post-contact-form/post-overview-form/post-brochure-download re-asks — see
// how-did-you-hear-form.tsx for the full list of call sites). Mirrors
// /api/contact's transporter setup exactly: same EMAIL_USER/EMAIL_PASS gmail
// account, same RECEIVER_EMAIL inbox (firmity9@gmail.com today), so there's
// one place to change delivery config for both forms.
//
// Hardening (2026-12): body-size cap + per-IP rate limit (it sends an email per call, so it
// could be flooded), and a generic error instead of echoing err.message to the browser.
// Response shape is unchanged: { success: boolean, error?: string }.

export const runtime = "nodejs"

// Keep in sync with HowDidYouHearFormProps["source"] in how-did-you-hear-form.tsx.
// Unrecognized values (shouldn't happen from our own call sites, but this is a
// public route) fall back to "Homepage" rather than throwing.
const SOURCE_LABELS: Record<string, string> = {
  homepage: "Homepage",
  "contact-form": "Post-Contact-Form",
  "overview-form": "Post-Homepage-Contact-Form",
  "brochure-form": "Post-Brochure-Download",
}

const MAX_ANSWER_LEN = 200
const MAX_DETAIL_LEN = 1000

// 20 / 10 min per IP: one visitor submits this once or twice; an office behind one NAT still fits.
const limited = makeRateLimiter(10 * 60 * 1000, 20)

export async function POST(req: Request) {
  // Bot guard — see src/lib/request-guard.ts.
  if (!isTrustedOrigin(req)) {
    return NextResponse.json(FORBIDDEN_BODY, { status: 403 })
  }

  const body = await readJsonBody(req, 4096)
  if (!body.ok) {
    return NextResponse.json({ success: false, error: body.error }, { status: body.status })
  }
  const { source, howHeard, detail } = body.value as {
    source?: unknown
    howHeard?: unknown
    detail?: unknown
  }

  if (typeof howHeard !== "string" || howHeard.trim().length === 0) {
    return NextResponse.json({ success: false, error: "Missing answer" }, { status: 400 })
  }
  if (howHeard.length > MAX_ANSWER_LEN || (typeof detail === "string" && detail.length > MAX_DETAIL_LEN)) {
    return NextResponse.json({ success: false, error: "Answer is too long" }, { status: 400 })
  }
  if (howHeard === "Other (please specify)" && (typeof detail !== "string" || detail.trim().length === 0)) {
    return NextResponse.json({ success: false, error: "Missing detail for 'Other'" }, { status: 400 })
  }

  const ipKey = hashIp(clientIp(req)) ?? clientIp(req)
  if (limited(ipKey)) {
    return NextResponse.json({ success: false, error: "Too many requests. Please try again later." }, { status: 429 })
  }

  const sourceLabel = SOURCE_LABELS[typeof source === "string" ? source : ""] ?? "Homepage"
  const detailText = typeof detail === "string" ? detail.trim() : ""

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    })

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.RECEIVER_EMAIL,
      subject: `How did you hear about Firmity? (${sourceLabel})`,
      text: `
Source: ${sourceLabel}
Answer: ${howHeard}${detailText ? `\nDetails: ${detailText}` : ""}
Submitted: ${new Date().toISOString()}
      `,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    // Full detail stays in the server log; the browser only gets a generic message.
    console.error("[HOW_HEARD_SEND_FAILED]", (error as Error).message)
    return NextResponse.json(
      { success: false, error: "We could not record your answer right now. Please try again later." },
      { status: 500 },
    )
  }
}
