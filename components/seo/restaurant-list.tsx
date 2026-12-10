"use client"

import Link from "next/link"
import { RatingBadge } from "@/components/rating-badge"
import { usePublicCopy } from "@/components/seo/use-public-copy"
import { cuisineLabel } from "@/lib/i18n/public-copy"
import type { SeoRestaurant } from "@/lib/seo-directory"

export function RestaurantList({ restaurants }: { restaurants: SeoRestaurant[] }) {
  const { t, lang } = usePublicCopy()

  return (
    <ul className="mt-8 divide-y divide-black/10 border-y border-black/10">
      {restaurants.map((restaurant) => (
        <li key={restaurant.id}>
          <Link
            href={`/r/${restaurant.slug ?? restaurant.id}`}
            className="flex items-center justify-between gap-4 min-h-14 py-3 hover:bg-gray-50"
          >
            <span className="min-w-0">
              <span className="block font-semibold truncate">{restaurant.name}</span>
              {restaurant.address ? (
                <span className="block text-sm text-gray-500 truncate">{restaurant.address}</span>
              ) : null}
              <span className="mt-0.5 flex flex-wrap items-center gap-x-3 text-sm text-gray-600">
                {restaurant.cuisine ? <span>{cuisineLabel(restaurant.cuisine, lang)}</span> : null}
                {restaurant.ratingAverage !== null ? (
                  <RatingBadge average={restaurant.ratingAverage} count={restaurant.ratingCount} />
                ) : null}
                {restaurant.deliveryMinutes ? <span>{t.list.delivery(restaurant.deliveryMinutes)}</span> : null}
              </span>
            </span>
            <span className="shrink-0 text-sm font-semibold text-[#c41e24]">{t.order}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
