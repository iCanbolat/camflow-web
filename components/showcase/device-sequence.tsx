"use client"

import { useRef } from "react"
import { Check } from "lucide-react"

import { PhoneFrame } from "@/components/mockups/phone-frame"
import { StepScreen } from "@/components/showcase/step-screen"
import { SectionHeading } from "@/components/shared/section-heading"
import { Badge } from "@/components/ui/badge"
import { sequenceSteps } from "@/lib/content"
import { gsap, useGSAP } from "@/lib/gsap"

function StepCopy({ index }: { index: number }) {
  const step = sequenceSteps[index]
  return (
    <>
      <div className="flex items-center gap-3">
        <Badge
          style={{
            backgroundColor:
              "color-mix(in oklch, " + step.accent + " 12%, transparent)",
            color: step.accent,
          }}
        >
          {step.eyebrow}
        </Badge>
        <span className="text-xs font-bold tabular-nums text-muted-foreground">
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(sequenceSteps.length).padStart(2, "0")}
        </span>
      </div>
      <h3 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
        {step.title}
      </h3>
      <p className="mt-3 max-w-md text-muted-foreground">{step.description}</p>
      <ul className="mt-5 space-y-2.5">
        {step.bullets.map((b) => (
          <li key={b} className="flex items-center gap-2.5 text-sm">
            <span
              className="flex size-5 shrink-0 items-center justify-center rounded-full"
              style={{
                backgroundColor:
                  "color-mix(in oklch, " + step.accent + " 14%, transparent)",
              }}
            >
              <Check className="size-3" style={{ color: step.accent }} />
            </span>
            {b}
          </li>
        ))}
      </ul>
    </>
  )
}

export function DeviceSequence() {
  const container = useRef<HTMLDivElement>(null)
  const phoneStage = useRef<HTMLDivElement>(null)
  const copyStage = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(
        "(prefers-reduced-motion: no-preference) and (min-width: 1024px)",
        () => {
          const screens = gsap.utils.toArray<HTMLElement>(
            ".seq-screen",
            phoneStage.current
          )
          const copies = gsap.utils.toArray<HTMLElement>(
            ".seq-copy",
            copyStage.current
          )
          const n = screens.length

          // first step visible, the rest stacked + hidden
          gsap.set(screens.slice(1), { autoAlpha: 0 })
          gsap.set(copies.slice(1), { autoAlpha: 0 })

          const tl = gsap.timeline({
            defaults: { ease: "power2.inOut" },
            scrollTrigger: {
              trigger: container.current,
              pin: true,
              start: "top top",
              end: "+=" + (n - 1) * 90 + "%",
              scrub: 1,
              invalidateOnRefresh: true,
            },
          })

          for (let i = 1; i < n; i++) {
            const at = i - 1
            tl.to(screens[i - 1], { autoAlpha: 0, scale: 0.95, duration: 0.5 }, at)
              .to(copies[i - 1], { autoAlpha: 0, y: -24, duration: 0.5 }, at)
              .fromTo(
                screens[i],
                { autoAlpha: 0, scale: 1.06 },
                { autoAlpha: 1, scale: 1, duration: 0.5 },
                at + 0.25
              )
              .fromTo(
                copies[i],
                { autoAlpha: 0, y: 24 },
                { autoAlpha: 1, y: 0, duration: 0.5 },
                at + 0.25
              )
          }
          // brief hold on the last step before unpinning
          tl.to({}, { duration: 0.3 })
        }
      )
    },
    { scope: container }
  )

  return (
    <section id="workflow" className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="The daily workflow"
          title="One app, the whole jobsite"
          subtitle="Capture to client-ready report — a single day on site, without leaving the app."
        />
      </div>

      {/* Desktop + motion-safe: pinned phone, scroll-scrubbed crossfade */}
      <div
        ref={container}
        className="hidden h-screen items-center justify-center overflow-hidden lg:motion-safe:flex"
      >
        <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-12 px-6">
          <div ref={copyStage} className="relative">
            {sequenceSteps.map((step, i) => (
              <div
                key={step.id}
                className="seq-copy absolute inset-0 flex flex-col justify-center"
              >
                <StepCopy index={i} />
              </div>
            ))}
          </div>

          <div className="flex justify-center">
            <div className="relative">
              <div
                aria-hidden
                className="absolute -inset-10 -z-10 rounded-full bg-brand/20 blur-3xl"
              />
              <PhoneFrame className="w-64">
                <div ref={phoneStage} className="relative h-full w-full">
                  {sequenceSteps.map((step) => (
                    <div key={step.id} className="seq-screen absolute inset-0">
                      <StepScreen screen={step.screen} />
                    </div>
                  ))}
                </div>
              </PhoneFrame>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile + reduced-motion: simple vertical list, each step with its device */}
      <div className="mt-10 space-y-16 px-4 sm:px-6 lg:motion-safe:hidden">
        {sequenceSteps.map((step, i) => (
          <div key={step.id} className="flex flex-col items-center text-center">
            <div className="relative">
              <div
                aria-hidden
                className="absolute -inset-8 -z-10 rounded-full blur-3xl"
                style={{
                  backgroundColor:
                    "color-mix(in oklch, " + step.accent + " 18%, transparent)",
                }}
              />
              <PhoneFrame className="w-56">
                <StepScreen screen={step.screen} />
              </PhoneFrame>
            </div>
            <div className="mt-8 flex flex-col items-center [&_ul]:text-left">
              <StepCopy index={i} />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
