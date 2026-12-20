"use client";

import { Logo } from "@/components/logo";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../../lib/supabase";
import { PLANS } from "../../lib/products";
import { LanguageSwitcher, useLang } from "@/components/landing/lang-context";
import { LegalFooter } from "@/components/landing/legal-footer";
import { pricingCopy } from "@/lib/i18n/pricing-copy";
import StripeCheckout from "./stripe-checkout";

function formatMoney(cents: number) {
  return new Intl.NumberFormat("de-CH", {
    style: "currency",
    currency: "CHF",
  }).format(cents / 100);
}

export default function PricingPage() {
  const { lang } = useLang();
  const t = pricingCopy[lang];
  const dir = lang === "ar" ? "rtl" : "ltr";

  const [loggedIn, setLoggedIn] = useState<boolean | null>(null);
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function checkAuth() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!cancelled) setLoggedIn(Boolean(user));
    }

    void checkAuth();

    return () => {
      cancelled = true;
    };
  }, []);

  const planName = (interval: "month" | "year") =>
    interval === "year" ? t.planYearly : t.planMonthly;

  if (selectedPlanId) {
    const plan = PLANS.find((item) => item.id === selectedPlanId);

    return (
      <main dir={dir} className="min-h-screen bg-black text-white p-5">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between gap-3 mb-4">
            <button
              type="button"
              onClick={() => setSelectedPlanId(null)}
              className="text-sm text-gray-400 font-semibold min-h-11"
            >
              {t.back}
            </button>
            <div dir="ltr">
              <LanguageSwitcher tone="dark" />
            </div>
          </div>

          <Logo size="sm" className="text-orange-500" />
          <h1 className="text-2xl font-black mt-1 mb-6">
            {plan ? `${t.subscribeTitle} – ${planName(plan.interval)}` : t.subscribeTitle}
          </h1>

          <StripeCheckout planId={selectedPlanId} />
        </div>
      </main>
    );
  }

  return (
    <main dir={dir} className="min-h-screen bg-black text-white p-5">
      <div className="max-w-md mx-auto">
        <div className="flex items-center justify-between gap-3">
          <Logo size="sm" className="text-orange-500" />
          <div dir="ltr">
            <LanguageSwitcher tone="dark" />
          </div>
        </div>
        <h1 className="text-3xl font-black mt-1">{t.title}</h1>
        <p className="text-gray-400 mt-2 leading-relaxed">{t.intro}</p>

        <div className="mt-8 space-y-4">
          {PLANS.map((plan) => {
            const isYearly = plan.interval === "year";
            const monthlyEquivalent = isYearly
              ? Math.round(plan.priceInCents / 12)
              : null;

            return (
              <div
                key={plan.id}
                className={`rounded-2xl border p-6 ${
                  isYearly
                    ? "border-orange-500 bg-zinc-900"
                    : "border-zinc-800 bg-zinc-900"
                }`}
              >
                {isYearly && (
                  <span className="inline-block bg-orange-500 text-black text-xs font-bold px-3 py-1 rounded-full mb-3">
                    {t.twoMonthsFree}
                  </span>
                )}

                <h2 className="text-xl font-black">{planName(plan.interval)}</h2>

                <p className="mt-3">
                  <span className="text-4xl font-black" dir="ltr">
                    {formatMoney(plan.priceInCents)}
                  </span>
                  <span className="text-gray-400 ms-1">
                    / {isYearly ? t.perYear : t.perMonth}
                  </span>
                </p>

                {monthlyEquivalent && (
                  <p className="text-sm text-gray-400 mt-1">
                    {t.equalsBefore}{" "}
                    <span dir="ltr">{formatMoney(monthlyEquivalent)}</span>{" "}
                    {t.equalsAfter}
                  </p>
                )}

                <ul className="mt-5 space-y-2 text-sm text-gray-300">
                  {t.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>

                {loggedIn === false ? (
                  <Link
                    href="/signup"
                    className={`flex items-center justify-center w-full min-h-12 rounded-xl font-bold px-4 py-3 mt-6 ${
                      isYearly
                        ? "bg-orange-500 text-black"
                        : "bg-white text-black"
                    }`}
                  >
                    {t.trialCta}
                  </Link>
                ) : (
                  <button
                    type="button"
                    disabled={loggedIn === null}
                    onClick={() => setSelectedPlanId(plan.id)}
                    className={`w-full min-h-12 rounded-xl font-bold px-4 py-3 mt-6 disabled:opacity-60 ${
                      isYearly
                        ? "bg-orange-500 text-black"
                        : "bg-white text-black"
                    }`}
                  >
                    {loggedIn === null ? t.loading : t.subscribe}
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <p className="text-center text-sm text-gray-500 mt-8">
          <Link href={loggedIn ? "/dashboard" : "/"} className="underline">
            {loggedIn ? t.backToDashboard : t.backToHome}
          </Link>
        </p>
      </div>
      <LegalFooter />
    </main>
  );
}
