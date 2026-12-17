"use client";

import { Logo } from "@/components/logo";
import Link from "next/link";
import { useEffect, useState } from "react";
import { trackPixel } from "@/lib/meta-pixel";
import { supabase } from "../../lib/supabase";
import { LanguageSwitcher, useLang } from "@/components/landing/lang-context";
import { signupCopy } from "@/lib/i18n/auth-copy";
import { captureTrafficSource } from "@/lib/traffic-source";

const inputClass =
  "w-full p-3 rounded-lg bg-black border border-zinc-600 text-base placeholder:text-zinc-400 focus:border-white focus:outline-none";

export default function SignupPage() {
  const { lang } = useLang();
  const t = signupCopy[lang];

  const [restaurantName, setRestaurantName] = useState("");
  const [restaurantUrl, setRestaurantUrl] = useState("");
  const [venueType, setVenueType] = useState("restaurant");
  const [city, setCity] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [created, setCreated] = useState(false);
  const [exists, setExists] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    trackPixel("InitiateCheckout", { value: 39, currency: "CHF" });
  }, []);

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setExists(false);

    const refParam = new URLSearchParams(window.location.search)
      .get("ref")
      ?.trim()
      .toUpperCase();
    const referralCode =
      refParam && /^[A-Z0-9]{6,12}$/.test(refParam) ? refParam : null;

    const traffic = captureTrafficSource();

    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: {
          restaurant_name: restaurantName.trim(),
          restaurant_url: restaurantUrl.trim(),
          venue_type: venueType,
          city: city.trim().replace(/\s+/g, " ").slice(0, 60),
          ...(referralCode ? { referral_code: referralCode } : {}),
          signup_source: traffic.source,
          ...(traffic.campaign ? { signup_campaign: traffic.campaign } : {}),
        },
        emailRedirectTo: `${window.location.origin}/dashboard`,
      },
    });

    if (error) {
      setMessage(error.message);
      setLoading(false);
      return;
    }

    // Supabase returns a fake success with no identities when the email is already registered
    if (data.user && data.user.identities?.length === 0) {
      setExists(true);
      setLoading(false);
      return;
    }

    trackPixel("CompleteRegistration", { value: 39, currency: "CHF" });
    setCreated(true);
    setLoading(false);
  }

  return (
    <main
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="min-h-screen bg-black text-white flex items-center justify-center p-4 sm:p-6"
    >
      <div className="w-full max-w-md">

        <div className="flex justify-end mb-4" dir="ltr">
          <LanguageSwitcher tone="dark" />
        </div>

        <div className="mb-8">
          <h1>
            <Logo size="lg" />
          </h1>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

          {created ? (
            <div
              role="status"
              className="rounded-xl border border-green-500/40 bg-green-500/10 p-5"
            >
              <h2 className="text-xl font-semibold text-green-400 mb-2">
                {t.doneTitle}
              </h2>
              <p className="text-gray-200 leading-relaxed">
                {t.doneBefore}{" "}
                <span className="font-medium text-white break-all">
                  {email.trim()}
                </span>
                {t.doneAfter.startsWith(".") ? "" : " "}
                {t.doneAfter}
              </p>
              <p className="text-sm text-gray-400 mt-3">
                {t.spam}
              </p>
            </div>
          ) : (
            <>
              <h2 className="text-2xl font-semibold mb-2">
                {t.title}
              </h2>

              <p className="text-gray-400 mb-3">
                {t.intro}
              </p>

              <p className="text-sm font-medium text-green-400 mb-6">
                {t.trial}
              </p>

              <form
                onSubmit={handleSignup}
                className="space-y-4"
              >

                <input
                  type="text"
                  placeholder={t.name}
                  aria-label={t.name}
                  value={restaurantName}
                  onChange={(e) =>
                    setRestaurantName(e.target.value)
                  }
                  required
                  className={inputClass}
                />

                <label className="block">
                  <span className="block text-sm text-gray-400 mb-2">
                    {t.typeLabel}
                  </span>
                  <select
                    value={venueType}
                    onChange={(e) => setVenueType(e.target.value)}
                    className={inputClass}
                  >
                    <option value="restaurant">{t.restaurant}</option>
                    <option value="cafe">{t.cafe}</option>
                    <option value="shisha_bar">{t.shisha}</option>
                  </select>
                </label>

                <div>
                  <input
                    type="text"
                    placeholder={t.cityPlaceholder}
                    aria-label={t.cityLabel}
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required
                    maxLength={60}
                    autoComplete="address-level2"
                    className={inputClass}
                  />
                  <p className="text-xs text-gray-400 mt-2">
                    {t.cityHint}
                  </p>
                </div>

                <div>
                  <input
                    type="url"
                    placeholder={t.urlLabel}
                    aria-label={t.urlLabel}
                    value={restaurantUrl}
                    onChange={(e) =>
                      setRestaurantUrl(e.target.value)
                    }
                    className={inputClass}
                  />

                  <p className="text-xs text-gray-400 mt-2">
                    {t.urlHint}
                  </p>
                </div>

                <input
                  type="email"
                  placeholder={t.email}
                  aria-label={t.email}
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  required
                  autoComplete="email"
                  className={inputClass}
                />

                <div>
                  <input
                    type="password"
                    placeholder={t.password}
                    aria-label={t.password}
                    value={password}
                    onChange={(e) =>
                      setPassword(e.target.value)
                    }
                    required
                    minLength={6}
                    autoComplete="new-password"
                    className={inputClass}
                  />
                  <p className="text-xs text-gray-400 mt-2">
                    {t.passwordHint}
                  </p>
                </div>

                <p className="text-xs text-gray-400 leading-relaxed">
                  {t.legalBefore}{" "}
                  <Link
                    href="/terms"
                    className="underline text-gray-200"
                  >
                    {t.terms}
                  </Link>{" "}
                  {t.legalMiddle}{" "}
                  <Link
                    href="/privacy"
                    className="underline text-gray-200"
                  >
                    {t.privacy}
                  </Link>
                  .
                </p>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#c41e24] text-white font-semibold p-3 min-h-11 rounded-lg disabled:opacity-50"
                >
                  {loading ? t.submitting : t.submit}
                </button>

              </form>

              {message && (
                <p
                  role="alert"
                  className="mt-4 text-sm text-red-300"
                >
                  {message}
                </p>
              )}

              {exists && (
                <div
                  role="alert"
                  className="mt-4 rounded-xl border border-amber-500/40 bg-amber-500/10 p-4"
                >
                  <p className="text-sm text-gray-200 leading-relaxed">
                    {t.existsText}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    <Link
                      href="/login"
                      className="inline-flex items-center justify-center min-h-11 px-4 rounded-lg bg-[#c41e24] text-white text-sm font-semibold"
                    >
                      {t.existsLogin}
                    </Link>
                    <Link
                      href="/forgot-password"
                      className="inline-flex items-center justify-center min-h-11 px-4 rounded-lg border border-zinc-600 text-sm text-gray-200"
                    >
                      {t.existsForgot}
                    </Link>
                  </div>
                </div>
              )}

              <p className="mt-6 text-center text-sm text-gray-400">
                <a
                  href="mailto:info@zelloo.ch"
                  className="underline underline-offset-4"
                >
                  info@zelloo.ch
                </a>
              </p>
            </>
          )}

        </div>
      </div>
    </main>
  );
}
