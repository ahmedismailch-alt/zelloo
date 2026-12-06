"use client"

import { useLang, type Lang } from "./language-switcher"

const includedCopy: Record<Lang, { title: string; items: string[] }> = {
  de: {
    title: "Alles inklusive",
    items: [
      "Bestellseite mit QR-Code",
      "Dashboard mit lautem Bestell-Alarm",
      "Menü per KI-Import oder von Hand",
      "Statistiken und Tagesabschluss",
      "MWST-Export als CSV",
      "0% Kommission pro Bestellung",
    ],
  },
  fr: {
    title: "Tout est inclus",
    items: [
      "Page de commande avec QR code",
      "Tableau de bord avec alarme sonore",
      "Menu par import IA ou à la main",
      "Statistiques et clôture du jour",
      "Export TVA en CSV",
      "0% de commission par commande",
    ],
  },
  it: {
    title: "Tutto incluso",
    items: [
      "Pagina d'ordine con QR code",
      "Dashboard con allarme sonoro",
      "Menu con import IA o a mano",
      "Statistiche e chiusura giornaliera",
      "Export IVA in CSV",
      "0% di commissione per ordine",
    ],
  },
  en: {
    title: "Everything included",
    items: [
      "Ordering page with QR code",
      "Dashboard with a loud order alarm",
      "Menu via AI import or by hand",
      "Statistics and daily closing",
      "VAT export as CSV",
      "0% commission per order",
    ],
  },
  ar: {
    title: "كل شي مشمول",
    items: [
      "صفحة طلب مع رمز QR",
      "لوحة تحكم مع تنبيه صوتي عالي للطلبات",
      "المنيو بالاستيراد بالذكاء الاصطناعي أو يدوياً",
      "إحصائيات وإغلاق اليوم",
      "تصدير الضريبة بملف CSV",
      "0% عمولة على كل طلب",
    ],
  },
  tr: {
    title: "Her şey dahil",
    items: [
      "QR kodlu sipariş sayfası",
      "Yüksek sesli sipariş alarmlı panel",
      "Yapay zeka ile veya elle menü",
      "İstatistikler ve gün sonu raporu",
      "KDV dışa aktarımı (CSV)",
      "Sipariş başına %0 komisyon",
    ],
  },
}

export function PricingIncluded() {
  const { lang } = useLang()
  const copy = includedCopy[lang]

  return (
    <div
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="mx-auto mt-6 w-full max-w-md rounded-2xl border border-white/10 bg-white/5 px-6 py-6 text-start"
    >
      <h3 className="text-sm font-bold uppercase tracking-wide text-gray-400">{copy.title}</h3>
      <ul className="mt-4 flex flex-col gap-3">
        {copy.items.map((item) => (
          <li key={item} className="flex items-start gap-3 text-sm font-semibold leading-snug">
            <svg className="mt-0.5 h-4 w-4 shrink-0 text-white" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 9.7a1 1 0 111.4-1.4l3.8 3.8 6.8-6.8a1 1 0 011.4 0z" />
            </svg>
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}
