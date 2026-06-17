"use client"

import { useRef } from "react"

import { gsap, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

type Orb = {
  /** size + placement, applied to the parallax wrapper */
  position: string
  /** color of the blurred blob, applied to the drifting inner element */
  color: string
  /** parallax depth — bigger reacts more to the pointer */
  depth: number
}

// Soft, low-opacity color blobs tuned for a light background.
const orbs: Orb[] = [
  { position: "top-[-12%] left-[-8%] size-[36rem]", color: "bg-brand/25", depth: 28 },
  { position: "top-[6%] right-[-12%] size-[32rem]", color: "bg-brand-amber/25", depth: 44 },
  { position: "top-[40%] left-[16%] size-[40rem]", color: "bg-tier-pro/15", depth: 18 },
  { position: "bottom-[-10%] right-[4%] size-[34rem]", color: "bg-tier-premium/15", depth: 36 },
  { position: "bottom-[10%] left-[-10%] size-[30rem]", color: "bg-brand/15", depth: 24 },
]

export function AmbientGlow() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // slow, endless drift — each orb on its own rhythm
        const inners = gsap.utils.toArray<HTMLElement>(".orb-inner", root.current)
        inners.forEach((inner, i) => {
          // translate only (no scale) — scaling a blurred layer forces a
          // per-frame re-rasterization that tanks FPS during scroll-pinned
          // sections; pure transform stays GPU-composited.
          gsap.to(inner, {
            xPercent: gsap.utils.random(-14, 14),
            yPercent: gsap.utils.random(-14, 14),
            duration: gsap.utils.random(9, 14),
            delay: i * 0.4,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          })
        })

        // pointer parallax on the outer wrappers (separate transform from drift)
        const wrappers = gsap.utils.toArray<HTMLElement>(".orb", root.current)
        const movers = wrappers.map((w) => ({
          x: gsap.quickTo(w, "x", { duration: 1.1, ease: "power3.out" }),
          y: gsap.quickTo(w, "y", { duration: 1.1, ease: "power3.out" }),
          depth: Number(w.dataset.depth ?? 24),
        }))
        const onMove = (e: PointerEvent) => {
          const cx = e.clientX / window.innerWidth - 0.5
          const cy = e.clientY / window.innerHeight - 0.5
          movers.forEach((m) => {
            m.x(cx * m.depth)
            m.y(cy * m.depth)
          })
        }
        window.addEventListener("pointermove", onMove)
        return () => window.removeEventListener("pointermove", onMove)
      })
    },
    { scope: root }
  )

  return (
    <div
      ref={root}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* warm light base wash */}
      <div className="absolute inset-0 bg-linear-to-b from-amber-50/40 via-background to-background" />
      {orbs.map((orb, i) => (
        <div
          key={i}
          data-depth={orb.depth}
          className={cn("orb absolute will-change-transform", orb.position)}
        >
          <div
            className={cn(
              "orb-inner size-full rounded-full blur-3xl",
              orb.color
            )}
          />
        </div>
      ))}
      {/* faint grid for texture, faded toward the edges */}
      <div className="absolute inset-0 opacity-40 bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-size-[64px_64px] mask-[radial-gradient(ellipse_at_center,black,transparent_75%)]" />
    </div>
  )
}
