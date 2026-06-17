import { Check, Heading1, ImageIcon, Type } from "lucide-react"

import { cn } from "@/lib/utils"

export function PagesScreen({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex h-full min-h-55 flex-col gap-3 rounded-2xl border border-border bg-background p-4 shadow-sm",
        className
      )}
    >
      {/* doc title */}
      <p className="text-sm font-extrabold tracking-tight">
        Site Inspection — June 12
      </p>

      {/* heading block */}
      <div className="group flex items-start gap-2">
        <Heading1 className="mt-0.5 size-3.5 shrink-0 text-muted-foreground/50" />
        <p className="text-xs font-bold">Foundation walkthrough</p>
      </div>

      {/* paragraph block */}
      <div className="flex items-start gap-2">
        <Type className="mt-0.5 size-3.5 shrink-0 text-muted-foreground/50" />
        <div className="flex-1 space-y-1.5">
          <div className="h-1.5 w-full rounded bg-stone-200" />
          <div className="h-1.5 w-11/12 rounded bg-stone-200" />
          <div className="h-1.5 w-2/3 rounded bg-stone-200" />
        </div>
      </div>

      {/* checklist block */}
      <div className="space-y-1.5">
        {[
          { label: "Verify rebar spacing", done: true },
          { label: "Photograph cracks", done: false },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <span
              className={cn(
                "flex size-4 shrink-0 items-center justify-center rounded",
                item.done
                  ? "bg-brand text-white"
                  : "border-2 border-muted-foreground/40"
              )}
            >
              {item.done && <Check className="size-2.5" />}
            </span>
            <span
              className={cn(
                "text-[11px]",
                item.done && "text-muted-foreground line-through"
              )}
            >
              {item.label}
            </span>
          </div>
        ))}
      </div>

      {/* photo grid block */}
      <div className="flex items-start gap-2">
        <ImageIcon className="mt-0.5 size-3.5 shrink-0 text-muted-foreground/50" />
        <div className="grid flex-1 grid-cols-2 gap-1.5">
          <div className="aspect-[4/3] rounded-md bg-linear-to-br from-amber-200 to-stone-400" />
          <div className="aspect-[4/3] rounded-md bg-linear-to-br from-sky-200 to-stone-400" />
        </div>
      </div>
    </div>
  )
}
