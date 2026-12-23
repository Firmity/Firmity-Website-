"use client"

// ─── Seasonal snowfall over the homepage hero ─────────────────────────────────
// A light, slow snowfall drawn on one <canvas> laid over the hero slideshow.
// Kept deliberately quiet so it reads as a seasonal touch, not decoration:
//   * few flakes (scaled to the hero's area, capped), small and soft
//   * white flakes with a soft blue-grey halo, so they read on BOTH the white
//     text panel (the halo shows) and the photo panel (the white shows); about
//     one in eight is a small six-armed crystal so it reads as snow, not dust
//   * pointer-events: none, so it never blocks a click, tap, swipe or text select
//
// Self-limiting, so nobody has to remember to remove it:
//   * renders only between SEASON.start and SEASON.end (visitor's local date);
//     the check runs after mount, so server and client HTML never disagree
//   * renders nothing for visitors with "reduce motion" switched on
//   * stops drawing when the hero is off-screen or the tab is hidden (no CPU or
//     battery cost while someone reads the rest of the page)
//
// Mount inside a `relative` container; it fills that container (absolute inset-0).

import { useEffect, useRef, useState } from "react"

/** Inclusive window, month is 1-12. Wraps across the new year. */
const SEASON = { start: { month: 12, day: 1 }, end: { month: 1, day: 6 } } as const

const MAX_FLAKES = 80
/** One flake per this many CSS px² of hero area (desktop ~60, phone ~22). */
const AREA_PER_FLAKE = 14000
/** Share of flakes drawn as six-armed crystals instead of soft dots. */
const CRYSTAL_SHARE = 0.12

interface Flake {
  x: number
  y: number
  r: number // radius, CSS px
  vy: number // fall speed, CSS px per second
  drift: number // sideways sway amplitude, CSS px
  phase: number
  alpha: number
  crystal: boolean
  spin: number // crystal rotation, radians
  spinV: number // radians per second
}

/** Pure: is `d` inside the seasonal window? Exported for tests. */
export function isInSeason(d: Date): boolean {
  const md = (d.getMonth() + 1) * 100 + d.getDate()
  const start = SEASON.start.month * 100 + SEASON.start.day
  const end = SEASON.end.month * 100 + SEASON.end.day
  return start <= end ? md >= start && md <= end : md >= start || md <= end
}

function makeFlake(w: number, h: number, anywhere: boolean): Flake {
  const crystal = Math.random() < CRYSTAL_SHARE
  const r = crystal ? 4 + Math.random() * 3 : 1.4 + Math.random() * 2.2
  return {
    x: Math.random() * w,
    y: anywhere ? Math.random() * h : -r * 2,
    r,
    vy: 14 + r * 9 + Math.random() * 10, // bigger flakes fall a little faster
    drift: 6 + Math.random() * 14,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.65 + Math.random() * 0.35,
    crystal,
    spin: Math.random() * Math.PI,
    spinV: (Math.random() - 0.5) * 0.8,
  }
}

/** Six arms with two short barbs each, centred on the current origin. */
function drawCrystal(ctx: CanvasRenderingContext2D, r: number) {
  ctx.beginPath()
  for (let i = 0; i < 6; i++) {
    ctx.rotate(Math.PI / 3)
    ctx.moveTo(0, 0)
    ctx.lineTo(0, -r)
    ctx.moveTo(0, -r * 0.55)
    ctx.lineTo(r * 0.28, -r * 0.78)
    ctx.moveTo(0, -r * 0.55)
    ctx.lineTo(-r * 0.28, -r * 0.78)
  }
  ctx.stroke()
}

export function SeasonalSnow() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [enabled, setEnabled] = useState(false)

  // Decide once, on the client: in season and motion allowed.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    setEnabled(isInSeason(new Date()) && !reduce)
  }, [])

  useEffect(() => {
    if (!enabled) return
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return

    let flakes: Flake[] = []
    let w = 0
    let h = 0
    let raf = 0
    let last = 0
    let onScreen = true

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = rect.width
      h = rect.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const target = Math.min(MAX_FLAKES, Math.round((w * h) / AREA_PER_FLAKE))
      if (flakes.length > target) flakes = flakes.slice(0, target)
      while (flakes.length < target) flakes.push(makeFlake(w, h, true))
    }

    const draw = (t: number) => {
      raf = 0
      if (!onScreen || document.hidden) {
        last = 0
        return
      }
      // Clamp dt so a long pause (tab switch) doesn't teleport every flake.
      const dt = last ? Math.min((t - last) / 1000, 0.05) : 0
      last = t
      ctx.clearRect(0, 0, w, h)
      // Halo: what makes a white flake visible on the white text panel.
      ctx.shadowColor = "rgba(70, 105, 160, 0.6)"
      ctx.lineCap = "round"
      for (const f of flakes) {
        f.y += f.vy * dt
        f.phase += dt * 0.8
        f.spin += f.spinV * dt
        if (f.y - f.r > h) Object.assign(f, makeFlake(w, h, false))
        const x = f.x + Math.sin(f.phase) * f.drift
        if (f.crystal) {
          ctx.save()
          ctx.translate(x, f.y)
          ctx.rotate(f.spin)
          ctx.shadowBlur = 3
          ctx.strokeStyle = `rgba(255,255,255,${f.alpha})`
          ctx.lineWidth = 1.1
          drawCrystal(ctx, f.r)
          ctx.restore()
        } else {
          ctx.shadowBlur = f.r * 2.2
          ctx.fillStyle = `rgba(255,255,255,${f.alpha})`
          ctx.beginPath()
          ctx.arc(x, f.y, f.r, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      raf = requestAnimationFrame(draw)
    }

    const start = () => {
      if (!raf && onScreen && !document.hidden) raf = requestAnimationFrame(draw)
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      if (onScreen) start()
    })
    io.observe(canvas)
    const onVisibility = () => start()
    document.addEventListener("visibilitychange", onVisibility)
    start()

    return () => {
      if (raf) cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [enabled])

  if (!enabled) return null
  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 z-[15] h-full w-full"
    />
  )
}
