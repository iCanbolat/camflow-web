import { ARMeasureScreen } from "@/components/mockups/ar-measure-screen"
import { DualCameraScreen } from "@/components/mockups/dual-camera-screen"
import { PhoneFrame } from "@/components/mockups/phone-frame"
import { Reveal } from "@/components/shared/reveal"
import { SectionHeading } from "@/components/shared/section-heading"

export function PremiumFeatures() {
  return (
    <section id="premium" className="overflow-hidden bg-muted/40 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Premium"
          eyebrowClassName="bg-tier-premium/10 text-tier-premium"
          title="The Premium toolkit"
          subtitle="Two tools that replace a second camera operator and a tape measure."
        />

        <div className="mt-14 grid gap-16 md:grid-cols-2">
          <Reveal from="left" className="flex flex-col items-center">
            <div className="-rotate-2">
              <PhoneFrame className="w-65">
                <DualCameraScreen />
              </PhoneFrame>
            </div>
            <h3 className="mt-8 text-xl font-bold">Dual-camera recording</h3>
            <p className="mt-2 max-w-sm text-center text-sm text-muted-foreground">
              Film the work and narrate it at the same time. Front and back
              cameras record together and composite into a single video — no
              editing required.
            </p>
          </Reveal>

          <Reveal
            from="right"
            delay={120}
            className="flex flex-col items-center"
          >
            <div className="rotate-2">
              <PhoneFrame className="w-65">
                <ARMeasureScreen />
              </PhoneFrame>
            </div>
            <h3 className="mt-8 text-xl font-bold">AR measurement</h3>
            <p className="mt-2 max-w-sm text-center text-sm text-muted-foreground">
              Tap two points, get the distance — LiDAR-assisted when available.
              Snapshot it with the measurements baked in, straight into the
              project.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
