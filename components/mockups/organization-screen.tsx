import { Check, Plus } from "lucide-react"

import { cn } from "@/lib/utils"

const orgs = [
  {
    initials: "DC",
    name: "Demo Construction Co.",
    members: "8 members",
    color: "bg-brand",
    active: true,
  },
  {
    initials: "SR",
    name: "Skyline Renovations",
    members: "5 members",
    color: "bg-tier-pro",
    active: false,
  },
]

export function OrganizationScreen({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex h-full min-h-55 flex-col gap-3 rounded-2xl border border-border bg-background p-4 shadow-sm",
        className
      )}
    >
      <p className="text-sm font-semibold">Your organizations</p>
      <div className="space-y-2">
        {orgs.map((o) => (
          <div
            key={o.name}
            className={cn(
              "flex items-center gap-3 rounded-xl border p-2.5",
              o.active ? "border-brand/40 bg-brand/5" : "border-border"
            )}
          >
            <span
              className={cn(
                "flex size-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold text-white",
                o.color
              )}
            >
              {o.initials}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold">{o.name}</p>
              <p className="text-[10px] text-muted-foreground">{o.members}</p>
            </div>
            {o.active && <Check className="size-4 shrink-0 text-brand" />}
          </div>
        ))}
        <div className="flex items-center gap-3 rounded-xl border border-dashed border-border p-2.5">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
            <Plus className="size-4" />
          </span>
          <p className="text-xs font-semibold text-muted-foreground">
            Create organization
          </p>
        </div>
      </div>
    </div>
  )
}
