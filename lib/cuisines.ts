export const CUISINES = [
  "Pizza",
  "Burger",
  "Sushi",
  "Asiatisch",
  "Italienisch",
  "Türkisch / Kebab",
  "Arabisch / Libanesisch",
  "Indisch",
  "Schweizer Küche",
  "Griechisch",
  "Mexikanisch",
  "Vegan / Vegetarisch",
  "Café / Bäckerei",
  "Dessert / Eis",
  "Andere",
] as const;

// "Andere" is too vague to be a useful landing page.
const PAGE_CUISINES = CUISINES.filter((cuisine) => cuisine !== "Andere");

export function cuisineSlug(cuisine: string): string {
  return cuisine
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function cuisineFromSlug(slug: string): string | null {
  return PAGE_CUISINES.find((cuisine) => cuisineSlug(cuisine) === slug) ?? null;
}

export function readCuisine(value: unknown): string | null {
  if (typeof value !== "string") return null;
  return (CUISINES as readonly string[]).includes(value) ? value : null;
}
