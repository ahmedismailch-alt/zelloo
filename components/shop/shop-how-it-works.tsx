"use client";

import { useLang } from "@/components/landing/lang-context";
import { SHOP_COPY, toShopLang } from "@/lib/i18n/shop-copy";

export function ShopHowItWorks({ variant = "stand" }: { variant?: "stand" | "card" }) {
  const { lang } = useLang();
  const t = SHOP_COPY[toShopLang(lang)];
  const steps = variant === "card" ? t.cardSteps : t.steps;

  return (
    <section aria-labelledby="shop-how-title" className="mt-10">
      <h2 id="shop-how-title" className="text-2xl font-black">
        {t.howTitle}
      </h2>
      <ol className="mt-4 grid gap-4 sm:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step.title} className="rounded-2xl border border-black/10 p-5">
            <span className="flex size-9 items-center justify-center rounded-full bg-orange-500 font-black text-white">
              {index + 1}
            </span>
            <h3 className="mt-3 text-lg font-black">{step.title}</h3>
            <p className="mt-1 text-pretty text-sm leading-relaxed text-gray-600">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
