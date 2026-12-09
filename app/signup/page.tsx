"use client";

import { Logo } from "@/components/logo";
import { useState } from "react";
import { supabase } from "../../lib/supabase";

export default function SignupPage() {
  const [restaurantName, setRestaurantName] = useState("");
  const [restaurantUrl, setRestaurantUrl] = useState("");
  const [venueType, setVenueType] = useState("restaurant");
  const [city, setCity] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    const refParam = new URLSearchParams(window.location.search)
      .get("ref")
      ?.trim()
      .toUpperCase();
    const referralCode =
      refParam && /^[A-Z0-9]{6,12}$/.test(refParam) ? refParam : null;

    const { error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: {
          restaurant_name: restaurantName.trim(),
          restaurant_url: restaurantUrl.trim(),
          venue_type: venueType,
          city: city.trim().replace(/\s+/g, " ").slice(0, 60),
          ...(referralCode ? { referral_code: referralCode } : {}),
        },
        emailRedirectTo: `${window.location.origin}/dashboard`,
      },
    });

    if (error) {
      setMessage(error.message);
      setLoading(false);
      return;
    }

    setMessage(
      "Konto erstellt! Bitte bestätigen Sie Ihre E-Mail-Adresse."
    );

    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center p-6">
      <div className="w-full max-w-md">

        <div className="mb-8">
          <h1>
            <Logo size="lg" />
          </h1>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

          <h2 className="text-2xl font-semibold mb-2">
            Betrieb registrieren
          </h2>

          <p className="text-gray-400 mb-3">
            Erstellen Sie Ihr Zelloo-Konto.
          </p>

          <p className="text-sm font-medium text-green-400 mb-6">
            15 Tage gratis · Ohne Kreditkarte · Jederzeit kündbar
          </p>

          <form
            onSubmit={handleSignup}
            className="space-y-4"
          >

            <input
              type="text"
              placeholder="Name des Betriebs"
              value={restaurantName}
              onChange={(e) =>
                setRestaurantName(e.target.value)
              }
              required
              className="w-full p-3 rounded-lg bg-black border border-zinc-700"
            />

            <label className="block">
              <span className="block text-sm text-gray-400 mb-2">
                Art des Betriebs
              </span>
              <select
                value={venueType}
                onChange={(e) => setVenueType(e.target.value)}
                className="w-full p-3 rounded-lg bg-black border border-zinc-700 text-base"
              >
                <option value="restaurant">Restaurant</option>
                <option value="cafe">Café</option>
                <option value="shisha_bar">Shisha Bar</option>
              </select>
            </label>

            <div>
              <input
                type="text"
                placeholder="Stadt (z. B. Zürich)"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                required
                maxLength={60}
                autoComplete="address-level2"
                className="w-full p-3 rounded-lg bg-black border border-zinc-700 text-base"
              />
              <p className="text-xs text-gray-500 mt-2">
                Damit Gäste Ihren Betrieb in Ihrer Stadt finden.
              </p>
            </div>

            <div>
              <input
                type="url"
                placeholder="Google Maps oder Instagram Link (optional)"
                value={restaurantUrl}
                onChange={(e) =>
                  setRestaurantUrl(e.target.value)
                }
                className="w-full p-3 rounded-lg bg-black border border-zinc-700 text-base"
              />

              <p className="text-xs text-gray-500 mt-2">
                Optional: Link zu Ihrem Betrieb auf Google Maps
                oder Instagram. Sie können ihn auch später hinzufügen.
              </p>
            </div>

            <input
              type="email"
              placeholder="E-Mail"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              required
              className="w-full p-3 rounded-lg bg-black border border-zinc-700"
            />

            <input
              type="password"
              placeholder="Passwort"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              required
              minLength={6}
              className="w-full p-3 rounded-lg bg-black border border-zinc-700"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#c41e24] text-white font-semibold p-3 min-h-11 rounded-lg disabled:opacity-50"
            >
              {loading
                ? "Wird erstellt..."
                : "Konto erstellen"}
            </button>

          </form>

          {message && (
            <p className="mt-4 text-sm text-gray-300">
              {message}
            </p>
          )}

        </div>
      </div>
    </main>
  );
}
