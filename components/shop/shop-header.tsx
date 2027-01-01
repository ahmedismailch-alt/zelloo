"use client";

import Link from "next/link";
import { Logo } from "@/components/logo";
import { LanguageSwitcher } from "@/components/landing/lang-context";

export function ShopHeader() {
  return (
    <header className="mx-auto flex w-full max-w-3xl items-center justify-between gap-3 px-5 py-4">
      <Link href="/" aria-label="ZELLOO.CH" className="inline-flex min-h-11 items-center">
        <Logo size="md" label="ZELLOO.CH" />
      </Link>
      <LanguageSwitcher />
    </header>
  );
}
