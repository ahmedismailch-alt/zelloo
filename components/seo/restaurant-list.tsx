import Link from "next/link";
import { RatingBadge } from "@/components/rating-badge";
import type { SeoRestaurant } from "@/lib/seo-directory";

export function RestaurantList({ restaurants }: { restaurants: SeoRestaurant[] }) {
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
                {restaurant.cuisine ? <span>{restaurant.cuisine}</span> : null}
                {restaurant.ratingAverage !== null ? (
                  <RatingBadge average={restaurant.ratingAverage} count={restaurant.ratingCount} />
                ) : null}
                {restaurant.deliveryMinutes ? (
                  <span>Lieferung ca. {restaurant.deliveryMinutes} Min.</span>
                ) : null}
              </span>
            </span>
            <span className="shrink-0 text-sm font-semibold text-[#c41e24]">Bestellen</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
