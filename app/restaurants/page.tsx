import type { Metadata } from "next";
import { cache } from "react";
import { DirectoryHeader } from "@/components/seo/directory-header";
import { RestaurantsContent } from "@/components/seo/restaurants-content";
import { listDirectoryRestaurants } from "@/lib/restaurant-directory";
import { SITE_URL } from "@/lib/restaurant-location";

export const revalidate = 3600;

const loadRestaurants = cache(listDirectoryRestaurants);

// Until the first restaurant is listed the page stays out of search results (Google treats an empty list as a soft 404).
export async function generateMetadata(): Promise<Metadata> {
  const restaurants = await loadRestaurants();
  return {
    title: "Restaurants und Cafés direkt bestellen · Zelloo",
    description:
      "Restaurants und Cafés in der Schweiz, bei denen Sie direkt bestellen können – ohne App, ohne Wartezeit und ohne Plattform-Kommission.",
    alternates: { canonical: `${SITE_URL}/restaurants` },
    ...(restaurants.length === 0 ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function RestaurantsPage() {
  const restaurants = await loadRestaurants();

  const cities = new Map<string, { name: string; slug: string; count: number }>();
  for (const restaurant of restaurants) {
    const entry = cities.get(restaurant.citySlug);
    if (entry) entry.count += 1;
    else cities.set(restaurant.citySlug, { name: restaurant.city, slug: restaurant.citySlug, count: 1 });
  }
  const cityList = [...cities.values()].sort((a, b) => a.name.localeCompare(b.name, "de"));

  return (
    <div className="bg-white min-h-screen">
      <DirectoryHeader />
      <main className="max-w-[720px] mx-auto px-5 pt-8 pb-16">
        <RestaurantsContent cities={cityList} restaurants={restaurants} />
      </main>
    </div>
  );
}
