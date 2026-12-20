"use client"

import Link from "next/link"
import { Logo } from "@/components/logo"
import { aboutCopy } from "@/lib/i18n/about-copy"
import { LanguageSwitcher, useLang } from "./lang-context"
import { LegalFooter } from "./legal-footer"

export function AboutContent() {
  const { lang } = useLang()
  const t = aboutCopy[lang]

  return (
    <div className="bg-white min-h-screen" dir={lang === "ar" ? "rtl" : "ltr"}>
      <div className="max-w-[1200px] mx-auto px-6 py-4 flex justify-between items-center gap-3">
        <Link href="/" aria-label="ZELLOO.CH">
          <Logo size="md" label="ZELLOO.CH" />
        </Link>
        <div className="flex items-center gap-2" dir="ltr">
          <LanguageSwitcher />
          <a
            href="/login"
            className="inline-flex min-h-11 items-center text-sm font-semibold border border-black/10 px-4 rounded-full hover:bg-gray-50"
          >
            {t.dashboard}
          </a>
        </div>
      </div>

      <main className="max-w-[720px] mx-auto px-6 py-12 md:py-16">
        <span className="text-xs font-semibold text-[#c41e24] bg-[#c41e24]/10 px-3 py-1 rounded-full">
          {t.badge}
        </span>

        <h1 className="text-[40px] md:text-[48px] font-black leading-[1.05] mt-5 text-balance">{t.title}</h1>

        <p className="text-gray-600 text-lg leading-relaxed mt-6">{t.p1}</p>
        <p className="text-gray-600 text-lg leading-relaxed mt-5">{t.p2}</p>
        <p className="text-gray-600 text-lg leading-relaxed mt-5">{t.p3}</p>

        <div className="mt-10 border-s-4 border-[#c41e24] ps-5">
          <p className="text-black text-xl font-bold leading-snug text-pretty">{t.quote}</p>
        </div>

        <p className="text-gray-600 text-lg leading-relaxed mt-10">{t.p4}</p>

        <div className="mt-12 grid sm:grid-cols-3 gap-4">
          <div className="border border-black/10 rounded-2xl p-5">
            <div className="text-2xl font-black">🇨🇭</div>
            <p className="text-sm font-semibold mt-2">{t.cardSwissTitle}</p>
            <p className="text-sm text-gray-500 mt-1">{t.cardSwissText}</p>
          </div>
          <div className="border border-black/10 rounded-2xl p-5">
            <div className="text-2xl font-black">{t.cardCommissionLabel}</div>
            <p className="text-sm font-semibold mt-2">{t.cardCommissionTitle}</p>
            <p className="text-sm text-gray-500 mt-1">{t.cardCommissionText}</p>
          </div>
          <div className="border border-black/10 rounded-2xl p-5">
            <div className="text-2xl font-black">{t.cardAutoLabel}</div>
            <p className="text-sm font-semibold mt-2">{t.cardAutoTitle}</p>
            <p className="text-sm text-gray-500 mt-1">{t.cardAutoText}</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col sm:flex-row gap-3">
          <a
            href="/signup"
            className="bg-[#c41e24] text-white font-bold px-8 py-3 min-h-11 rounded-lg text-center"
          >
            {t.ctaRegister}
          </a>
          <a
            href="/pricing"
            className="border border-black/10 font-semibold px-8 py-3 min-h-11 rounded-lg text-center hover:bg-gray-50"
          >
            {t.ctaPricing}
          </a>
        </div>
      </main>
      <LegalFooter />
    </div>
  )
}
