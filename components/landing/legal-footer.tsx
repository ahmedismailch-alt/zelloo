"use client"

import { useLang, type Lang } from "./lang-context"

const legalCopy: Record<Lang, { imprint: string; privacy: string; terms: string }> = {
  de: { imprint: "Impressum", privacy: "Datenschutz", terms: "AGB" },
  fr: { imprint: "Mentions légales", privacy: "Confidentialité", terms: "CGV" },
  it: { imprint: "Impressum", privacy: "Privacy", terms: "CGC" },
  en: { imprint: "Imprint", privacy: "Privacy", terms: "Terms" },
  ar: { imprint: "بيانات الشركة", privacy: "الخصوصية", terms: "الشروط" },
  tr: { imprint: "Künye", privacy: "Gizlilik", terms: "Şartlar" },
}

const linkClass = "inline-flex min-h-11 items-center underline underline-offset-4 hover:text-foreground"

export function LegalFooter() {
  const { lang } = useLang()
  const t = legalCopy[lang]

  return (
    <footer
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="mx-auto max-w-2xl border-t border-black/5 px-5 py-6 text-sm text-gray-500"
    >
      <nav aria-label="Zelloo" className="flex flex-wrap items-center justify-center gap-x-5">
        <a href="/impressum" className={linkClass}>
          {t.imprint}
        </a>
        <a href="/privacy" className={linkClass}>
          {t.privacy}
        </a>
        <a href="/terms" className={linkClass}>
          {t.terms}
        </a>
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
