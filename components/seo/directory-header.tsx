"use client"

import Link from "next/link"
import { Logo } from "@/components/logo"
import { LanguageSwitcher } from "@/components/landing/lang-context"

export function DirectoryHeader({ maxWidth = "max-w-[720px]" }: { maxWidth?: string }) {
  return (
    <header className={`${maxWidth} mx-auto px-5 py-4 flex justify-between items-center`} dir="ltr">
      <Link href="/" aria-label="ZELLOO.CH">
        <Logo size="md" label="ZELLOO.CH" />
      </Link>
      <LanguageSwitcher />
    </header>
  )
}
