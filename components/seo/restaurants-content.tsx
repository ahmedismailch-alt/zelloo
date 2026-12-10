"use client"

import Link from "next/link"
import { usePublicCopy } from "@/components/seo/use-public-copy"
import { OwnerCta } from "@/components/seo/owner-cta"
import type { DirectoryRestaurant } from "@/lib/restaurant-directory"

type CityEntry = { name: string; slug: string; count: number }

export function RestaurantsContent({
  cities,
  restaurants,
}: {
  cities: CityEntry[]
  restaurants: DirectoryRestaurant[]
}) {
  const { t, dir } = usePublicCopy()
  const copy = t.restaurants

  return (
    <div dir={dir}>
      <h1 className="text-[32px] md:text-[44px] font-black leading-[1.05] text-balance">{copy.h1}</h1>
      <p className="text-gray-600 text-base leading-relaxed mt-4 text-pretty">{copy.intro}</p>

      {cities.length === 0 ? (
        <>
          <h2 className="text-lg font-bold mt-10">{copy.stepsTitle}</h2>
          <ol className="mt-3 flex flex-col gap-3">
            {copy.steps.map((step, index) => (
              <li key={step.title} className="flex gap-3 rounded-2xl border border-black/10 p-4">
                <span
                  className="shrink-0 h-7 w-7 rounded-full bg-[#c41e24] text-white text-sm font-bold flex items-center justify-center"
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <span>
                  <span className="block font-semibold">{step.title}</span>
                  <span className="block text-sm text-gray-600 mt-0.5 text-pretty">{step.text}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-gray-600 text-pretty">
            {copy.soonBefore}
            <Link href="/eat" className="font-semibold text-[#c41e24] underline underline-offset-2">
              {copy.soonLink}
            </Link>
            {copy.soonAfter}
          </p>
        </>
      ) : (
        <>
          <h2 className="text-lg font-bold mt-10">{copy.cities}</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {cities.map((city) => (
              <li key={city.slug}>
                <Link
                  href={`/restaurants/${city.slug}`}
                  className="inline-flex items-center min-h-11 px-4 rounded-full border border-black/10 text-sm font-semibold hover:bg-gray-50"
                >
                  {city.name}
                  <span className="ms-2 text-gray-500 font-normal">{city.count}</span>
                </Link>
              </li>
            ))}
          </ul>

          <h2 className="text-lg font-bold mt-10">{copy.all}</h2>
          <ul className="mt-3 divide-y divide-black/10 border-y border-black/10">
            {restaurants.map((restaurant) => (
              <li key={restaurant.id}>
                <Link
                  href={`/r/${restaurant.slug ?? restaurant.id}`}
                  className="flex items-center justify-between gap-4 min-h-14 py-3 hover:bg-gray-50"
                >
                  <span className="min-w-0">
                    <span className="block font-semibold truncate">{restaurant.name}</span>
                    <span className="block text-sm text-gray-500 truncate">
                      {restaurant.address ? `${restaurant.address}, ` : ""}
                      {restaurant.city}
                    </span>
                  </span>
                  <span className="shrink-0 text-sm font-semibold text-[#c41e24]">{t.order}</span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}

      <OwnerCta />
    </div>
  )
}
