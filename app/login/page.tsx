"use client";

import { Logo } from "@/components/logo";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";
import { LanguageSwitcher, useLang } from "@/components/landing/lang-context";
import { loginCopy } from "@/lib/i18n/auth-copy";

export default function LoginPage() {
  const router = useRouter();
  const { lang } = useLang();
  const t = loginCopy[lang];

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      setMessage(t.wrongCredentials);
      setLoading(false);
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <main
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="min-h-screen bg-black text-white flex items-center justify-center p-6"
    >
      <div className="w-full max-w-md">

        <div className="flex justify-end mb-4" dir="ltr">
          <LanguageSwitcher tone="dark" />
        </div>

        <div className="mb-8">
          <h1>
            <Logo size="lg" />
          </h1>

          <p className="text-gray-400 mt-2">
            ORDER
          </p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

          <h2 className="text-2xl font-bold mb-2">
            {t.title}
          </h2>

          <p className="text-gray-400 mb-6">
            {t.intro}
          </p>

          <form
            onSubmit={handleLogin}
            className="space-y-4"
          >

            <input
              type="email"
              placeholder={t.email}
              aria-label={t.email}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              className="w-full p-3 rounded-lg bg-black border border-zinc-700"
            />

            <input
              type="password"
              placeholder={t.password}
              aria-label={t.password}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              className="w-full p-3 rounded-lg bg-black border border-zinc-700"
            />

            <div className="text-end">
              <button
                type="button"
                onClick={() => router.push("/forgot-password")}
                className="text-sm text-orange-500 font-semibold"
              >
                {t.forgot}
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-500 text-black font-bold p-3 rounded-lg disabled:opacity-50"
            >
              {loading ? t.submitting : t.submit}
            </button>

          </form>

          {message && (
            <p className="mt-4 text-sm text-red-400">
              {message}
            </p>
          )}

          <div className="border-t border-zinc-800 mt-6 pt-6 text-center">
            <p className="text-sm text-gray-400">
              {t.noAccount}
            </p>

            <button
              onClick={() => router.push("/signup")}
              className="text-orange-500 font-bold mt-2"
            >
              {t.register}
            </button>
          </div>

        </div>
      </div>
    </main>
  );
}
