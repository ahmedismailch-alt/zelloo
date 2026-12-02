import { cuisineFromSlug, cuisineSlug } from "./cuisines";
import { loadEatEntries } from "./eat-directory";
import { listDirectoryRestaurants, type DirectoryRestaurant } from "./restaurant-directory";

export type SeoRestaurant = DirectoryRestaurant & {
  cuisine: string | null;
  ratingAverage: number | null;
  ratingCount: number;
  deliveryMinutes: number | null;
};

export type SeoCity = { name: string; slug: string; count: number };

// Restaurants that opted out of Zelloo Eat stay listed here, just without the extras.
export async function loadSeoRestaurants(): Promise<SeoRestaurant[]> {
  const [base, eat] = await Promise.all([listDirectoryRestaurants(), loadEatEntries()]);
  const extras = new Map(eat.members.map((member) => [member.id, member]));

  return base.map((restaurant) => {
    const extra = extras.get(restaurant.id);
    return {
      ...restaurant,
      cuisine: extra?.cuisine ?? null,
      ratingAverage: extra?.ratingAverage ?? null,
      ratingCount: extra?.ratingCount ?? 0,
      deliveryMinutes: extra?.deliveryMinutes ?? null,
    };
  });
}

export function listCities(restaurants: SeoRestaurant[]): SeoCity[] {
  const cities = new Map<string, SeoCity>();
  for (const restaurant of restaurants) {
    const entry = cities.get(restaurant.citySlug);
    if (entry) entry.count += 1;
    else cities.set(restaurant.citySlug, { name: restaurant.city, slug: restaurant.citySlug, count: 1 });
  }
  return [...cities.values()].sort((a, b) => a.name.localeCompare(b.name, "de"));
}

// Cuisines that at least one restaurant in the list actually serves.
export function listCuisines(restaurants: SeoRestaurant[]): { name: string; slug: string; count: number }[] {
  const cuisines = new Map<string, { name: string; slug: string; count: number }>();
  for (const restaurant of restaurants) {
    if (!restaurant.cuisine) continue;
    const slug = cuisineSlug(restaurant.cuisine);
    if (!cuisineFromSlug(slug)) continue;
    const entry = cuisines.get(slug);
    if (entry) entry.count += 1;
    else cuisines.set(slug, { name: restaurant.cuisine, slug, count: 1 });
  }
  return [...cuisines.values()].sort((a, b) => a.name.localeCompare(b.name, "de"));
}
