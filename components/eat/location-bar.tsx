"use client";

import { useEffect, useState } from "react";
import useSWR from "swr";
import type { LatLng } from "@/lib/geo";

export type UserLocation = LatLng & { label: string };

type Suggestion = LatLng & { label: string };

async function fetchSuggestions(url: string): Promise<Suggestion[]> {
  const response = await fetch(url);
  if (!response.ok) return [];
  const body = (await response.json()) as { suggestions?: Suggestion[] };
  return body.suggestions ?? [];
}

const chipClass =
  "shrink-0 min-h-11 px-4 rounded-full border border-black/15 bg-white text-sm font-semibold text-black transition-colors hover:bg-gray-50 disabled:opacity-60";

export function LocationBar({
  location,
  onChange,
}: {
  location: UserLocation | null;
  onChange: (location: UserLocation | null) => void;
}) {
  const [addressOpen, setAddressOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");
  const [locating, setLocating] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(query.trim()), 300);
    return () => clearTimeout(timer);
  }, [query]);

  const { data: suggestions = [], isLoading } = useSWR(
    addressOpen && debounced.length >= 3 ? `/api/geocode?q=${encodeURIComponent(debounced)}` : null,
    fetchSuggestions,
    { revalidateOnFocus: false, keepPreviousData: true }
  );

  function useGps() {
    if (!navigator.geolocation) {
      setMessage("Ihr Browser unterstützt keine Standortabfrage. Bitte geben Sie Ihre Adresse ein.");
      setAddressOpen(true);
      return;
    }
    setLocating(true);
    setMessage("");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocating(false);
        setAddressOpen(false);
        onChange({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          label: "Mein Standort",
        });
      },
      () => {
        setLocating(false);
        setMessage("Standort nicht freigegeben. Bitte geben Sie stattdessen Ihre Adresse ein.");
        setAddressOpen(true);
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 }
    );
  }

  function pick(suggestion: Suggestion) {
    onChange(suggestion);
    setAddressOpen(false);
    setQuery("");
    setDebounced("");
    setMessage("");
  }

  if (location) {
    return (
      <div className="mt-3 flex items-center gap-2">
        <p className="min-w-0 flex-1 truncate text-sm font-semibold">
          <span className="text-gray-500">Nähe: </span>
          {location.label}
        </p>
        <button
          type="button"
          onClick={() => onChange(null)}
          className="shrink-0 min-h-11 rounded-full border border-black/15 px-4 text-sm font-semibold"
        >
          Zurücksetzen
        </button>
      </div>
    );
  }

  return (
    <div className="mt-3">
      <div className="flex gap-2">
        <button type="button" onClick={useGps} disabled={locating} className={chipClass}>
          {locating ? "Standort wird gesucht..." : "Meinen Standort verwenden"}
        </button>
        <button
          type="button"
          aria-expanded={addressOpen}
          onClick={() => setAddressOpen((open) => !open)}
          className={chipClass}
        >
          Adresse eingeben
        </button>
      </div>

      {message ? (
        <p role="status" className="mt-2 text-sm text-gray-700 text-pretty">
          {message}
        </p>
      ) : null}

      {addressOpen ? (
        <div className="mt-2">
          <label htmlFor="eat-address" className="sr-only">
            Ihre Adresse oder PLZ
          </label>
          <input
            id="eat-address"
            type="text"
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Strasse, PLZ oder Ort"
            autoComplete="off"
            className="min-h-12 w-full rounded-xl border border-black/20 bg-white px-4 text-base focus:outline-none focus:ring-2 focus:ring-[#c41e24]"
          />
          {suggestions.length > 0 ? (
            <ul className="mt-2 max-h-60 overflow-y-auto rounded-xl border border-black/10 bg-white">
              {suggestions.map((suggestion) => (
                <li key={`${suggestion.label}-${suggestion.lat}`}>
                  <button
                    type="button"
                    onClick={() => pick(suggestion)}
                    className="min-h-11 w-full px-4 py-2 text-left text-sm hover:bg-gray-50"
                  >
                    {suggestion.label}
                  </button>
                </li>
              ))}
            </ul>
          ) : debounced.length >= 3 && !isLoading ? (
            <p className="mt-2 text-sm text-gray-600">Keine Adresse gefunden.</p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
