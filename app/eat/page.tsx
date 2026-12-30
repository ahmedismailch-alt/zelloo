import type { Metadata } from "next";
import { DirectoryHeader } from "@/components/seo/directory-header";
import { EatPageContent, type EatCity } from "@/components/eat/eat-page-content";
import { loadEatEntries, type EatMember } from "@/lib/eat-directory";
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

function buildCities(members: EatMember[]): EatCity[] {
  const byCity = new Map<string, EatCity>();
  for (const member of members) {
    const slug = citySlug(member.city);
    const existing = byCity.get(slug);
    if (existing) existing.count += 1;
    else byCity.set(slug, { slug, name: member.city, count: 1 });
  }
  return [...byCity.values()].sort((a, b) => a.name.localeCompare(b.name, "de"));
}

function buildStructuredData(members: EatMember[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Zelloo Eat",
    itemListElement: members.map((member, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Restaurant",
        name: member.name,
        url: `${SITE_URL}${member.href}`,
        ...(member.cuisine ? { servesCuisine: member.cuisine } : {}),
        ...(member.logoUrl ? { image: member.logoUrl } : {}),
        address: {
          "@type": "PostalAddress",
          addressLocality: member.city,
          addressCountry: "CH",
          ...(member.address ? { streetAddress: member.address } : {}),
        },
        ...(member.ratingAverage !== null && member.ratingCount > 0
          ? {
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: member.ratingAverage,
                reviewCount: member.ratingCount,
              },
            }
          : {}),
      },
    })),
  };
}

export default async function EatPage() {
  const { members, listings } = await loadEatEntries();
  const cities = buildCities(members);
  // "<" is escaped so restaurant names can never close the script tag.
  const structuredData = JSON.stringify(buildStructuredData(members)).replace(/</g, "\\u003c");

  return (
    <div className="min-h-screen bg-white">
      <DirectoryHeader />
      <main className="mx-auto max-w-[720px] px-5 pb-16 pt-4">
        <EatPageContent members={members} listings={listings} cities={cities} />
      </main>
      {members.length > 0 ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />
      ) : null}
    </div>
  );
}
