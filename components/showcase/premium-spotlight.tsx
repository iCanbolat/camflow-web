"use client"

import { useRef } from "react"
import { Ruler, Video } from "lucide-react"

import { ARMeasureScreen } from "@/components/mockups/ar-measure-screen"
import { DualCameraScreen } from "@/components/mockups/dual-camera-screen"
import { PhoneFrame } from "@/components/mockups/phone-frame"
import { SectionHeading } from "@/components/shared/section-heading"
import { gsap, useGSAP } from "@/lib/gsap"

const tools = [
  {
    id: "dual",
    icon: Video,
    title: "Dual-camera recording",
    desc: "Film the work and narrate it at the same time. Front and back cameras record together and composite into a single video — no editing required.",
    accent: "var(--color-brand)",
    rotate: -3,
    Screen: DualCameraScreen,
  },
  {
    id: "ar",
    icon: Ruler,
    title: "AR / LiDAR measurement",
    desc: "Tap two points, get the distance — LiDAR-assisted when available. Snapshot it with the measurements baked in, straight into the project.",
    accent: "var(--color-tier-premium)",
    rotate: 3,
    Screen: ARMeasureScreen,
  },
]

export function PremiumSpotlight() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(".premium-card", root.current).forEach(
          (el, i) => {
            gsap.from(el, {
              y: 70,
              autoAlpha: 0,
              scale: 0.92,
              duration: 1,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 82%" },
            })
            gsap.to(el.querySelector(".premium-float"), {
              y: -14,
              duration: 3.2 + i * 0.5,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
            })
          }
        )
      })
    },
    { scope: root }
  )

  return (
    <section id="premium" className="overflow-hidden py-24">
      <div ref={root} className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Premium"
          eyebrowClassName="bg-tier-premium/10 text-tier-premium"
          title="The Premium toolkit"
          subtitle="Two tools that replace a second camera operator and a tape measure."
        />

        <div className="mt-16 grid gap-16 md:grid-cols-2">
          {tools.map((tool) => (
            <div
              key={tool.id}
              className="premium-card flex flex-col items-center"
            >
              <div
                className="premium-float relative"
                style={{ rotate: `${tool.rotate}deg` }}
              >
                <div
                  aria-hidden
                  className="absolute -inset-10 -z-10 rounded-full blur-3xl"
                  style={{
                    backgroundColor:
                      "color-mix(in oklch, " +
                      tool.accent +
                      " 28%, transparent)",
                  }}
                />
                <PhoneFrame className="w-64">
                  <tool.Screen />
                </PhoneFrame>
              </div>
              <span
                className="mt-10 flex size-11 items-center justify-center rounded-2xl"
                style={{
                  backgroundColor:
                    "color-mix(in oklch, " + tool.accent + " 14%, transparent)",
                  color: tool.accent,
                }}
              >
                <tool.icon className="size-5" />
              </span>
              <h3 className="mt-4 text-xl font-bold">{tool.title}</h3>
              <p className="mt-2 max-w-sm text-center text-sm text-muted-foreground">
                {tool.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
