"use client"

import { useEffect, useRef, useState } from "react"

import { cn } from "@/lib/utils"

type RevealProps = {
  children: React.ReactNode
  className?: string
  /** Animation delay in ms, for staggering siblings */
  delay?: number
  from?: "bottom" | "left" | "right"
}

const slideClass = {
  bottom: "slide-in-from-bottom-6",
  left: "slide-in-from-left-10",
  right: "slide-in-from-right-10",
}

export function Reveal({
  children,
  className,
  delay = 0,
  from = "bottom",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={cn(
        visible
          ? cn(
              "animate-in duration-700 fill-mode-backwards fade-in motion-reduce:animate-none",
              slideClass[from]
            )
          : "opacity-0 motion-reduce:opacity-100",
        className
      )}
      style={delay ? { animationDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  )
}
