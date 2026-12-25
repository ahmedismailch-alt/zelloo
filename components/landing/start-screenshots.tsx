"use client"

import Image from "next/image"
import { useLang, type Lang } from "@/components/landing/lang-context"
import { startScreenshots } from "@/lib/start-media"

const titles: Record<Lang, string> = {
  de: "So sieht Ihr Dashboard aus",
  fr: "Voici votre tableau de bord",
  it: "Ecco la tua dashboard",
  en: "This is your dashboard",
  ar: "هكذا تبدو لوحة التحكم",
  tr: "Panel böyle görünür",
}

export function StartScreenshots() {
  const { lang } = useLang()
  const shots = startScreenshots.filter((shot) => shot.reviewedNoPersonalData)
  if (shots.length === 0) return null

  return (
    <section aria-labelledby="start-screenshots-heading" className="mt-12">
      <h2 id="start-screenshots-heading" className="text-xl font-bold">
        {titles[lang]}
      </h2>
      <ul className="mt-4 space-y-6">
        {shots.map((shot) => (
          <li key={shot.src}>
            <Image
              src={shot.src}
              alt={shot.alt[lang]}
              width={shot.width}
              height={shot.height}
              sizes="(min-width: 672px) 622px, 100vw"
              className="h-auto w-full rounded-xl border border-zinc-200"
            />
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">{shot.caption[lang]}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
