import type { Metadata } from "next";
import { DirectoryHeader } from "@/components/seo/directory-header";
import { EatPageContent } from "@/components/eat/eat-page-content";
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
      <DirectoryHeader />
      <main className="mx-auto max-w-[720px] px-5 pb-16 pt-4">
        <EatPageContent members={members} listings={listings} cities={cities} />
      </main>
    </div>
  );
}
