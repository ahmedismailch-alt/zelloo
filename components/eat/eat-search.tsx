"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { EatListing, EatMember } from "@/lib/eat-directory";
import { phoneHref } from "@/lib/directory-listings";
import { distanceKm, formatDistance } from "@/lib/geo";
import { readableTextColor } from "@/lib/branding";
import { COMPANY } from "@/lib/company";
import { eatCopy } from "@/lib/i18n/eat-copy";
import { clearSavedLocation, saveLocation, useSavedLocation } from "@/lib/saved-location";
import { LocationBar, type UserLocation } from "@/components/eat/location-bar";
import { RatingBadge } from "@/components/rating-badge";
import { usePublicCopy } from "@/components/seo/use-public-copy";
import { cuisineLabel } from "@/lib/i18n/public-copy";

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
  const e = eatCopy[lang];
  const [query, setQuery] = useState("");
  const [openOnly, setOpenOnly] = useState(false);
  const [deliveryOnly, setDeliveryOnly] = useState(false);
  const [bestRated, setBestRated] = useState(false);
  const [cuisine, setCuisine] = useState<string | null>(null);
  // undefined = the visitor has not chosen yet, so a remembered location may apply.
  const [picked, setPicked] = useState<UserLocation | null | undefined>(undefined);
  const savedLocation = useSavedLocation();
  const location = picked !== undefined ? picked : savedLocation;
  const remember =
    location !== null &&
    savedLocation !== null &&
    savedLocation.lat === location.lat &&
    savedLocation.lng === location.lng;

  function changeLocation(next: UserLocation | null) {
    setPicked(next);
    if (next === null) clearSavedLocation();
    else if (remember) saveLocation(next);
  }

  function changeRemember(on: boolean) {
    if (!location) return;
    if (on) saveLocation(location);
    else clearSavedLocation();
  }

  const cuisines = useMemo(() => {
    const found = new Set<string>();
    for (const entry of [...members, ...listings]) {
      if (entry.cuisine) found.add(entry.cuisine);
    }
    return [...found].sort((a, b) => a.localeCompare(b, "de"));
  }, [members, listings]);

  const normalized = query.trim().toLowerCase();
  const filtersActive = Boolean(normalized) || openOnly || deliveryOnly || bestRated || cuisine !== null;

  function clearFilters() {
    setQuery("");
    setOpenOnly(false);
    setDeliveryOnly(false);
    setBestRated(false);
    setCuisine(null);
  }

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

  const nearbyMembers = byDistance(
    members.filter(
      (member) =>
        matches(normalized, [member.name, member.city, member.address, member.cuisine]) &&
        (!openOnly || member.openNow) &&
        (!deliveryOnly || deliversTo(member)) &&
        (!cuisine || member.cuisine === cuisine)
    )
  );

  // Array.sort is stable, so equal ratings keep the distance order.
  const rankedMembers = bestRated
    ? [...nearbyMembers].sort((a, b) => {
        if (a.ratingAverage === null && b.ratingAverage === null) return 0;
        if (a.ratingAverage === null) return 1;
        if (b.ratingAverage === null) return -1;
        return b.ratingAverage - a.ratingAverage;
      })
    : nearbyMembers;

  // Open restaurants always come first; the previous order is kept within each group.
  const visibleMembers = [
    ...rankedMembers.filter((member) => member.openNow),
    ...rankedMembers.filter((member) => !member.openNow),
  ];

  // Info-only entries carry no hours or delivery data, so those filters hide them.
  const visibleListings =
    openOnly || deliveryOnly
      ? []
      : byDistance(
          listings.filter(
            (listing) =>
              matches(normalized, [listing.name, listing.city, listing.address, listing.cuisine]) &&
              (!cuisine || listing.cuisine === cuisine)
          )
        );

  const resultCount = visibleMembers.length + visibleListings.length;
  const directoryEmpty = members.length === 0 && listings.length === 0;

  if (directoryEmpty) {
    return (
      <div className="mt-2 rounded-2xl border border-black/10 p-6 text-center">
        <p className="text-lg font-black text-balance">{e.emptyTitle}</p>
        <p className="mt-2 text-sm text-gray-600 text-pretty">{e.emptyText}</p>
        <a
          href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(e.suggestSubject)}`}
          className="mt-4 inline-flex min-h-11 items-center justify-center rounded-xl bg-black px-5 text-sm font-bold text-white"
        >
          {e.suggest}
        </a>
      </div>
    );
  }

  return (
    <div>
      <div className="sticky top-0 z-10 -mx-5 bg-white/95 px-5 pb-3 pt-2 backdrop-blur">
        <label htmlFor="eat-search" className="sr-only">
          {s.label}
        </label>
        <div className="relative">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-gray-400"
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
            className="min-h-14 w-full rounded-2xl border-2 border-black bg-white ps-12 pe-4 text-base font-medium placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#c41e24]"
          />
        </div>

        <LocationBar
          location={location}
          onChange={changeLocation}
          remember={remember}
          onRememberChange={changeRemember}
        />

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
            aria-pressed={deliveryOnly}
            onClick={() => setDeliveryOnly((value) => !value)}
            className={`${chipBase} ${deliveryOnly ? chipOn : chipOff}`}
          >
            {s.delivery}
          </button>
          <button
            type="button"
            aria-pressed={bestRated}
            onClick={() => setBestRated((value) => !value)}
            className={`${chipBase} ${bestRated ? chipOn : chipOff}`}
          >
            {s.bestRated}
          </button>
          {cuisines.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={cuisine === name}
              onClick={() => setCuisine((current) => (current === name ? null : name))}
              className={`${chipBase} ${cuisine === name ? chipOn : chipOff}`}
            >
              {cuisineLabel(name, lang)}
            </button>
          ))}
        </div>

        <div className="mt-1 flex min-h-11 items-center justify-between gap-3">
          <p role="status" aria-live="polite" className="text-sm font-semibold text-gray-700">
            {e.results(resultCount)}
          </p>
          {filtersActive ? (
            <button
              type="button"
              onClick={clearFilters}
              className="min-h-11 shrink-0 px-2 text-sm font-bold text-[#c41e24] underline underline-offset-2"
            >
              {e.clearFilters}
            </button>
          ) : null}
        </div>
      </div>

      {resultCount === 0 ? (
        <div className="mt-4 rounded-2xl border border-black/10 p-6 text-center">
          <p className="font-bold">{s.nothingTitle}</p>
          <p className="mt-1 text-sm text-gray-600 text-pretty">{s.nothingText}</p>
        </div>
      ) : null}

      {visibleMembers.length > 0 ? (
        <section aria-labelledby="eat-members" className="mt-3">
          <h2 id="eat-members" className="text-lg font-black">
            {s.membersTitle}
          </h2>
          <ul className="mt-3 flex flex-col gap-3">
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
    </div>
  );
}

const iconProps = {
  "aria-hidden": true,
  viewBox: "0 0 24 24",
  className: "size-4 shrink-0",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

function ClockIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg {...iconProps}>
      <path d="M5 8h14l-1 12H6L5 8Z" />
      <path d="M9 8a3 3 0 0 1 6 0" />
    </svg>
  );
}

function BikeIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="6" cy="17" r="3" />
      <circle cx="18" cy="17" r="3" />
      <path d="M6 17l4-8h5l3 8M10 9 8 6H6" />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg {...iconProps} className="size-5 shrink-0">
      <path d="M12 15V4M8 8l4-4 4 4" />
      <path d="M5 13v6h14v-6" />
    </svg>
  );
}

function ShareButton({ member }: { member: EatMember }) {
  const { lang } = usePublicCopy();
  const e = eatCopy[lang];
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = new URL(member.href, window.location.origin).toString();
    if (navigator.share) {
      try {
        await navigator.share({ title: member.name, url });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Sharing is optional; nothing else to do when the clipboard is blocked.
    }
  }

  return (
    <button
      type="button"
      onClick={share}
      aria-label={e.shareLabel(member.name)}
      className="absolute bottom-2 end-2 flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-gray-700 hover:bg-gray-100"
    >
      <ShareIcon />
      <span role="status">{copied ? e.linkCopied : e.share}</span>
    </button>
  );
}

function MemberCard({ member, distance }: { member: EatMember; distance: number | null }) {
  const { t, lang } = usePublicCopy();
  const s = t.search;
  const avatarBackground = member.brandColor ?? "#000000";
  const deliveryDetails = [
    member.deliveryFeeCents > 0 ? formatChf(member.deliveryFeeCents) : null,
    member.deliveryMinCents > 0 ? s.from(formatChf(member.deliveryMinCents)) : null,
    member.deliveryRadiusKm !== null ? s.upTo(member.deliveryRadiusKm) : null,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <div className="relative">
      <Link
        href={member.href}
        className={`flex gap-4 rounded-2xl border border-black/10 p-4 pb-14 shadow-sm transition-colors hover:bg-gray-50 ${
          member.openNow ? "bg-white" : "bg-gray-50"
        }`}
      >
        {member.logoUrl ? (
          <img
            src={member.logoUrl}
            alt=""
            width={64}
            height={64}
            loading="lazy"
            decoding="async"
            className="size-16 shrink-0 rounded-xl border border-black/10 object-cover"
          />
        ) : (
          <span
            aria-hidden="true"
            style={{ backgroundColor: avatarBackground, color: readableTextColor(avatarBackground) }}
            className="flex size-16 shrink-0 items-center justify-center rounded-xl text-2xl font-black"
          >
            {member.name.charAt(0).toUpperCase()}
          </span>
        )}

        <span className="flex min-w-0 flex-1 flex-col gap-1.5">
          <span className="flex items-start justify-between gap-2">
            <span className="min-w-0 truncate text-base font-bold">{member.name}</span>
            <span
              className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                member.openNow ? "bg-green-100 text-green-800" : "bg-gray-200 text-gray-700"
              }`}
            >
              {member.openNow ? s.open : s.closed}
            </span>
          </span>
          <span className="truncate text-sm text-gray-600">
            {[
              member.cuisine ? cuisineLabel(member.cuisine, lang) : null,
              member.city,
              distance !== null ? formatDistance(distance) : null,
            ]
              .filter(Boolean)
              .join(" · ")}
          </span>
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-gray-700">
            {member.ratingAverage !== null ? (
              <RatingBadge average={member.ratingAverage} count={member.ratingCount} />
            ) : (
              <span className="font-bold text-gray-500">{s.isNew}</span>
            )}
            {member.waitMinutes ? (
              <span className="inline-flex items-center gap-1">
                <ClockIcon />
                {s.minutes(member.waitMinutes)}
              </span>
            ) : null}
            <span className="inline-flex items-center gap-1">
              <BagIcon />
              {s.pickup}
            </span>
            {member.offersDelivery ? (
              <span className="inline-flex items-center gap-1">
                <BikeIcon />
                {s.delivery}
                {member.deliveryMinutes ? ` · ${s.minutes(member.deliveryMinutes)}` : ""}
              </span>
            ) : null}
          </span>
          {member.offersDelivery && deliveryDetails ? (
            <span className="text-xs text-gray-600">{deliveryDetails}</span>
          ) : null}
          <span className="mt-1 text-sm font-bold text-[#c41e24]">{s.orderNow}</span>
        </span>
      </Link>
      <ShareButton member={member} />
    </div>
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
