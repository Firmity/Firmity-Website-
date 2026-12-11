"use client"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { ClipboardList } from "lucide-react"
import {
  SURVEY_CLOSED_SESSION_KEY,
  SURVEY_OPEN_EVENT,
  SURVEY_STATE_EVENT,
} from "@/src/components/survey-popup"

// Mobile-only circular "Free AI Survey" button. Sits at the top of the floating column in
// marketing-widgets.tsx, above the QR widget and the WhatsApp button, and matches them: 48px
// circle, opacity-60 at rest, full opacity on hover/focus.
//
// Shown only when ALL of these hold:
//   - viewport < sm (the desktop sticky chip stays off, see SHOW_STICKY_THUMBNAIL in survey-popup.tsx)
//   - we are on "/" (SurveyPopup is mounted only by the homepage, so a click anywhere else
//     would have nothing to reopen)
//   - the visitor has closed the popup this session, and it is not currently open
// State comes from SurveyPopup's window events, with a sessionStorage read on mount so a
// refresh or a return to "/" shows the button straight away.
export function SurveyFab() {
  const pathname = usePathname() ?? "/"
  const [closed, setClosed] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SURVEY_CLOSED_SESSION_KEY)) setClosed(true)
    } catch {
      // Storage blocked (private mode): rely on the events below.
    }
    const onState = (e: Event) => {
      const detail = (e as CustomEvent<{ open?: boolean; closed?: boolean }>).detail
      if (!detail) return
      setOpen(Boolean(detail.open))
      setClosed(Boolean(detail.closed))
    }
    window.addEventListener(SURVEY_STATE_EVENT, onState)
    return () => window.removeEventListener(SURVEY_STATE_EVENT, onState)
  }, [])

  if (pathname !== "/" || !closed || open) return null

  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(SURVEY_OPEN_EVENT))}
      aria-label="Book a free AI facility survey"
      className="cursor-pointer relative flex h-12 w-12 items-center justify-center rounded-full bg-[#114dac] text-white shadow-[0_8px_32px_rgba(17,29,53,0.35)] opacity-60 transition-all duration-200 hover:scale-[1.06] hover:opacity-100 focus-visible:opacity-100 sm:hidden"
    >
      <ClipboardList size={20} aria-hidden="true" />
      {/* Same "live" dot the old desktop chip had */}
      <span className="absolute right-0.5 top-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#114dac] bg-emerald-400" aria-hidden="true">
        <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-75" />
      </span>
    </button>
  )
}
