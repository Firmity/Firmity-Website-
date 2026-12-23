// ─── Demo slot booking (no third-party scheduler) ─────────────────────────────
// Single source of truth for the "preferred demo time" feature. Imported by
// BOTH the browser (slot picker) and the server (/api/contact validation +
// .ics generation), so what the visitor can pick is exactly what the server
// accepts. Pure functions only — no I/O, no Date.now() inside (callers pass
// `now`), so everything here is unit-testable and deterministic.
//
// Model: the visitor PROPOSES a slot; the team confirms it by email/phone.
// Nothing here reserves or blocks a slot — two visitors can propose the same
// time. That is deliberate (no calendar backend exists); the .ics the team
// receives is a tentative event, not a confirmed booking.
//
// All times are India Standard Time (UTC+05:30, no DST), matching the
// "Mon–Sat, 9am–6pm IST" support hours shown on /contact.

export const IST_OFFSET_MIN = 330
export const DEMO_DURATION_MIN = 30
/** Start times (IST, 24h). Skips 13:00 (lunch) and the last hour of the day. */
export const SLOT_TIMES = ["10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00"] as const
/** How far ahead a visitor may propose a slot. */
export const BOOKING_WINDOW_DAYS = 21
/** A slot must start at least this far in the future (gives the team time to react). */
export const MIN_LEAD_MINUTES = 180

/** Request types ("I want to" on the forms) that may carry a preferred slot. */
export const SLOT_REQUEST_TYPES = ["demo", "trial"] as const
export const requestTypeAllowsSlot = (requestType: unknown): boolean =>
  typeof requestType === "string" && (SLOT_REQUEST_TYPES as readonly string[]).includes(requestType)

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/
const TIME_RE = /^\d{2}:\d{2}$/
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const

const pad2 = (n: number): string => String(n).padStart(2, "0")

/** UTC instant for an IST wall-clock date+time, or null if the inputs are malformed / not a real date. */
export function slotToInstant(date: string, time: string): Date | null {
  if (!DATE_RE.test(date) || !TIME_RE.test(time)) return null
  const [y, mo, d] = date.split("-").map(Number)
  const [hh, mm] = time.split(":").map(Number)
  const ms = Date.UTC(y, mo - 1, d, hh, mm) - IST_OFFSET_MIN * 60_000
  const inst = new Date(ms)
  if (Number.isNaN(inst.getTime())) return null
  // Round-trip guard: rejects 2026-02-30, 25:00, etc. (Date.UTC silently rolls over).
  return istDateString(inst) === date && istTimeString(inst) === time ? inst : null
}

/** "YYYY-MM-DD" of an instant as seen on an IST wall clock. */
export function istDateString(inst: Date): string {
  const s = new Date(inst.getTime() + IST_OFFSET_MIN * 60_000)
  return `${s.getUTCFullYear()}-${pad2(s.getUTCMonth() + 1)}-${pad2(s.getUTCDate())}`
}

/** "HH:MM" of an instant as seen on an IST wall clock. */
export function istTimeString(inst: Date): string {
  const s = new Date(inst.getTime() + IST_OFFSET_MIN * 60_000)
  return `${pad2(s.getUTCHours())}:${pad2(s.getUTCMinutes())}`
}

/** 0 = Sunday … 6 = Saturday, on the IST calendar. */
function istWeekday(date: string): number {
  const [y, mo, d] = date.split("-").map(Number)
  return new Date(Date.UTC(y, mo - 1, d)).getUTCDay()
}

/** True when (date, time) is a slot the visitor is allowed to propose at `now`. */
export function isBookableSlot(date: string, time: string, now: Date): boolean {
  if (!(SLOT_TIMES as readonly string[]).includes(time)) return false
  const inst = slotToInstant(date, time)
  if (!inst) return false
  if (istWeekday(date) === 0) return false // Sunday — team is off
  const lead = inst.getTime() - now.getTime()
  if (lead < MIN_LEAD_MINUTES * 60_000) return false
  if (lead > BOOKING_WINDOW_DAYS * 24 * 3_600_000) return false
  return true
}

/** Bookable times on one date (empty when the day is closed or fully past). */
export function listSlotsForDate(date: string, now: Date): string[] {
  return SLOT_TIMES.filter((t) => isBookableSlot(date, t, now))
}

/** Dates (IST, ascending) that still have at least one bookable slot. */
export function listBookableDates(now: Date): string[] {
  const out: string[] = []
  for (let i = 0; i <= BOOKING_WINDOW_DAYS + 1; i++) {
    const date = istDateString(new Date(now.getTime() + i * 24 * 3_600_000))
    if (listSlotsForDate(date, now).length > 0 && !out.includes(date)) out.push(date)
  }
  return out
}

/** "Mon, 14 Dec 2026" */
export function formatDateLabel(date: string): string {
  const [y, mo, d] = date.split("-").map(Number)
  return `${DAYS[istWeekday(date)]}, ${d} ${MONTHS[mo - 1]} ${y}`
}

/** "3:00 PM" */
export function formatTimeLabel(time: string): string {
  const [hh, mm] = time.split(":").map(Number)
  const h12 = hh % 12 === 0 ? 12 : hh % 12
  return `${h12}:${pad2(mm)} ${hh < 12 ? "AM" : "PM"}`
}

/** "Mon, 14 Dec 2026, 3:00 PM IST" — locale-independent so SSR and client never disagree. */
export function formatSlotLabel(date: string, time: string): string {
  return `${formatDateLabel(date)}, ${formatTimeLabel(time)} IST`
}

// ─── .ics (RFC 5545) ──────────────────────────────────────────────────────────

const icsStamp = (d: Date): string =>
  `${d.getUTCFullYear()}${pad2(d.getUTCMonth() + 1)}${pad2(d.getUTCDate())}T` +
  `${pad2(d.getUTCHours())}${pad2(d.getUTCMinutes())}${pad2(d.getUTCSeconds())}Z`

/** Escape TEXT values per RFC 5545 §3.3.11 (also strips stray CR/LF so input can't inject properties). */
function icsEscape(s: string): string {
  return s
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r\n|\r|\n/g, "\\n")
}

/** Fold a content line at 75 octets (RFC 5545 §3.1); continuation lines start with one space. */
function icsFold(line: string): string {
  const enc = new TextEncoder()
  if (enc.encode(line).length <= 75) return line
  const parts: string[] = []
  let cur = ""
  let curBytes = 0
  // First line may hold 75 octets; continuation lines 74 (they carry a leading space).
  let limit = 75
  for (const ch of line) {
    const b = enc.encode(ch).length
    if (curBytes + b > limit) {
      parts.push(cur)
      cur = ch
      curBytes = b
      limit = 74
    } else {
      cur += ch
      curBytes += b
    }
  }
  if (cur) parts.push(cur)
  return parts.join("\r\n ")
}

export interface DemoIcsInput {
  date: string // YYYY-MM-DD, IST
  time: string // HH:MM, IST
  fullName: string
  companyName: string
  email: string
  phone: string
  requestType: string
  /** Stable per-submission id so re-imports update rather than duplicate. */
  uid: string
  now: Date
}

/** Tentative, attendee-less event for the TEAM's calendar. Returns null if the slot is malformed. */
export function buildDemoIcs(input: DemoIcsInput): string | null {
  const start = slotToInstant(input.date, input.time)
  if (!start) return null
  const end = new Date(start.getTime() + DEMO_DURATION_MIN * 60_000)
  const kind = input.requestType === "trial" ? "Callback" : "Demo"
  const desc = [
    "Proposed by the visitor via the Firmity website - confirm with them before treating as booked.",
    `Name: ${input.fullName}`,
    `Company: ${input.companyName}`,
    `Email: ${input.email}`,
    `Phone: ${input.phone || "(not provided)"}`,
  ].join("\n")

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Firmity//Website demo request//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${input.uid}@firmity.in`,
    `DTSTAMP:${icsStamp(input.now)}`,
    `DTSTART:${icsStamp(start)}`,
    `DTEND:${icsStamp(end)}`,
    `SUMMARY:${icsEscape(`Firmity ${kind} (proposed) - ${input.fullName}, ${input.companyName}`)}`,
    `DESCRIPTION:${icsEscape(desc)}`,
    "STATUS:TENTATIVE",
    "TRANSP:TRANSPARENT",
    "END:VEVENT",
    "END:VCALENDAR",
  ]
  return lines.map(icsFold).join("\r\n") + "\r\n"
}

/** One-click "add to Google Calendar" link for the plain-text email body. Carries no phone/email. */
export function googleCalendarUrl(date: string, time: string, title: string): string | null {
  const start = slotToInstant(date, time)
  if (!start) return null
  const end = new Date(start.getTime() + DEMO_DURATION_MIN * 60_000)
  const q = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${icsStamp(start)}/${icsStamp(end)}`,
  })
  // "/" in dates= is legal in a query string and the form Google documents; keep it unencoded.
  return `https://calendar.google.com/calendar/render?${q.toString().replace(/%2F/g, "/")}`
}
