import { MapPin } from "lucide-react"

import { cn } from "@/lib/utils"

export function ProjectsScreen({ className }: { className?: string }) {
  return (
    <div className={cn("grid h-full min-h-55 grid-cols-5 gap-3", className)}>
      {/* map */}
      <div className="relative col-span-3 overflow-hidden rounded-2xl bg-linear-to-br from-emerald-50 to-stone-200">
        <div className="absolute top-[30%] -left-4 h-2 w-[120%] rotate-6 bg-white/80" />
        <div className="absolute top-[65%] -left-4 h-2 w-[120%] -rotate-3 bg-white/80" />
        <div className="absolute -top-4 left-[55%] h-[120%] w-2 rotate-12 bg-white/80" />
        <span className="absolute top-[22%] left-[28%] flex size-5 items-center justify-center rounded-full bg-brand ring-2 ring-white">
          <MapPin className="size-3 text-white" />
        </span>
        <span className="absolute top-[55%] left-[62%] flex size-5 items-center justify-center rounded-full bg-tier-pro ring-2 ring-white">
          <MapPin className="size-3 text-white" />
        </span>
        <span className="absolute top-[72%] left-[18%] flex size-5 items-center justify-center rounded-full bg-tier-premium ring-2 ring-white">
          <MapPin className="size-3 text-white" />
        </span>
        {/* project preview card */}
        <div className="absolute inset-x-2 bottom-2 flex items-center gap-2 rounded-lg bg-white/95 p-2 shadow-sm">
          <div className="size-8 shrink-0 rounded-md bg-linear-to-br from-amber-300 to-stone-400" />
          <div className="min-w-0">
            <p className="truncate text-[11px] font-semibold">
              Maple St. Renovation
            </p>
            <p className="text-[9px] text-muted-foreground">
              128 photos · updated today
            </p>
          </div>
        </div>
      </div>
      {/* day-grouped grid */}
      <div className="col-span-2 flex flex-col gap-2 rounded-2xl border border-border bg-background p-3">
        <p className="text-[10px] font-semibold text-muted-foreground">TODAY</p>
        <div className="grid grid-cols-3 gap-1.5">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className={cn(
                "aspect-square rounded-md",
                [
                  "bg-linear-to-br from-amber-200 to-stone-400",
                  "bg-linear-to-br from-sky-200 to-stone-300",
                  "bg-linear-to-br from-stone-200 to-stone-500",
                ][i % 3]
              )}
            />
          ))}
        </div>
        <p className="text-[10px] font-semibold text-muted-foreground">
          YESTERDAY
        </p>
        <div className="grid grid-cols-3 gap-1.5">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="aspect-square rounded-md bg-linear-to-br from-stone-300 to-stone-400"
            />
          ))}
        </div>
        <div className="mt-auto flex flex-wrap gap-1">
          <span className="rounded-full bg-brand/10 px-2 py-0.5 text-[9px] font-semibold text-brand">
            #electrical
          </span>
          <span className="rounded-full bg-tier-pro/10 px-2 py-0.5 text-[9px] font-semibold text-tier-pro">
            #drywall
          </span>
        </div>
      </div>
    </div>
  )
}
