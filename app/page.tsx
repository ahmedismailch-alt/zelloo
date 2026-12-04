import { Logo } from "@/components/logo";
import { SiteNav } from "@/components/landing/site-nav"
import { HeroContent } from "@/components/landing/hero-content"
import { LangProvider, LanguageSwitcher } from "@/components/landing/language-switcher"
import { PageSections } from "@/components/landing/page-sections"

export default function Page() {
  return (
    <LangProvider>
      <div className="bg-white min-h-screen">
        <header className="relative">
          <div className="max-w-[1200px] mx-auto px-6 py-3 flex justify-between items-center gap-3">
            <Logo size="md" label="ZELLOO.CH" />
            <div className="flex items-center gap-1">
              <SiteNav />
              <LanguageSwitcher />
            </div>
          </div>
        </header>

        <HeroContent />

        <PageSections />
      </div>
    </LangProvider>
  )
}
