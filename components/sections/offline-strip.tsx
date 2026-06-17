import { HardDrive, ShieldCheck, WifiOff } from "lucide-react"

import { Reveal } from "@/components/shared/reveal"

const stats = [
  {
    icon: WifiOff,
    title: "100% functional offline",
    description: "Basements, dead zones, remote sites — everything works.",
  },
  {
    icon: HardDrive,
    title: "Your photos stay on your device",
    description: "Local-first storage. No forced cloud, no upload queue.",
  },
  {
    icon: ShieldCheck,
    title: "Your data is yours",
    description: "No per-photo fees, no lock-in, no surprises.",
  },
]

export function OfflineStrip() {
  return (
    <section className="bg-brand/5 py-16">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-3">
        {stats.map((stat, i) => (
          <Reveal key={stat.title} delay={i * 120}>
            <div className="flex items-start gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand/10">
                <stat.icon className="size-5 text-brand" />
              </span>
              <div>
                <p className="font-semibold">{stat.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {stat.description}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
