import { cn } from "@/lib/utils"

export function PhoneFrame({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={cn("relative w-70 shrink-0", className)}>
      <div className="absolute top-24 -left-[2px] h-7 w-[3px] rounded-l-sm bg-neutral-700" />
      <div className="absolute top-36 -left-[2px] h-12 w-[3px] rounded-l-sm bg-neutral-700" />
      <div className="absolute top-28 -right-[2px] h-16 w-[3px] rounded-r-sm bg-neutral-700" />
      <div className="aspect-[9/19.5] rounded-[3rem] bg-neutral-900 p-[10px] shadow-2xl ring-1 ring-black/10">
        <div className="relative h-full w-full overflow-hidden rounded-[2.4rem] bg-black">
          {children}
          <div className="absolute top-2.5 left-1/2 z-20 h-[22px] w-[80px] -translate-x-1/2 rounded-full bg-black" />
        </div>
      </div>
    </div>
  )
}
