import type { Metadata } from "next";
import { ShopHome } from "@/components/shop/shop-home";

export const metadata: Metadata = {
  title: "Shop · Zelloo",
  description:
    "Bewertungs-Aufsteller und NFC-Karten für Restaurants und Cafés in der Schweiz. Versand inbegriffen.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return <ShopHome />;
}
