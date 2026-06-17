"use client"

import { useRef } from "react"
import { Check } from "lucide-react"

import { AnnotationScreen } from "@/components/mockups/annotation-screen"
import { ProjectsScreen } from "@/components/mockups/projects-screen"
import { TasksScreen } from "@/components/mockups/tasks-screen"
import { TeamScreen } from "@/components/mockups/team-screen"
import { SectionHeading } from "@/components/shared/section-heading"
import { Badge } from "@/components/ui/badge"
import { featureCards, type FeatureCard } from "@/lib/content"
import { gsap, useGSAP } from "@/lib/gsap"

const visuals: Record<FeatureCard["visual"], React.ComponentType> = {
  annotation: AnnotationScreen,
  projects: ProjectsScreen,
  tasks: TasksScreen,
  team: TeamScreen,
}

export function FeatureStack() {
  const container = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(
        "(prefers-reduced-motion: no-preference) and (min-width: 768px)",
        () => {
          const cards = gsap.utils.toArray<HTMLElement>(
            ".stack-card",
            container.current
          )
          const cardHeight = cards[0]?.offsetHeight ?? 480
          gsap.set(stage.current, { height: cardHeight })
          gsap.set(cards, { position: "absolute", top: 0, left: 0, right: 0 })
          gsap.set(cards.slice(1), { yPercent: 115 })

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: container.current,
              pin: true,
              start: "top top",
              end: `+=${(cards.length - 1) * 90}%`,
              scrub: 1,
            },
          })
          cards.slice(1).forEach((card, i) => {
            tl.to(
              cards[i],
              { scale: 0.94, yPercent: -3, opacity: 0.55, ease: "none" },
              i
            ).to(card, { yPercent: 0, ease: "none" }, i)
          })
          // hold the final card briefly before unpinning
          tl.to({}, { duration: 0.25 })
        }
      )
    },
    { scope: container }
  )

  return (
    <section id="features">
      <div
        ref={container}
        className="flex min-h-screen flex-col justify-center py-20 md:h-screen md:py-0"
      >
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="The daily workflow"
            title="Everything your crew captures, organized"
            subtitle="Annotate, organize, assign, and collaborate — without leaving the app or the jobsite."
          />
          <div ref={stage} className="relative mt-10 flex flex-col gap-6">
            {featureCards.map((card) => {
              const Visual = visuals[card.visual]
              return (
                <article
                  key={card.id}
                  className="stack-card grid gap-8 rounded-3xl border border-border bg-card p-6 shadow-xl sm:p-8 md:h-120 md:grid-cols-2 md:items-center md:gap-12 md:p-10"
                >
                  <div>
                    <Badge className="bg-brand/10 text-brand">
                      {card.eyebrow}
                    </Badge>
                    <h3 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-muted-foreground">
                      {card.description}
                    </p>
                    <ul className="mt-5 space-y-2.5">
                      {card.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-center gap-2.5 text-sm"
                        >
                          <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-brand/10">
                            <Check className="size-3 text-brand" />
                          </span>
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="min-h-0">
                    <Visual />
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
