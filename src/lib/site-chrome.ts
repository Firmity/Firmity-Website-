// Single source of truth for the sticky site header's geometry.
//
// The header (navigation.tsx) is the nav row plus, while a campaign runs, the
// promo bar directly under it. Everything that must sit BELOW the header reads
// HEADER_HEIGHT from here: the hide-on-scroll offset, the breadcrumb bar's
// resting `top`, the mobile menu overlay. globals.css cannot import TS, so its
// `scroll-padding-top` is kept in sync by hand (comment there points here).
//
// To end a campaign: set PROMO_BAR.enabled = false, and set globals.css
// scroll-padding-top back to 64px. Nothing else needs to change.

export const NAV_HEIGHT = 64

export const PROMO_BAR = {
  enabled: true,
  /** Fixed height (px) at every breakpoint, so offsets never depend on layout. */
  height: 48,
  /** Where a click goes: the /contact form (id="contact-form" on that page). */
  href: "/contact#contact-form",
} as const

/** Full sticky header height: nav row + promo bar (when enabled). */
export const HEADER_HEIGHT = NAV_HEIGHT + (PROMO_BAR.enabled ? PROMO_BAR.height : 0)
