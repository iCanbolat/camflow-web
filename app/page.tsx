/*
 * ─────────────────────────────────────────────────────────────────────────
 * ORIGINAL MARKETING SITE — preserved, not deleted.
 * The classic conversion-focused layout below has been replaced by the new
 * cinematic showcase SPA. To restore it, swap the active Page() export with
 * this composition (all section files still exist under components/sections).
 *
 * import { BeforeAfter } from "@/components/sections/before-after"
 * import { CtaFooter } from "@/components/sections/cta-footer"
 * import { Faq } from "@/components/sections/faq"
 * import { FeatureStack } from "@/components/sections/feature-stack"
 * import { Hero } from "@/components/sections/hero"
 * import { Navbar } from "@/components/sections/navbar"
 * import { OfflineStrip } from "@/components/sections/offline-strip"
 * import { PremiumFeatures } from "@/components/sections/premium-features"
 * import { Pricing } from "@/components/sections/pricing"
 * import { ReportBuilder } from "@/components/sections/report-builder"
 *
 * export default function Page() {
 *   return (
 *     <>
 *       <Navbar />
 *       <main>
 *         <Hero />
 *         <FeatureStack />
 *         <BeforeAfter />
 *         <PremiumFeatures />
 *         <ReportBuilder />
 *         <OfflineStrip />
 *         <Pricing />
 *         <Faq />
 *         <CtaFooter />
 *       </main>
 *     </>
 *   )
 * }
 * ─────────────────────────────────────────────────────────────────────────
 */

import { BeforeAfter } from "@/components/sections/before-after"
import { CtaFooter } from "@/components/sections/cta-footer"
import { Faq } from "@/components/sections/faq"
import { Navbar } from "@/components/sections/navbar"
import { OfflineStrip } from "@/components/sections/offline-strip"
import { Pricing } from "@/components/sections/pricing"
import { AmbientGlow } from "@/components/showcase/ambient-glow"
import { DeviceSequence } from "@/components/showcase/device-sequence"
import { PremiumSpotlight } from "@/components/showcase/premium-spotlight"
import { ScreenGallery } from "@/components/showcase/screen-gallery"
import { ShowcaseHero } from "@/components/showcase/showcase-hero"
import { StorageRing } from "@/components/showcase/storage-ring"

export default function Page() {
  return (
    <>
      <AmbientGlow />
      <Navbar />
      <main className="relative z-10">
        <ShowcaseHero />
        <DeviceSequence />
        <ScreenGallery />
        <BeforeAfter />
        <PremiumSpotlight />
        <StorageRing />
        <OfflineStrip />
        <Pricing />
        <Faq />
        <CtaFooter />
      </main>
    </>
  )
}
