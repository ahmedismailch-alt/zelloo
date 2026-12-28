"use client"

import Image from "next/image"
import { useEffect, useMemo, useState } from "react"
import { CUISINES } from "@/lib/cuisines"
import { cuisineImage, POPULAR_CUISINES } from "@/lib/cuisine-images"
import { cuisineLabel } from "@/lib/i18n/public-copy"
import { usePublicCopy } from "@/components/seo/use-public-copy"

export function CuisineSheet({
  selected,
  countFor,
  onApply,
  onClose,
}: {
  selected: string[]
  countFor: (selection: string[]) => number
  onApply: (selection: string[]) => void
  onClose: () => void
}) {
  const { t, lang, dir } = usePublicCopy()
  const s = t.search
  const [draft, setDraft] = useState<string[]>(selected)

  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener("keydown", onKey)
    }
  }, [onClose])

  const others = useMemo(
    () =>
      CUISINES.filter((name) => !(POPULAR_CUISINES as readonly string[]).includes(name))
        .slice()
        .sort((a, b) => cuisineLabel(a, lang).localeCompare(cuisineLabel(b, lang), lang)),
    [lang],
  )

  function toggle(name: string) {
    setDraft((current) =>
      current.includes(name) ? current.filter((entry) => entry !== name) : [...current, name],
    )
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={s.categoriesTitle}
      dir={dir}
      className="fixed inset-0 z-50 flex flex-col bg-white"
    >
      <div className="flex items-center justify-between gap-2 border-b border-black/10 px-4 pb-3 pt-4">
        <button
          type="button"
          onClick={() => onApply(draft)}
          className="min-h-11 rounded-full border border-black/10 px-4 text-sm font-bold text-[#c41e24] shadow-sm"
        >
          {s.done}
        </button>
        <h2 className="text-center text-base font-black text-balance">{s.categoriesTitle}</h2>
        <button
          type="button"
          onClick={() => setDraft([])}
          className="min-h-11 rounded-full border border-black/10 px-4 text-sm font-bold text-[#c41e24] shadow-sm"
        >
          {s.reset}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-28 pt-5">
        <h3 className="text-xl font-black">{s.popular}</h3>
        <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-5">
          {POPULAR_CUISINES.map((name) => {
            const on = draft.includes(name)
            return (
              <li key={name}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(name)}
                  className="block w-full text-start"
                >
                  <span
                    className={`relative block aspect-[4/3] overflow-hidden rounded-2xl bg-gray-100 ${
                      on ? "ring-4 ring-[#c41e24]" : ""
                    }`}
                  >
                    <Image
                      src={cuisineImage(name)}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 45vw, 240px"
                      className="object-cover"
                    />
                  </span>
                  <span
                    className={`mt-1.5 block text-sm ${on ? "font-bold text-[#c41e24]" : "text-gray-800"}`}
                  >
                    {on ? "\u2713 " : ""}
                    {cuisineLabel(name, lang)}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>

        <h3 className="mt-8 text-xl font-black">{s.others}</h3>
        <ul className="mt-4 flex flex-col gap-2.5">
          {others.map((name) => {
            const on = draft.includes(name)
            return (
              <li key={name}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(name)}
                  className={`flex min-h-12 w-full items-center justify-between rounded-2xl border px-4 text-start text-base ${
                    on ? "border-[#c41e24] bg-[#c41e24]/5 font-bold text-[#c41e24]" : "border-black/10"
                  }`}
                >
                  {cuisineLabel(name, lang)}
                  {on ? <span aria-hidden="true">{"\u2713"}</span> : null}
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-white via-white to-white/0 px-4 pb-6 pt-8">
        <button
          type="button"
          onClick={() => onApply(draft)}
          className="min-h-14 w-full rounded-full bg-[#c41e24] text-base font-bold text-white shadow-lg"
        >
          {s.showPartners(countFor(draft))}
        </button>
      </div>
    </div>
  )
}
