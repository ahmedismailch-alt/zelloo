"use client"

import Image from "next/image"
import { trackFunnel } from "@/lib/funnel"
import { heroCopy, useLang } from "./language-switcher"

type MockupCopy = {
  newOrder: string
  source: string
  title: string
  today: string
  all: string
  tables: string
  pickup: string
  badgeNew: string
  badgeBusy: string
  badgeDone: string
  ago12s: string
  ago3m: string
  ago6m: string
  table: string
  items1: string
  items2: string
  items3: string
}

const mockupCopy: Record<string, MockupCopy> = {
  de: {
    newOrder: "Neue Bestellung",
    source: "QR-Code · jetzt",
    title: "Bestellungen",
    today: "Heute · 24 Bestellungen",
    all: "Alle 3",
    tables: "Tische",
    pickup: "Abholung",
    badgeNew: "Neu",
    badgeBusy: "In Arbeit",
    badgeDone: "Fertig",
    ago12s: "vor 12 Sek.",
    ago3m: "vor 3 Min.",
    ago6m: "vor 6 Min.",
    table: "Tisch",
    items1: "2x Dürüm Döner, 1x Caesar",
    items2: "1x Cheeseburger, 2x Cola",
    items3: "3x Pizza Margherita",
  },
  fr: {
    newOrder: "Nouvelle commande",
    source: "QR code · à l'instant",
    title: "Commandes",
    today: "Aujourd'hui · 24 commandes",
    all: "Toutes 3",
    tables: "Tables",
    pickup: "À emporter",
    badgeNew: "Nouveau",
    badgeBusy: "En cours",
    badgeDone: "Prêt",
    ago12s: "il y a 12 s",
    ago3m: "il y a 3 min",
    ago6m: "il y a 6 min",
    table: "Table",
    items1: "2x Dürüm Döner, 1x Caesar",
    items2: "1x Cheeseburger, 2x Cola",
    items3: "3x Pizza Margherita",
  },
  it: {
    newOrder: "Nuovo ordine",
    source: "QR code · adesso",
    title: "Ordini",
    today: "Oggi · 24 ordini",
    all: "Tutti 3",
    tables: "Tavoli",
    pickup: "Asporto",
    badgeNew: "Nuovo",
    badgeBusy: "In corso",
    badgeDone: "Pronto",
    ago12s: "12 sec fa",
    ago3m: "3 min fa",
    ago6m: "6 min fa",
    table: "Tavolo",
    items1: "2x Dürüm Döner, 1x Caesar",
    items2: "1x Cheeseburger, 2x Cola",
    items3: "3x Pizza Margherita",
  },
  en: {
    newOrder: "New order",
    source: "QR code · just now",
    title: "Orders",
    today: "Today · 24 orders",
    all: "All 3",
    tables: "Tables",
    pickup: "Pickup",
    badgeNew: "New",
    badgeBusy: "In progress",
    badgeDone: "Ready",
    ago12s: "12 sec ago",
    ago3m: "3 min ago",
    ago6m: "6 min ago",
    table: "Table",
    items1: "2x Dürüm Döner, 1x Caesar",
    items2: "1x Cheeseburger, 2x Cola",
    items3: "3x Pizza Margherita",
  },
  ar: {
    newOrder: "طلب جديد",
    source: "رمز QR · الآن",
    title: "الطلبات",
    today: "اليوم · 24 طلباً",
    all: "الكل 3",
    tables: "الطاولات",
    pickup: "استلام",
    badgeNew: "جديد",
    badgeBusy: "قيد التحضير",
    badgeDone: "جاهز",
    ago12s: "منذ 12 ث",
    ago3m: "منذ 3 د",
    ago6m: "منذ 6 د",
    table: "طاولة",
    items1: "2x دورم دونر، 1x سيزر",
    items2: "1x تشيز برغر، 2x كولا",
    items3: "3x بيتزا مارغريتا",
  },
  tr: {
    newOrder: "Yeni sipariş",
    source: "QR kod · şimdi",
    title: "Siparişler",
    today: "Bugün · 24 sipariş",
    all: "Tümü 3",
    tables: "Masalar",
    pickup: "Gel-al",
    badgeNew: "Yeni",
    badgeBusy: "Hazırlanıyor",
    badgeDone: "Hazır",
    ago12s: "12 sn önce",
    ago3m: "3 dk önce",
    ago6m: "6 dk önce",
    table: "Masa",
    items1: "2x Dürüm Döner, 1x Caesar",
    items2: "1x Cheeseburger, 2x Cola",
    items3: "3x Pizza Margherita",
  },
}

function FoodThumbs({ sources }: { sources: string[] }) {
  return (
    <div className="flex shrink-0 -space-x-2">
      {sources.map((src) => (
        <Image
          key={src}
          src={src}
          alt=""
          width={40}
          height={40}
          className="size-10 rounded-full object-cover ring-2 ring-white"
        />
      ))}
    </div>
  )
}

export function HeroContent() {
  const { lang } = useLang()
  const t = heroCopy[lang]
  const isRtl = lang === "ar"
  const m = mockupCopy[lang] ?? mockupCopy.de

  return (
    <div className="max-w-[1200px] mx-auto px-6 pt-16 grid md:grid-cols-2 gap-10" dir={isRtl ? "rtl" : "ltr"}>
      <div>
        <h1 className="text-[34px] sm:text-[56px] md:text-[40px] lg:text-[56px] font-black leading-[1.02] sm:leading-[0.95] text-balance">
          {t.headline[0]} {t.headline[1]}
          <span className="mt-2 block text-[24px] leading-tight text-[#c41e24] sm:mt-0 sm:text-[56px] md:text-[40px] lg:text-[56px] sm:leading-[0.95] sm:text-inherit">
            {t.headline[2]}
          </span>
        </h1>
        <p className="mt-5 text-base leading-relaxed text-gray-700 text-pretty sm:text-lg">{t.channels}</p>

        <div className="flex flex-wrap gap-3 mt-6">
          <a href="/signup" data-cta className="bg-[#c41e24] text-white font-bold px-8 py-3 rounded-lg min-h-11 flex items-center">
            {t.cta}
          </a>
          <a
            href={`/demo?lang=${lang}`}
            onClick={() => trackFunnel("demo_click")}
            className="border border-black text-black font-bold px-8 py-3 rounded-lg min-h-11 flex items-center"
          >
            {t.demo}
          </a>
        </div>
        <p className="text-sm text-gray-500 mt-3">{t.ctaNote}</p>
      </div>

      <div className="flex justify-center pt-2" dir="ltr" aria-hidden="true">
        <div className="relative w-full max-w-[300px]">
          <div className="absolute -inset-5 bg-[#c41e24]/5 rounded-[56px] -z-10" />

          {/* Floating live notification chip */}
          <div className="landing-pop-in absolute -left-3 sm:-left-8 -top-9 z-20 bg-white rounded-xl shadow-xl border border-black/5 px-3.5 py-2.5 flex items-center gap-2.5 [animation-delay:600ms]">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="landing-ping absolute inline-flex h-full w-full rounded-full bg-[#c41e24] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#c41e24]" />
            </span>
            <div className="leading-tight">
              <div className="text-[10px] font-bold">{m.newOrder}</div>
              <div className="text-[9px] text-gray-400">{m.source}</div>
            </div>
          </div>

          <div className="w-full bg-black p-2.5 rounded-[44px] shadow-2xl ring-1 ring-white/10">
            <div className="bg-white rounded-[36px] overflow-hidden relative">
              <div className="flex items-center justify-between px-6 pt-3.5 pb-1 text-[11px] font-semibold text-black">
                <span>9:41</span>
                <div className="absolute left-1/2 -translate-x-1/2 top-2 w-24 h-6 bg-black rounded-full" />
                <span>100%</span>
              </div>
              <div className="bg-[#c41e24] text-white px-4 py-3.5 flex items-center justify-between">
                <div>
                  <span className="font-bold">{m.title}</span>
                  <div className="text-[11px] text-white/70 -mt-0.5">{m.today}</div>
                </div>
                <span className="relative flex h-2.5 w-2.5">
                  <span className="landing-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white" />
                </span>
              </div>
              <div className="flex gap-1.5 px-3 pt-3 bg-[#f7f7f7] text-[11px] font-semibold">
                <span className="rounded-full bg-black px-2.5 py-1 text-white">{m.all}</span>
                <span className="rounded-full bg-white px-2.5 py-1 text-gray-600 border border-black/5">{m.tables}</span>
                <span className="rounded-full bg-white px-2.5 py-1 text-gray-600 border border-black/5">{m.pickup}</span>
              </div>
              <div className="p-3 bg-[#f7f7f7] space-y-2.5 min-h-[260px]">
                <div className="landing-pop-in bg-white p-4 rounded-xl shadow-md border border-[#c41e24]/20 ring-1 ring-[#c41e24]/10 [animation-delay:300ms]">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold bg-green-100 text-green-700 px-2 py-0.5 rounded-full">{m.badgeNew}</span>
                    <span className="sr-only">, </span>
                    <span className="text-[11px] text-gray-400">{m.ago12s}</span>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between gap-3">
                    <div>
                      <div className="font-black"><bdi>{m.table} 4</bdi> · <bdi>#1024</bdi></div>
                      <div className="text-sm text-gray-600">{m.items1}</div>
                      <div className="text-sm font-bold mt-1">CHF 34.50</div>
                    </div>
                    <FoodThumbs sources={["/landing/food-doener.jpg", "/landing/food-salat.jpg"]} />
                  </div>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-black/5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">{m.badgeBusy}</span>
                    <span className="sr-only">, </span>
                    <span className="text-[11px] text-gray-400">{m.ago3m}</span>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between gap-3">
                    <div>
                      <div className="font-black"><bdi>{m.pickup}</bdi> · <bdi>#1023</bdi></div>
                      <div className="text-sm text-gray-600">{m.items2}</div>
                    </div>
                    <FoodThumbs sources={["/landing/food-burger.jpg", "/landing/food-cola.jpg"]} />
                  </div>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-black/5 opacity-60">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">{m.badgeDone}</span>
                    <span className="sr-only">, </span>
                    <span className="text-[11px] text-gray-400">{m.ago6m}</span>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between gap-3">
                    <div>
                      <div className="font-black"><bdi>{m.table} 2</bdi> · <bdi>#1022</bdi></div>
                      <div className="text-sm text-gray-600">{m.items3}</div>
                    </div>
                    <FoodThumbs sources={["/landing/food-pizza.jpg"]} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
