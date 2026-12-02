import { readAddress, readCity } from "./restaurant-location";
import { readCuisine } from "./cuisines";

export type DirectoryListing = {
  id: string;
  name: string;
  city: string;
  address: string | null;
  phone: string | null;
  website: string | null;
  cuisine: string | null;
  consentConfirmed: boolean;
  consentNote: string | null;
  active: boolean;
  callClicks: number;
  createdAt: string | null;
};

export const LISTING_COLUMNS =
  "id, name, city, address, phone, website, cuisine, consent_confirmed, consent_note, active, call_clicks, created_at";

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isListingId(value: unknown): value is string {
  return typeof value === "string" && UUID_PATTERN.test(value);
}

function readText(value: unknown, maxLength: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim().replace(/\s+/g, " ");
  return trimmed ? trimmed.slice(0, maxLength) : null;
}

export function readPhone(value: unknown): string | null {
  const text = readText(value, 24);
  return text && /^\+?[0-9 ()/.-]{6,24}$/.test(text) ? text : null;
}

export function readWebsite(value: unknown): string | null {
  const text = readText(value, 200);
  if (!text) return null;
  const candidate = /^https?:\/\//i.test(text) ? text : `https://${text}`;
  try {
    const url = new URL(candidate);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : null;
  } catch {
    return null;
  }
}

export function phoneHref(phone: string): string {
  return `tel:${phone.replace(/[^+\d]/g, "")}`;
}

export function mapListing(row: Record<string, unknown>): DirectoryListing {
  return {
    id: String(row.id),
    name: String(row.name ?? ""),
    city: String(row.city ?? ""),
    address: readAddress(row.address),
    phone: readPhone(row.phone),
    website: readWebsite(row.website),
    cuisine: readCuisine(row.cuisine),
    consentConfirmed: row.consent_confirmed === true,
    consentNote: readText(row.consent_note, 200),
    active: row.active === true,
    callClicks: Number.isInteger(row.call_clicks) ? (row.call_clicks as number) : 0,
    createdAt: typeof row.created_at === "string" ? row.created_at : null,
  };
}

export type ListingFields = {
  name?: string;
  city?: string;
  address?: string | null;
  phone?: string | null;
  website?: string | null;
  cuisine?: string | null;
  consent_confirmed?: boolean;
  consent_note?: string | null;
  active?: boolean;
};

type ParseResult = { ok: true; fields: ListingFields } | { ok: false; error: string };

// Returns only the fields present in the request, so the same parser serves create and update.
export function parseListingFields(body: unknown): ParseResult {
  if (!body || typeof body !== "object") return { ok: false, error: "Ungültige Anfrage." };
  const input = body as Record<string, unknown>;
  const fields: ListingFields = {};

  if ("name" in input) {
    const name = readText(input.name, 80);
    if (!name) return { ok: false, error: "Name fehlt." };
    fields.name = name;
  }
  if ("city" in input) {
    const city = readCity(input.city);
    if (!city) return { ok: false, error: "Stadt fehlt." };
    fields.city = city;
  }
  if ("address" in input) fields.address = readAddress(input.address);
  if ("phone" in input) {
    const raw = readText(input.phone, 24);
    const phone = readPhone(input.phone);
    if (raw && !phone) return { ok: false, error: "Telefonnummer ist ungültig." };
    fields.phone = phone;
  }
  if ("website" in input) {
    const raw = readText(input.website, 200);
    const website = readWebsite(input.website);
    if (raw && !website) return { ok: false, error: "Webseite ist ungültig." };
    fields.website = website;
  }
  if ("cuisine" in input) fields.cuisine = readCuisine(input.cuisine);
  if ("consent_confirmed" in input) fields.consent_confirmed = input.consent_confirmed === true;
  if ("consent_note" in input) fields.consent_note = readText(input.consent_note, 200);
  if ("active" in input) fields.active = input.active === true;

  return { ok: true, fields };
}
