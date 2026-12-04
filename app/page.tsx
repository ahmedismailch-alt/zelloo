import Link from "next/link";
import { Logo } from "@/components/logo";
import { HeroContent } from "@/components/landing/hero-content"
import { LangProvider, LanguageSwitcher } from "@/components/landing/language-switcher"
import { PageSections } from "@/components/landing/page-sections"

export default function Page() {
  return (
    <LangProvider>
      <div className="bg-white min-h-screen">
        <header className="max-w-[1200px] mx-auto px-6 py-3 flex justify-between items-center gap-3">
          <Logo size="md" label="ZELLOO.CH" />
          <div className="flex items-center gap-1">
            <Link
              href="/eat"
              className="inline-flex min-h-11 items-center px-3 text-sm font-semibold text-gray-600 hover:text-black"
            >
              Zelloo Eat
            </Link>
            <span className="hidden md:inline-flex text-xs text-gray-500 px-3">Made in Switzerland</span>
            <LanguageSwitcher />
          </div>
        </header>

        <HeroContent />

        <PageSections />
      </div>
    </LangProvider>
  )
}
