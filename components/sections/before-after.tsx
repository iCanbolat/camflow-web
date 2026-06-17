"use client"

import { useRef } from "react"
import { ChevronsLeftRight } from "lucide-react"

import { SectionHeading } from "@/components/shared/section-heading"
import { gsap, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

function RoomScene({ variant }: { variant: "before" | "after" }) {
  const before = variant === "before"
  return (
    <div className="absolute inset-0">
      {/* back wall */}
      <div
        className={cn(
          "absolute inset-x-0 top-0 h-[68%]",
          before
            ? "bg-linear-to-b from-stone-400 to-stone-300"
            : "bg-linear-to-b from-amber-50 to-orange-100"
        )}
      />
      {/* floor */}
      <div
        className={cn(
          "absolute inset-x-0 bottom-0 h-[32%]",
          before ? "bg-stone-500" : "bg-amber-200"
        )}
      >
        {!before && (
          <>
            <div className="absolute top-1/4 h-px w-full bg-amber-300/70" />
            <div className="absolute top-2/4 h-px w-full bg-amber-300/70" />
            <div className="absolute top-3/4 h-px w-full bg-amber-300/70" />
          </>
        )}
      </div>
      {/* window */}
      <div
        className={cn(
          "absolute top-[12%] left-[10%] h-[38%] w-[24%] border-8",
          before ? "border-stone-500 bg-stone-200" : "border-white bg-sky-200"
        )}
      >
        <div
          className={cn(
            "absolute top-0 left-1/2 h-full w-1 -translate-x-1/2",
            before ? "bg-stone-500" : "bg-white"
          )}
        />
        <div
          className={cn(
            "absolute top-1/2 left-0 h-1 w-full -translate-y-1/2",
            before ? "bg-stone-500" : "bg-white"
          )}
        />
      </div>

      {before ? (
        <>
          {/* exposed studs */}
          <div className="absolute top-[8%] right-[12%] h-[58%] w-3 bg-amber-900/30" />
          <div className="absolute top-[8%] right-[22%] h-[58%] w-3 bg-amber-900/30" />
          <div className="absolute top-[8%] right-[32%] h-[58%] w-3 bg-amber-900/30" />
          {/* wall cracks */}
          <div className="absolute top-[28%] left-[44%] h-16 w-0.5 rotate-12 bg-stone-600/50" />
          <div className="absolute top-[40%] left-[47%] h-10 w-0.5 -rotate-12 bg-stone-600/40" />
          {/* debris pile */}
          <div className="absolute bottom-[18%] left-[38%] h-8 w-24 rounded-t-full bg-stone-600/60" />
          <div className="absolute bottom-[16%] left-[48%] h-5 w-16 rounded-t-full bg-stone-700/50" />
        </>
      ) : (
        <>
          {/* framed art */}
          <div className="absolute top-[16%] right-[18%] h-[22%] w-[14%] border-4 border-white bg-linear-to-br from-brand/60 to-brand-amber/60 shadow-md" />
          {/* pendant light */}
          <div className="absolute top-0 left-[58%] h-[10%] w-0.5 bg-stone-400" />
          <div className="absolute top-[10%] left-[58%] size-6 -translate-x-1/2 rounded-b-full bg-brand-amber shadow-[0_8px_24px_rgba(247,179,43,0.5)]" />
          {/* sofa */}
          <div className="absolute right-[10%] bottom-[20%] h-[16%] w-[30%] rounded-xl bg-teal-700/80" />
          <div className="absolute right-[12%] bottom-[30%] h-[10%] w-[26%] rounded-t-xl bg-teal-800/80" />
          {/* plant */}
          <div className="absolute bottom-[26%] left-[6%] size-10 rounded-full bg-emerald-600/70" />
          <div className="absolute bottom-[18%] left-[8%] h-[10%] w-5 rounded-b-md bg-orange-900/70" />
        </>
      )}
    </div>
  )
}

const MIN = 6
const MAX = 94

export function BeforeAfter() {
  const container = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLDivElement>(null)
  const handle = useRef<HTMLDivElement>(null)
  const intro = useRef<gsap.core.Timeline | null>(null)
  const dragging = useRef(false)

  const setPos = (pct: number) => {
    const clamped = Math.min(MAX, Math.max(MIN, pct))
    canvas.current?.style.setProperty("--pos", `${clamped}%`)
    handle.current?.setAttribute("aria-valuenow", `${Math.round(clamped)}`)
  }

  const getPos = () =>
    parseFloat(canvas.current?.style.getPropertyValue("--pos") ?? "50")

  const killIntro = () => {
    intro.current?.scrollTrigger?.kill()
    intro.current?.kill()
    intro.current = null
  }

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // one-shot demo sweep teaching the drag interaction
        const proxy = { v: 50 }
        const apply = () => setPos(proxy.v)
        intro.current = gsap
          .timeline({
            defaults: { ease: "power2.inOut" },
            scrollTrigger: {
              trigger: canvas.current,
              start: "top 70%",
              once: true,
            },
          })
          .to(proxy, { v: 78, duration: 0.9, onUpdate: apply })
          .to(proxy, { v: 24, duration: 1.1, onUpdate: apply })
          .to(proxy, { v: 50, duration: 0.8, onUpdate: apply })
      })
    },
    { scope: container }
  )

  const posFromPointer = (e: React.PointerEvent) => {
    const rect = canvas.current!.getBoundingClientRect()
    return ((e.clientX - rect.left) / rect.width) * 100
  }

  return (
    <section id="before-after" className="py-24">
      <div ref={container} className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Before / After"
          title="Show the transformation"
          subtitle="CamFlow builds side-by-side, stacked, and slider comparisons your clients instantly understand — exported at 2048px with the badges baked in."
        />

        <div
          ref={canvas}
          className="relative mt-12 aspect-16/10 cursor-ew-resize touch-pan-y overflow-hidden rounded-3xl shadow-2xl ring-1 ring-black/10 select-none"
          style={{ "--pos": "50%" } as React.CSSProperties}
          onPointerDown={(e) => {
            killIntro()
            dragging.current = true
            e.currentTarget.setPointerCapture(e.pointerId)
            setPos(posFromPointer(e))
          }}
          onPointerMove={(e) => {
            if (dragging.current) setPos(posFromPointer(e))
          }}
          onPointerUp={() => {
            dragging.current = false
          }}
          onPointerCancel={() => {
            dragging.current = false
          }}
        >
          {/* after (base layer) */}
          <RoomScene variant="after" />
          {/* before (clipped to the left of the divider) */}
          <div
            className="absolute inset-0"
            style={{ clipPath: "inset(0 calc(100% - var(--pos)) 0 0)" }}
          >
            <RoomScene variant="before" />
          </div>

          {/* badges */}
          <span className="absolute top-4 left-4 rounded-full bg-black/60 px-3 py-1 text-xs font-bold tracking-wider text-white backdrop-blur-sm">
            BEFORE
          </span>
          <span className="absolute top-4 right-4 rounded-full bg-brand px-3 py-1 text-xs font-bold tracking-wider text-white">
            AFTER
          </span>

          {/* divider + handle */}
          <div
            className="absolute top-0 bottom-0 z-10 w-1 -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(0,0,0,0.35)]"
            style={{ left: "var(--pos)" }}
          />
          <div
            ref={handle}
            role="slider"
            aria-label="Before and after comparison"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={50}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                e.preventDefault()
                killIntro()
                setPos(getPos() + (e.key === "ArrowLeft" ? -4 : 4))
              }
            }}
            className="absolute top-1/2 z-10 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand text-white shadow-lg ring-4 ring-white/90 outline-none focus-visible:ring-brand-amber"
            style={{ left: "var(--pos)" }}
          >
            <ChevronsLeftRight className="size-5" />
          </div>
        </div>

        <p className="mt-5 text-center text-sm text-muted-foreground">
          Go ahead, drag the handle — this is the same comparison your clients
          get.
        </p>
      </div>
    </section>
  )
}
