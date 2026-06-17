export function ARMeasureScreen() {
  return (
    <div className="relative h-full w-full bg-black">
      <div className="absolute inset-x-0 top-0 bottom-24 overflow-hidden">
        {/* room corner scene */}
        <div className="absolute inset-0 bg-linear-to-b from-stone-200 via-stone-100 to-stone-300" />
        {/* wall seam */}
        <div className="absolute top-0 left-[55%] h-[72%] w-1 bg-stone-400/60" />
        <div className="absolute inset-x-0 bottom-0 h-[28%] bg-stone-400" />
        {/* doorway */}
        <div className="absolute top-[18%] left-[12%] h-[54%] w-[26%] border-[6px] border-stone-500 bg-stone-300" />

        {/* measurement overlay */}
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <line
            x1="14"
            y1="72"
            x2="38"
            y2="72"
            stroke="white"
            strokeWidth="0.8"
            strokeDasharray="2.5 2"
          />
        </svg>
        {/* measurement points */}
        <span className="absolute top-[72%] left-[14%] size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-md ring-2 ring-brand" />
        <span className="absolute top-[72%] left-[38%] size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-md ring-2 ring-brand" />
        {/* distance label */}
        <span className="absolute top-[64%] left-[26%] -translate-x-1/2 rounded-md bg-black/70 px-2 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
          2.43 m
        </span>

        {/* crosshair */}
        <div className="absolute top-1/2 left-1/2 size-8 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/80">
          <span className="absolute top-1/2 left-1/2 size-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
        </div>

        {/* coaching hint */}
        <p className="absolute top-10 left-1/2 -translate-x-1/2 rounded-full bg-black/50 px-3 py-1 text-[9px] font-medium text-white backdrop-blur-sm">
          Tap to place a point
        </p>
      </div>

      {/* bottom controls */}
      <div className="absolute inset-x-0 bottom-0 flex h-24 items-center justify-between px-7 pb-2">
        {/* unit toggle */}
        <div className="flex overflow-hidden rounded-full bg-white/15 text-[10px] font-bold">
          <span className="bg-brand px-2.5 py-1 text-white">m</span>
          <span className="px-2.5 py-1 text-white/70">ft</span>
        </div>
        <div className="flex size-[60px] items-center justify-center rounded-full border-[3px] border-white">
          <span className="text-xl font-bold text-white">+</span>
        </div>
        <span className="rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold text-white">
          Undo
        </span>
      </div>
    </div>
  )
}
