"use client"

import Link from "next/link"
import { RestaurantList } from "@/components/seo/restaurant-list"
import { usePublicCopy } from "@/components/seo/use-public-copy"
import { cuisineLabel } from "@/lib/i18n/public-copy"
import type { SeoRestaurant } from "@/lib/seo-directory"

export function CityContent({
  citySlug,
  cityName,
  cuisines,
  restaurants,
}: {
  citySlug: string
  cityName: string
  cuisines: { name: string; slug: string; count: number }[]
  restaurants: SeoRestaurant[]
}) {
  const { t, lang, dir } = usePublicCopy()

  return (
    <div dir={dir}>
      <Link href="/restaurants" className="text-sm font-semibold text-gray-500 hover:text-black">
        {t.city.allCities}
      </Link>
      <h1 className="text-[32px] md:text-[44px] font-black leading-[1.05] mt-3 text-balance">
        {t.city.h1(cityName)}
      </h1>
      <p className="text-gray-600 text-base leading-relaxed mt-4 text-pretty">{t.city.intro(cityName)}</p>

      <Link
        href="/eat"
        className="mt-5 inline-flex min-h-11 items-center rounded-full bg-[#c41e24] px-5 text-sm font-bold text-white"
      >
        {t.city.findNearby}
      </Link>

      {cuisines.length > 0 ? (
        <>
          <h2 className="text-lg font-bold mt-8">{t.city.byCuisine(cityName)}</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {cuisines.map((cuisine) => (
              <li key={cuisine.slug}>
                <Link
                  href={`/restaurants/${citySlug}/${cuisine.slug}`}
                  className="inline-flex items-center min-h-11 px-4 rounded-full border border-black/10 text-sm font-semibold hover:bg-gray-50"
                >
                  {cuisineLabel(cuisine.name, lang)}
                  <span className="ms-2 text-gray-500 font-normal">{cuisine.count}</span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      ) : null}

      <RestaurantList restaurants={restaurants} />
    </div>
  )
}
