import { Logo } from "@/components/shared/logo"
import { Button } from "@/components/ui/button"

const navLinks = [
  { href: "#workflow", label: "Workflow" },
  { href: "#gallery", label: "Screens" },
  { href: "#before-after", label: "Before & After" },
  { href: "#premium", label: "Premium" },
  { href: "#pricing", label: "Pricing" },
]

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#top" aria-label="CamFlow home">
          <Logo />
        </a>
        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </div>
        <Button nativeButton={false} render={<a href="#get-started" />} size="lg">
          Get CamFlow
        </Button>
      </nav>
    </header>
  )
}
