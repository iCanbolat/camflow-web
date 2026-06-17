import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const members = [
  { initials: "DL", name: "Dan Lopez", role: "Owner", color: "bg-brand" },
  { initials: "SR", name: "Sarah Reed", role: "Manager", color: "bg-tier-pro" },
  {
    initials: "MK",
    name: "Mike Kim",
    role: "Standard",
    color: "bg-tier-premium",
  },
]

export function TeamScreen({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex h-full min-h-55 flex-col justify-center gap-3",
        className
      )}
    >
      <div className="flex -space-x-2 px-1">
        {members.map((m) => (
          <span
            key={m.initials}
            className={cn(
              "flex size-10 items-center justify-center rounded-full text-xs font-bold text-white ring-2 ring-background",
              m.color
            )}
          >
            {m.initials}
          </span>
        ))}
        <span className="flex size-10 items-center justify-center rounded-full bg-muted text-xs font-bold text-muted-foreground ring-2 ring-background">
          +5
        </span>
      </div>
      <div className="overflow-hidden rounded-2xl border border-border bg-background shadow-sm">
        {members.map((m, i) => (
          <div
            key={m.initials}
            className={cn(
              "flex items-center gap-3 p-3",
              i > 0 && "border-t border-border"
            )}
          >
            <span
              className={cn(
                "flex size-8 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white",
                m.color
              )}
            >
              {m.initials}
            </span>
            <p className="text-xs font-semibold">{m.name}</p>
            <Badge variant="outline" className="ml-auto text-[10px]">
              {m.role}
            </Badge>
          </div>
        ))}
      </div>
      <p className="px-1 text-[11px] text-muted-foreground">
        Invited by link · joins in one tap
      </p>
    </div>
  )
}
