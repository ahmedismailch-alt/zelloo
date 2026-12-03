import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { EatSearch } from "@/components/eat/eat-search";
import { loadEatEntries } from "@/lib/eat-directory";
import { citySlug, SITE_URL } from "@/lib/restaurant-location";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Restaurants in meiner Nähe online bestellen · Zelloo Eat",
  description:
    "Restaurants und Cafés in Ihrer Nähe direkt bestellen: Abholung oder Lieferung in der Schweiz, Bezahlung vor Ort, ohne Plattform-Kommission.",
  alternates: { canonical: `${SITE_URL}/eat` },
  openGraph: {
    title: "Restaurants in meiner Nähe online bestellen · Zelloo Eat",
    description:
      "Restaurants und Cafés in Ihrer Nähe direkt bestellen: Abholung oder Lieferung, ohne Plattform-Kommission.",
    url: `${SITE_URL}/eat`,
    locale: "de_CH",
  },
};

export default async function EatPage() {
  const { members, listings } = await loadEatEntries();
  const cities = [
    ...new Map(members.map((member) => [citySlug(member.city), member.city])).entries(),
  ].sort((a, b) => a[1].localeCompare(b[1], "de"));

  return (
    <div className="min-h-screen bg-white">
      <header className="mx-auto flex max-w-[720px] items-center justify-between px-5 py-4">
        <Link href="/" aria-label="ZELLOO.CH">
          <Logo size="md" label="ZELLOO.CH" />
        </Link>
      </header>

      <main className="mx-auto max-w-[720px] px-5 pb-16 pt-4">
        <h1 className="text-[36px] font-black leading-[1.05] text-balance md:text-[48px]">
          Zelloo <span className="text-[#c41e24]">Eat</span>
        </h1>
        <p className="mt-3 text-base leading-relaxed text-gray-700 text-pretty">
          Direkt beim Restaurant bestellen. 0% Kommission. Bezahlt wird bei Abholung oder Lieferung.
        </p>

        <div className="mt-5">
          <EatSearch members={members} listings={listings} />
        </div>

        {cities.length > 0 ? (
          <nav aria-label="Städte" className="mt-12">
            <h2 className="text-lg font-bold">Restaurants nach Stadt</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {cities.map(([slug, name]) => (
                <li key={slug}>
                  <Link
                    href={`/restaurants/${slug}`}
                    className="inline-flex min-h-11 items-center rounded-full border border-black/10 px-4 text-sm font-semibold hover:bg-gray-50"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}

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
