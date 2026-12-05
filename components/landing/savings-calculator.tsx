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
    note: "Unverbindliche Schätzung. Provisionen variieren je nach Anbieter. Zahlungsgebühren (z. B. Stripe, TWINT) sind separat und in keiner der beiden Rechnungen enthalten.",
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
    note: "Estimation non contractuelle. Les commissions varient selon le fournisseur. Les frais de paiement (p. ex. Stripe, TWINT) sont séparés et ne figurent dans aucun des deux calculs.",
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
    note: "Stima non vincolante. Le commissioni variano in base al fornitore. Le spese di pagamento (ad es. Stripe, TWINT) sono separate e non incluse in nessuno dei due calcoli.",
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
    note: "Non-binding estimate. Commissions vary by provider. Payment fees (e.g. Stripe, TWINT) are separate and not included in either figure.",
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
    note: "تقدير غير ملزم. تختلف العمولات حسب المزوّد. رسوم الدفع (مثل Stripe وTWINT) منفصلة وغير مشمولة في أي من الحسابين.",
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
    note: "Bağlayıcı olmayan tahmindir. Komisyonlar sağlayıcıya göre değişir. Ödeme ücretleri (ör. Stripe, TWINT) ayrıdır ve iki hesaba da dahil değildir.",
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

      <p className="mt-3 text-xs leading-relaxed text-gray-500 text-center text-pretty">{c.note}</p>
    </div>
  )
}
