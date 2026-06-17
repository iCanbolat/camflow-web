import { Redo2, Undo2 } from "lucide-react"

import { cn } from "@/lib/utils"

const palette = [
  "#ff6b35",
  "#f7b32b",
  "#34c759",
  "#1b98e0",
  "#6c63ff",
  "#ff3b30",
  "#30b0c7",
  "#8d6e63",
]

export function AnnotationScreen({ className }: { className?: string }) {
  return (
    <div className={cn("flex h-full w-full flex-col gap-3", className)}>
      {/* annotated photo */}
      <div className="relative min-h-55 flex-1 overflow-hidden rounded-2xl">
        {/* interior wall scene */}
        <div className="absolute inset-0 bg-linear-to-b from-stone-100 to-stone-300" />
        <div className="absolute bottom-0 h-1/4 w-full bg-linear-to-b from-stone-400 to-stone-500" />
        <div className="absolute top-[16%] left-[10%] h-24 w-20 border-8 border-stone-400 bg-sky-100" />
        {/* the crack being flagged */}
        <div className="absolute top-[38%] right-[26%] h-12 w-1 rotate-12 rounded-full bg-stone-500/70" />
        <div className="absolute top-[50%] right-[24%] h-8 w-0.5 -rotate-6 rounded-full bg-stone-500/50" />

        {/* red rectangle annotation */}
        <div className="absolute top-[32%] right-[16%] h-[38%] w-[22%] rounded-sm border-[3px] border-[#ff3b30]" />

        {/* orange arrow annotation */}
        <svg
          className="absolute top-[30%] left-[18%] h-20 w-32 text-brand"
          viewBox="0 0 128 80"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 64 C 40 70, 80 50, 112 22"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M94 16 L114 20 L106 38"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>

        {/* text annotation */}
        <span className="absolute bottom-[16%] left-[10%] rounded-md bg-white/95 px-2.5 py-1 text-xs font-semibold text-brand shadow-sm">
          Fix this crack
        </span>
      </div>

      {/* annotation toolbar */}
      <div className="flex items-center justify-between rounded-xl border border-border bg-background p-2.5 shadow-sm">
        <div className="flex items-center gap-1.5">
          {palette.map((color, i) => (
            <span
              key={color}
              className={cn(
                "size-5 rounded-full",
                i === 0 && "ring-2 ring-foreground/60 ring-offset-2"
              )}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Undo2 className="size-4" />
          <Redo2 className="size-4 opacity-40" />
        </div>
      </div>
    </div>
  )
}
