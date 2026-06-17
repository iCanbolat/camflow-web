import { Download } from "lucide-react"

import { Logo, LogoMark } from "@/components/shared/logo"
import { Reveal } from "@/components/shared/reveal"
import { Button } from "@/components/ui/button"

const footerLinks = [
  { href: "#features", label: "Features" },
  { href: "#before-after", label: "Before & After" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
]

export function CtaFooter() {
  return (
    <>
      <section id="get-started" className="px-4 pb-24 sm:px-6">
        <Reveal className="mx-auto max-w-6xl">
          <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-brand to-brand-amber px-6 py-16 text-center sm:px-16 sm:py-20">
            <LogoMark className="absolute -right-8 -bottom-10 size-44 opacity-15 sm:size-56" />
            <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-balance text-white sm:text-4xl">
              Stop losing jobsite photos in your camera roll.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-pretty text-white/85">
              Give every photo a project, a place, and a purpose — and turn them
              into client-ready reports before you leave the site.
            </p>
            <Button
              size="lg"
              className="mt-8 h-12 bg-white px-6 text-base font-semibold text-brand hover:bg-white/90"
            >
              <Download className="size-5" />
              Download for iOS
            </Button>
          </div>
        </Reveal>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 sm:px-6 md:flex-row">
          <a href="#top" aria-label="Back to top">
            <Logo />
          </a>
          <nav className="flex flex-wrap justify-center gap-6">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <p className="text-sm text-muted-foreground">© 2026 CamFlow</p>
        </div>
      </footer>
    </>
  )
}
