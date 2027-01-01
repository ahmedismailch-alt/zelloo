"use client"

import { resetConsent } from "@/lib/cookie-consent"
import { useLang, type Lang } from "./lang-context"

const legalCopy: Record<Lang, { imprint: string; privacy: string; terms: string; cookies: string; shop: string }> = {
  de: { imprint: "Impressum", privacy: "Datenschutz", terms: "AGB", cookies: "Cookie-Einstellungen", shop: "Shop" },
  fr: { imprint: "Mentions légales", privacy: "Confidentialité", terms: "CGV", cookies: "Paramètres des cookies", shop: "Boutique" },
  it: { imprint: "Impressum", privacy: "Privacy", terms: "CGC", cookies: "Impostazioni cookie", shop: "Shop" },
  en: { imprint: "Imprint", privacy: "Privacy", terms: "Terms", cookies: "Cookie settings", shop: "Shop" },
  ar: { imprint: "بيانات الشركة", privacy: "الخصوصية", terms: "الشروط", cookies: "إعدادات الكوكيز", shop: "المتجر" },
  tr: { imprint: "Künye", privacy: "Gizlilik", terms: "Şartlar", cookies: "Çerez ayarları", shop: "Mağaza" },
}

const linkClass = "inline-flex min-h-11 items-center underline underline-offset-4 hover:text-foreground"

export function CookieSettingsButton({ className = linkClass }: { className?: string }) {
  const { lang } = useLang()
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim()
  const hasPixel = Boolean(pixelId && /^\d{8,20}$/.test(pixelId))

  if (!hasPixel) return null

  return (
    <button type="button" onClick={resetConsent} className={className}>
      {legalCopy[lang].cookies}
    </button>
  )
}

export function LegalFooter() {
  const { lang } = useLang()
  const t = legalCopy[lang]

  return (
    <footer
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="mx-auto max-w-2xl border-t border-black/5 px-5 py-6 text-sm text-gray-500"
    >
      <nav aria-label="Zelloo" className="flex flex-wrap items-center justify-center gap-x-5">
        <a href="/shop" className={linkClass}>
          {t.shop}
        </a>
        <a href="/impressum" className={linkClass}>
          {t.imprint}
        </a>
        <a href="/privacy" className={linkClass}>
          {t.privacy}
        </a>
        <a href="/terms" className={linkClass}>
          {t.terms}
        </a>
        <CookieSettingsButton />

        <a href="mailto:info@zelloo.ch" className={linkClass}>
          info@zelloo.ch
        </a>
        <a href="tel:+41445053220" dir="ltr" className={linkClass}>
          +41 44 505 32 20
        </a>
      </nav>
    </footer>
  )
}
