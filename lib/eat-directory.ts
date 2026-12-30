import { getSupabaseAdmin } from "./supabase-server";
import { listDirectoryRestaurants } from "./restaurant-directory";
import { readCuisine } from "./cuisines";
import { readBrandColor, readLogoUrl } from "./branding";
import { readLatLng } from "./geo";
import { loadRatingSummaries, publicAverage } from "./ratings";
import {
  isOpenNow,
  parseDeliveryMinutes,
  parseDeliveryRadiusKm,
  parseOpeningHours,
  parseWaitMinutes,
} from "./restaurant-settings";
import {
  LISTING_COLUMNS,
  mapListing,
  type DirectoryListing,
} from "./directory-listings";

export type EatMember = {
  kind: "member";
  id: string;
  name: string;
  city: string;
  address: string | null;
  href: string;
  cuisine: string | null;
  logoUrl: string | null;
  brandColor: string | null;
  openNow: boolean;
  waitMinutes: number | null;
  offersDelivery: boolean;
  deliveryFeeCents: number;
  deliveryMinCents: number;
  deliveryRadiusKm: number | null;
  deliveryMinutes: number | null;
  ratingAverage: number | null;
  ratingCount: number;
  lat: number | null;
  lng: number | null;
};

export type EatListing = {
  kind: "listing";
  id: string;
  name: string;
  city: string;
  address: string | null;
  phone: string | null;
  website: string | null;
  cuisine: string | null;
  lat: number | null;
  lng: number | null;
};

type Extra = Map<string, Record<string, unknown>>;

// Each optional column group is read on its own, so a missing column only
// removes that one detail instead of breaking the whole page.
async function readExtra(columns: string): Promise<Extra> {
  const extra: Extra = new Map();
  const { data, error } = await getSupabaseAdmin()
    .from("restaurants")
    .select(`id, ${columns}`)
    .limit(1000);
  if (error || !data) return extra;
  for (const row of data as unknown as Record<string, unknown>[]) {
    extra.set(String(row.id), row);
  }
  return extra;
}

function readCents(value: unknown) {
  const number = Number(value);
  return Number.isInteger(number) && number > 0 ? number : 0;
}

async function loadMembers(): Promise<EatMember[]> {
  const [
    base,
    cuisineRows,
    logoRows,
    colorRows,
    waitRows,
    hourRows,
    deliveryRows,
    coordRows,
    areaRows,
    ratings,
  ] =
    await Promise.all([
      listDirectoryRestaurants(),
      readExtra("cuisine, listed_in_eat"),
      readExtra("logo_url"),
      readExtra("brand_color"),
      readExtra("wait_minutes"),
      readExtra("opening_hours, accepting_orders"),
      readExtra("delivery_fee_cents, delivery_min_order_cents, delivery_zones"),
      readExtra("lat, lng"),
      readExtra("delivery_radius_km, delivery_minutes"),
      loadRatingSummaries(),
    ]);

  const members: EatMember[] = [];
  for (const restaurant of base) {
    const cuisineRow = cuisineRows.get(restaurant.id);
    if (cuisineRow?.listed_in_eat === false) continue;

    const hourRow = hourRows.get(restaurant.id);
    const accepting = hourRow?.accepting_orders !== false;
    const openNow = accepting && isOpenNow(parseOpeningHours(hourRow?.opening_hours));

    const deliveryRow = deliveryRows.get(restaurant.id);
    const deliveryFeeCents = readCents(deliveryRow?.delivery_fee_cents);
    const deliveryMinCents = readCents(deliveryRow?.delivery_min_order_cents);
    const zones =
      typeof deliveryRow?.delivery_zones === "string" ? deliveryRow.delivery_zones.trim() : "";
    const coordRow = coordRows.get(restaurant.id);
    const point = readLatLng(coordRow?.lat, coordRow?.lng);
    const areaRow = areaRows.get(restaurant.id);
    const deliveryRadiusKm = parseDeliveryRadiusKm(areaRow?.delivery_radius_km);
    const deliveryMinutes = parseDeliveryMinutes(areaRow?.delivery_minutes);

    members.push({
      kind: "member",
      id: restaurant.id,
      name: restaurant.name,
      city: restaurant.city,
      address: restaurant.address,
      href: `/r/${restaurant.slug ?? restaurant.id}`,
      cuisine: readCuisine(cuisineRow?.cuisine),
      logoUrl: readLogoUrl(logoRows.get(restaurant.id)?.logo_url),
      brandColor: readBrandColor(colorRows.get(restaurant.id)?.brand_color),
      openNow,
      waitMinutes: parseWaitMinutes(waitRows.get(restaurant.id)?.wait_minutes),
      offersDelivery:
        deliveryRadiusKm !== null ||
        deliveryFeeCents > 0 ||
        deliveryMinCents > 0 ||
        zones.length > 0,
      deliveryFeeCents,
      deliveryMinCents,
      deliveryRadiusKm,
      deliveryMinutes,
      ratingAverage: publicAverage(ratings.get(restaurant.id)),
      ratingCount: ratings.get(restaurant.id)?.count ?? 0,
      lat: point?.lat ?? null,
      lng: point?.lng ?? null,
    });
  }

  // Open restaurants first, then alphabetical.
  return members.sort((a, b) => {
    if (a.openNow !== b.openNow) return a.openNow ? -1 : 1;
    return a.name.localeCompare(b.name, "de");
  });
}

// Only entries with confirmed consent and an active flag are ever public.
async function loadListings(): Promise<EatListing[]> {
  const { data, error } = await getSupabaseAdmin()
    .from("directory_listings")
    .select(LISTING_COLUMNS)
    .eq("active", true)
    .eq("consent_confirmed", true)
    .order("name", { ascending: true })
    .limit(1000);
  if (error || !data) return [];

  // Separate read so a missing lat/lng column never hides the listings.
  const coords = new Map<string, { lat: number; lng: number }>();
  const coordResult = await getSupabaseAdmin()
    .from("directory_listings")
    .select("id, lat, lng")
    .not("lat", "is", null)
    .limit(1000);
  if (!coordResult.error && coordResult.data) {
    for (const row of coordResult.data as Record<string, unknown>[]) {
      const point = readLatLng(row.lat, row.lng);
      if (point) coords.set(String(row.id), point);
    }
  }

  return (data as unknown as Record<string, unknown>[])
    .map(mapListing)
    .filter((listing) => listing.name && listing.city)
    .map((listing) => toPublicListing(listing, coords.get(listing.id) ?? null));
}

function toPublicListing(
  listing: DirectoryListing,
  point: { lat: number; lng: number } | null
): EatListing {
  return {
    kind: "listing",
    id: listing.id,
    name: listing.name,
    city: listing.city,
    address: listing.address,
    phone: listing.phone,
    website: listing.website,
    cuisine: listing.cuisine,
    lat: point?.lat ?? null,
    lng: point?.lng ?? null,
  };
}

export async function loadEatEntries(): Promise<{
  members: EatMember[];
  listings: EatListing[];
}> {
  try {
    const [members, listings] = await Promise.all([loadMembers(), loadListings()]);
    return { members, listings };
  } catch (error) {
    console.error("Zelloo Eat directory unavailable:", error);
    return { members: [], listings: [] };
  }
}
