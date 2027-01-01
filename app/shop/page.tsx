import type { Metadata } from "next";
import { ShopHome } from "@/components/shop/shop-home";
import { getShopStatus } from "@/lib/shop-stock";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Shop · Zelloo",
  description:
    "Bewertungs-Aufsteller und NFC-Karten für Geschäfte in der Schweiz – Restaurant, Café, Hotel, Coiffeur, Bäckerei und mehr. Versand inbegriffen.",
  alternates: { canonical: "/shop" },
};

export default async function ShopPage() {
  const status = await getShopStatus();
  return <ShopHome status={status} />;
}
