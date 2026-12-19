"use client"

import { useId, useState } from "react"
import { useLang, type Lang } from "./language-switcher"

const ZELLOO_MONTHLY_CHF = 39

type Copy = {
  title: string
  subtitle: string
  orders: string
  value: string
  commission: string
  platformLabel: string
  zellooLabel: string
  savingsLabel: string
  perYear: string
  perMonth: string
  platformNote: string
  note: string
  noSavings: string
}

const copy: Record<Lang, Copy> = {
  de: {
    title: "Provision oder fixer Preis?",
    subtitle: "Rechnen Sie nach, was Sie mit Zelloo sparen können.",
    orders: "Bestellungen pro Monat",
    value: "Durchschnittlicher Bestellwert",
    commission: "Angenommene Plattform-Provision",
    platformLabel: "Mit Provision",
    zellooLabel: "Mit Zelloo",
    savingsLabel: "Ihre Ersparnis",
    perYear: "pro Jahr",
    perMonth: "pro Monat",
    platformNote:
      "Hinweis: Lieferplattformen verlangen oft bis zu 30 % Kommission. Mit Zelloo behalten Sie bei Direktbestellungen Ihrer Gäste 100 % – zum fixen Monatspreis.",
    note: "Unverbindliche Schätzung. Provisionen variieren je nach Plattform. Zelloo erhebt keine Gebühren auf Bestellungen; Ihre Gäste bezahlen wie gewohnt direkt bei Ihnen.",
    noSavings: "Bei diesen Werten ist eine Provision günstiger als der Fixpreis.",
  },
  fr: {
    title: "Commission ou prix fixe ?",
    subtitle: "Calculez ce que vous pouvez économiser avec Zelloo.",
    orders: "Commandes par mois",
    value: "Valeur moyenne d'une commande",
    commission: "Commission supposée de la plateforme",
    platformLabel: "Avec commission",
    zellooLabel: "Avec Zelloo",
    savingsLabel: "Votre économie",
    perYear: "par an",
    perMonth: "par mois",
    platformNote:
      "Remarque : les plateformes de livraison prélèvent souvent jusqu'à 30 % de commission. Avec Zelloo, vous conservez 100 % des commandes directes de vos clients, pour un prix mensuel fixe.",
    note: "Estimation non contractuelle. Les commissions varient selon la plateforme ; Zelloo ne prélève aucun frais sur les commandes ; vos clients paient directement chez vous, comme d'habitude.",
    noSavings: "Avec ces valeurs, une commission revient moins cher que le prix fixe.",
  },
  it: {
    title: "Commissione o prezzo fisso?",
    subtitle: "Calcoli quanto può risparmiare con Zelloo.",
    orders: "Ordini al mese",
    value: "Valore medio dell'ordine",
    commission: "Commissione ipotizzata della piattaforma",
    platformLabel: "Con commissione",
    zellooLabel: "Con Zelloo",
    savingsLabel: "Il suo risparmio",
    perYear: "all'anno",
    perMonth: "al mese",
    platformNote:
      "Nota: le piattaforme di consegna richiedono spesso fino al 30 % di commissione. Con Zelloo trattieni il 100 % degli ordini diretti dei tuoi ospiti, a un prezzo mensile fisso.",
    note: "Stima non vincolante. Le commissioni variano in base alla piattaforma; Zelloo non applica costi sugli ordini; i tuoi ospiti pagano direttamente da te, come sempre.",
    noSavings: "Con questi valori una commissione costa meno del prezzo fisso.",
  },
  en: {
    title: "Commission or fixed price?",
    subtitle: "Work out how much you could save with Zelloo.",
    orders: "Orders per month",
    value: "Average order value",
    commission: "Assumed platform commission",
    platformLabel: "With commission",
    zellooLabel: "With Zelloo",
    savingsLabel: "Your savings",
    perYear: "per year",
    perMonth: "per month",
    platformNote:
      "Note: delivery platforms often charge up to 30% commission. With Zelloo you keep 100% of your guests' direct orders, for a fixed monthly price.",
    note: "Non-binding estimate. Commissions vary by platform. Zelloo charges no fees on orders; your guests pay you directly, as usual.",
    noSavings: "At these values, a commission is cheaper than the fixed price.",
  },
  ar: {
    title: "عمولة أم سعر ثابت؟",
    subtitle: "احسب كم يمكنك أن توفّر مع Zelloo.",
    orders: "عدد الطلبات شهرياً",
    value: "متوسط قيمة الطلب",
    commission: "عمولة المنصة المفترضة",
    platformLabel: "مع العمولة",
    zellooLabel: "مع Zelloo",
    savingsLabel: "توفيرك",
    perYear: "في السنة",
    perMonth: "في الشهر",
    platformNote:
      "ملاحظة: غالباً ما تفرض منصات التوصيل عمولة تصل إلى 30%. مع Zelloo بتحتفظ بـ 100% من الطلبات المباشرة لضيوفك، بسعر شهري ثابت.",
    note: "تقدير غير ملزم. تختلف العمولات حسب المنصّة. Zelloo لا تأخذ أي رسوم على الطلبات؛ وضيوفك يدفعون عندك مباشرة كالعادة.",
    noSavings: "عند هذه القيم، تكون العمولة أرخص من السعر الثابت.",
  },
  tr: {
    title: "Komisyon mu, sabit fiyat mı?",
    subtitle: "Zelloo ile ne kadar tasarruf edebileceğinizi hesaplayın.",
    orders: "Aylık sipariş sayısı",
    value: "Ortalama sipariş tutarı",
    commission: "Varsayılan platform komisyonu",
    platformLabel: "Komisyonla",
    zellooLabel: "Zelloo ile",
    savingsLabel: "Tasarrufunuz",
    perYear: "yıllık",
    perMonth: "aylık",
    platformNote:
      "Not: Teslimat platformları genellikle %30'a kadar komisyon alır. Zelloo ile misafirlerinizin doğrudan siparişlerinin %100'ünü sabit aylık fiyatla elde tutarsınız.",
    note: "Bağlayıcı olmayan tahmindir. Komisyonlar platforma göre değişir. Zelloo siparişlerden ücret almaz; misafirleriniz her zamanki gibi doğrudan size öder.",
    noSavings: "Bu değerlerde komisyon, sabit fiyattan daha ucuzdur.",
  },
}

const chf = new Intl.NumberFormat("de-CH", { maximumFractionDigits: 0 })

function formatChf(amount: number) {
  return `CHF ${chf.format(Math.round(amount))}`
}

type SliderProps = {
  label: string
  display: string
  value: number
  min: number
  max: number
  step: number
  onChange: (value: number) => void
}

function Slider({ label, display, value, min, max, step, onChange }: SliderProps) {
  const id = useId()
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-semibold text-gray-700">
          {label}
        </label>
        <output htmlFor={id} className="text-lg font-black tabular-nums" dir="ltr">
          {display}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        dir="ltr"
        className="mt-2 block h-11 w-full cursor-pointer accent-[#c41e24]"
      />
    </div>
  )
}

export function SavingsCalculator() {
  const { lang } = useLang()
  const c = copy[lang]
  const [orders, setOrders] = useState(100)
  const [orderValue, setOrderValue] = useState(30)
  const [commission, setCommission] = useState(30)

  const platformCost = orders * orderValue * (commission / 100)
  const monthlySavings = platformCost - ZELLOO_MONTHLY_CHF
  const hasSavings = monthlySavings > 0

  return (
    <div className="mt-12 max-w-3xl mx-auto">
      <h3 className="text-2xl font-black text-center text-balance">{c.title}</h3>
      <p className="text-gray-500 text-center mt-1 text-pretty">{c.subtitle}</p>

      <div className="mt-6 rounded-3xl border p-5 md:p-7">
        <div className="grid gap-5 md:grid-cols-3 md:gap-6">
          <Slider
            label={c.orders}
            display={String(orders)}
            value={orders}
            min={10}
            max={1000}
            step={10}
            onChange={setOrders}
          />
          <Slider
            label={c.value}
            display={`CHF ${orderValue}`}
            value={orderValue}
            min={10}
            max={100}
            step={1}
            onChange={setOrderValue}
          />
          <Slider
            label={c.commission}
            display={`${commission}%`}
            value={commission}
            min={10}
            max={35}
            step={1}
            onChange={setCommission}
          />
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2" aria-live="polite">
          <div className="rounded-2xl border p-5 text-center">
            <p className="text-sm font-semibold text-gray-500">{c.platformLabel}</p>
            <p className="mt-2 text-3xl font-black text-gray-500 tabular-nums" dir="ltr">
              {formatChf(platformCost)}
            </p>
            <p className="mt-1 text-sm text-gray-500">{c.perMonth}</p>
          </div>
          <div className="rounded-2xl bg-black p-5 text-center text-white">
            <p className="text-sm font-semibold text-gray-300">{c.zellooLabel}</p>
            <p className="mt-2 text-3xl font-black tabular-nums" dir="ltr">
              {formatChf(ZELLOO_MONTHLY_CHF)}
            </p>
            <p className="mt-1 text-sm text-gray-300">{c.perMonth}</p>
          </div>
        </div>

        <div className="mt-3 rounded-2xl bg-[#f7f7f7] p-5 text-center" aria-live="polite">
          {hasSavings ? (
            <>
              <p className="text-sm font-semibold text-gray-600">{c.savingsLabel}</p>
              <p className="mt-1 text-4xl font-black tabular-nums text-[#c41e24]" dir="ltr">
                {formatChf(monthlySavings * 12)}
              </p>
              <p className="mt-1 text-sm text-gray-600">
                {c.perYear} <span dir="ltr">({formatChf(monthlySavings)} {c.perMonth})</span>
              </p>
            </>
          ) : (
            <p className="text-sm font-semibold text-gray-600 text-pretty">{c.noSavings}</p>
          )}
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-gray-700 text-center text-pretty">{c.platformNote}</p>
      <p className="mt-2 text-xs leading-relaxed text-gray-500 text-center text-pretty">{c.note}</p>
    </div>
  )
}
