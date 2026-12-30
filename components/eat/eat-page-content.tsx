"use client"

import Link from "next/link"
import { EatSearch } from "@/components/eat/eat-search"
import { OwnerCta } from "@/components/seo/owner-cta"
import { usePublicCopy } from "@/components/seo/use-public-copy"
import { eatCopy } from "@/lib/i18n/eat-copy"
import type { EatListing, EatMember } from "@/lib/eat-directory"

export type EatCity = { slug: string; name: string; count: number }

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="mt-0.5 size-5 shrink-0 text-[#c41e24]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  )
}

export function EatPageContent({
  members,
  listings,
  cities,
}: {
  members: EatMember[]
  listings: EatListing[]
  cities: EatCity[]
}) {
  const { t, lang, dir } = usePublicCopy()
  const e = eatCopy[lang]

  return (
    <div dir={dir}>
      <p className="text-sm font-black uppercase tracking-wide" dir="ltr">
        Zelloo <span className="text-[#c41e24]">Eat</span>
      </p>
      <h1 className="mt-2 text-[30px] font-black leading-[1.1] text-balance md:text-[40px]">
        {e.headline}
      </h1>
      <ul className="mt-4 flex flex-col gap-2">
        {e.points.map((point) => (
          <li key={point} className="flex items-start gap-2 text-base leading-snug text-gray-800">
            <CheckIcon />
            <span className="text-pretty">{point}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5">
        <EatSearch members={members} listings={listings} />
      </div>

      {cities.length > 0 ? (
        <nav aria-label={t.eat.citiesLabel} className="mt-12">
          <h2 className="text-lg font-bold">{t.eat.byCity}</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {cities.map((city) => (
              <li key={city.slug}>
                <Link
                  href={`/restaurants/${city.slug}`}
                  aria-label={`${city.name}, ${e.restaurantsCount(city.count)}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-black/10 px-4 text-sm font-semibold hover:bg-gray-50"
                >
                  {city.name}
                  <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-bold text-gray-700">
                    {city.count}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}

      <OwnerCta />
    </div>
  )
}
