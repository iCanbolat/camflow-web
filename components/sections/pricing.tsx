import { Check } from "lucide-react"

import { Reveal } from "@/components/shared/reveal"
import { SectionHeading } from "@/components/shared/section-heading"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { pricingTiers } from "@/lib/content"
import { cn } from "@/lib/utils"

export function Pricing() {
  return (
    <section id="pricing" className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Pricing"
          title="Plans that match the crew"
          subtitle="Every plan starts with a 7-day free trial — full access, no credit card. Choose your plan when it ends."
        />

        <div className="mt-14 grid items-start gap-6 lg:grid-cols-3">
          {pricingTiers.map((tier, i) => (
            <Reveal key={tier.id} delay={i * 130}>
              <div
                className={cn(
                  "relative overflow-hidden rounded-3xl border border-border bg-card shadow-sm",
                  tier.popular &&
                    "border-tier-pro shadow-xl ring-1 ring-tier-pro lg:-mt-4"
                )}
              >
                <div className={cn("h-1.5", tier.accentBar)} />
                <div className="p-8">
                  <div className="flex items-center justify-between">
                    <Badge className={tier.badgeClass}>{tier.name}</Badge>
                    {tier.popular && (
                      <Badge className="bg-tier-pro text-white">
                        Most popular
                      </Badge>
                    )}
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">
                    {tier.tagline}
                  </p>
                  <p className="mt-5">
                    <span className="text-4xl font-extrabold tracking-tight">
                      {tier.price}
                    </span>
                    <span className="ml-2 text-sm text-muted-foreground">
                      {tier.period}
                    </span>
                  </p>
                  <ul className="mt-6 space-y-3">
                    {tier.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2.5 text-sm"
                      >
                        <Check className="size-4 shrink-0 text-brand" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant={tier.popular ? "default" : "outline"}
                    size="lg"
                    className="mt-8 w-full"
                  >
                    {tier.cta}
                  </Button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-muted-foreground">
          Billed monthly, per active user. Prices in USD.
        </p>
      </div>
    </section>
  )
}
