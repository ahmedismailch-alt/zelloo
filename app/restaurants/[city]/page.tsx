import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Logo } from "@/components/logo";
import { RestaurantList } from "@/components/seo/restaurant-list";
import { listCuisines, loadSeoRestaurants } from "@/lib/seo-directory";
import { SITE_URL } from "@/lib/restaurant-location";

export const revalidate = 3600;

type Props = { params: Promise<{ city: string }> };

async function loadCity(slug: string) {
  const all = await loadSeoRestaurants();
  const restaurants = all.filter((restaurant) => restaurant.citySlug === slug);
  return { restaurants, cityName: restaurants[0]?.city ?? null };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city } = await params;
  const { cityName } = await loadCity(city);
  if (!cityName) return { title: "Restaurants · Zelloo", robots: { index: false } };

  const title = `Restaurants in ${cityName} – online bestellen, Abholung & Lieferung · Zelloo`;
  const description = `Restaurants und Cafés in ${cityName} direkt online bestellen: Menü ansehen, Abholung oder Lieferung wählen – ohne App und ohne Plattform-Kommission.`;

  return {
    title,
    description,
    alternates: { canonical: `${SITE_URL}/restaurants/${city}` },
    openGraph: { title, description, url: `${SITE_URL}/restaurants/${city}`, locale: "de_CH" },
  };
}

export default async function CityPage({ params }: Props) {
  const { city } = await params;
  const { restaurants, cityName } = await loadCity(city);
  if (!cityName) notFound();

  const cuisines = listCuisines(restaurants);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Restaurants in ${cityName}`,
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
        <Link href="/restaurants" className="text-sm font-semibold text-gray-500 hover:text-black">
          Alle Städte
        </Link>
        <h1 className="text-[32px] md:text-[44px] font-black leading-[1.05] mt-3 text-balance">
          Restaurants in {cityName} online bestellen
        </h1>
        <p className="text-gray-600 text-base leading-relaxed mt-4 text-pretty">
          Restaurants und Cafés in {cityName}, bei denen Sie direkt bestellen können – zur Abholung
          oder mit Lieferung, ohne App und ohne Wartezeit. Ihre Bestellung geht ohne Plattform
          dazwischen direkt an das Lokal.
        </p>

        <Link
          href="/eat"
          className="mt-5 inline-flex min-h-11 items-center rounded-full bg-[#c41e24] px-5 text-sm font-bold text-white"
        >
          Restaurants in meiner Nähe finden
        </Link>

        {cuisines.length > 0 ? (
          <>
            <h2 className="text-lg font-bold mt-8">Nach Küche in {cityName}</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {cuisines.map((cuisine) => (
                <li key={cuisine.slug}>
                  <Link
                    href={`/restaurants/${city}/${cuisine.slug}`}
                    className="inline-flex items-center min-h-11 px-4 rounded-full border border-black/10 text-sm font-semibold hover:bg-gray-50"
                  >
                    {cuisine.name}
                    <span className="ml-2 text-gray-500 font-normal">{cuisine.count}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        ) : null}

        <RestaurantList restaurants={restaurants} />
      </main>
    </div>
  );
}
