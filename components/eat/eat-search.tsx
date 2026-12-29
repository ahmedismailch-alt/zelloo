"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { EatListing, EatMember } from "@/lib/eat-directory";
import { phoneHref } from "@/lib/directory-listings";
import { distanceKm, formatDistance } from "@/lib/geo";
import { cuisineImage, POPULAR_CUISINES } from "@/lib/cuisine-images";
import { CuisineSheet } from "@/components/eat/cuisine-sheet";
import { LocationBar, type UserLocation } from "@/components/eat/location-bar";
import { RatingBadge } from "@/components/rating-badge";
import { usePublicCopy } from "@/components/seo/use-public-copy";
import { cuisineLabel } from "@/lib/i18n/public-copy";

type Mode = "all" | "delivery" | "pickup";

function formatChf(cents: number) {
  return `CHF ${(cents / 100).toFixed(2)}`;
}

function matches(query: string, parts: (string | null)[]) {
  if (!query) return true;
  return parts.some((part) => part?.toLowerCase().includes(query));
}

const chipBase =
  "shrink-0 min-h-11 px-4 rounded-full border text-sm font-semibold transition-colors";
const chipOff = "border-black/15 bg-white text-black hover:bg-gray-50";
const chipOn = "border-black bg-black text-white";

export function EatSearch({
  members,
  listings,
}: {
  members: EatMember[];
  listings: EatListing[];
}) {
  const { t, lang } = usePublicCopy();
  const s = t.search;
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState<Mode>("all");
  const [openOnly, setOpenOnly] = useState(false);
  const [freeDeliveryOnly, setFreeDeliveryOnly] = useState(false);
  const [bestRated, setBestRated] = useState(false);
  const [selectedCuisines, setSelectedCuisines] = useState<string[]>([]);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [location, setLocation] = useState<UserLocation | null>(null);

  const discoverCuisines = useMemo(() => {
    const counts = new Map<string, number>();
    for (const entry of [...members, ...listings]) {
      if (entry.cuisine) counts.set(entry.cuisine, (counts.get(entry.cuisine) ?? 0) + 1);
    }
    const present = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([name]) => name);
    const fillers = (POPULAR_CUISINES as readonly string[]).filter((name) => !present.includes(name));
    return [...present, ...fillers].slice(0, 10);
  }, [members, listings]);

  const normalized = query.trim().toLowerCase();

  function distanceTo(entry: { lat: number | null; lng: number | null }): number | null {
    if (!location || entry.lat === null || entry.lng === null) return null;
    return distanceKm(location, { lat: entry.lat, lng: entry.lng });
  }

  // With a known customer location, restaurants that set a radius must cover it.
  function deliversTo(member: EatMember): boolean {
    if (!member.offersDelivery) return false;
    if (!location || member.deliveryRadiusKm === null) return true;
    const km = distanceTo(member);
    return km !== null && km <= member.deliveryRadiusKm;
  }

  // Entries without coordinates keep their original order after all located ones.
  function byDistance<T extends { lat: number | null; lng: number | null }>(items: T[]): T[] {
    if (!location) return items;
    return items
      .map((item, index) => ({ item, index, km: distanceTo(item) }))
      .sort((a, b) => {
        if (a.km === null && b.km === null) return a.index - b.index;
        if (a.km === null) return 1;
        if (b.km === null) return -1;
        return a.km - b.km;
      })
      .map(({ item }) => item);
  }

  function inCuisines(cuisine: string | null, selection: string[]) {
    return selection.length === 0 || (cuisine !== null && selection.includes(cuisine));
  }

  const deliveryOnly = mode === "delivery" || freeDeliveryOnly;

  const nearbyMembers = byDistance(
    members.filter(
      (member) =>
        matches(normalized, [member.name, member.city, member.address, member.cuisine]) &&
        (!openOnly || member.openNow) &&
        (!deliveryOnly || deliversTo(member)) &&
        (!freeDeliveryOnly || member.deliveryFeeCents === 0) &&
        inCuisines(member.cuisine, selectedCuisines)
    )
  );

  // Array.sort is stable, so equal ratings keep the distance order.
  const visibleMembers = bestRated
    ? [...nearbyMembers].sort((a, b) => {
        if (a.ratingAverage === null && b.ratingAverage === null) return 0;
        if (a.ratingAverage === null) return 1;
        if (b.ratingAverage === null) return -1;
        return b.ratingAverage - a.ratingAverage;
      })
    : nearbyMembers;

  // Info-only entries carry no hours or delivery data and take no online orders,
  // so open, delivery and pickup filters hide them.
  const visibleListings =
    openOnly || deliveryOnly || mode === "pickup"
      ? []
      : byDistance(
          listings.filter(
            (listing) =>
              matches(normalized, [listing.name, listing.city, listing.address, listing.cuisine]) &&
              inCuisines(listing.cuisine, selectedCuisines)
          )
        );

  const nothingFound = visibleMembers.length === 0 && visibleListings.length === 0;
  const totalPartners = visibleMembers.length + visibleListings.length;

  function countFor(selection: string[]) {
    const all = [...members, ...listings];
    return all.filter(
      (entry) =>
        matches(normalized, [entry.name, entry.city, entry.address, entry.cuisine]) &&
        inCuisines(entry.cuisine, selection)
    ).length;
  }

  function toggleCuisine(name: string) {
    setSelectedCuisines((current) =>
      current.includes(name) ? current.filter((entry) => entry !== name) : [...current, name]
    );
  }

  const modes: { value: Mode; label: string }[] = [
    { value: "all", label: s.allCuisines },
    { value: "delivery", label: s.deliveryMode },
    { value: "pickup", label: s.pickupMode },
  ];

  return (
    <div>
      <div
        role="group"
        aria-label={s.modeLabel}
        className="flex rounded-full border border-black/10 bg-gray-100 p-1 shadow-sm"
      >
        {modes.map((entry) => (
          <button
            key={entry.value}
            type="button"
            aria-pressed={mode === entry.value}
            onClick={() => setMode(entry.value)}
            className={`min-h-11 flex-1 rounded-full px-3 text-sm font-bold transition-colors ${
              mode === entry.value ? "bg-white text-black shadow" : "text-gray-600"
            }`}
          >
            {entry.label}
          </button>
        ))}
      </div>

      <div className="sticky top-0 z-10 -mx-5 mt-3 bg-white/95 px-5 pb-2 pt-2 backdrop-blur">
        <label htmlFor="eat-search" className="sr-only">
          {s.label}
        </label>
        <div className="flex items-center gap-3">
          <div className="relative flex-1">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-[#c41e24]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              id="eat-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={s.placeholder}
              autoComplete="off"
              className="min-h-14 w-full rounded-full bg-gray-100 ps-12 pe-4 text-base font-medium placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#c41e24]"
            />
          </div>
          <button
            type="button"
            aria-label={s.filters}
            onClick={() => setSheetOpen(true)}
            className="relative flex size-12 shrink-0 items-center justify-center rounded-full text-[#c41e24] hover:bg-gray-100"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="size-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M4 7h10M18 7h2M4 17h2M10 17h10" />
              <circle cx="16" cy="7" r="2" />
              <circle cx="8" cy="17" r="2" />
            </svg>
            {selectedCuisines.length > 0 ? (
              <span className="absolute -end-0.5 -top-0.5 flex size-5 items-center justify-center rounded-full bg-[#c41e24] text-xs font-bold text-white">
                {selectedCuisines.length}
              </span>
            ) : null}
          </button>
        </div>
      </div>

      <LocationBar location={location} onChange={setLocation} />

      <section aria-labelledby="eat-discover" className="mt-5">
        <div className="flex items-center justify-between gap-3">
          <h2 id="eat-discover" className="text-lg font-black text-balance">
            {s.discover}
          </h2>
          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            className="min-h-11 shrink-0 text-sm font-bold underline underline-offset-2"
          >
            {s.showAll}
          </button>
        </div>
        <ul className="-mx-5 mt-2 flex snap-x gap-4 overflow-x-auto px-5 pb-2">
          {discoverCuisines.map((name) => {
            const on = selectedCuisines.includes(name);
            return (
              <li key={name} className="w-24 shrink-0 snap-start">
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggleCuisine(name)}
                  className="block w-full text-center"
                >
                  <span
                    className={`relative mx-auto block size-24 overflow-hidden rounded-[28px] bg-gray-100 ${
                      on ? "ring-4 ring-[#c41e24]" : ""
                    }`}
                  >
                    <Image
                      src={cuisineImage(name)}
                      alt=""
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </span>
                  <span
                    className={`mt-1.5 block truncate text-sm ${
                      on ? "font-bold text-[#c41e24]" : "text-gray-800"
                    }`}
                  >
                    {cuisineLabel(name, lang)}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <div className="-mx-5 mt-3 flex gap-2 overflow-x-auto px-5 pb-1">
        <button
          type="button"
          aria-pressed={openOnly}
          onClick={() => setOpenOnly((value) => !value)}
          className={`${chipBase} ${openOnly ? chipOn : chipOff}`}
        >
          {s.openNow}
        </button>
        <button
          type="button"
          aria-pressed={freeDeliveryOnly}
          onClick={() => setFreeDeliveryOnly((value) => !value)}
          className={`${chipBase} ${freeDeliveryOnly ? chipOn : chipOff}`}
        >
          {s.freeDelivery}
        </button>
        <button
          type="button"
          aria-pressed={bestRated}
          onClick={() => setBestRated((value) => !value)}
          className={`${chipBase} ${bestRated ? chipOn : chipOff}`}
        >
          {s.bestRated}
        </button>
      </div>

      {nothingFound ? (
        <div className="mt-8 rounded-2xl border border-black/10 p-6 text-center">
          <p className="font-bold">{s.nothingTitle}</p>
          <p className="mt-1 text-sm text-gray-600 text-pretty">{s.nothingText}</p>
        </div>
      ) : (
        <p className="mt-5 text-lg font-black text-balance">{s.partners(totalPartners)}</p>
      )}

      {visibleMembers.length > 0 ? (
        <section aria-labelledby="eat-members" className="mt-3">
          <h2 id="eat-members" className="sr-only">
            {s.membersTitle}
          </h2>
          <ul className="flex flex-col gap-6">
            {visibleMembers.map((member) => (
              <li key={member.id}>
                <MemberCard member={member} distance={distanceTo(member)} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {visibleListings.length > 0 ? (
        <section aria-labelledby="eat-listings" className="mt-8">
          <h2 id="eat-listings" className="text-lg font-black">
            {s.listingsTitle}
          </h2>
          <p className="mt-1 text-sm text-gray-600 text-pretty">{s.listingsNote}</p>
          <ul className="mt-3 flex flex-col gap-3">
            {visibleListings.map((listing) => (
              <li key={listing.id}>
                <ListingCard listing={listing} distance={distanceTo(listing)} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {sheetOpen ? (
        <CuisineSheet
          selected={selectedCuisines}
          countFor={countFor}
          onClose={() => setSheetOpen(false)}
          onApply={(selection) => {
            setSelectedCuisines(selection);
            setSheetOpen(false);
          }}
        />
      ) : null}
    </div>
  );
}

function MemberCard({ member, distance }: { member: EatMember; distance: number | null }) {
  const { t, lang } = usePublicCopy();
  const s = t.search;
  const statusText = member.openNow
    ? [s.open, member.waitMinutes ? s.minutes(member.waitMinutes) : null].filter(Boolean).join(" · ")
    : s.closed;
  const freeDelivery = member.offersDelivery && member.deliveryFeeCents === 0;

  return (
    <Link href={member.href} className="group block">
      <span className="block overflow-hidden rounded-3xl bg-gray-100">
        <span
          className={`block px-3 py-1.5 text-center text-sm font-semibold text-white ${
            member.openNow ? "bg-neutral-900" : "bg-neutral-500"
          }`}
        >
          {statusText}
        </span>
        <span className="relative block aspect-[16/10]">
          <Image
            src={cuisineImage(member.cuisine)}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 640px"
            className={`object-cover ${member.openNow ? "" : "opacity-70 grayscale-[40%]"}`}
          />
          {member.logoUrl ? (
            <span className="absolute bottom-3 start-3 flex size-16 items-center justify-center overflow-hidden rounded-2xl bg-white p-1 shadow">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={member.logoUrl}
                alt=""
                loading="lazy"
                className="size-full rounded-xl object-cover"
              />
            </span>
          ) : (
            <span
              aria-hidden="true"
              className="absolute bottom-3 start-3 flex size-16 items-center justify-center rounded-2xl bg-white text-2xl font-black text-black shadow"
            >
              {member.name.charAt(0).toUpperCase()}
            </span>
          )}
          {distance !== null ? (
            <span className="absolute bottom-3 end-3 rounded-full bg-black/70 px-3 py-1 text-xs font-bold text-white">
              {formatDistance(distance)}
            </span>
          ) : null}
        </span>
      </span>

      <span className="mt-2 block px-1">
        <span className="block truncate text-xl font-black">{member.name}</span>
        <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-gray-700">
          {member.ratingAverage !== null ? (
            <RatingBadge average={member.ratingAverage} count={member.ratingCount} />
          ) : (
            <span className="font-bold text-gray-500">{s.isNew}</span>
          )}
          {member.cuisine ? <span>{cuisineLabel(member.cuisine, lang)}</span> : null}
          {member.city ? <span>{member.city}</span> : null}
        </span>
        <span className="mt-2 flex flex-wrap items-center gap-2 text-xs font-semibold text-gray-800">
          <span className="rounded-full bg-gray-100 px-2.5 py-1">{s.pickup}</span>
          {member.offersDelivery ? (
            <span className="rounded-full bg-gray-100 px-2.5 py-1">
              {s.delivery}
              {member.deliveryFeeCents > 0 ? ` ${formatChf(member.deliveryFeeCents)}` : ""}
              {member.deliveryMinCents > 0 ? ` · ${s.from(formatChf(member.deliveryMinCents))}` : ""}
              {member.deliveryMinutes ? ` · ${s.minutes(member.deliveryMinutes)}` : ""}
            </span>
          ) : null}
          {freeDelivery ? (
            <span className="rounded-full bg-[#c41e24]/10 px-2.5 py-1 text-[#c41e24]">{s.noFee}</span>
          ) : null}
        </span>
      </span>
    </Link>
  );
}

function trackCall(id: string) {
  try {
    const key = `zelloo-call-${id}`;
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
    void fetch("/api/listing-call", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
      keepalive: true,
    });
  } catch {
    // Tracking must never block the call.
  }
}

function ListingCard({ listing, distance }: { listing: EatListing; distance: number | null }) {
  const { t, lang } = usePublicCopy();
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-black/10 bg-white p-4">
      <div className="min-w-0">
        <p className="truncate text-base font-bold">{listing.name}</p>
        <p className="truncate text-sm text-gray-600">
          {[
            listing.cuisine ? cuisineLabel(listing.cuisine, lang) : null,
            listing.city,
            distance !== null ? formatDistance(distance) : null,
          ]
            .filter(Boolean)
            .join(" · ")}
        </p>
        {listing.address ? (
          <p className="truncate text-sm text-gray-500">{listing.address}</p>
        ) : null}
      </div>
      {listing.phone || listing.website ? (
        <div className="flex gap-2">
          {listing.phone ? (
            <a
              href={phoneHref(listing.phone)}
              onClick={() => trackCall(listing.id)}
              className="flex min-h-11 flex-1 items-center justify-center rounded-xl bg-black px-4 text-sm font-bold text-white"
            >
              {t.search.call}
            </a>
          ) : null}
          {listing.website ? (
            <a
              href={listing.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 flex-1 items-center justify-center rounded-xl border border-black/15 px-4 text-sm font-bold"
            >
              {t.search.website}
            </a>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
