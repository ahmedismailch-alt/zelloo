import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Logo } from "@/components/logo";
import { RestaurantList } from "@/components/seo/restaurant-list";
import { cuisineFromSlug } from "@/lib/cuisines";
import { loadSeoRestaurants } from "@/lib/seo-directory";
import { SITE_URL } from "@/lib/restaurant-location";

export const revalidate = 3600;

type Props = { params: Promise<{ city: string; category: string }> };

// Pages only exist when a restaurant really matches, so Google never sees empty ones.
async function loadMatches(citySlug: string, categorySlug: string) {
  const cuisine = cuisineFromSlug(categorySlug);
  if (!cuisine) return { cuisine: null, cityName: null, restaurants: [] };

  const all = await loadSeoRestaurants();
  const restaurants = all.filter(
    (restaurant) => restaurant.citySlug === citySlug && restaurant.cuisine === cuisine
  );
  return { cuisine, cityName: restaurants[0]?.city ?? null, restaurants };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city, category } = await params;
  const { cuisine, cityName } = await loadMatches(city, category);
  if (!cuisine || !cityName) return { title: "Restaurants · Zelloo", robots: { index: false } };

  const title = `${cuisine} in ${cityName} online bestellen · Zelloo`;
  const description = `${cuisine} in ${cityName}: Menü ansehen und direkt beim Restaurant bestellen – Abholung oder Lieferung, ohne App und ohne Plattform-Kommission.`;
  const url = `${SITE_URL}/restaurants/${city}/${category}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, locale: "de_CH" },
  };
}

export default async function CuisineCityPage({ params }: Props) {
  const { city, category } = await params;
  const { cuisine, cityName, restaurants } = await loadMatches(city, category);
  if (!cuisine || !cityName) notFound();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${cuisine} in ${cityName}`,
    itemListElement: restaurants.map((restaurant, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${SITE_URL}/r/${restaurant.slug ?? restaurant.id}`,
      name: restaurant.name,
    })),
  };

  return (
    <div className="bg-white min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <header className="max-w-[720px] mx-auto px-5 py-4 flex justify-between items-center">
        <Link href="/" aria-label="ZELLOO.CH">
          <Logo size="md" label="ZELLOO.CH" />
        </Link>
      </header>

      <main className="max-w-[720px] mx-auto px-5 pt-8 pb-16">
        <Link
          href={`/restaurants/${city}`}
          className="text-sm font-semibold text-gray-500 hover:text-black"
        >
          Alle Restaurants in {cityName}
        </Link>
        <h1 className="text-[32px] md:text-[44px] font-black leading-[1.05] mt-3 text-balance">
          {cuisine} in {cityName} online bestellen
        </h1>
        <p className="text-gray-600 text-base leading-relaxed mt-4 text-pretty">
          {cuisine} in {cityName} direkt beim Restaurant bestellen – zur Abholung oder mit
          Lieferung, ohne App und ohne Plattform-Kommission.
        </p>

        <RestaurantList restaurants={restaurants} />
      </main>
    </div>
  );
}
