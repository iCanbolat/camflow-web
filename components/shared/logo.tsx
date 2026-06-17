import { cn } from "@/lib/utils"

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 280 280"
      aria-hidden="true"
      className={cn("size-8", className)}
    >
      <defs>
        <linearGradient id="camflow-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FF6B35" />
          <stop offset="1" stopColor="#F7B32B" />
        </linearGradient>
      </defs>
      <g transform="translate(150, 140)">
        <g transform="rotate(-14) translate(-46,0)">
          <rect
            x="-72"
            y="-72"
            width="144"
            height="144"
            rx="22"
            fill="url(#camflow-grad)"
            opacity="0.28"
          />
        </g>
        <g transform="rotate(-7) translate(-22,0)">
          <rect
            x="-72"
            y="-72"
            width="144"
            height="144"
            rx="22"
            fill="url(#camflow-grad)"
            opacity="0.55"
          />
        </g>
        <rect
          x="-72"
          y="-72"
          width="144"
          height="144"
          rx="22"
          fill="url(#camflow-grad)"
        />
        <circle
          cx="0"
          cy="0"
          r="42"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="15"
        />
        <circle cx="0" cy="0" r="14" fill="#FFFFFF" opacity="0.9" />
        <path
          d="M-54 -54 h20 M-54 -54 v20"
          stroke="#FFFFFF"
          strokeWidth="9"
          strokeLinecap="round"
          opacity="0.85"
        />
      </g>
    </svg>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <LogoMark className="size-7" />
      <span className="text-lg font-extrabold tracking-tight">
        Cam<span className="text-brand">Flow</span>
      </span>
    </span>
  )
}
