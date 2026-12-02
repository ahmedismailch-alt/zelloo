"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { supabase } from "../../lib/supabase";
import { CUISINES } from "../../lib/cuisines";
import type { DirectoryListing } from "../../lib/directory-listings";

type FormState = {
  name: string;
  city: string;
  address: string;
  phone: string;
  website: string;
  cuisine: string;
  consentConfirmed: boolean;
  consentNote: string;
};

const EMPTY_FORM: FormState = {
  name: "",
  city: "",
  address: "",
  phone: "",
  website: "",
  cuisine: "",
  consentConfirmed: false,
  consentNote: "",
};

async function authedFetch(path: string, options: RequestInit = {}) {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;

  const response = await fetch(path, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });

  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body?.error || "Aktion fehlgeschlagen.");
  return body;
}

function toForm(listing: DirectoryListing): FormState {
  return {
    name: listing.name,
    city: listing.city,
    address: listing.address ?? "",
    phone: listing.phone ?? "",
    website: listing.website ?? "",
    cuisine: listing.cuisine ?? "",
    consentConfirmed: listing.consentConfirmed,
    consentNote: listing.consentNote ?? "",
  };
}

const fieldClass =
  "w-full min-h-11 rounded-xl bg-black border border-zinc-700 px-3 text-base text-white placeholder:text-gray-500";

export function DirectoryListingsPanel() {
  const [listings, setListings] = useState<DirectoryListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [geocoding, setGeocoding] = useState(false);
  const [geocodeResult, setGeocodeResult] = useState("");

  const load = useCallback(async () => {
    try {
      const body = await authedFetch("/api/admin/listings");
      setListings(body.listings || []);
      setError("");
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Fehler beim Laden.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  function openCreate() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError("");
    setFormOpen(true);
  }

  function openEdit(listing: DirectoryListing) {
    setEditingId(listing.id);
    setForm(toForm(listing));
    setError("");
    setFormOpen(true);
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");

    const payload = {
      name: form.name,
      city: form.city,
      address: form.address,
      phone: form.phone,
      website: form.website,
      cuisine: form.cuisine,
      consent_confirmed: form.consentConfirmed,
      consent_note: form.consentNote,
      ...(editingId ? {} : { active: form.consentConfirmed }),
    };

    try {
      await authedFetch(editingId ? `/api/admin/listings/${editingId}` : "/api/admin/listings", {
        method: editingId ? "PATCH" : "POST",
        body: JSON.stringify(payload),
      });
      setFormOpen(false);
      setEditingId(null);
      await load();
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Speichern fehlgeschlagen.");
    } finally {
      setSaving(false);
    }
  }

  async function toggleActive(listing: DirectoryListing) {
    setError("");
    try {
      await authedFetch(`/api/admin/listings/${listing.id}`, {
        method: "PATCH",
        body: JSON.stringify({ active: !listing.active }),
      });
      await load();
    } catch (toggleError) {
      setError(toggleError instanceof Error ? toggleError.message : "Aktion fehlgeschlagen.");
    }
  }

  async function remove(id: string) {
    setError("");
    try {
      await authedFetch(`/api/admin/listings/${id}`, { method: "DELETE" });
      setConfirmDeleteId(null);
      await load();
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "Löschen fehlgeschlagen.");
    }
  }

  async function geocodeAll() {
    setGeocoding(true);
    setGeocodeResult("");
    setError("");
    try {
      const body = await authedFetch("/api/admin/geocode-all", { method: "POST" });
      const rest = body.remaining > 0 ? ` ${body.remaining} übrig, bitte nochmals drücken.` : "";
      setGeocodeResult(`${body.located} verortet, ${body.notFound} nicht gefunden.${rest}`);
    } catch (geocodeError) {
      setError(geocodeError instanceof Error ? geocodeError.message : "Verorten fehlgeschlagen.");
    } finally {
      setGeocoding(false);
    }
  }

  function setField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  return (
    <section
      aria-labelledby="listings-title"
      className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden mt-6"
    >
      <div className="p-4 border-b border-zinc-800 flex items-center justify-between gap-3">
        <div>
          <h2 id="listings-title" className="font-bold">
            Zelloo Eat · Einträge ohne Abo
          </h2>
          <p className="text-xs text-gray-400 mt-0.5">
            Nur Infos, Anruf und Webseite. Nur mit bestätigter Zustimmung sichtbar.
          </p>
        </div>
        {!formOpen && (
          <button
            type="button"
            onClick={openCreate}
            className="shrink-0 min-h-11 rounded-xl bg-orange-500 text-black font-bold text-sm px-4"
          >
            Neuer Eintrag
          </button>
        )}
      </div>

      <div className="p-4 border-b border-zinc-800 flex flex-col gap-2">
        <button
          type="button"
          onClick={geocodeAll}
          disabled={geocoding}
          className="min-h-11 rounded-xl border border-zinc-700 text-sm font-semibold px-4 disabled:opacity-60"
        >
          {geocoding ? "Adressen werden verortet..." : "Alle Adressen verorten"}
        </button>
        <p className="text-xs text-gray-400">
          Berechnet die Position aller Restaurants und Einträge ohne Koordinaten, für die Sortierung nach Nähe.
        </p>
        {geocodeResult && (
          <p role="status" className="text-sm text-green-400">
            {geocodeResult}
          </p>
        )}
      </div>

      {error && (
        <p role="alert" className="m-4 rounded-xl bg-red-950 border border-red-800 text-red-200 text-sm p-3">
          {error}
        </p>
      )}

      {formOpen && (
        <form onSubmit={handleSubmit} className="p-4 flex flex-col gap-3 border-b border-zinc-800">
          <label className="flex flex-col gap-1">
            <span className="text-sm font-semibold">Name *</span>
            <input
              required
              maxLength={80}
              value={form.name}
              onChange={(event) => setField("name", event.target.value)}
              className={fieldClass}
            />
          </label>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="flex flex-col gap-1">
              <span className="text-sm font-semibold">Stadt *</span>
              <input
                required
                maxLength={60}
                value={form.city}
                onChange={(event) => setField("city", event.target.value)}
                className={fieldClass}
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-sm font-semibold">Küche</span>
              <select
                value={form.cuisine}
                onChange={(event) => setField("cuisine", event.target.value)}
                className={fieldClass}
              >
                <option value="">Keine Angabe</option>
                {CUISINES.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-semibold">Adresse</span>
            <input
              maxLength={120}
              value={form.address}
              onChange={(event) => setField("address", event.target.value)}
              placeholder="Strasse, PLZ Ort"
              className={fieldClass}
            />
          </label>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="flex flex-col gap-1">
              <span className="text-sm font-semibold">Telefon</span>
              <input
                type="tel"
                value={form.phone}
                onChange={(event) => setField("phone", event.target.value)}
                placeholder="+41 44 123 45 67"
                className={fieldClass}
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-sm font-semibold">Webseite</span>
              <input
                value={form.website}
                onChange={(event) => setField("website", event.target.value)}
                placeholder="www.restaurant.ch"
                className={fieldClass}
              />
            </label>
          </div>

          <label className="flex items-start gap-3 min-h-11">
            <input
              type="checkbox"
              checked={form.consentConfirmed}
              onChange={(event) => setField("consentConfirmed", event.target.checked)}
              className="mt-1 size-5 shrink-0 accent-orange-500"
            />
            <span className="text-sm">
              <span className="font-semibold">Zustimmung bestätigt</span>
              <span className="block text-gray-400">
                Das Restaurant hat der Aufnahme in Zelloo Eat zugestimmt.
              </span>
            </span>
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-semibold">Notiz zur Zustimmung</span>
            <input
              maxLength={200}
              value={form.consentNote}
              onChange={(event) => setField("consentNote", event.target.value)}
              placeholder="z.B. mündlich am Telefon, 2.12."
              className={fieldClass}
            />
          </label>

          <div className="flex gap-2">
            <button
              type="submit"
              disabled={saving}
              className="flex-1 min-h-11 rounded-xl bg-orange-500 text-black font-bold text-sm disabled:opacity-50"
            >
              {saving ? "Wird gespeichert..." : editingId ? "Änderungen speichern" : "Eintrag speichern"}
            </button>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="min-h-11 rounded-xl border border-zinc-700 px-4 text-sm font-semibold"
            >
              Abbrechen
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <p className="p-4 text-sm text-gray-400">Wird geladen...</p>
      ) : listings.length === 0 ? (
        <p className="p-4 text-sm text-gray-400">Noch keine Einträge.</p>
      ) : (
        <ul className="divide-y divide-zinc-800">
          {listings.map((listing) => (
            <li key={listing.id} className="p-4 flex flex-col gap-2">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-bold break-words">{listing.name}</p>
                  <p className="text-xs text-gray-400">
                    {[listing.cuisine, listing.city].filter(Boolean).join(" · ")}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                    listing.active ? "bg-green-900 text-green-200" : "bg-zinc-800 text-gray-300"
                  }`}
                >
                  {listing.active ? "Sichtbar" : "Versteckt"}
                </span>
              </div>
              <p className="text-xs text-gray-400">
                {listing.callClicks} Anrufe über Zelloo Eat
                {listing.consentNote ? ` · Zustimmung: ${listing.consentNote}` : ""}
                {!listing.consentConfirmed ? " · Zustimmung fehlt" : ""}
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => void toggleActive(listing)}
                  className="min-h-11 rounded-xl border border-zinc-700 px-4 text-sm font-semibold"
                >
                  {listing.active ? "Verstecken" : "Anzeigen"}
                </button>
                <button
                  type="button"
                  onClick={() => openEdit(listing)}
                  className="min-h-11 rounded-xl border border-zinc-700 px-4 text-sm font-semibold"
                >
                  Bearbeiten
                </button>
                {confirmDeleteId === listing.id ? (
                  <>
                    <button
                      type="button"
                      onClick={() => void remove(listing.id)}
                      className="min-h-11 rounded-xl bg-red-600 px-4 text-sm font-bold text-white"
                    >
                      Wirklich löschen
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="min-h-11 rounded-xl border border-zinc-700 px-4 text-sm font-semibold"
                    >
                      Abbrechen
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(listing.id)}
                    className="min-h-11 rounded-xl border border-red-800 px-4 text-sm font-semibold text-red-300"
                  >
                    Löschen
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
