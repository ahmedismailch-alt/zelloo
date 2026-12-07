"use client"

import Image from "next/image"
import { conversionCopy, heroCopy, reservationCopy, useLang } from "./language-switcher"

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
  const r = reservationCopy[lang]
  const c = conversionCopy[lang]
  const isRtl = lang === "ar"

  return (
    <div className="max-w-[1200px] mx-auto px-6 pt-16 grid md:grid-cols-2 gap-10" dir={isRtl ? "rtl" : "ltr"}>
      <div>
        <h1 className="text-[34px] sm:text-[56px] md:text-[40px] lg:text-[56px] font-black leading-[1.02] sm:leading-[0.95] text-balance">
          {t.headline[0]} {t.headline[1]}
          <span className="mt-2 block text-[24px] leading-tight text-[#c41e24] sm:mt-0 sm:text-[56px] md:text-[40px] lg:text-[56px] sm:leading-[0.95] sm:text-inherit">
            {t.headline[2]}
          </span>
        </h1>
        <p className="text-gray-500 mt-4">{t.channels}</p>

        <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-black px-3 py-1.5 text-sm font-semibold text-white">
          <span className="size-2 rounded-full bg-white" aria-hidden="true" />
          {r.heroBadge}
        </p>

        <div className="flex flex-wrap gap-2 mt-4">
          <span className="inline-flex items-center gap-1.5 text-base font-bold bg-green-50 text-green-700 px-4 py-2 rounded-2xl text-pretty">
            {t.badge1}
          </span>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold bg-green-50 text-green-700 px-3 py-1.5 rounded-full">
            {t.badge2}
          </span>
        </div>

        <div className="flex flex-wrap gap-3 mt-5">
          <a href="/dashboard" data-cta className="bg-[#c41e24] text-white font-bold px-8 py-3 rounded-lg min-h-11 flex items-center">
            {t.cta}
          </a>
          <a
            href={`/demo?lang=${lang}`}
            className="border border-black text-black font-bold px-8 py-3 rounded-lg min-h-11 flex items-center"
          >
            {t.demo}
          </a>
        </div>
        <p className="text-sm text-gray-500 mt-3">{t.ctaNote}</p>

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-[#c41e24] shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 9.7a1 1 0 111.4-1.4l3.8 3.8 6.8-6.8a1 1 0 011.4 0z" />
            </svg>
            <span className="text-sm text-gray-600">{t.check1}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-[#c41e24] shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 9.7a1 1 0 111.4-1.4l3.8 3.8 6.8-6.8a1 1 0 011.4 0z" />
            </svg>
            <span className="text-sm text-gray-600">{t.check2}</span>
          </div>
        </div>
        <p className="mt-4 border-t border-black/5 pt-4 text-sm text-gray-500 text-pretty">{c.trustLine}</p>
      </div>

      <div className="flex justify-center pt-2" dir="ltr" aria-hidden="true">
        <div className="relative w-full max-w-[300px]">
          <div className="absolute -inset-5 bg-[#c41e24]/5 rounded-[56px] -z-10" />

          {/* Floating live notification chip */}
          <div className="landing-pop-in absolute -left-3 sm:-left-8 -top-3 z-20 bg-white rounded-xl shadow-xl border border-black/5 px-3.5 py-2.5 flex items-center gap-2.5 [animation-delay:600ms]">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="landing-ping absolute inline-flex h-full w-full rounded-full bg-[#c41e24] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#c41e24]" />
            </span>
            <div className="leading-tight">
              <div className="text-[10px] font-bold">Neue Bestellung</div>
              <div className="text-[9px] text-gray-400">QR-Code · jetzt</div>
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
                  <span className="font-bold">Bestellungen</span>
                  <div className="text-[11px] text-white/70 -mt-0.5">Heute · 24 Bestellungen</div>
                </div>
                <span className="relative flex h-2.5 w-2.5">
                  <span className="landing-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white" />
                </span>
              </div>
              <div className="flex gap-1.5 px-3 pt-3 bg-[#f7f7f7] text-[11px] font-semibold">
                <span className="rounded-full bg-black px-2.5 py-1 text-white">Alle 3</span>
                <span className="rounded-full bg-white px-2.5 py-1 text-gray-600 border border-black/5">Tische</span>
                <span className="rounded-full bg-white px-2.5 py-1 text-gray-600 border border-black/5">Abholung</span>
              </div>
              <div className="p-3 bg-[#f7f7f7] space-y-2.5 min-h-[260px]">
                <div className="landing-pop-in bg-white p-4 rounded-xl shadow-md border border-[#c41e24]/20 ring-1 ring-[#c41e24]/10 [animation-delay:300ms]">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Neu</span>
                    <span className="text-[11px] text-gray-400">vor 12 Sek.</span>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between gap-3">
                    <div>
                      <div className="font-black">Tisch 4 · #1024</div>
                      <div className="text-sm text-gray-600">2x Dürüm Döner, 1x Caesar</div>
                      <div className="text-sm font-bold mt-1">CHF 34.50</div>
                    </div>
                    <FoodThumbs sources={["/landing/food-doener.jpg", "/landing/food-salat.jpg"]} />
                  </div>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-black/5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">In Arbeit</span>
                    <span className="text-[11px] text-gray-400">vor 3 Min.</span>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between gap-3">
                    <div>
                      <div className="font-black">Abholung · #1023</div>
                      <div className="text-sm text-gray-600">1x Cheeseburger, 2x Cola</div>
                    </div>
                    <FoodThumbs sources={["/landing/food-burger.jpg", "/landing/food-cola.jpg"]} />
                  </div>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-black/5 opacity-60">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">Fertig</span>
                    <span className="text-[11px] text-gray-400">vor 6 Min.</span>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between gap-3">
                    <div>
                      <div className="font-black">Tisch 2 · #1022</div>
                      <div className="text-sm text-gray-600">3x Pizza Margherita</div>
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
