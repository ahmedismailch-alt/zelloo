"use client";

import { Logo } from "@/components/logo";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";
import { LanguageSwitcher, useLang } from "@/components/landing/lang-context";
import { resetCopy } from "@/lib/i18n/auth-copy";

export default function ResetPasswordPage() {
  const router = useRouter();
  const { lang } = useLang();
  const t = resetCopy[lang];

  const [ready, setReady] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Supabase sends the user back here with a recovery session already
    // established via the URL. PASSWORD_RECOVERY fires once that session
    // is set, confirming the user is allowed to set a new password.
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") {
        setReady(true);
      }
    });

    supabase.auth.getSession().then(({ data }) => {
      if (data.session) setReady(true);
    });

    return () => subscription.unsubscribe();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setError("");
    setMessage("");

    if (password.length < 6) {
      setError(t.tooShort);
      return;
    }

    if (password !== confirmPassword) {
      setError(t.mismatch);
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.updateUser({ password });

    setLoading(false);

    if (error) {
      setError(t.error);
      return;
    }

    setMessage(t.success);

    setTimeout(() => {
      router.push("/dashboard");
      router.refresh();
    }, 1500);
  }

  return (
    <main
      className="min-h-screen bg-black text-white flex items-center justify-center p-6"
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      <div className="w-full max-w-md">
        <div className="flex justify-end mb-4" dir="ltr">
          <LanguageSwitcher tone="dark" />
        </div>
        <div className="mb-8">
          <h1>
            <Logo size="lg" />
          </h1>
          <p className="text-gray-400 mt-2">ORDER</p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
          <h2 className="text-2xl font-bold mb-2">{t.title}</h2>

          {!ready ? (
            <p className="text-gray-400">
              {t.checkingBefore}
              <a href="/forgot-password" className="text-orange-500">
                {t.checkingLink}
              </a>
              {t.checkingAfter}
            </p>
          ) : (
            <>
              <p className="text-gray-400 mb-6">
                {t.intro}
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="password"
                  placeholder={t.newPassword}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  autoComplete="new-password"
                  className="w-full p-3 rounded-lg bg-black border border-zinc-700"
                />

                <input
                  type="password"
                  placeholder={t.confirmPassword}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  minLength={6}
                  autoComplete="new-password"
                  className="w-full p-3 rounded-lg bg-black border border-zinc-700"
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-orange-500 text-black font-bold p-3 rounded-lg disabled:opacity-50"
                >
                  {loading ? t.submitting : t.submit}
                </button>
              </form>
            </>
          )}

          {message && (
            <p className="mt-4 text-sm text-green-400">{message}</p>
          )}

          {error && <p className="mt-4 text-sm text-red-400">{error}</p>}
        </div>
      </div>
    </main>
  );
}
