"use client"

import Link from "next/link"
import { RestaurantList } from "@/components/seo/restaurant-list"
import { usePublicCopy } from "@/components/seo/use-public-copy"
import { cuisineLabel } from "@/lib/i18n/public-copy"
import type { SeoRestaurant } from "@/lib/seo-directory"

export function CategoryContent({
  citySlug,
  cityName,
  cuisine,
  restaurants,
}: {
  citySlug: string
  cityName: string
  cuisine: string
  restaurants: SeoRestaurant[]
}) {
  const { t, lang, dir } = usePublicCopy()
  const label = cuisineLabel(cuisine, lang)

  return (
    <div dir={dir}>
      <Link href={`/restaurants/${citySlug}`} className="text-sm font-semibold text-gray-500 hover:text-black">
        {t.category.back(cityName)}
      </Link>
      <h1 className="text-[32px] md:text-[44px] font-black leading-[1.05] mt-3 text-balance">
        {t.category.h1(label, cityName)}
      </h1>
      <p className="text-gray-600 text-base leading-relaxed mt-4 text-pretty">
        {t.category.intro(label, cityName)}
      </p>

      <RestaurantList restaurants={restaurants} />
    </div>
  )
}
