"use client"

import { useLang, type Lang } from "./language-switcher"

const trustCopy: Record<Lang, { items: [string, string, string]; imprint: string; privacy: string }> = {
  de: {
    items: ["Preise in CHF", "MWST 8.1% und 2.6% getrennt", "Läuft im Browser, ohne App"],
    imprint: "Impressum",
    privacy: "Datenschutz",
  },
  fr: {
    items: ["Prix en CHF", "TVA 8.1% et 2.6% séparée", "Dans le navigateur, sans appli"],
    imprint: "Mentions légales",
    privacy: "Confidentialité",
  },
  it: {
    items: ["Prezzi in CHF", "IVA 8.1% e 2.6% separata", "Nel browser, senza app"],
    imprint: "Impressum",
    privacy: "Privacy",
  },
  en: {
    items: ["Prices in CHF", "VAT 8.1% and 2.6% split", "Runs in the browser, no app"],
    imprint: "Imprint",
    privacy: "Privacy",
  },
  ar: {
    items: ["الأسعار بالفرنك السويسري", "ضريبة 8.1% و2.6% بشكل منفصل", "بالمتصفح بدون تطبيق"],
    imprint: "بيانات الشركة",
    privacy: "الخصوصية",
  },
  tr: {
    items: ["Fiyatlar CHF cinsinden", "KDV %8.1 ve %2.6 ayrı", "Tarayıcıda çalışır, uygulama yok"],
    imprint: "Künye",
    privacy: "Gizlilik",
  },
}

export function TrustStrip() {
  const { lang } = useLang()
  const copy = trustCopy[lang]

  return (
    <section
      aria-label="Zelloo"
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="border-y border-black/5 bg-white py-6"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-4 px-6">
        <ul className="flex flex-col items-center gap-2 text-sm font-semibold text-gray-700 sm:flex-row sm:gap-8">
          {copy.items.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <svg className="h-4 w-4 shrink-0 text-[#c41e24]" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 9.7a1 1 0 111.4-1.4l3.8 3.8 6.8-6.8a1 1 0 011.4 0z" />
              </svg>
              {item}
            </li>
          ))}
        </ul>
        <p className="flex items-center gap-4 text-sm text-gray-500">
          <a href="/impressum" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-black">
            {copy.imprint}
          </a>
          <a href="/privacy" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-black">
            {copy.privacy}
          </a>
        </p>
      </div>
    </section>
  )
}
