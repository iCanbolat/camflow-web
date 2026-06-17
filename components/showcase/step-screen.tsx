import { AnnotationScreen } from "@/components/mockups/annotation-screen"
import { ProjectsScreen } from "@/components/mockups/projects-screen"
import { ReportPage } from "@/components/mockups/report-page"
import { CameraScreen } from "@/components/mockups/camera-screen"
import type { SequenceStep } from "@/lib/content"

/** A faux iOS app screen chrome for card-style visuals inside the phone. */
function AppScreen({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="relative flex h-full w-full flex-col bg-background px-3 pt-11 pb-4">
      <p className="absolute inset-x-0 top-0 flex h-11 items-center justify-center text-xs font-semibold">
        {title}
      </p>
      <div className="flex min-h-0 flex-1 items-center">{children}</div>
    </div>
  )
}

/** Renders the right mockup for a sequence step, framed to fill a phone screen. */
export function StepScreen({ screen }: { screen: SequenceStep["screen"] }) {
  switch (screen) {
    case "camera":
      return <CameraScreen />
    case "annotation":
      return (
        <AppScreen title="Annotate">
          <AnnotationScreen />
        </AppScreen>
      )
    case "projects":
      return (
        <AppScreen title="Maple St. Renovation">
          <ProjectsScreen />
        </AppScreen>
      )
    case "report":
      return (
        <div className="flex h-full w-full items-center justify-center bg-stone-100 p-5">
          <ReportPage variant="cover" className="w-full max-w-[13rem]" />
        </div>
      )
  }
}
