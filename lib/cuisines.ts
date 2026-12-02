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

export function readCuisine(value: unknown): string | null {
  if (typeof value !== "string") return null;
  return (CUISINES as readonly string[]).includes(value) ? value : null;
}
