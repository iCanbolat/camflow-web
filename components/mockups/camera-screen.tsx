import { FolderOpen, MapPin, RefreshCcw, Zap } from "lucide-react"

export function CameraScreen() {
  return (
    <div className="relative h-full w-full bg-black">
      <div className="absolute inset-x-0 top-0 bottom-24 overflow-hidden">
        {/* jobsite scene */}
        <div className="absolute inset-0 bg-linear-to-b from-sky-300 via-sky-200 to-amber-100" />
        <div className="absolute top-12 -right-6 size-24 rounded-full bg-amber-200/80 blur-xl" />
        <div className="absolute bottom-0 left-1/2 h-[42%] w-[82%] -translate-x-1/2">
          <div className="absolute -top-9 left-1/2 h-14 w-[94%] -translate-x-1/2 bg-stone-600 [clip-path:polygon(0_100%,50%_0,100%_100%)]" />
          <div className="absolute inset-x-0 top-3 bottom-0 bg-stone-200" />
          <div className="absolute top-[34%] left-[14%] h-11 w-9 border-4 border-stone-500 bg-sky-200" />
          <div className="absolute top-[34%] right-[14%] h-11 w-9 border-4 border-stone-500 bg-sky-200" />
          <div className="absolute bottom-0 left-1/2 h-14 w-9 -translate-x-1/2 rounded-t-sm bg-amber-800" />
        </div>
        <div className="absolute bottom-0 h-5 w-full bg-stone-400" />

        {/* focus bracket */}
        <div className="absolute top-1/2 left-1/2 size-20 -translate-x-1/2 -translate-y-1/2 rounded-sm border-2 border-amber-300/90" />

        {/* top controls */}
        <div className="absolute inset-x-0 top-10 flex items-center justify-between px-4">
          <div className="flex size-8 items-center justify-center rounded-full bg-black/40 backdrop-blur-sm">
            <Zap className="size-4 text-amber-300" fill="currentColor" />
          </div>
          <div className="rounded-full bg-black/40 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-sm">
            1×
          </div>
        </div>

        {/* GPS + timestamp stamp */}
        <div className="absolute bottom-16 left-3 flex items-center gap-1 rounded-md bg-black/50 px-2 py-1 backdrop-blur-sm">
          <MapPin className="size-3 text-brand" />
          <span className="text-[9px] font-medium text-white">
            37.7793, -122.4193 · 2:41 PM
          </span>
        </div>

        {/* nearest-project suggestion */}
        <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 rounded-xl bg-black/60 p-2 backdrop-blur-sm">
          <div className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-brand/25">
            <FolderOpen className="size-3.5 text-brand" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[10px] font-semibold text-white">
              Maple St. Renovation
            </p>
            <p className="text-[8px] text-white/60">
              Nearest project · 340 m away
            </p>
          </div>
          <span className="rounded-full bg-brand px-2 py-0.5 text-[8px] font-bold text-white">
            ADD
          </span>
        </div>
      </div>

      {/* bottom controls */}
      <div className="absolute inset-x-0 bottom-0 flex h-24 items-center justify-between px-7 pb-2">
        <div className="size-9 overflow-hidden rounded-lg ring-1 ring-white/30">
          <div className="h-full w-full bg-linear-to-br from-amber-300 to-stone-500" />
        </div>
        <div className="flex size-[60px] items-center justify-center rounded-full border-[3px] border-white">
          <div className="size-12 rounded-full bg-white" />
        </div>
        <div className="flex size-9 items-center justify-center rounded-full bg-white/15">
          <RefreshCcw className="size-4 text-white" />
        </div>
      </div>
    </div>
  )
}
