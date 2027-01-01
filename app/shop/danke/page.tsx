import type { Metadata } from "next";
import { ShopThanks } from "@/components/shop/shop-thanks";

export const metadata: Metadata = {
  title: "Danke · Zelloo Shop",
  robots: { index: false, follow: false },
};

export default function ShopThanksPage() {
  return <ShopThanks />;
}
