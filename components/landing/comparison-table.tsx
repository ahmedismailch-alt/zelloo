"use client"

import { useLang, type Lang } from "./language-switcher"

type Copy = {
  title: string
  zelloo: string
  others: string
  rows: { label: string; zelloo: string; others: string }[]
  note: string
}

const copy: Record<Lang, Copy> = {
  de: {
    title: "Zelloo im Vergleich",
    zelloo: "Zelloo",
    others: "Externe Bestellplattformen",
    rows: [
      { label: "Kosten pro Bestellung", zelloo: "Keine Provision", others: "Provision pro Bestellung" },
      { label: "Monatliche Kosten", zelloo: "Fix CHF 39", others: "Schwankt mit Ihrem Umsatz" },
      { label: "Ihre Gäste", zelloo: "Bestellen über Ihren eigenen Link", others: "Bestellen in der Plattform-App" },
      { label: "Start", zelloo: "Menü per Foto oder PDF, am selben Tag", others: "Je nach Anbieter" },
      { label: "MWST und Buchhaltung", zelloo: "Tagesabschluss und CSV im Abo", others: "Je nach Anbieter" },
    ],
    note: "Allgemeine Gegenüberstellung. Konditionen externer Plattformen variieren je nach Anbieter.",
  },
  fr: {
    title: "Zelloo en comparaison",
    zelloo: "Zelloo",
    others: "Plateformes de commande externes",
    rows: [
      { label: "Coût par commande", zelloo: "Aucune commission", others: "Commission par commande" },
      { label: "Coût mensuel", zelloo: "Fixe CHF 39", others: "Varie avec votre chiffre d'affaires" },
      { label: "Vos clients", zelloo: "Commandent via votre propre lien", others: "Commandent dans l'app de la plateforme" },
      { label: "Démarrage", zelloo: "Carte par photo ou PDF, le jour même", others: "Selon le prestataire" },
      { label: "TVA et comptabilité", zelloo: "Clôture du jour et CSV inclus", others: "Selon le prestataire" },
    ],
    note: "Comparaison générale. Les conditions des plateformes externes varient selon le prestataire.",
  },
  it: {
    title: "Zelloo a confronto",
    zelloo: "Zelloo",
    others: "Piattaforme d'ordine esterne",
    rows: [
      { label: "Costo per ordine", zelloo: "Nessuna commissione", others: "Commissione per ordine" },
      { label: "Costo mensile", zelloo: "Fisso CHF 39", others: "Varia con il vostro fatturato" },
      { label: "I vostri clienti", zelloo: "Ordinano dal vostro link", others: "Ordinano nell'app della piattaforma" },
      { label: "Avvio", zelloo: "Menu da foto o PDF, in giornata", others: "Dipende dal fornitore" },
      { label: "IVA e contabilità", zelloo: "Chiusura giornaliera e CSV inclusi", others: "Dipende dal fornitore" },
    ],
    note: "Confronto generale. Le condizioni delle piattaforme esterne variano a seconda del fornitore.",
  },
  en: {
    title: "How Zelloo compares",
    zelloo: "Zelloo",
    others: "External ordering platforms",
    rows: [
      { label: "Cost per order", zelloo: "No commission", others: "Commission on each order" },
      { label: "Monthly cost", zelloo: "Fixed CHF 39", others: "Varies with your sales" },
      { label: "Your guests", zelloo: "Order through your own link", others: "Order inside the platform's app" },
      { label: "Getting started", zelloo: "Menu from a photo or PDF, same day", others: "Depends on the provider" },
      { label: "VAT and bookkeeping", zelloo: "Daily closing and CSV included", others: "Depends on the provider" },
    ],
    note: "General comparison. Terms of external platforms vary by provider.",
  },
  ar: {
    title: "Zelloo بالمقارنة",
    zelloo: "Zelloo",
    others: "منصات الطلب الخارجية",
    rows: [
      { label: "التكلفة لكل طلب", zelloo: "بدون عمولة", others: "عمولة على كل طلب" },
      { label: "التكلفة الشهرية", zelloo: "ثابتة 39 فرنك", others: "بتتغير مع مبيعاتك" },
      { label: "زبائنك", zelloo: "بيطلبوا من رابطك الخاص", others: "بيطلبوا من تطبيق المنصة" },
      { label: "البداية", zelloo: "المنيو من صورة أو PDF، بنفس اليوم", others: "حسب المزوّد" },
      { label: "الضريبة والمحاسبة", zelloo: "إغلاق يومي وCSV مشمولين", others: "حسب المزوّد" },
    ],
    note: "مقارنة عامة. شروط المنصات الخارجية بتختلف حسب المزوّد.",
  },
  tr: {
    title: "Zelloo karşılaştırması",
    zelloo: "Zelloo",
    others: "Harici sipariş platformları",
    rows: [
      { label: "Sipariş başına maliyet", zelloo: "Komisyon yok", others: "Her siparişte komisyon" },
      { label: "Aylık maliyet", zelloo: "Sabit CHF 39", others: "Cironuza göre değişir" },
      { label: "Müşterileriniz", zelloo: "Kendi bağlantınızdan sipariş verir", others: "Platformun uygulamasında sipariş verir" },
      { label: "Başlangıç", zelloo: "Fotoğraf veya PDF'den menü, aynı gün", others: "Sağlayıcıya göre değişir" },
      { label: "KDV ve muhasebe", zelloo: "Gün sonu ve CSV dahil", others: "Sağlayıcıya göre değişir" },
    ],
    note: "Genel karşılaştırma. Harici platformların koşulları sağlayıcıya göre değişir.",
  },
}

export function ComparisonTable() {
  const { lang } = useLang()
  const c = copy[lang]

  return (
    <div className="mt-12 md:mt-16 max-w-3xl mx-auto">
      <h3 className="text-2xl md:text-3xl font-black text-center text-balance">{c.title}</h3>

      <div className="mt-6 grid grid-cols-2 gap-2 px-1 text-xs font-bold uppercase tracking-wide text-gray-500">
        <span className="px-3">{c.zelloo}</span>
        <span className="px-3">{c.others}</span>
      </div>

      <ul className="mt-2 flex flex-col gap-3">
        {c.rows.map((row) => (
          <li key={row.label} className="rounded-2xl border p-3">
            <p className="px-1 pb-2 text-sm font-bold text-gray-600">{row.label}</p>
            <div className="grid grid-cols-2 gap-2">
              <p className="rounded-xl bg-black px-3 py-3 text-sm font-semibold leading-snug text-white text-pretty">
                {row.zelloo}
              </p>
              <p className="rounded-xl bg-gray-100 px-3 py-3 text-sm leading-snug text-gray-700 text-pretty">
                {row.others}
              </p>
            </div>
          </li>
        ))}
      </ul>

      <p className="mt-4 text-center text-sm text-gray-500 text-pretty">{c.note}</p>
    </div>
  )
}
