"use client"

import { useState } from "react"
import type { Lang } from "./language-switcher"

const COLLAPSED_COUNT = 6

const toggleCopy: Record<Lang, { more: string; less: string }> = {
  de: { more: "Alle Funktionen anzeigen", less: "Weniger anzeigen" },
  fr: { more: "Voir toutes les fonctions", less: "Afficher moins" },
  it: { more: "Mostra tutte le funzioni", less: "Mostra meno" },
  en: { more: "Show all features", less: "Show less" },
  ar: { more: "اعرض كل الميزات", less: "اعرض أقل" },
  tr: { more: "Tüm özellikleri göster", less: "Daha az göster" },
}

export function FeaturesGrid({
  features,
  lang,
}: {
  features: { title: string; desc: string }[]
  lang: Lang
}) {
  const [expanded, setExpanded] = useState(false)
  const hiddenCount = features.length - COLLAPSED_COUNT
  const t = toggleCopy[lang]

  return (
    <>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 mt-10">
        {features.map((feature, index) => (
          <div
            key={feature.title}
            className={`border rounded-2xl p-5 ${index >= COLLAPSED_COUNT && !expanded ? "hidden md:block" : ""}`}
          >
            <h3 className="font-bold">{feature.title}</h3>
            <p className="text-gray-500 text-sm mt-1.5 leading-relaxed">{feature.desc}</p>
          </div>
        ))}
      </div>
      {hiddenCount > 0 && (
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
          className="md:hidden mt-5 flex min-h-12 w-full items-center justify-center rounded-lg border border-black px-4 py-3 font-bold"
        >
          {expanded ? t.less : `${t.more} (+${hiddenCount})`}
        </button>
      )}
    </>
  )
}
