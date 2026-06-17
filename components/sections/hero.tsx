import { Download } from "lucide-react"

import { CameraScreen } from "@/components/mockups/camera-screen"
import { PhoneFrame } from "@/components/mockups/phone-frame"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 right-[8%] size-[28rem] rounded-full bg-brand/15 blur-3xl" />
        <div className="absolute top-44 -left-28 size-96 rounded-full bg-brand-amber/15 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 pt-32 pb-20 sm:px-6 lg:grid-cols-2 lg:pt-40 lg:pb-28">
        <div>
          <Badge className="animate-in bg-brand/10 text-brand duration-700 fade-in slide-in-from-bottom-4">
            Built for field crews
          </Badge>
          <h1 className="mt-5 animate-in text-4xl font-extrabold tracking-tight text-balance delay-100 duration-700 fill-mode-backwards fade-in slide-in-from-bottom-6 sm:text-5xl lg:text-6xl">
            Your jobsite,{" "}
            <span className="bg-linear-to-r from-brand to-brand-amber bg-clip-text text-transparent">
              documented.
            </span>
          </h1>
          <p className="mt-6 max-w-lg animate-in text-lg text-pretty text-muted-foreground delay-200 duration-700 fill-mode-backwards fade-in slide-in-from-bottom-6">
            Point, shoot, done. Every photo lands in the right project — stamped
            with where and when it was taken. Works with zero bars of signal.
          </p>
          <div className="mt-8 flex animate-in flex-wrap items-center gap-3 delay-300 duration-700 fill-mode-backwards fade-in slide-in-from-bottom-6">
            <Button size="lg" className="h-11 px-5 text-base">
              <Download className="size-5" />
              Download for iOS
            </Button>
            <Button
              nativeButton={false}
              render={<a href="#features" />}
              variant="outline"
              size="lg"
              className="h-11 px-5 text-base"
            >
              See it in action
            </Button>
          </div>
          <p className="mt-6 animate-in text-sm text-muted-foreground delay-500 duration-700 fill-mode-backwards fade-in">
            Built for construction, renovation, restoration & service crews.
          </p>
        </div>

        <div className="flex animate-in justify-center delay-200 duration-1000 fill-mode-backwards zoom-in-95 fade-in lg:justify-end">
          <div className="animate-float motion-reduce:animate-none">
            <PhoneFrame className="w-65 sm:w-70">
              <CameraScreen />
            </PhoneFrame>
          </div>
        </div>
      </div>
    </section>
  )
}
