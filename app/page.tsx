import Link from "next/link";
import { Logo } from "@/components/logo";
import { HeroContent } from "@/components/landing/hero-content"
import { LangProvider, LanguageSwitcher } from "@/components/landing/language-switcher"
import { PageSections } from "@/components/landing/page-sections"

export default function Page() {
  return (
    <LangProvider>
      <div className="bg-white min-h-screen">
        <div className="max-w-[1200px] mx-auto px-6 py-4 flex justify-between items-center gap-3">
          <Logo size="md" label="ZELLOO.CH" />
          <div className="flex items-center gap-2">
            <Link
              href="/eat"
              className="inline-flex min-h-11 items-center rounded-full bg-black px-4 text-sm font-bold text-white"
            >
              Zelloo Eat
            </Link>
            <span className="hidden sm:inline-flex text-xs border px-3 py-1 rounded-full">🇨🇭 Made in Switzerland</span>
            <LanguageSwitcher />
          </div>
        </div>

        <HeroContent />

        <PageSections />
      </div>
    </LangProvider>
  )
}
