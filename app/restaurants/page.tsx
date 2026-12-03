import type { Metadata } from "next";
import Link from "next/link";
import { cache } from "react";
import { Logo } from "@/components/logo";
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

const steps = [
  {
    title: "QR-Code scannen oder Link öffnen",
    text: "Die Speisekarte öffnet sich direkt im Browser – ohne App und ohne Konto.",
  },
  {
    title: "Bestellen und bezahlen",
    text: "Auf Wunsch per Sprache oder Text. Abholung, Tisch oder Lieferung – Sie wählen.",
  },
  {
    title: "Direkt beim Lokal",
    text: "Die Bestellung geht ohne Plattform dazwischen an das Restaurant. Keine Kommission.",
  },
];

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
      <header className="max-w-[720px] mx-auto px-5 py-4 flex justify-between items-center">
        <Link href="/" aria-label="ZELLOO.CH">
          <Logo size="md" label="ZELLOO.CH" />
        </Link>
      </header>

      <main className="max-w-[720px] mx-auto px-5 pt-8 pb-16">
        <h1 className="text-[32px] md:text-[44px] font-black leading-[1.05] text-balance">
          Direkt bestellen in Ihrer Stadt
        </h1>
        <p className="text-gray-600 text-base leading-relaxed mt-4 text-pretty">
          Restaurants und Cafés, bei denen Sie ohne App und ohne Wartezeit bestellen können. Keine
          Plattform dazwischen, keine Kommission – Ihre Bestellung geht direkt an das Lokal.
        </p>

        {cityList.length === 0 ? (
          <>
            <h2 className="text-lg font-bold mt-10">So bestellen Sie direkt</h2>
            <ol className="mt-3 flex flex-col gap-3">
              {steps.map((step, index) => (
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
              Die ersten Restaurants und Cafés werden gerade eingetragen. Schauen Sie sich in der
              Zwischenzeit unter{" "}
              <Link href="/eat" className="font-semibold text-[#c41e24] underline underline-offset-2">
                Zelloo Eat
              </Link>{" "}
              um.
            </p>
          </>
        ) : (
          <>
            <h2 className="text-lg font-bold mt-10">Städte</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {cityList.map((city) => (
                <li key={city.slug}>
                  <Link
                    href={`/restaurants/${city.slug}`}
                    className="inline-flex items-center min-h-11 px-4 rounded-full border border-black/10 text-sm font-semibold hover:bg-gray-50"
                  >
                    {city.name}
                    <span className="ml-2 text-gray-500 font-normal">{city.count}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <h2 className="text-lg font-bold mt-10">Alle Restaurants</h2>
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
                    <span className="shrink-0 text-sm font-semibold text-[#c41e24]">Bestellen</span>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}

        <p className="mt-12 text-sm text-gray-500">
          Sie führen ein Restaurant oder Café?{" "}
          <Link href="/signup" className="font-semibold text-[#c41e24] underline underline-offset-2">
            Jetzt kostenlos testen
          </Link>
        </p>
      </main>
    </div>
  );
}
