"use client";

import Link from "next/link";
import { useLang } from "@/components/landing/lang-context";
import { LegalFooter } from "@/components/landing/legal-footer";
import { SHOP_COPY, shopDir, toShopLang } from "@/lib/i18n/shop-copy";
import { ShopHeader } from "./shop-header";

export function ShopThanks() {
  const { lang } = useLang();
  const t = SHOP_COPY[toShopLang(lang)];

  return (
    <div className="min-h-screen bg-white text-black" dir={shopDir(lang)} lang={lang}>
      <ShopHeader />
      <main className="mx-auto max-w-xl px-5 pb-10 pt-8">
        <h1 className="text-balance text-3xl font-black">{t.thanksTitle}</h1>
        <p className="mt-3 text-pretty leading-relaxed text-gray-600">{t.thanksText}</p>
        <Link
          href="/shop"
          className="mt-6 inline-flex min-h-11 items-center rounded-xl bg-black px-5 font-bold text-white"
        >
          {t.backToShop}
        </Link>
      </main>
      <LegalFooter />
    </div>
  );
}
