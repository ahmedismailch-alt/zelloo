"use client"

import Link from "next/link"
import { EatSearch } from "@/components/eat/eat-search"
import { OwnerCta } from "@/components/seo/owner-cta"
import { usePublicCopy } from "@/components/seo/use-public-copy"
import type { EatListing, EatMember } from "@/lib/eat-directory"

export function EatPageContent({
  members,
  listings,
  cities,
}: {
  members: EatMember[]
  listings: EatListing[]
  cities: [string, string][]
}) {
  const { t, dir } = usePublicCopy()

  return (
    <div dir={dir}>
      <h1 className="text-[36px] font-black leading-[1.05] text-balance md:text-[48px]" dir="ltr">
        Zelloo <span className="text-[#c41e24]">Eat</span>
      </h1>
      <p className="mt-3 text-base leading-relaxed text-gray-700 text-pretty">{t.eat.tagline}</p>

      <div className="mt-5">
        <EatSearch members={members} listings={listings} />
      </div>

      {cities.length > 0 ? (
        <nav aria-label={t.eat.citiesLabel} className="mt-12">
          <h2 className="text-lg font-bold">{t.eat.byCity}</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {cities.map(([slug, name]) => (
              <li key={slug}>
                <Link
                  href={`/restaurants/${slug}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-black/10 px-4 text-sm font-semibold hover:bg-gray-50"
                >
                  {name}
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
