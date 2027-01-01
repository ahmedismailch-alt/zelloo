export type ShopProduct = {
  slug: string;
  priceCents: number;
  logo: "required" | "optional";
  // Per-order limit.
  maxQuantity: number;
  // Row in shop_stock this product draws from, and how many stock units one item uses.
  stockSlug: string;
  stockUnits: number;
  image: string;
};

// Prices live only here: the server recomputes every total from this list.
export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    slug: "aufsteller",
    priceCents: 2900,
    logo: "required",
    maxQuantity: 2,
    stockSlug: "aufsteller",
    stockUnits: 1,
    image: "/shop/review-stand-personalized.png",
  },
  {
    slug: "aufsteller-5er-pack",
    priceCents: 12900,
    logo: "required",
    maxQuantity: 1,
    stockSlug: "aufsteller",
    stockUnits: 5,
    image: "/shop/review-stand-5pack.png",
  },
  {
    slug: "nfc-karte",
    priceCents: 1900,
    logo: "optional",
    maxQuantity: 5,
    stockSlug: "nfc-karte",
    stockUnits: 1,
    image: "/shop/nfc-card.png",
  },
];

export function getShopProduct(slug: unknown): ShopProduct | undefined {
  return typeof slug === "string"
    ? SHOP_PRODUCTS.find((product) => product.slug === slug)
    : undefined;
}

export function formatChf(cents: number): string {
  const francs = cents / 100;
  return Number.isInteger(francs)
    ? `CHF ${francs}.–`
    : `CHF ${francs.toFixed(2)}`;
}
