import "server-only";
import { getSupabaseAdmin } from "./supabase-server";
import { SHOP_PRODUCTS, type ShopProduct } from "./shop-products";

export type ShopStatus = {
  open: boolean;
  // Per product: the largest quantity a customer may order right now (0 = sold out).
  available: Record<string, number>;
};

export function isShopOpen(): boolean {
  return process.env.SHOP_ORDERS_ENABLED === "true";
}

function availableQuantity(product: ShopProduct, stock: number): number {
  return Math.max(0, Math.min(product.maxQuantity, Math.floor(stock / product.stockUnits)));
}

async function readStock(): Promise<Record<string, number> | null> {
  const { data, error } = await getSupabaseAdmin().from("shop_stock").select("slug, quantity");
  if (error || !data) {
    console.error("Zelloo shop stock read error:", error?.message);
    return null;
  }
  return Object.fromEntries(data.map((row) => [row.slug as string, Number(row.quantity)]));
}

// Fails closed: if stock cannot be read, every product counts as sold out.
export async function getShopStatus(): Promise<ShopStatus> {
  const open = isShopOpen();
  const stock = await readStock().catch((error) => {
    console.error("Zelloo shop stock error:", error);
    return null;
  });
  const available = Object.fromEntries(
    SHOP_PRODUCTS.map((product) => [
      product.slug,
      stock ? availableQuantity(product, stock[product.stockSlug] ?? 0) : 0,
    ])
  );
  return { open, available };
}

// Idempotent per Stripe session: the database function records the session and only deducts once.
export async function takeShopStock(sessionId: string, product: ShopProduct, quantity: number) {
  const { error } = await getSupabaseAdmin().rpc("shop_take_stock", {
    p_session: sessionId,
    p_slug: product.stockSlug,
    p_qty: quantity * product.stockUnits,
  });
  if (error) throw new Error(`Shop stock deduction failed: ${error.message}`);
}
