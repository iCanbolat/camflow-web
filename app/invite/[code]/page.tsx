import type { Metadata } from "next"
import Link from "next/link"

import { InviteLanding } from "@/components/invite/invite-landing"
import { Logo } from "@/components/shared/logo"

export const metadata: Metadata = {
  title: "Join your team on CamFlow",
  description:
    "You've been invited to a CamFlow team. Open the app or download it to join.",
  robots: { index: false },
}

// Must match the iOS InviteLinks alphabet: 8 chars, no 0/O/1/I/L.
const CODE_PATTERN = /^[2-9ABCDEFGHJKMNPQRSTUVWXYZ]{8}$/

export default async function InvitePage({
  params,
}: {
  params: Promise<{ code: string }>
}) {
  const { code } = await params
  const normalized = decodeURIComponent(code).trim().toUpperCase()
  const validCode = CODE_PATTERN.test(normalized) ? normalized : null

  return (
    <main className="flex min-h-svh flex-col">
      <header className="mx-auto w-full max-w-3xl px-4 pt-8 sm:px-6">
        <Link href="/" aria-label="CamFlow home">
          <Logo />
        </Link>
      </header>
      <InviteLanding code={validCode} />
    </main>
  )
}
