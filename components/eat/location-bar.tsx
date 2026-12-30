"use client";

import { useEffect, useState } from "react";
import useSWR from "swr";
import type { LatLng } from "@/lib/geo";
import { usePublicCopy } from "@/components/seo/use-public-copy";
import { eatCopy } from "@/lib/i18n/eat-copy";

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
  remember,
  onRememberChange,
}: {
  location: UserLocation | null;
  onChange: (location: UserLocation | null) => void;
  remember: boolean;
  onRememberChange: (remember: boolean) => void;
}) {
  const { t, lang } = usePublicCopy();
  const l = t.location;
  const eat = eatCopy[lang];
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
      setMessage(l.noGeolocation);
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
          label: l.myLocation,
        });
      },
      () => {
        setLocating(false);
        setMessage(l.denied);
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
      <div className="mt-3">
        <div className="flex items-center gap-2">
          <p className="min-w-0 flex-1 truncate text-sm font-semibold">
            <span className="text-gray-500">{l.near}</span>
            {location.label}
          </p>
          <button
            type="button"
            onClick={() => onChange(null)}
            className="shrink-0 min-h-11 rounded-full border border-black/15 px-4 text-sm font-semibold"
          >
            {l.reset}
          </button>
        </div>
        <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm text-gray-700">
          <input
            type="checkbox"
            checked={remember}
            onChange={(event) => onRememberChange(event.target.checked)}
            className="size-5 shrink-0 accent-black"
          />
          {eat.remember}
        </label>
      </div>
    );
  }

  return (
    <div className="mt-3">
      <div className="flex gap-2">
        <button type="button" onClick={useGps} disabled={locating} className={chipClass}>
          {locating ? l.locating : l.useGps}
        </button>
        <button
          type="button"
          aria-expanded={addressOpen}
          onClick={() => setAddressOpen((open) => !open)}
          className={chipClass}
        >
          {l.enterAddress}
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
            {l.addressLabel}
          </label>
          <input
            id="eat-address"
            type="text"
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={l.addressPlaceholder}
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
                    className="min-h-11 w-full px-4 py-2 text-start text-sm hover:bg-gray-50"
                  >
                    {suggestion.label}
                  </button>
                </li>
              ))}
            </ul>
          ) : debounced.length >= 3 && !isLoading ? (
            <p className="mt-2 text-sm text-gray-600">{l.noAddress}</p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
