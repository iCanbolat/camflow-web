"use client"

import { useRef } from "react"
import { Check } from "lucide-react"

import { NotificationsScreen } from "@/components/mockups/notifications-screen"
import { OrganizationScreen } from "@/components/mockups/organization-screen"
import { PagesScreen } from "@/components/mockups/pages-screen"
import { ProjectsScreen } from "@/components/mockups/projects-screen"
import { TasksScreen } from "@/components/mockups/tasks-screen"
import { TeamScreen } from "@/components/mockups/team-screen"
import { SectionHeading } from "@/components/shared/section-heading"
import { Badge } from "@/components/ui/badge"
import { gsap, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

type Mock = { Screen: React.ComponentType<{ className?: string }>; accent: string }

type GalleryCard = {
  id: string
  eyebrow: string
  title: string
  description: string
  bullets: string[]
  accent: string
  /** one mockup (centered) or two (overlapping, tilted) */
  mocks: [Mock] | [Mock, Mock]
}

const cards: GalleryCard[] = [
  {
    id: "organize",
    eyebrow: "Organize",
    title: "Every shot finds its place",
    description:
      "Photos group by day inside the right project and drop onto the map. Find anything with tags or instant search.",
    bullets: ["Map view with project pins", "Day-grouped photo grid", "Tags & instant search"],
    accent: "var(--color-brand)",
    mocks: [{ Screen: ProjectsScreen, accent: "var(--color-brand)" }],
  },
  {
    id: "tasks",
    eyebrow: "Get it done",
    title: "Assign the work, get notified",
    description:
      "Hand out tasks and checklists with photo proof — then stay in the loop as assignments, @mentions, and replies land in your notifications.",
    bullets: [
      "Checklists with evidence photos",
      "@mention comments & due dates",
      "Assignment & reply notifications",
    ],
    accent: "var(--color-tier-pro)",
    mocks: [
      { Screen: TasksScreen, accent: "var(--color-tier-pro)" },
      { Screen: NotificationsScreen, accent: "var(--color-brand-amber)" },
    ],
  },
  {
    id: "crew",
    eyebrow: "Collaborate",
    title: "Your whole crew, every company",
    description:
      "Invite the team by link, set roles from owner to field tech, and keep every company you work with in its own isolated workspace.",
    bullets: [
      "Owner, admin, manager & standard roles",
      "Invite by link — no emails required",
      "Multiple organizations per account",
    ],
    accent: "var(--color-tier-premium)",
    mocks: [
      { Screen: TeamScreen, accent: "var(--color-tier-premium)" },
      { Screen: OrganizationScreen, accent: "var(--color-brand)" },
    ],
  },
  {
    id: "pages",
    eyebrow: "Document",
    title: "Rich notes, right in the project",
    description:
      "Build photo reports, daily logs, and site inspections from blocks — headings, checklists, and photos, all in one page.",
    bullets: ["Block editor with templates", "Headings, lists & checklists", "Inline photos & grids"],
    accent: "var(--color-tier-pro)",
    mocks: [{ Screen: PagesScreen, accent: "var(--color-tier-pro)" }],
  },
]

function FloatingMock({
  mock,
  className,
}: {
  mock: Mock
  className?: string
}) {
  const { Screen } = mock
  return (
    <div
      className={cn(
        "rounded-3xl border border-border bg-card p-4",
        className
      )}
      style={{
        boxShadow:
          "0 22px 55px -18px rgba(0,0,0,0.45), 0 10px 44px -10px color-mix(in oklch, " +
          mock.accent +
          " 45%, transparent)",
      }}
    >
      <Screen />
    </div>
  )
}

function CardVisual({ mocks }: { mocks: GalleryCard["mocks"] }) {
  if (mocks.length === 1) {
    return (
      <div className="relative flex h-85 items-center justify-center md:h-90">
        <FloatingMock mock={mocks[0]} className="w-[78%] max-w-xs -rotate-2" />
      </div>
    )
  }
  return (
    <div className="relative h-90 w-full md:h-95">
      <FloatingMock
        mock={mocks[0]}
        className="absolute top-0 left-0 z-10 w-[62%] max-w-68 -rotate-6"
      />
      <FloatingMock
        mock={mocks[1]}
        className="absolute right-0 bottom-0 z-20 w-[60%] max-w-64 rotate-6"
      />
    </div>
  )
}

export function ScreenGallery() {
  const container = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(
        "(prefers-reduced-motion: no-preference) and (min-width: 768px)",
        () => {
          const stackCards = gsap.utils.toArray<HTMLElement>(
            ".stack-card",
            container.current
          )
          const cardHeight = stackCards[0]?.offsetHeight ?? 480
          gsap.set(stage.current, { height: cardHeight })
          gsap.set(stackCards, { position: "absolute", top: 0, left: 0, right: 0 })
          gsap.set(stackCards.slice(1), { yPercent: 115 })

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: container.current,
              pin: true,
              start: "top top",
              end: `+=${(stackCards.length - 1) * 90}%`,
              scrub: 1,
              invalidateOnRefresh: true,
            },
          })
          stackCards.slice(1).forEach((card, i) => {
            tl.to(
              stackCards[i],
              { scale: 0.94, yPercent: -3, opacity: 0.5, ease: "none" },
              i
            ).to(card, { yPercent: 0, ease: "none" }, i)
          })
          tl.to({}, { duration: 0.25 })
        }
      )
    },
    { scope: container }
  )

  return (
    <section id="gallery" className="overflow-hidden">
      <div
        ref={container}
        className="flex min-h-screen flex-col justify-center py-20 md:h-screen md:py-0"
      >
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="The whole toolkit"
            title="Every screen, in your pocket"
            subtitle="From the map to the comment thread — there's a tool for every part of the job."
          />
          <div ref={stage} className="relative mt-10 flex flex-col gap-6">
            {cards.map((card) => (
              <article
                key={card.id}
                className="stack-card grid gap-8 rounded-3xl border border-border bg-card p-6 shadow-xl sm:p-8 md:h-130 md:grid-cols-2 md:items-center md:gap-12 md:p-10"
              >
                <div>
                  <Badge
                    style={{
                      backgroundColor:
                        "color-mix(in oklch, " +
                        card.accent +
                        " 12%, transparent)",
                      color: card.accent,
                    }}
                  >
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
                        <span
                          className="flex size-5 shrink-0 items-center justify-center rounded-full"
                          style={{
                            backgroundColor:
                              "color-mix(in oklch, " +
                              card.accent +
                              " 14%, transparent)",
                          }}
                        >
                          <Check
                            className="size-3"
                            style={{ color: card.accent }}
                          />
                        </span>
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="min-h-0">
                  <CardVisual mocks={card.mocks} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
