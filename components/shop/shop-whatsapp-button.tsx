"use client";

import { useLang } from "@/components/landing/lang-context";
import { COMPANY } from "@/lib/company";
import { SHOP_COPY, toShopLang } from "@/lib/i18n/shop-copy";

export function ShopWhatsAppButton() {
  const { lang } = useLang();
  const t = SHOP_COPY[toShopLang(lang)];
  const number = COMPANY.shopWhatsapp.replace(/\D/g, "");
  if (!number) return null;

  const href = `https://wa.me/${number}?text=${encodeURIComponent(t.whatsappMessage)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-xl border-2 border-black px-4 text-center text-base font-bold text-black hover:bg-black hover:text-white"
    >
      {t.whatsappCta}
    </a>
  );
}
