import { AtSign, Bell, ListChecks, MessageCircle } from "lucide-react"

import { cn } from "@/lib/utils"

const rows = [
  {
    icon: ListChecks,
    initials: "SR",
    color: "bg-tier-pro",
    title: "Sarah assigned you a task",
    body: "Final paint pass — Kitchen Remodel",
    time: "2m",
    unread: true,
  },
  {
    icon: AtSign,
    initials: "DL",
    color: "bg-brand",
    title: "Dan mentioned you",
    body: "@you can you grab a shot of the trim?",
    time: "1h",
    unread: true,
  },
  {
    icon: MessageCircle,
    initials: "MK",
    color: "bg-tier-premium",
    title: "New comment on your task",
    body: "Looks good — closing this one out.",
    time: "3h",
    unread: false,
  },
]

export function NotificationsScreen({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex h-full min-h-55 flex-col gap-3 rounded-2xl border border-border bg-background p-4 shadow-sm",
        className
      )}
    >
      <div className="flex items-center gap-2">
        <span className="relative flex size-8 items-center justify-center rounded-xl bg-brand/10">
          <Bell className="size-4 text-brand" />
          <span className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-brand text-[8px] font-bold text-white ring-2 ring-background">
            2
          </span>
        </span>
        <p className="text-sm font-semibold">Notifications</p>
      </div>
      <ul className="space-y-2">
        {rows.map((row) => (
          <li
            key={row.title}
            className={cn(
              "flex items-start gap-2.5 rounded-xl p-2.5",
              row.unread ? "bg-brand/5" : "bg-transparent"
            )}
          >
            <span className="relative shrink-0">
              <span
                className={cn(
                  "flex size-8 items-center justify-center rounded-full text-[10px] font-bold text-white",
                  row.color
                )}
              >
                {row.initials}
              </span>
              <span className="absolute -right-1 -bottom-1 flex size-4 items-center justify-center rounded-full bg-background ring-1 ring-border">
                <row.icon className="size-2.5 text-muted-foreground" />
              </span>
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold">{row.title}</p>
              <p className="truncate text-[11px] text-muted-foreground">
                {row.body}
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-1">
              <span className="text-[9px] text-muted-foreground">
                {row.time}
              </span>
              {row.unread && <span className="size-2 rounded-full bg-brand" />}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
