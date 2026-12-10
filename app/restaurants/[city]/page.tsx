import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DirectoryHeader } from "@/components/seo/directory-header";
import { CityContent } from "@/components/seo/city-content";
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
      <DirectoryHeader />
      <main className="max-w-[720px] mx-auto px-5 pt-8 pb-16">
        <CityContent citySlug={city} cityName={cityName} cuisines={cuisines} restaurants={restaurants} />
      </main>
    </div>
  );
}
