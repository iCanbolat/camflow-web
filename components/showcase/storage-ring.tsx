"use client"

import { useRef } from "react"
import { Plus } from "lucide-react"

import { SectionHeading } from "@/components/shared/section-heading"
import { storageAddOns } from "@/lib/content"
import { gsap, useGSAP } from "@/lib/gsap"

const TOTAL_GB = 50
const USED_GB = 21
const FREE_GB = TOTAL_GB - USED_GB
const FRACTION = USED_GB / TOTAL_GB

const R = 92
const C = 2 * Math.PI * R
const FILLED_OFFSET = C * (1 - FRACTION)

export function StorageRing() {
  const root = useRef<HTMLDivElement>(null)
  const arc = useRef<SVGCircleElement>(null)
  const label = useRef<HTMLSpanElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // start empty, then fill + count down to free space as it scrolls in
        gsap.set(arc.current, { strokeDashoffset: C })
        const counter = { v: TOTAL_GB }
        gsap
          .timeline({
            scrollTrigger: { trigger: root.current, start: "top 80%", once: true },
          })
          .to(arc.current, {
            strokeDashoffset: FILLED_OFFSET,
            duration: 1.5,
            ease: "power2.out",
          })
          .to(
            counter,
            {
              v: FREE_GB,
              duration: 1.5,
              ease: "power2.out",
              onUpdate: () => {
                if (label.current)
                  label.current.textContent = `${Math.round(counter.v)} GB`
              },
            },
            0
          )
      })
    },
    { scope: root }
  )

  return (
    <section id="storage" className="py-24">
      <div ref={root} className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Cloud storage"
          eyebrowClassName="bg-tier-pro/10 text-tier-pro"
          title="Storage that scales with you"
          subtitle="Start with plenty of room, then add more whenever a season picks up — no migration, no drama."
        />

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-2">
          {/* the ring */}
          <div className="flex flex-col items-center">
            <div className="relative">
              <svg
                viewBox="0 0 220 220"
                className="size-56 -rotate-90"
                aria-hidden
              >
                <defs>
                  <linearGradient id="ring-grad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="var(--color-brand)" />
                    <stop offset="1" stopColor="var(--color-brand-amber)" />
                  </linearGradient>
                </defs>
                <circle
                  cx="110"
                  cy="110"
                  r={R}
                  fill="none"
                  stroke="var(--color-muted)"
                  strokeWidth="18"
                />
                <circle
                  ref={arc}
                  cx="110"
                  cy="110"
                  r={R}
                  fill="none"
                  stroke="url(#ring-grad)"
                  strokeWidth="18"
                  strokeLinecap="round"
                  strokeDasharray={C}
                  strokeDashoffset={FILLED_OFFSET}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span
                  ref={label}
                  className="text-4xl font-extrabold tracking-tight tabular-nums"
                >
                  {FREE_GB} GB
                </span>
                <span className="mt-1 text-sm text-muted-foreground">
                  free of {TOTAL_GB} GB
                </span>
              </div>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              Cloud storage powered by{" "}
              <span className="font-semibold text-foreground">Bunny.net</span>
            </p>
          </div>

          {/* add-ons */}
          <div>
            <p className="text-sm font-semibold text-muted-foreground">
              Need more? Stack on extra space.
            </p>
            <div className="mt-4 space-y-3">
              {storageAddOns.map((addon) => (
                <div
                  key={addon.id}
                  className="flex items-center gap-4 rounded-2xl border border-border bg-card/85 p-4 shadow-sm backdrop-blur-sm transition-colors hover:border-brand/50"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                    <Plus className="size-5" />
                  </span>
                  <div className="flex-1">
                    <p className="font-semibold">{addon.size}</p>
                    <p className="text-sm text-muted-foreground">
                      Cloud storage add-on
                    </p>
                  </div>
                  <p className="text-right">
                    <span className="text-lg font-bold">{addon.price}</span>
                    <span className="text-sm text-muted-foreground">
                      {addon.period}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
