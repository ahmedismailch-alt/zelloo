"use client"

import { useLang, type Lang } from "./language-switcher"

type Reason = { lead: string; text: string }

const whyCopy: Record<Lang, { title: string; reasons: [Reason, Reason, Reason] }> = {
  de: {
    title: "Warum Gastronomen Zelloo testen:",
    reasons: [
      { lead: "Kein Risiko:", text: "15 Tage kostenlos testen, ohne Kreditkarte und ohne Vertragsbindung." },
      {
        lead: "Schweizer Standards:",
        text: "Preise in CHF, Abo-Zahlung per TWINT oder Karte sowie automatische MWST-Übersicht (8.1 % und 2.6 %).",
      },
      {
        lead: "Sofort einsatzbereit:",
        text: "In ca. 10 Minuten eingerichtet – am Tisch, per Link oder als Reservierung.",
      },
    ],
  },
  fr: {
    title: "Pourquoi les restaurateurs testent Zelloo :",
    reasons: [
      { lead: "Aucun risque :", text: "15 jours d'essai gratuit, sans carte de crédit et sans engagement." },
      {
        lead: "Standards suisses :",
        text: "Prix en CHF, abonnement payable par TWINT ou carte, ainsi qu'un aperçu automatique de la TVA (8.1 % et 2.6 %).",
      },
      {
        lead: "Prêt tout de suite :",
        text: "Configuré en 10 minutes environ – à table, par lien ou en réservation.",
      },
    ],
  },
  it: {
    title: "Perché i ristoratori provano Zelloo:",
    reasons: [
      { lead: "Nessun rischio:", text: "15 giorni di prova gratuita, senza carta di credito e senza vincoli." },
      {
        lead: "Standard svizzeri:",
        text: "Prezzi in CHF, abbonamento pagabile con TWINT o carta, con riepilogo automatico dell'IVA (8.1 % e 2.6 %).",
      },
      {
        lead: "Subito operativo:",
        text: "Configurato in circa 10 minuti – al tavolo, tramite link o come prenotazione.",
      },
    ],
  },
  en: {
    title: "Why restaurateurs try Zelloo:",
    reasons: [
      { lead: "No risk:", text: "Try it free for 15 days, no credit card and no contract." },
      {
        lead: "Swiss standards:",
        text: "Prices in CHF, subscription payable by TWINT or card, plus an automatic VAT overview (8.1% and 2.6%).",
      },
      {
        lead: "Ready right away:",
        text: "Set up in about 10 minutes – at the table, via link or as a reservation.",
      },
    ],
  },
  ar: {
    title: "لماذا يجرّب أصحاب المطاعم Zelloo:",
    reasons: [
      { lead: "بدون مخاطرة:", text: "15 يوماً تجريبياً مجانياً، بدون بطاقة ائتمان وبدون عقد." },
      {
        lead: "معايير سويسرية:",
        text: "الأسعار بالفرنك السويسري، والاشتراك يُدفع بـ TWINT أو البطاقة، مع ملخص ضريبة القيمة المضافة تلقائياً (8.1% و2.6%).",
      },
      {
        lead: "جاهز فوراً:",
        text: "يتم إعداده خلال 10 دقائق تقريباً – على الطاولة أو عبر رابط أو كحجز.",
      },
    ],
  },
  tr: {
    title: "İşletmeciler neden Zelloo'yu deniyor:",
    reasons: [
      { lead: "Risk yok:", text: "15 gün ücretsiz deneme, kredi kartı ve sözleşme gerekmez." },
      {
        lead: "İsviçre standartları:",
        text: "CHF fiyatları, abonelik TWINT veya kartla ödenir, ayrıca otomatik KDV özeti (%8.1 ve %2.6).",
      },
      {
        lead: "Hemen kullanıma hazır:",
        text: "Yaklaşık 10 dakikada kurulur – masada, bağlantıyla veya rezervasyon olarak.",
      },
    ],
  },
}

export function WhyTestBox() {
  const { lang } = useLang()
  const copy = whyCopy[lang]

  return (
    <section dir={lang === "ar" ? "rtl" : "ltr"} aria-labelledby="why-test-title" className="py-10 md:py-16">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mx-auto max-w-3xl rounded-2xl border border-black/10 bg-gray-50 p-6 md:p-8">
          <h2 id="why-test-title" className="text-balance text-2xl font-black md:text-3xl">
            {copy.title}
          </h2>
          <ul className="mt-5 flex flex-col gap-4">
            {copy.reasons.map((reason) => (
              <li key={reason.lead} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#c41e24] text-white">
                  <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 9.7a1 1 0 111.4-1.4l3.8 3.8 6.8-6.8a1 1 0 011.4 0z" />
                  </svg>
                </span>
                <p className="text-pretty leading-relaxed text-gray-700">
                  <strong className="font-bold text-black">{reason.lead}</strong> {reason.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
