"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLang } from "@/components/landing/lang-context";
import { LegalFooter } from "@/components/landing/legal-footer";
import { SHOP_COPY, shopDir, toShopLang } from "@/lib/i18n/shop-copy";
import { formatChf, getShopProduct } from "@/lib/shop-products";
import type { ShopStatus } from "@/lib/shop-stock";
import { MAX_LOGO_BYTES } from "@/lib/shop-validation";
import { ShopHeader } from "./shop-header";
import { ShopHowItWorks } from "./shop-how-it-works";
import { ShopWhatsAppButton } from "./shop-whatsapp-button";

const inputClass =
  "mt-1 block min-h-11 w-full rounded-xl border border-black/15 bg-white px-3 text-base text-black focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200";

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block text-sm font-bold">
      {label}
      {children}
      {hint ? <span className="mt-1 block text-xs font-normal text-gray-500">{hint}</span> : null}
    </label>
  );
}

export function ProductOrder({ slug, status }: { slug: string; status: ShopStatus }) {
  const { lang } = useLang();
  const t = SHOP_COPY[toShopLang(lang)];
  const product = getShopProduct(slug);

  const [quantity, setQuantity] = useState(1);
  const [logoName, setLogoName] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  if (!product) return null;
  const copy = t.products[product.slug];
  const logoRequired = product.logo === "required";
  const maxOrderable = status.available[product.slug] ?? 0;
  const closedLabel = !status.open ? t.soon : maxOrderable < 1 ? t.soldOut : null;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!product || busy) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const logo = data.get("logo");

    if (logoRequired && !(logo instanceof File && logo.size > 0)) {
      setError(t.errors.logo_required);
      return;
    }
    if (logo instanceof File && logo.size > MAX_LOGO_BYTES) {
      setError(t.errors.logo_too_large);
      return;
    }
    if (!accepted) {
      setError(t.errors.terms);
      return;
    }

    data.set("product", product.slug);
    data.set("quantity", String(quantity));
    data.set("terms", "true");

    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/shop/checkout", { method: "POST", body: data });
      const result = (await response.json().catch(() => ({}))) as { url?: string; code?: string };
      if (!response.ok || !result.url) {
        setError(t.errors[result.code ?? "server"] ?? t.errors.server);
        setBusy(false);
        return;
      }
      window.location.href = result.url;
    } catch {
      setError(t.errors.server);
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen bg-white text-black" dir={shopDir(lang)} lang={lang}>
      <ShopHeader />
      <main className="mx-auto max-w-3xl px-5 pb-10">
        <Link href="/shop" className="inline-flex min-h-11 items-center text-sm font-semibold text-gray-600">
          {`${lang === "ar" ? "→" : "←"} ${t.back}`}
        </Link>

        <div className="mt-2 grid gap-6 sm:grid-cols-2">
          <Image
            src={product.image}
            alt={copy.name}
            width={640}
            height={640}
            sizes="(min-width: 640px) 360px, 100vw"
            priority
            className="aspect-square w-full rounded-2xl object-cover"
          />
          <div>
            <h1 className="text-balance text-3xl font-black">{copy.name}</h1>
            <p className="mt-2 flex flex-wrap items-baseline gap-x-2 text-3xl font-black">
              {formatChf(product.priceCents)}
              <span className="text-sm font-semibold text-gray-500">{t.vatNote}</span>
            </p>
            <p className="mt-3 text-pretty leading-relaxed text-gray-600">{copy.description}</p>
            <ul className="mt-4 list-disc space-y-1 ps-5 text-sm">
              {copy.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <h2 className="mt-5 text-base font-black">{t.specsTitle}</h2>
            <ul className="mt-2 list-disc space-y-1 ps-5 text-sm">
              {copy.specs.map((spec) => (
                <li key={spec}>{spec}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm">
              <span className="font-black">{`${t.paymentTitle}: `}</span>
              {t.paymentText}
            </p>
            <ul className="mt-4 space-y-1 text-sm font-semibold">
              {t.perks.map((perk) => (
                <li key={perk}>{perk}</li>
              ))}
            </ul>
          </div>
        </div>

        {closedLabel ? (
          <div className="mt-8 rounded-2xl border border-black/10 p-5">
            <button
              type="button"
              disabled
              className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-gray-200 px-4 text-base font-bold text-gray-600"
            >
              {closedLabel}
            </button>
          </div>
        ) : (
        <form onSubmit={submit} className="mt-8 space-y-4 rounded-2xl border border-black/10 p-5">
          <h2 className="text-xl font-black">{t.orderTitle}</h2>

          <Field label={t.quantity}>
            <select
              value={quantity}
              onChange={(event) => setQuantity(Number(event.target.value))}
              className={inputClass}
            >
              {Array.from({ length: maxOrderable }, (_, index) => index + 1).map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </Field>

          <Field label={t.restaurantName}>
            <input name="restaurantName" required maxLength={100} autoComplete="organization" className={inputClass} />
          </Field>

          <div>
            <p className="text-sm font-bold">
              {t.logo}
              {logoRequired ? " *" : ""}
            </p>
            <label className="mt-1 flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border border-dashed border-black/25 px-3 text-sm focus-within:ring-2 focus-within:ring-orange-200">
              <span className="rounded-lg bg-black px-3 py-1.5 font-bold text-white">{t.logoChoose}</span>
              <span className="min-w-0 truncate text-gray-600">{logoName}</span>
              <input
                name="logo"
                type="file"
                accept="image/png,image/jpeg,image/webp"
                required={logoRequired}
                className="sr-only"
                onChange={(event) => setLogoName(event.target.files?.[0]?.name ?? "")}
              />
            </label>
            <span className="mt-1 block text-xs text-gray-500">
              {logoRequired ? t.logoRequiredHint : t.logoOptionalHint}
            </span>
          </div>

          <Field label={t.reviewLink} hint={t.reviewLinkHint}>
            <input
              name="reviewLink"
              type="url"
              required
              maxLength={500}
              inputMode="url"
              placeholder="https://g.page/r/..."
              className={inputClass}
            />
          </Field>

          <h3 className="pt-2 text-base font-black">{t.shippingTitle}</h3>
          <Field label={t.fullName}>
            <input name="fullName" required maxLength={100} autoComplete="name" className={inputClass} />
          </Field>
          <Field label={t.email}>
            <input name="email" type="email" required maxLength={200} autoComplete="email" className={inputClass} />
          </Field>
          <Field label={t.street}>
            <input name="street" required maxLength={150} autoComplete="street-address" className={inputClass} />
          </Field>
          <div className="grid grid-cols-3 gap-3">
            <Field label={t.zip}>
              <input
                name="zip"
                required
                inputMode="numeric"
                pattern="[1-9][0-9]{3}"
                maxLength={4}
                autoComplete="postal-code"
                className={inputClass}
              />
            </Field>
            <div className="col-span-2">
              <Field label={t.city}>
                <input name="city" required maxLength={80} autoComplete="address-level2" className={inputClass} />
              </Field>
            </div>
          </div>
          <p className="text-sm font-semibold">{t.country}</p>

          <label className="flex items-start gap-3 text-sm leading-relaxed">
            <input
              type="checkbox"
              checked={accepted}
              onChange={(event) => setAccepted(event.target.checked)}
              required
              className="mt-1 size-5 shrink-0 accent-orange-500"
            />
            <span>
              {t.termsBefore}
              <Link href="/terms#shop" target="_blank" className="font-bold underline">
                {t.termsLink}
              </Link>
              {t.termsAfter}
            </span>
          </label>

          <div className="flex items-center justify-between border-t border-black/10 pt-4">
            <span className="font-bold">{t.total}</span>
            <span className="text-2xl font-black">
              {formatChf(product.priceCents * quantity)}
              <span className="ms-2 text-sm font-semibold text-gray-500">{t.vatNote}</span>
            </span>
          </div>

          {error ? (
            <p role="alert" className="text-sm font-semibold text-red-700">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={busy}
            className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-orange-500 px-4 text-base font-bold text-white hover:bg-orange-600 disabled:opacity-60"
          >
            {busy ? t.processing : t.pay}
          </button>
        </form>
        )}

        <ShopWhatsAppButton />
        <ShopHowItWorks variant={product.slug === "nfc-karte" ? "card" : "stand"} />

        <p className="mt-6 text-sm text-gray-500">{t.priceNote}</p>
      </main>
      <LegalFooter />
    </div>
  );
}
