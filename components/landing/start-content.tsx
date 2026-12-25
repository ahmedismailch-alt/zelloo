"use client"

import Link from "next/link"
import { Logo } from "@/components/logo"
import { LanguageSwitcher, useLang } from "@/components/landing/lang-context"
import { LegalFooter } from "@/components/landing/legal-footer"
import { SocialProof } from "@/components/landing/social-proof"
import { StartFaq } from "@/components/landing/start-faq"
import { StartScreenshots } from "@/components/landing/start-screenshots"
import {
  START_FINAL_CTA_ID,
  START_HERO_CTA_ID,
  StartStickyCta,
} from "@/components/landing/start-sticky-cta"
import { StartVideo } from "@/components/landing/start-video"
import { useCookieBannerVisible } from "@/components/landing/use-cookie-banner-visible"
import { startCopy } from "@/lib/i18n/start-copy"
import { trackPixel } from "@/lib/meta-pixel"
import { trackFunnel } from "@/lib/funnel"

export function StartContent() {
  const { lang } = useLang()
  const bannerVisible = useCookieBannerVisible()
  const t = startCopy[lang]

  return (
    <div dir={lang === "ar" ? "rtl" : "ltr"} className="min-h-screen bg-white text-zinc-900">
      <header className="mx-auto flex max-w-2xl items-center justify-between gap-3 px-5 py-3">
        <Logo size="md" label="ZELLOO.CH" />
        <div dir="ltr">
          <LanguageSwitcher />
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-5 pb-16">
        <section className="pt-6">
          <h1 className="text-balance text-3xl font-bold leading-tight sm:text-4xl">
            {t.headline}
          </h1>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-zinc-600">{t.sub}</p>

          <p className="mt-6 text-base font-semibold">{t.priceLine}</p>
          <p className="mt-1 text-sm text-zinc-500">{t.priceNote}</p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              id={START_HERO_CTA_ID}
              href="/signup"
              className="flex min-h-12 items-center justify-center rounded-lg bg-[#c41e24] px-6 text-base font-semibold text-white"
            >
              {t.ctaPrimary}
            </Link>
            <Link
              href="/demo"
              onClick={() => {
                trackPixel("ViewContent", { content_name: "demo_click" })
                trackFunnel("demo_click")
              }}
              className="flex min-h-12 items-center justify-center rounded-lg border border-zinc-300 px-6 text-base font-semibold text-zinc-900"
            >
              {t.ctaDemo}
            </Link>
          </div>
          <p className="mt-3 text-sm text-zinc-500">{t.ctaNote}</p>
        </section>

        <section className="mt-12 rounded-2xl bg-zinc-50 p-5">
          <h2 className="text-xl font-bold">{t.stepsTitle}</h2>
          <ol className="mt-4 list-decimal space-y-2 ps-5 leading-relaxed text-zinc-700">
            {t.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>

        <StartVideo />
        <StartScreenshots />
        <SocialProof />

        <section className="mt-12">
          <h2 className="text-xl font-bold">{t.featuresTitle}</h2>
          <ul className="mt-4 divide-y divide-zinc-200">
            {t.features.map((feature) => (
              <li key={feature.title} className="py-4">
                <p className="font-semibold">{feature.title}</p>
                <p className="mt-1 leading-relaxed text-zinc-600">{feature.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-8 space-y-3 text-sm leading-relaxed text-zinc-600">
          <p>{t.paymentNote}</p>
          <p>{t.deliveryNote}</p>
        </section>

        <StartFaq />

        <section className="mt-12 rounded-2xl bg-zinc-900 p-6 text-white">
          <h2 className="text-balance text-2xl font-bold">{t.finalTitle}</h2>
          <p className="mt-2 text-sm text-zinc-300">{t.priceLine}</p>
          <Link
            id={START_FINAL_CTA_ID}
            href="/signup"
            className="mt-5 flex min-h-12 items-center justify-center rounded-lg bg-[#c41e24] px-6 text-base font-semibold text-white"
          >
            {t.ctaPrimary}
          </Link>
          <p className="mt-4 text-sm text-zinc-400">{t.contact}</p>
        </section>
      </main>
      <div className={bannerVisible ? "pb-48 md:pb-0" : "pb-24 md:pb-0"}>
        <LegalFooter />
      </div>
      <StartStickyCta label={t.ctaPrimary} />
    </div>
  )
}
