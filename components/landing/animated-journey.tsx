"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

const STEP_DURATION_MS = 6400

type Step = { title: string; description: string }

function Check({ className = "w-3 h-3 text-white" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 9.7a1 1 0 111.4-1.4l3.8 3.8 6.8-6.8a1 1 0 011.4 0z" />
    </svg>
  )
}

function Scene({ phase, children }: { phase: "a" | "b"; children: React.ReactNode }) {
  return (
    <div
      className="absolute inset-0"
      style={{
        opacity: phase === "a" ? 1 : 0,
        animation: `journey-scene-${phase} ${STEP_DURATION_MS}ms linear forwards`,
      }}
    >
      {children}
    </div>
  )
}

function StageLabel({ phase, a, b }: { phase: "a" | "b"; a: string; b: string }) {
  return (
    <div
      className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 whitespace-nowrap rounded-full bg-gray-900 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white"
      style={{
        opacity: phase === "a" ? 1 : 0,
        animation: `journey-scene-${phase} ${STEP_DURATION_MS}ms linear forwards`,
      }}
    >
      {phase === "a" ? a : b}
    </div>
  )
}

function QrScene() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center">
      <div className="relative">
        <div className="w-36 h-36 rounded-2xl bg-white border-2 border-gray-900 grid grid-cols-5 grid-rows-5 gap-1 p-2">
          {[1, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 1, 0, 1, 0, 0, 1, 1, 0, 1, 1, 0, 1, 1].map((filled, i) => (
            <div key={i} className={filled ? "bg-gray-900 rounded-[1px]" : ""} />
          ))}
        </div>
        <div
          className="absolute inset-0 border-2 border-[#c41e24] rounded-2xl"
          style={{ animation: "journey-scan 3.2s ease-in-out infinite" }}
        />
      </div>
      <span className="mt-5 text-xs font-bold text-gray-500 bg-gray-100 px-3 py-1.5 rounded-full">
        Tisch 4 · Scannen zum Bestellen
      </span>
    </div>
  )
}

function ItemSheetScene() {
  return (
    <div className="absolute inset-0 flex flex-col">
      <div className="relative h-[130px] shrink-0">
        <Image src="/landing/food-doener.jpg" alt="" fill sizes="290px" className="object-cover" />
      </div>
      <div className="px-4 pt-3">
        <div className="font-black text-lg leading-tight">Dürüm Kebab</div>
        <div className="font-bold text-sm text-gray-900 mt-0.5">CHF 16.90</div>
      </div>
      <div className="mt-3 border-t-4 border-gray-100 px-4 pt-3 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="font-black text-sm">Wähle dein Protein</div>
            <div className="text-[11px] text-gray-500">Eine Auswahl</div>
          </div>
          <span className="text-[10px] font-bold bg-gray-100 text-gray-800 px-2 py-1 rounded-md">Pflicht</span>
        </div>
        <div className="mt-2 flex items-center justify-between py-2.5 border-b border-gray-100">
          <span className="text-sm text-gray-900">Poulet</span>
          <span className="size-5 rounded-full bg-gray-900 flex items-center justify-center">
            <span className="size-2 rounded-full bg-white" />
          </span>
        </div>
        <div className="flex items-center justify-between py-2.5">
          <div>
            <div className="text-sm text-gray-900">Rind</div>
            <div className="text-[11px] text-gray-500">+CHF 1.00</div>
          </div>
          <span className="size-5 rounded-full border-2 border-gray-300" />
        </div>
      </div>
      <div className="p-3 border-t border-gray-100">
        <div className="bg-[#c41e24] text-white text-center font-bold text-sm rounded-xl py-2.5">
          1 in den Warenkorb · CHF 16.90
        </div>
      </div>
    </div>
  )
}

function CartScene() {
  const rows = [
    { name: "Dürüm Kebab", sub: "Poulet, Salat, Tomaten, Joghurtsauce", price: "21.40" },
    { name: "Ayran", sub: "", price: "4.50" },
    { name: "Baklava", sub: "", price: "6.50" },
  ]
  return (
    <div className="absolute inset-0 flex flex-col p-3">
      <div className="bg-gray-900 text-white rounded-xl px-4 py-2.5 flex items-center justify-between text-sm font-bold">
        <span>Warenkorb</span>
        <span>CHF 32.40</span>
      </div>
      <div className="mt-2 flex-1">
        {rows.map((row) => (
          <div key={row.name} className="flex items-center justify-between gap-2 py-2 border-b border-gray-200">
            <div className="min-w-0">
              <div className="font-bold text-sm">{row.name}</div>
              {row.sub && <div className="text-[11px] text-gray-500 leading-snug">{row.sub}</div>}
              <div className="text-xs font-bold mt-0.5">CHF {row.price}</div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0 text-xs font-bold">
              <span className="size-6 rounded-full border border-gray-900 flex items-center justify-center">−</span>
              <span>1</span>
              <span className="size-6 rounded-full border border-gray-900 flex items-center justify-center">+</span>
            </div>
          </div>
        ))}
        <div className="grid grid-cols-2 gap-2 mt-2.5">
          <span className="bg-gray-900 text-white text-center text-xs font-bold rounded-lg py-2">Abholung</span>
          <span className="border border-gray-300 text-center text-xs font-bold rounded-lg py-2">Lieferung</span>
        </div>
        <div className="mt-2 rounded-lg border border-gray-900 px-3 py-2 text-xs text-gray-800">Ohne Zwiebel bitte</div>
      </div>
      <div className="relative bg-[#c41e24] text-white text-center font-bold text-sm rounded-xl py-2.5">
        Bestellen · CHF 32.40
        <span
          className="absolute right-6 top-1/2 size-8 -mt-4 rounded-full border-2 border-white/80"
          style={{ animation: "journey-tap 1.6s ease-out infinite" }}
        />
      </div>
    </div>
  )
}

function DashboardScene() {
  return (
    <div className="absolute inset-0 bg-[#0a0a0a]">
      <div className="px-4 py-3 flex items-center justify-between">
        <span className="text-white font-bold text-sm">Bestellungen</span>
        <span className="w-2 h-2 rounded-full bg-[#25D366]" style={{ animation: "journey-pulse 1.4s ease-in-out infinite" }} />
      </div>
      <div className="px-4">
        <div className="bg-white rounded-2xl p-4 ring-2 ring-[#c41e24]/40" style={{ animation: "journey-bounce-in 0.5s ease-out" }}>
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold bg-[#c41e24]/10 text-[#c41e24] px-2 py-0.5 rounded-full">Neu</span>
            <span className="sr-only">, </span>
            <span className="text-[11px] text-gray-400">vor 2 Sek.</span>
          </div>
          <div className="font-black mt-2">Abholung · #1031</div>
          <div className="text-[13px] text-gray-600 mt-0.5 leading-snug">
            1x Dürüm Kebab (Poulet), 1x Ayran, 1x Baklava
          </div>
          <div className="text-[12px] text-gray-500 mt-1">Hinweis: Ohne Zwiebel bitte</div>
          <div className="text-sm font-bold mt-2">CHF 32.40</div>
          <div className="relative mt-3 bg-[#c41e24] text-white text-center font-bold text-sm rounded-xl py-2.5">
            Annehmen
            <span
              className="absolute right-6 top-1/2 size-9 -mt-[18px] rounded-full border-2 border-white/80"
              style={{ animation: "journey-tap 1.6s ease-out infinite" }}
            />
          </div>
        </div>
        <div className="bg-white/5 rounded-2xl p-4 mt-3 opacity-50 flex items-center justify-between gap-2">
          <div>
            <div className="font-black text-white text-sm">Tisch 2 · #1030</div>
            <div className="text-xs text-gray-500 mt-0.5">2x Pizza Margherita</div>
          </div>
          <Image src="/landing/food-pizza.jpg" alt="" width={40} height={40} className="size-10 rounded-full object-cover" />
        </div>
      </div>
    </div>
  )
}

function GuestStatusScene() {
  const stages = ["Bestellung gesendet", "Bestätigt", "In Zubereitung", "Bereit zur Abholung"]
  return (
    <div className="absolute inset-0 flex flex-col p-4">
      <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Bestellung #1031</div>
      <div
        className="mt-2 rounded-2xl bg-[#2f7d3f] text-white px-4 py-4"
        style={{ animation: "journey-bounce-in 0.5s ease-out" }}
      >
        <div className="font-black text-lg leading-tight">Danke für Ihre Bestellung!</div>
        <div className="text-xs text-white/80 mt-1">Das Restaurant hat Ihre Bestellung bestätigt.</div>
      </div>
      <ul className="mt-5 space-y-3">
        {stages.map((label, i) => {
          const done = i <= 1
          return (
            <li key={label} className="flex items-center gap-3">
              <span
                className={`size-6 rounded-full flex items-center justify-center shrink-0 ${
                  done ? "bg-[#2f7d3f]" : "border-2 border-gray-300"
                }`}
              >
                {done && <Check />}
              </span>
              <span className={`text-sm ${done ? "font-bold text-gray-900" : "text-gray-400"}`}>{label}</span>
            </li>
          )
        })}
      </ul>
      <div className="mt-auto rounded-xl bg-gray-50 px-3 py-2.5 text-[11px] text-gray-500 leading-snug">
        Sie erhalten eine Benachrichtigung, sobald Ihre Bestellung bereit ist.
      </div>
    </div>
  )
}

export function AnimatedJourney({ steps }: { steps: readonly [Step, Step, Step] }) {
  const [activeStep, setActiveStep] = useState(0)
  const [inView, setInView] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = rootRef.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting))
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!inView) return
    const timeout = setTimeout(() => {
      setActiveStep((prev) => (prev + 1) % steps.length)
    }, STEP_DURATION_MS)
    return () => clearTimeout(timeout)
  }, [inView, activeStep, steps.length])

  return (
    <div ref={rootRef} className="grid md:grid-cols-[1fr_1.1fr] gap-10 items-center">
      <div className="space-y-3 order-2 md:order-1">
        {steps.map((step, index) => {
          const isActive = index === activeStep
          return (
            <button
              key={step.title}
              type="button"
              onClick={() => setActiveStep(index)}
              aria-current={isActive ? "step" : undefined}
              className={`w-full text-left rounded-2xl px-5 py-4 transition-colors ${
                isActive ? "bg-white shadow-sm" : "bg-transparent"
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`w-7 h-7 rounded-full text-xs font-black flex items-center justify-center shrink-0 transition-colors ${
                    isActive ? "bg-[#c41e24] text-white" : "bg-gray-200 text-gray-500"
                  }`}
                >
                  {index + 1}
                </span>
                <h3 className={`font-bold text-sm md:text-base ${isActive ? "text-black" : "text-gray-500"}`}>
                  {step.title}
                </h3>
              </div>
              {isActive && <p className="text-gray-500 text-sm mt-2 leading-relaxed pl-10">{step.description}</p>}
              {isActive && (
                <div className="pl-10 mt-3">
                  <div className="h-1 bg-gray-200 rounded-full overflow-hidden w-full max-w-[160px]">
                    <div
                      key={activeStep}
                      className="h-full bg-[#c41e24] rounded-full"
                      style={{ animation: `journey-progress ${STEP_DURATION_MS}ms linear forwards` }}
                    />
                  </div>
                </div>
              )}
            </button>
          )
        })}
      </div>

      <div className="order-1 md:order-2 flex justify-center pt-3" aria-hidden="true">
        <div className="relative w-[290px] h-[420px]">
          <div
            key={activeStep}
            className="absolute inset-0 bg-white rounded-[28px] shadow-xl ring-1 ring-black/5 overflow-hidden"
            style={{ animation: "journey-fade-in 0.4s ease-out" }}
          >
            {activeStep === 0 && <QrScene />}
            {activeStep === 1 && (
              <>
                <Scene phase="a">
                  <ItemSheetScene />
                </Scene>
                <Scene phase="b">
                  <CartScene />
                </Scene>
              </>
            )}
            {activeStep === 2 && (
              <>
                <Scene phase="a">
                  <DashboardScene />
                </Scene>
                <Scene phase="b">
                  <GuestStatusScene />
                </Scene>
              </>
            )}
          </div>
          {activeStep === 1 && (
            <>
              <StageLabel phase="a" a="Gast wählt aus" b="" />
              <StageLabel phase="b" a="" b="Gast bestellt" />
            </>
          )}
          {activeStep === 2 && (
            <>
              <StageLabel phase="a" a="Im Restaurant" b="" />
              <StageLabel phase="b" a="" b="Ihr Gast sieht" />
            </>
          )}
        </div>
      </div>

      <style>{`
        @keyframes journey-progress {
          from { width: 0%; }
          to { width: 100%; }
        }
        @keyframes journey-scan {
          0%, 100% { transform: scale(1); opacity: 0.6; }
          50% { transform: scale(1.04); opacity: 1; }
        }
        @keyframes journey-pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        @keyframes journey-bounce-in {
          0% { transform: scale(0.92) translateY(6px); opacity: 0; }
          100% { transform: scale(1) translateY(0); opacity: 1; }
        }
        @keyframes journey-fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes journey-scene-a {
          0%, 46% { opacity: 1; }
          54%, 100% { opacity: 0; }
        }
        @keyframes journey-scene-b {
          0%, 46% { opacity: 0; }
          54%, 100% { opacity: 1; }
        }
        @keyframes journey-tap {
          0% { transform: scale(0.6); opacity: 0; }
          30% { opacity: 1; }
          100% { transform: scale(1.5); opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          [style*="journey-"] { animation: none !important; }
        }
      `}</style>
    </div>
  )
}
