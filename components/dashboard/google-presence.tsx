"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";
import { supabase } from "../../lib/supabase";
import { useRestaurantLinkKey } from "../../lib/use-restaurant-slug";

const subscribeNothing = () => () => {};
const getOrigin = () => window.location.origin;
const getServerOrigin = () => "";

type Props = {
  restaurantId: number | string;
};

export function GooglePresence({ restaurantId }: Props) {
  const origin = useSyncExternalStore(subscribeNothing, getOrigin, getServerOrigin);
  const linkKey = useRestaurantLinkKey(restaurantId);
  const sectionRef = useRef<HTMLElement>(null);
  const links = origin
    ? [
        {
          key: "google",
          title: "Bestell-Link für Google Maps",
          url: `${origin}/r/${linkKey}?utm_source=google&utm_medium=business-profile`,
        },
        {
          key: "instagram",
          title: "Bestell-Link für Instagram",
          url: `${origin}/r/${linkKey}?utm_source=instagram&utm_medium=bio`,
        },
      ]
    : [];

  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [available, setAvailable] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<boolean | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [confirmError, setConfirmError] = useState<string | null>(null);

  useEffect(() => {
    if (window.location.hash === "#google") {
      sectionRef.current?.scrollIntoView({ block: "start" });
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const { data, error: readError } = await supabase
        .from("restaurants")
        .select("city, address")
        .eq("id", restaurantId)
        .maybeSingle();

      // The city / address columns may not exist yet; keep the form hidden.
      if (cancelled || readError || !data) return;
      setCity(data.city || "");
      setAddress(data.address || "");
      setAvailable(true);
    }

    async function loadConfirmation() {
      const { data, error: readError } = await supabase
        .from("restaurants")
        .select("google_listing_confirmed_at")
        .eq("id", restaurantId)
        .maybeSingle();

      // The column may not exist yet; keep the confirm button hidden.
      if (cancelled || readError || !data) return;
      setConfirmed(Boolean(data.google_listing_confirmed_at));
    }

    void load();
    void loadConfirmation();

    return () => {
      cancelled = true;
    };
  }, [restaurantId]);

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSaved(false);

    const trimmedCity = city.trim();
    const trimmedAddress = address.trim();

    const { error: updateError } = await supabase
      .from("restaurants")
      .update({
        city: trimmedCity || null,
        address: trimmedAddress || null,
      })
      .eq("id", restaurantId);

    setSaving(false);

    if (updateError) {
      setError("Speichern fehlgeschlagen. Bitte erneut versuchen.");
      return;
    }

    setCity(trimmedCity);
    setAddress(trimmedAddress);
    setSaved(true);

    // Best effort: the address is already saved, the coordinates only power "nearby" sorting.
    const { data: sessionData } = await supabase.auth.getSession();
    const accessToken = sessionData.session?.access_token;
    if (accessToken) {
      void fetch("/api/restaurant-geocode", {
        method: "POST",
        headers: { Authorization: `Bearer ${accessToken}` },
      }).catch(() => {});
    }
  }

  async function handleConfirm(nextConfirmed: boolean) {
    setConfirming(true);
    setConfirmError(null);

    const { error: updateError } = await supabase
      .from("restaurants")
      .update({
        google_listing_confirmed_at: nextConfirmed
          ? new Date().toISOString()
          : null,
      })
      .eq("id", restaurantId);

    setConfirming(false);

    if (updateError) {
      setConfirmError("Speichern fehlgeschlagen. Bitte erneut versuchen.");
      return;
    }

    setConfirmed(nextConfirmed);
  }

  async function handleCopy(key: string, url: string) {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Clipboard unavailable: the link stays visible for manual copying.
    }
  }

  return (
    <section
      id="google"
      ref={sectionRef}
      className="bg-white border rounded-2xl p-4 flex flex-col gap-4 mt-4 scroll-mt-4"
    >
      <div className="flex flex-col gap-1">
        <h2 className="text-base font-bold">Auf Google gefunden werden</h2>
        <p className="text-xs text-gray-500">
          Wer in Ihrer Nähe nach einem Restaurant oder Café sucht, soll Sie
          finden und direkt bestellen können.
        </p>
      </div>

      {available && (
        <form onSubmit={handleSave} className="flex flex-col gap-3">
          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-semibold">Ort</span>
            <input
              type="text"
              value={city}
              onChange={(e) => {
                setCity(e.target.value);
                setSaved(false);
              }}
              maxLength={60}
              placeholder="z.B. Zürich"
              autoComplete="address-level2"
              className="min-h-12 rounded-xl border border-gray-300 px-4 text-base"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-semibold">Adresse</span>
            <input
              type="text"
              value={address}
              onChange={(e) => {
                setAddress(e.target.value);
                setSaved(false);
              }}
              maxLength={120}
              placeholder="z.B. Langstrasse 12, 8004 Zürich"
              autoComplete="street-address"
              className="min-h-12 rounded-xl border border-gray-300 px-4 text-base"
            />
          </label>

          <p className="text-xs text-gray-500">
            Mit einem Ort erscheint Ihre Bestellseite besser in der Google-Suche
            und im öffentlichen Zelloo-Verzeichnis. Leer lassen, um beides zu
            vermeiden.
          </p>

          {error && <p className="text-sm text-red-600">{error}</p>}
          {saved && !error && (
            <p className="text-sm text-green-600">Gespeichert.</p>
          )}

          <button
            type="submit"
            disabled={saving}
            className="min-h-12 rounded-xl bg-orange-500 text-white font-black text-base disabled:opacity-60"
          >
            {saving ? "Wird gespeichert..." : "Speichern"}
          </button>
        </form>
      )}

      <div className="flex flex-col gap-3 border-t border-gray-200 pt-4">
        {links.length === 0 && (
          <div className="rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm">
            ...
          </div>
        )}
        {links.map((link) => (
          <div key={link.key} className="flex flex-col gap-2">
            <h3 className="text-sm font-bold">{link.title}</h3>
            <div className="rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm break-all">
              {link.url}
            </div>
            <button
              type="button"
              onClick={() => void handleCopy(link.key, link.url)}
              className="min-h-12 rounded-xl border border-gray-300 bg-white font-black text-base"
            >
              {copiedKey === link.key ? "Kopiert!" : "Link kopieren"}
            </button>
          </div>
        ))}

        <ol className="list-decimal pl-5 flex flex-col gap-1.5 text-sm text-gray-700">
          <li>
            Öffnen Sie Ihr kostenloses Google-Unternehmensprofil auf{" "}
            <a
              href="https://business.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-orange-600 underline"
            >
              business.google.com
            </a>
            . Falls Sie noch keines haben, legen Sie es dort an.
          </li>
          <li>Wählen Sie «Profil bearbeiten».</li>
          <li>
            Fügen Sie den Link oben bei «Bestell-Link» und «Speisekarte» ein
            und speichern Sie.
          </li>
          <li>
            Bis der Button in Google Maps erscheint, kann es einige Tage dauern.
          </li>
        </ol>

        {confirmed === false && (
          <div className="flex flex-col gap-2">
            <button
              type="button"
              disabled={confirming}
              onClick={() => void handleConfirm(true)}
              className="min-h-12 rounded-xl bg-green-600 text-white font-black text-base disabled:opacity-60"
            >
              {confirming
                ? "Wird gespeichert..."
                : "Erledigt – Link ist bei Google eingetragen"}
            </button>
            {confirmError && (
              <p className="text-sm text-red-600">{confirmError}</p>
            )}
          </div>
        )}

        {confirmed === true && (
          <div className="flex items-center justify-between gap-3 rounded-xl border border-green-300 bg-green-50 px-4 py-3">
            <p className="text-sm font-semibold text-green-800">
              Google-Eintrag bestätigt.
            </p>
            <button
              type="button"
              disabled={confirming}
              onClick={() => void handleConfirm(false)}
              className="shrink-0 min-h-11 px-2 text-xs font-bold text-gray-600 underline disabled:opacity-60"
            >
              Rückgängig
            </button>
          </div>
        )}
        {confirmed === true && confirmError && (
          <p className="text-sm text-red-600">{confirmError}</p>
        )}
      </div>
    </section>
  );
}
