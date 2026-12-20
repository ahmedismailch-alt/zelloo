import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { parseOptionGroups, type OptionGroup } from "./menu-options";
import {
  readAllergens,
  readDietTags,
  type AllergenKey,
  type DietKey,
} from "./allergens";
import {
  currentZurichWeekday,
  isAvailableOnWeekday,
  readAvailableDays,
} from "./weekdays";
import { computeAccess, type Access } from "./subscription";
import {
  readBrandColor,
  readHexColor,
  readGoogleReviewUrl,
  readLogoUrl,
  type Branding,
} from "./branding";
import {
  DEFAULT_SETTINGS,
  canOrder,
  getAvailability,
  parseDeliveryMinutes,
  parseDeliveryRadiusKm,
  parseOpeningHours,
  parseWaitMinutes,
  type Availability,
  type RestaurantSettings,
} from "./restaurant-settings";
import { readLatLng } from "./geo";

// Only Zelloo's own account may use admin-only endpoints.
export const ADMIN_EMAIL = "ahmed.ismail.ch@gmail.com";

type AdminAuthResult =
  | { ok: true; supabase: ReturnType<typeof getSupabaseAdmin>; userId: string }
  | { ok: false; response: NextResponse };

export async function requireAdmin(request: Request): Promise<AdminAuthResult> {
  const authHeader = request.headers.get("authorization") || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;

  if (!token) {
    return {
      ok: false,
      response: NextResponse.json({ error: "Nicht angemeldet." }, { status: 401 }),
    };
  }

  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase.auth.getUser(token);

  if (error || !data.user) {
    return {
      ok: false,
      response: NextResponse.json({ error: "Nicht angemeldet." }, { status: 401 }),
    };
  }

  if (data.user.email?.toLowerCase() !== ADMIN_EMAIL) {
    return {
      ok: false,
      response: NextResponse.json({ error: "Kein Zugriff." }, { status: 403 }),
    };
  }

  return { ok: true, supabase, userId: data.user.id };
}

export type PublicMenuItem = {
  id: string;
  name: string;
  category: string | null;
  subcategory: string | null;
  description: string | null;
  priceCents: number;
  comparePriceCents: number | null;
  nameAr: string | null;
  imageUrl: string | null;
  options: OptionGroup[];
  allergens: AllergenKey[];
  dietary: DietKey[];
  isAlcohol: boolean;
};

export function readArabicName(translations: unknown): string | null {
  if (!translations || typeof translations !== "object") return null;
  const value = (translations as Record<string, unknown>).ar;
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

export type CategoryTranslations = Record<string, string>;

export function readCategoryTranslations(value: unknown): CategoryTranslations {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const result: CategoryTranslations = {};
  for (const [key, ar] of Object.entries(value as Record<string, unknown>)) {
    if (typeof ar === "string" && ar.trim()) result[key] = ar.trim();
  }
  return result;
}

// Returns {} if the category_translations column does not exist yet.
export async function getCategoryTranslations(
  restaurantId: string | number
): Promise<CategoryTranslations> {
  const { data, error } = await getSupabaseAdmin()
    .from("restaurants")
    .select("category_translations")
    .eq("id", restaurantId)
    .maybeSingle();

  if (error) {
    console.error("Zelloo category translations unavailable:", error.message);
    return {};
  }
  return readCategoryTranslations(data?.category_translations);
}

export type VenueType = "restaurant" | "cafe" | "shisha_bar";

export function readVenueType(value: unknown): VenueType {
  return value === "cafe" || value === "shisha_bar" ? value : "restaurant";
}

// Returns "restaurant" if the venue_type column does not exist yet.
export async function getVenueType(
  restaurantId: string | number
): Promise<VenueType> {
  const { data, error } = await getSupabaseAdmin()
    .from("restaurants")
    .select("venue_type")
    .eq("id", restaurantId)
    .maybeSingle();

  if (error) return "restaurant";
  return readVenueType(data?.venue_type);
}

// Returns no branding if the logo_url / brand_color columns do not exist yet.
export async function getBranding(
  restaurantId: string | number
): Promise<Branding> {
  const { data, error } = await getSupabaseAdmin()
    .from("restaurants")
    .select("logo_url, brand_color")
    .eq("id", restaurantId)
    .maybeSingle();

  if (error || !data) {
    return { logoUrl: null, brandColor: null, themeBg: null, themeText: null };
  }

  // Separate read: missing theme columns must not hide the logo and accent.
  const { data: theme, error: themeError } = await getSupabaseAdmin()
    .from("restaurants")
    .select("theme_bg, theme_text")
    .eq("id", restaurantId)
    .maybeSingle();

  return {
    logoUrl: readLogoUrl(data.logo_url),
    brandColor: readBrandColor(data.brand_color),
    themeBg: themeError || !theme ? null : readHexColor(theme.theme_bg),
    themeText: themeError || !theme ? null : readHexColor(theme.theme_text),
  };
}

// Returns null if the google_review_url column does not exist yet.
export async function getGoogleReviewUrl(
  restaurantId: string | number
): Promise<string | null> {
  const { data, error } = await getSupabaseAdmin()
    .from("restaurants")
    .select("google_review_url")
    .eq("id", restaurantId)
    .maybeSingle();

  if (error || !data) return null;
  return readGoogleReviewUrl(data.google_review_url);
}

export type CategoryImages = Record<string, string>;

export function readCategoryImages(value: unknown): CategoryImages {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const result: CategoryImages = {};
  for (const [key, url] of Object.entries(value as Record<string, unknown>)) {
    if (typeof url === "string" && /^https:\/\//.test(url)) result[key] = url;
  }
  return result;
}

// Returns {} if the category_images column does not exist yet.
export async function getCategoryImages(
  restaurantId: string | number
): Promise<CategoryImages> {
  const { data, error } = await getSupabaseAdmin()
    .from("restaurants")
    .select("category_images")
    .eq("id", restaurantId)
    .maybeSingle();

  if (error) return {};
  return readCategoryImages(data?.category_images);
}

export function getSupabaseAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;

  if (!url || !secretKey) {
    throw new Error("Supabase server configuration missing.");
  }

  return createClient(url, secretKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export function isValidRestaurantId(value: unknown): value is string {
  return typeof value === "string" && /^[A-Za-z0-9-]{1,64}$/.test(value);
}

export function normalizeTable(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return /^[A-Za-z0-9-]{1,10}$/.test(trimmed) ? trimmed : null;
}

export type RestaurantRecord = {
  id: number | string;
  name: string;
  phone: string | null;
  loyalty_enabled: boolean | null;
  loyalty_target: number | null;
  loyalty_reward: string | null;
};

// Falls back to loyalty-disabled if the loyalty_* columns do not exist yet.
export async function getRestaurant(restaurantId: string) {
  const { data, error } = await getSupabaseAdmin()
    .from("restaurants")
    .select("id, name, phone, loyalty_enabled, loyalty_target, loyalty_reward")
    .eq("id", restaurantId)
    .maybeSingle();

  if (error) {
    const { data: fallback, error: fallbackError } = await getSupabaseAdmin()
      .from("restaurants")
      .select("id, name, phone")
      .eq("id", restaurantId)
      .maybeSingle();
    if (fallbackError) throw fallbackError;
    return fallback
      ? {
          ...fallback,
          loyalty_enabled: false,
          loyalty_target: null,
          loyalty_reward: null,
        }
      : null;
  }
  return data as RestaurantRecord | null;
}

// False until the is_demo SQL migration has been run.
export async function isDemoRestaurant(
  restaurantId: string | number
): Promise<boolean> {
  const { data, error } = await getSupabaseAdmin()
    .from("restaurants")
    .select("is_demo")
    .eq("id", restaurantId)
    .maybeSingle();
  if (error) return false;
  return data?.is_demo === true;
}

export const DEMO_MAX_ORDERS_PER_HOUR = 60;
export const DEMO_ORDER_TTL_HOURS = 3;

// Demo orders are throwaway: remove old ones on every new demo order and cap the volume.
export async function pruneDemoOrders(restaurantId: string | number) {
  const supabase = getSupabaseAdmin();
  const cutoff = new Date(
    Date.now() - DEMO_ORDER_TTL_HOURS * 60 * 60 * 1000
  ).toISOString();

  const { data: old } = await supabase
    .from("orders")
    .select("id")
    .eq("restaurant_id", restaurantId)
    .lt("created_at", cutoff)
    .limit(200);

  const ids = (old || []).map((row) => row.id);
  if (ids.length > 0) {
    await supabase.from("order_items").delete().in("order_id", ids);
    await supabase.from("orders").delete().in("id", ids);
  }

  const hourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  const { count } = await supabase
    .from("orders")
    .select("id", { count: "exact", head: true })
    .eq("restaurant_id", restaurantId)
    .gte("created_at", hourAgo);

  return (count ?? 0) >= DEMO_MAX_ORDERS_PER_HOUR;
}

function readCents(value: unknown) {
  const number = Number(value);
  return Number.isInteger(number) && number > 0 ? number : 0;
}

// Falls back to progressively fewer columns so the site keeps working until
// every SQL migration has been run.
export async function getRestaurantSettings(
  restaurantId: string | number
): Promise<RestaurantSettings> {
  const supabase = getSupabaseAdmin();

  const full = await supabase
    .from("restaurants")
    .select(
      "accepting_orders, busy, opening_hours, delivery_fee_cents, delivery_min_order_cents, delivery_zones"
    )
    .eq("id", restaurantId)
    .maybeSingle();

  if (!full.error) {
    const row = full.data;
    // Separate query so the site keeps working until the wait_minutes column exists.
    const wait = await supabase
      .from("restaurants")
      .select("wait_minutes")
      .eq("id", restaurantId)
      .maybeSingle();
    const tips = await supabase
      .from("restaurants")
      .select("tips_enabled")
      .eq("id", restaurantId)
      .maybeSingle();
    const tableActionRow = await supabase
      .from("restaurants")
      .select("table_service_enabled, table_bill_enabled, table_feedback_enabled")
      .eq("id", restaurantId)
      .maybeSingle();
    // Separate queries so a missing column only removes that one detail.
    const area = await supabase
      .from("restaurants")
      .select("delivery_radius_km, delivery_minutes")
      .eq("id", restaurantId)
      .maybeSingle();
    const coords = await supabase
      .from("restaurants")
      .select("lat, lng")
      .eq("id", restaurantId)
      .maybeSingle();
    return {
      deliveryRadiusKm: area.error ? null : parseDeliveryRadiusKm(area.data?.delivery_radius_km),
      deliveryMinutes: area.error ? null : parseDeliveryMinutes(area.data?.delivery_minutes),
      location: coords.error ? null : readLatLng(coords.data?.lat, coords.data?.lng),
      waitMinutes: wait.error ? null : parseWaitMinutes(wait.data?.wait_minutes),
      tipsEnabled: tips.error ? false : tips.data?.tips_enabled === true,
      tableActions: tableActionRow.error
        ? { service: true, bill: true, feedback: true }
        : {
            service: tableActionRow.data?.table_service_enabled !== false,
            bill: tableActionRow.data?.table_bill_enabled !== false,
            feedback: tableActionRow.data?.table_feedback_enabled !== false,
          },
      accepting: row?.accepting_orders !== false,
      busy: row?.busy === true,
      openingHours: parseOpeningHours(row?.opening_hours),
      deliveryFeeCents: readCents(row?.delivery_fee_cents),
      deliveryMinCents: readCents(row?.delivery_min_order_cents),
      deliveryZones:
        typeof row?.delivery_zones === "string" ? row.delivery_zones : "",
    };
  }

  const basic = await supabase
    .from("restaurants")
    .select("accepting_orders")
    .eq("id", restaurantId)
    .maybeSingle();

  if (basic.error) {
    console.error("Zelloo settings unavailable:", basic.error.message);
    return DEFAULT_SETTINGS;
  }
  return { ...DEFAULT_SETTINGS, accepting: basic.data?.accepting_orders !== false };
}

// Fails open: if the subscription columns are not migrated yet, nobody is blocked.
export async function getRestaurantAccess(
  restaurantId: string | number
): Promise<Access> {
  const open = computeAccess({}, ADMIN_EMAIL);
  const { data, error } = await getSupabaseAdmin()
    .from("restaurants")
    .select("subscription_status, trial_ends_at, is_demo, email")
    .eq("id", restaurantId)
    .maybeSingle();

  if (error || !data) return open;
  return computeAccess(data, ADMIN_EMAIL);
}

export async function getOrderAvailability(
  restaurantId: string | number
): Promise<{ availability: Availability; settings: RestaurantSettings }> {
  const [settings, access] = await Promise.all([
    getRestaurantSettings(restaurantId),
    getRestaurantAccess(restaurantId),
  ]);
  if (!access.allowed) return { availability: "unavailable", settings };
  return { availability: getAvailability(settings), settings };
}

export async function isAcceptingOrders(
  restaurantId: string | number
): Promise<boolean> {
  const { availability } = await getOrderAvailability(restaurantId);
  return canOrder(availability);
}

// Counts this phone's non-cancelled orders at this restaurant (loyalty progress).
export async function getLoyaltyOrderCount(
  restaurantId: string,
  phone: string
): Promise<number> {
  const normalized = phone.trim();
  if (!normalized) return 0;

  const { count, error } = await getSupabaseAdmin()
    .from("orders")
    .select("id", { count: "exact", head: true })
    .eq("restaurant_id", restaurantId)
    .eq("customer_phone", normalized)
    .neq("status", "cancelled");

  if (error) throw error;
  return count ?? 0;
}

export async function getPopularItemNames(
  restaurantId: string,
  limit = 3
): Promise<string[]> {
  const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();

  const { data, error } = await getSupabaseAdmin()
    .from("orders")
    .select("status, created_at, order_items (item_name, quantity)")
    .eq("restaurant_id", restaurantId)
    .neq("status", "cancelled")
    .gte("created_at", since);

  if (error) throw error;

  const counts = new Map<string, number>();
  for (const order of data || []) {
    for (const item of (order as { order_items: { item_name: string; quantity: number }[] | null }).order_items || []) {
      counts.set(item.item_name, (counts.get(item.item_name) || 0) + item.quantity);
    }
  }

  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([name]) => name);
}

export async function getOrderableMenu(
  restaurantId: string
): Promise<PublicMenuItem[]> {
  const baseColumns =
    "id, name, category, subcategory, description, price, is_available, name_translations, image_url";

  function query(columns: string) {
    return getSupabaseAdmin()
      .from("menu_items")
      .select(columns)
      .eq("restaurant_id", restaurantId)
      .eq("is_confirmed", true)
      .order("category", { ascending: true })
      .order("subcategory", { ascending: true })
      .order("name", { ascending: true });
  }

  // The is_alcohol, available_days, allergens, dietary_tags, options and compare_price columns may not exist until their SQL migrations have been run.
  let result = await query(
    `${baseColumns}, options, compare_price, allergens, dietary_tags, available_days, is_alcohol`
  );
  if (result.error) {
    result = await query(
      `${baseColumns}, options, compare_price, allergens, dietary_tags, available_days`
    );
  }
  if (result.error) {
    result = await query(
      `${baseColumns}, options, compare_price, allergens, dietary_tags`
    );
  }
  if (result.error) result = await query(`${baseColumns}, options, compare_price`);
  if (result.error) result = await query(`${baseColumns}, options`);
  if (result.error) result = await query(baseColumns);
  if (result.error) throw result.error;

  const rows = (result.data || []) as unknown as Record<string, unknown>[];
  const today = currentZurichWeekday();

  return rows
    .filter(
      (item) =>
        item.is_available !== false &&
        typeof item.price === "number" &&
        item.price > 0 &&
        isAvailableOnWeekday(readAvailableDays(item.available_days), today)
    )
    .map((item) => {
      const priceCents = Math.round(Number(item.price) * 100);
      const rawCompare = Number(item.compare_price);
      const compareCents = Number.isFinite(rawCompare) ? Math.round(rawCompare * 100) : 0;
      return {
      id: String(item.id),
      name: String(item.name ?? ""),
      category: String(item.category ?? ""),
      subcategory: typeof item.subcategory === "string" && item.subcategory.trim() ? item.subcategory : null,
      description: typeof item.description === "string" ? item.description : null,
      priceCents,
      comparePriceCents: compareCents > priceCents ? compareCents : null,
      nameAr: readArabicName(item.name_translations),
      imageUrl: typeof item.image_url === "string" && item.image_url.trim() ? item.image_url : null,
      options: parseOptionGroups(item.options),
      allergens: readAllergens(item.allergens),
      dietary: readDietTags(item.dietary_tags),
      isAlcohol: item.is_alcohol === true,
      };
    });
}
