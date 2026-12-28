const CUISINE_IMAGES: Record<string, string> = {
  Pizza: "/eat/pizza.webp",
  Burger: "/eat/burger.webp",
  Sushi: "/eat/sushi.webp",
  Asiatisch: "/eat/asiatisch.webp",
  Italienisch: "/eat/italienisch.webp",
  "Türkisch / Kebab": "/eat/kebab.webp",
  "Arabisch / Libanesisch": "/eat/arabisch.webp",
  Indisch: "/eat/indisch.webp",
  "Schweizer Küche": "/eat/schweizer.webp",
  Griechisch: "/eat/griechisch.webp",
  Mexikanisch: "/eat/mexikanisch.webp",
  "Vegan / Vegetarisch": "/eat/vegan.webp",
  "Café / Bäckerei": "/eat/cafe.webp",
  "Dessert / Eis": "/eat/dessert.webp",
  Andere: "/eat/andere.webp",
}

export function cuisineImage(cuisine: string | null | undefined): string {
  return (cuisine && CUISINE_IMAGES[cuisine]) || CUISINE_IMAGES.Andere
}

export const POPULAR_CUISINES = [
  "Pizza",
  "Burger",
  "Asiatisch",
  "Türkisch / Kebab",
  "Italienisch",
  "Indisch",
  "Sushi",
  "Vegan / Vegetarisch",
] as const
