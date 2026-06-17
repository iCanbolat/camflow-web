import { Check } from "lucide-react"

import { cn } from "@/lib/utils"

const checklistRows = [
  { label: "Demo old cabinets", done: true, initials: "MK" },
  { label: "Rough-in plumbing", done: true, initials: "JT" },
  { label: "Drywall & tape", done: false, initials: "SR" },
  { label: "Final paint pass", done: false, initials: "MK" },
]

export function TasksScreen({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex h-full min-h-55 flex-col justify-center gap-3",
        className
      )}
    >
      <div className="rounded-2xl border border-border bg-background p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold">Kitchen Remodel — Walkthrough</p>
          <span className="text-[10px] font-semibold text-muted-foreground">
            2/4
          </span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
          <div className="h-full w-1/2 rounded-full bg-brand" />
        </div>
        <ul className="mt-3 space-y-2.5">
          {checklistRows.map((row) => (
            <li key={row.label} className="flex items-center gap-2.5">
              <span
                className={cn(
                  "flex size-5 shrink-0 items-center justify-center rounded-full",
                  row.done
                    ? "bg-brand text-white"
                    : "border-2 border-muted-foreground/40"
                )}
              >
                {row.done && <Check className="size-3" />}
              </span>
              <span
                className={cn(
                  "text-xs",
                  row.done && "text-muted-foreground line-through"
                )}
              >
                {row.label}
              </span>
              <span className="ml-auto flex size-6 items-center justify-center rounded-full bg-tier-pro/15 text-[9px] font-bold text-tier-pro">
                {row.initials}
              </span>
            </li>
          ))}
        </ul>
      </div>
      {/* @mention comment */}
      <div className="flex items-start gap-2.5 rounded-2xl border border-border bg-background p-3 shadow-sm">
        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand/15 text-[10px] font-bold text-brand">
          DL
        </span>
        <p className="text-xs leading-relaxed text-muted-foreground">
          <span className="rounded bg-tier-pro/10 px-1 font-semibold text-tier-pro">
            @Sarah
          </span>{" "}
          can you snap a photo of the trim before we close this out?
        </p>
      </div>
    </div>
  )
}
