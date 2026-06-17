import { FileText, ImagePlus, Share2 } from "lucide-react"

import { ReportPage } from "@/components/mockups/report-page"
import { Reveal } from "@/components/shared/reveal"
import { SectionHeading } from "@/components/shared/section-heading"

const steps = [
  {
    icon: ImagePlus,
    title: "Pick photos",
    description: "Filter by tag, select what matters, skip the rest.",
  },
  {
    icon: FileText,
    title: "Arrange & note",
    description: "Drag to reorder, add notes, choose 1, 2, or 4 per page.",
  },
  {
    icon: Share2,
    title: "Share the PDF",
    description: "Branded cover, GPS stamps, checklist summary — done.",
  },
]

export function ReportBuilder() {
  return (
    <section id="reports" className="overflow-hidden py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Reports"
            title="From photos to client-ready PDF in 3 taps"
            subtitle="Stop pasting photos into documents at 9 PM. CamFlow turns a day's captures into a polished, branded report before you leave the driveway."
          />
          <ul className="mt-10 space-y-6">
            {steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 120}>
                <li className="flex items-start gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand/10">
                    <step.icon className="size-5 text-brand" />
                  </span>
                  <div>
                    <p className="font-semibold">
                      <span className="mr-2 text-sm font-bold text-brand">
                        {i + 1}.
                      </span>
                      {step.title}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>

        {/* fanned paper stack */}
        <Reveal from="right" className="relative mx-auto h-96 w-80">
          <ReportPage
            variant="photos"
            className="absolute top-8 left-0 -rotate-6"
          />
          <ReportPage
            variant="photos"
            className="absolute top-4 left-16 rotate-2"
          />
          <ReportPage
            variant="cover"
            className="absolute top-0 left-8 -rotate-1 shadow-2xl"
          />
        </Reveal>
      </div>
    </section>
  )
}
