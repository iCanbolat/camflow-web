"use client"

import { useState } from "react"
import { Check, Copy, Download, Smartphone } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const STEPS = [
  "Download CamFlow from the App Store.",
  "Sign up with your name and email.",
  "Tap “Have an invite code?” and enter the code above.",
]

export function InviteLanding({ code }: { code: string | null }) {
  const [copied, setCopied] = useState(false)

  const copyCode = async () => {
    if (!code) return
    await navigator.clipboard.writeText(`https://camflow.app/invite/${code}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // If the app is installed and the universal link association is live, users
  // normally never reach this page — this is the manual escape hatch.
  const openInApp = () => {
    if (!code) return
    window.location.href = `camflow://invite/${code}`
  }

  if (!code) {
    return (
      <section className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          This invite link isn&apos;t valid
        </h1>
        <p className="mt-4 max-w-md text-muted-foreground">
          The link looks incomplete or expired. Ask your team to share the
          invite again.
        </p>
      </section>
    )
  }

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
      <Badge className="bg-brand/10 text-brand">Team invite</Badge>
      <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
        You&apos;ve been invited to a team on CamFlow
      </h1>
      <p className="mt-4 max-w-md text-pretty text-muted-foreground">
        Open the link in the app to join, or use the invite code below after
        installing CamFlow.
      </p>

      <div className="mt-8 w-full max-w-sm rounded-2xl border border-border bg-card p-6 shadow-sm">
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          Your invite code
        </p>
        <p className="mt-2 font-mono text-3xl font-bold tracking-[0.3em]">
          {code}
        </p>
        <Button
          variant="outline"
          size="sm"
          className="mt-4"
          onClick={copyCode}
        >
          {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
          {copied ? "Copied!" : "Copy invite link"}
        </Button>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button size="lg" className="h-11 px-5 text-base" onClick={openInApp}>
          <Smartphone className="size-5" />
          Open in CamFlow
        </Button>
        {/* TODO: real App Store URL once the app is published. */}
        <Button
          nativeButton={false}
          render={<a href="#" />}
          variant="outline"
          size="lg"
          className="h-11 px-5 text-base"
        >
          <Download className="size-5" />
          Download for iOS
        </Button>
      </div>

      <ol className="mt-10 max-w-md space-y-3 text-left">
        {STEPS.map((step, index) => (
          <li key={step} className="flex items-start gap-3">
            <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-brand/10 text-xs font-bold text-brand">
              {index + 1}
            </span>
            <span className="text-sm text-muted-foreground">{step}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}
