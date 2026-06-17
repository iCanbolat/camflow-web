"use client"

import { useRef } from "react"
import { ChevronDown, Download } from "lucide-react"

import { CameraScreen } from "@/components/mockups/camera-screen"
import { PhoneFrame } from "@/components/mockups/phone-frame"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { gsap, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

const headline = [
  { text: "Your" },
  { text: "jobsite," },
  { text: "documented.", gradient: true },
]

export function ShowcaseHero() {
  const root = useRef<HTMLElement>(null)
  const phone = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // initial hidden state (root carries `invisible` to avoid FOUC)
        gsap.set(".hero-reveal", { autoAlpha: 1 })
        gsap.set(".hero-word", { yPercent: 115 })
        gsap.set(".hero-fade", { autoAlpha: 0, y: 22 })
        gsap.set(".hero-phone", { autoAlpha: 0, scale: 0.92, y: 36 })

        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .to(".hero-word", { yPercent: 0, duration: 0.9, stagger: 0.09 })
          .to(
            ".hero-fade",
            { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.12 },
            0.3
          )
          .to(
            ".hero-phone",
            { autoAlpha: 1, scale: 1, y: 0, duration: 1.1 },
            0.25
          )

        // gentle endless float on the device
        gsap.to(".hero-phone-float", {
          y: -14,
          duration: 3.4,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        })

        // pointer tilt (fine pointers / desktop only)
        const el = root.current!
        const finePointer = window.matchMedia("(pointer: fine)").matches
        const rotX = gsap.quickTo(phone.current, "rotationX", {
          duration: 0.8,
          ease: "power3.out",
        })
        const rotY = gsap.quickTo(phone.current, "rotationY", {
          duration: 0.8,
          ease: "power3.out",
        })
        const onMove = (e: PointerEvent) => {
          const r = el.getBoundingClientRect()
          const cx = (e.clientX - r.left) / r.width - 0.5
          const cy = (e.clientY - r.top) / r.height - 0.5
          rotY(cx * 16)
          rotX(-cy * 16)
        }
        if (finePointer) el.addEventListener("pointermove", onMove)
        return () => el.removeEventListener("pointermove", onMove)
      })
    },
    { scope: root }
  )

  return (
    <section ref={root} id="top" className="relative perspective-distant">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 pt-32 pb-20 sm:px-6 lg:grid-cols-2 lg:pt-40 lg:pb-28">
        <div className="hero-reveal invisible motion-reduce:visible">
          <div className="hero-fade">
            <Badge className="bg-brand/10 text-brand">
              Built for field crews · iOS
            </Badge>
          </div>
          <h1 className="mt-5 text-5xl font-extrabold tracking-tight text-balance sm:text-6xl lg:text-7xl">
            {headline.map((word, i) => (
              <span
                key={i}
                className={cn(
                  "inline-block overflow-hidden pb-[0.12em] align-bottom",
                  i < headline.length - 1 && "mr-[0.25em]"
                )}
              >
                <span
                  className={cn(
                    "hero-word inline-block",
                    word.gradient &&
                      "bg-linear-to-r from-brand to-brand-amber bg-clip-text text-transparent"
                  )}
                >
                  {word.text}
                </span>
              </span>
            ))}
          </h1>
          <p className="hero-fade mt-6 max-w-lg text-lg text-pretty text-muted-foreground">
            Point, shoot, done. Every photo lands in the right project — stamped
            with where and when it was taken. Capture, annotate, report. Works
            with zero bars of signal.
          </p>
          <div className="hero-fade mt-8 flex flex-wrap items-center gap-3">
            <Button size="lg" className="h-11 px-5 text-base">
              <Download className="size-5" />
              Download for iOS
            </Button>
            <Button
              nativeButton={false}
              render={<a href="#workflow" />}
              variant="outline"
              size="lg"
              className="h-11 px-5 text-base"
            >
              See it in action
            </Button>
          </div>
          <p className="hero-fade mt-6 text-sm text-muted-foreground">
            7-day free trial · construction, renovation, restoration & service
            crews.
          </p>
        </div>

        <div className="flex justify-center lg:justify-end">
          <div
            ref={phone}
            className="hero-phone invisible transform-3d motion-reduce:visible"
          >
            <div className="hero-phone-float relative">
              <div
                aria-hidden
                className="absolute -inset-10 -z-10 rounded-full bg-brand/20 blur-3xl"
              />
              <PhoneFrame className="w-64 sm:w-72">
                <CameraScreen />
              </PhoneFrame>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#workflow"
        aria-label="Scroll to see the workflow"
        className="hero-fade absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-muted-foreground/70 transition-colors hover:text-foreground lg:block"
      >
        <ChevronDown className="size-6 animate-bounce motion-reduce:animate-none" />
      </a>
    </section>
  )
}
