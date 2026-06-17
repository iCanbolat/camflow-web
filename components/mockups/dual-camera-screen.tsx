import { SwitchCamera } from "lucide-react"

export function DualCameraScreen() {
  return (
    <div className="relative h-full w-full bg-black">
      <div className="absolute inset-x-0 top-0 bottom-24 overflow-hidden">
        {/* exterior jobsite scene (back camera) */}
        <div className="absolute inset-0 bg-linear-to-b from-sky-400 via-sky-200 to-stone-300" />
        <div className="absolute bottom-0 left-[8%] h-[55%] w-[40%]">
          {/* scaffolded wall */}
          <div className="absolute inset-0 bg-stone-300" />
          <div className="absolute inset-y-0 left-1/3 w-1.5 bg-stone-500/70" />
          <div className="absolute inset-y-0 left-2/3 w-1.5 bg-stone-500/70" />
          <div className="absolute inset-x-0 top-1/3 h-1.5 bg-stone-500/70" />
          <div className="absolute inset-x-0 top-2/3 h-1.5 bg-stone-500/70" />
        </div>
        <div className="absolute right-[6%] bottom-0 h-[40%] w-[34%] bg-stone-400 [clip-path:polygon(0_18%,100%_0,100%_100%,0_100%)]" />
        <div className="absolute bottom-0 h-5 w-full bg-stone-500" />

        {/* REC indicator */}
        <div className="absolute top-10 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/50 px-2.5 py-1 backdrop-blur-sm">
          <span className="size-2 animate-pulse rounded-full bg-red-500" />
          <span className="text-[10px] font-semibold text-white">0:47</span>
        </div>

        {/* front camera PiP bubble */}
        <div className="absolute top-10 right-3 h-24 w-[72px] overflow-hidden rounded-2xl shadow-lg ring-2 ring-white/70">
          <div className="absolute inset-0 bg-linear-to-b from-amber-100 to-orange-200" />
          {/* face placeholder */}
          <div className="absolute top-3 left-1/2 size-9 -translate-x-1/2 rounded-full bg-orange-300" />
          <div className="absolute top-12 left-1/2 h-10 w-14 -translate-x-1/2 rounded-t-full bg-amber-600" />
          {/* hard hat */}
          <div className="absolute top-2 left-1/2 h-3 w-10 -translate-x-1/2 rounded-t-full bg-brand-amber" />
        </div>
      </div>

      {/* bottom controls */}
      <div className="absolute inset-x-0 bottom-0 flex h-24 items-center justify-between px-7 pb-2">
        <span className="rounded-full bg-white/15 px-2.5 py-1 text-[9px] font-bold tracking-wider text-white">
          DUAL
        </span>
        <div className="flex size-[60px] items-center justify-center rounded-full border-[3px] border-white">
          <div className="size-7 rounded-md bg-red-500" />
        </div>
        <div className="flex size-9 items-center justify-center rounded-full bg-white/15">
          <SwitchCamera className="size-4 text-white" />
        </div>
      </div>
    </div>
  )
}
