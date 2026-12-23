"use client"

// ─── Preferred demo date/time picker ──────────────────────────────────────────
// Optional field shown on the contact + homepage forms when the visitor picks
// "Schedule a Demo" / "Request a Callback". The choice is a PROPOSAL: it is
// emailed to the team (with an .ics file) and confirmed with the visitor
// manually. Slot rules live in src/lib/demo-slots.ts and are re-validated
// server-side in /api/contact — this component is convenience, not security.
//
// The list of dates is computed in an effect (client only) so SSR markup never
// depends on the build/request time and hydration cannot mismatch.

import { useEffect, useState } from "react"

import {
  formatDateLabel,
  formatTimeLabel,
  listBookableDates,
  listSlotsForDate,
} from "@/src/lib/demo-slots"

interface DemoSlotPickerProps {
  date: string
  time: string
  onChange: (date: string, time: string) => void
  /** "page" = /contact styling, "compact" = homepage form styling. */
  variant?: "page" | "compact"
}

const STYLES = {
  page: {
    label: "flex items-center gap-1.5 text-[10.5px] font-semibold tracking-[0.08em] uppercase text-[#4a5568] mb-1.5",
    hint: "text-[11px] text-[#718096] mt-1.5",
    active: "bg-[#2b6cb0] border-[#2b6cb0] text-white",
    idle: "bg-white border-[#cbd5e0] text-[#4a5568] hover:border-[#2b6cb0] hover:text-[#2b6cb0]",
    select:
      "w-full px-3.5 py-2.5 rounded-xl border border-[#cbd5e0] bg-white text-[13px] text-[#1a202c] font-light focus:outline-none focus:border-[#2b6cb0] focus:ring-1 focus:ring-[#2b6cb0] transition-colors",
    chip: "px-3 py-2 rounded-[4px] text-[11.5px]",
  },
  compact: {
    label: "block text-[11px] font-semibold tracking-[0.04em] text-[#114dac] mb-1",
    hint: "text-[10.5px] text-[#4a5568] mt-1",
    active: "bg-[#114dac] border-[#114dac] text-white",
    idle: "bg-white border-[#cbd5e0] text-[#114dac] hover:border-[#114dac]",
    select:
      "w-full px-3.5 py-2 rounded-[4px] text-base sm:text-[13px] border border-[#cbd5e0] bg-white text-[#114dac] font-light focus:outline-none focus:border-[#2b6cb0] focus:ring-1 focus:ring-[#2b6cb0] transition-colors",
    chip: "px-2.5 py-1.5 rounded-[4px] text-[11px]",
  },
} as const

export default function DemoSlotPicker({ date, time, onChange, variant = "page" }: DemoSlotPickerProps) {
  const s = STYLES[variant]
  const [dates, setDates] = useState<string[]>([])
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    const n = new Date()
    setNow(n)
    setDates(listBookableDates(n))
  }, [])

  // Not mounted yet, or nothing bookable (e.g. far-future clock skew): render
  // nothing — the field is optional, so the form still works.
  if (!now || dates.length === 0) return null

  const slots = date ? listSlotsForDate(date, now) : []

  const handleDate = (next: string) => {
    // Keep the chosen time only if it is still offered on the new date.
    const keep = next && listSlotsForDate(next, now).includes(time) ? time : ""
    onChange(next, keep)
  }

  return (
    <div>
      <label htmlFor="demo-slot-date" className={s.label}>
        Preferred time (optional · IST)
      </label>
      <select
        id="demo-slot-date"
        value={date}
        onChange={(e) => handleDate(e.target.value)}
        className={s.select}
      >
        <option value="">No preference. We will suggest a time</option>
        {dates.map((d) => (
          <option key={d} value={d}>
            {formatDateLabel(d)}
          </option>
        ))}
      </select>

      {date && (
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 mt-2" role="group" aria-label="Preferred time slot">
          {slots.map((t) => {
            const active = time === t
            return (
              <button
                key={t}
                type="button"
                aria-pressed={active}
                onClick={() => onChange(date, active ? "" : t)}
                className={`cursor-pointer font-medium border transition-all duration-200 ${s.chip} ${active ? s.active : s.idle}`}
              >
                {formatTimeLabel(t)}
              </button>
            )
          })}
        </div>
      )}

      <p className={s.hint}>
        {date && !time
          ? "Pick a time, or clear the date for no preference."
          : "Mon–Sat. We confirm your slot by email or phone within 24 hours."}
      </p>
    </div>
  )
}
