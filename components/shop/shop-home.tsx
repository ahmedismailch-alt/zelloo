"use client";

import Image from "next/image";
import Link from "next/link";
import { useLang } from "@/components/landing/lang-context";
import { SHOP_COPY, shopDir, toShopLang } from "@/lib/i18n/shop-copy";
import { SHOP_PRODUCTS, formatChf } from "@/lib/shop-products";
import type { ShopStatus } from "@/lib/shop-stock";
import { ShopHeader } from "./shop-header";
import { ShopHowItWorks } from "./shop-how-it-works";
import { ShopWhatsAppButton } from "./shop-whatsapp-button";
import { LegalFooter } from "@/components/landing/legal-footer";

export function ShopHome({ status }: { status: ShopStatus }) {
  const { lang } = useLang();
  const t = SHOP_COPY[toShopLang(lang)];

  return (
    <div className="min-h-screen bg-white text-black" dir={shopDir(lang)} lang={lang}>
      <ShopHeader />
      <main className="mx-auto max-w-3xl px-5 pb-10">
        <h1 className="mt-4 text-balance text-3xl font-black sm:text-4xl">{t.title}</h1>
        <p className="mt-3 text-pretty leading-relaxed text-gray-600">{t.subtitle}</p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {t.perks.map((perk) => (
            <li
              key={perk}
              className="rounded-full border border-orange-200 bg-orange-50 px-3 py-1.5 text-sm font-semibold text-black"
            >
              {perk}
            </li>
          ))}
        </ul>

        <ul className="mt-8 grid gap-5 sm:grid-cols-2">
          {SHOP_PRODUCTS.map((product) => {
            const copy = t.products[product.slug];
            const statusLabel = !status.open
              ? t.soon
              : (status.available[product.slug] ?? 0) < 1
                ? t.soldOut
                : null;
            return (
              <li key={product.slug} className="overflow-hidden rounded-2xl border border-black/10 bg-white">
                <Image
                  src={product.image}
                  alt={copy.name}
                  width={640}
                  height={640}
                  sizes="(min-width: 640px) 360px, 100vw"
                  className="aspect-square w-full object-cover"
                />
                <div className="p-5">
                  <h2 className="text-xl font-black">{copy.name}</h2>
                  <p className="mt-2 text-pretty text-sm leading-relaxed text-gray-600">{copy.short}</p>
                  <p className="mt-3 flex flex-wrap items-center gap-2 text-2xl font-black">
                    {formatChf(product.priceCents)}
                    {statusLabel ? (
                      <span className="rounded-full bg-black px-3 py-1 text-sm font-bold text-white">
                        {statusLabel}
                      </span>
                    ) : null}
                  </p>
                  <Link
                    href={`/shop/${product.slug}`}
                    className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-orange-500 px-4 font-bold text-white hover:bg-orange-600"
                  >
                    {t.details}
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>

        <ShopHowItWorks />
        <ShopWhatsAppButton />

        <p className="mt-6 text-sm text-gray-500">{t.priceNote}</p>
        <p className="mt-2 text-pretty text-sm leading-relaxed text-gray-500">{t.googleNote}</p>
      </main>
      <LegalFooter />
    </div>
  );
}
