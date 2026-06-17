import { LogoMark } from "@/components/shared/logo"
import { cn } from "@/lib/utils"

export function ReportPage({
  variant,
  className,
}: {
  variant: "cover" | "photos"
  className?: string
}) {
  return (
    <div
      className={cn(
        "aspect-[1/1.414] w-56 rounded-lg bg-white p-5 shadow-xl ring-1 ring-black/10",
        className
      )}
    >
      {variant === "cover" ? (
        <div className="flex h-full flex-col">
          <div className="flex items-center gap-2">
            <LogoMark className="size-6" />
            <span className="text-[10px] font-bold">Lopez Construction</span>
          </div>
          <div className="mt-8">
            <p className="text-sm leading-snug font-extrabold tracking-tight">
              Maple St. Renovation
            </p>
            <p className="mt-1 text-[9px] text-muted-foreground">
              Progress Report · June 12, 2026
            </p>
          </div>
          <div className="mt-5 h-28 rounded-md bg-linear-to-br from-amber-200 to-stone-400" />
          <div className="mt-auto space-y-1.5">
            <div className="h-1.5 w-3/4 rounded bg-stone-200" />
            <div className="h-1.5 w-1/2 rounded bg-stone-200" />
          </div>
        </div>
      ) : (
        <div className="flex h-full flex-col gap-3">
          {[
            "bg-linear-to-br from-sky-200 to-stone-400",
            "bg-linear-to-br from-amber-200 to-stone-500",
          ].map((bg) => (
            <div key={bg} className="flex flex-1 flex-col gap-1.5">
              <div className={cn("flex-1 rounded-md", bg)} />
              <div className="h-1.5 w-2/3 rounded bg-stone-200" />
              <p className="text-[7px] text-muted-foreground">
                37.7793, -122.4193 · 2:41 PM
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
