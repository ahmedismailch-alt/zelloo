import { NextResponse } from "next/server";
import { MAX_FEEDBACK_COMMENT } from "../../../lib/table-actions";
import {
  getRestaurant,
  getSupabaseAdmin,
  isDemoRestaurant,
  isValidRestaurantId,
  normalizeTable,
} from "../../../lib/supabase-server";

export const runtime = "nodejs";

const REPEAT_COOLDOWN_MS = 10 * 60 * 1000;
const MAX_PER_HOUR = 60;
const LIST_LIMIT = 50;

function cleanComment(value: unknown) {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, MAX_FEEDBACK_COMMENT);
}

async function getOwnerRestaurantId(request: Request) {
  const authHeader = request.headers.get("authorization") || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;
  if (!token) return null;

  const supabase = getSupabaseAdmin();
  const { data: auth, error: authError } = await supabase.auth.getUser(token);
  if (authError || !auth.user) return null;

  const { data: restaurant } = await supabase
    .from("restaurants")
    .select("id")
    .eq("owner_id", auth.user.id)
    .maybeSingle();

  return restaurant?.id ?? null;
}

// Guest at a table leaves feedback, independent of any order.
export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const restaurantId = body?.restaurantId;
    const table = normalizeTable(body?.table);
    const rating = body?.rating;

    if (
      !isValidRestaurantId(restaurantId) ||
      !table ||
      typeof rating !== "number" ||
      !Number.isInteger(rating) ||
      rating < 1 ||
      rating > 5
    ) {
      return NextResponse.json({ error: "Ungültige Anfrage." }, { status: 400 });
    }

    const restaurant = await getRestaurant(restaurantId);
    if (!restaurant) {
      return NextResponse.json({ error: "Ungültiges Restaurant." }, { status: 404 });
    }

    if (await isDemoRestaurant(restaurantId)) {
      return NextResponse.json({ ok: true });
    }

    const supabase = getSupabaseAdmin();
    const now = Date.now();

    const { data: recent, error: recentError } = await supabase
      .from("table_feedback")
      .select("table_number, created_at")
      .eq("restaurant_id", restaurantId)
      .gte("created_at", new Date(now - 60 * 60 * 1000).toISOString())
      .order("created_at", { ascending: false })
      .limit(MAX_PER_HOUR);
    if (recentError) throw recentError;

    const rows = recent || [];
    if (rows.length >= MAX_PER_HOUR) return NextResponse.json({ ok: true });
    const latestForTable = rows.find((row) => row.table_number === table);
    if (
      latestForTable &&
      now - new Date(latestForTable.created_at).getTime() < REPEAT_COOLDOWN_MS
    ) {
      return NextResponse.json({ ok: true });
    }

    const { error: insertError } = await supabase.from("table_feedback").insert({
      restaurant_id: restaurantId,
      table_number: table,
      rating,
      comment: cleanComment(body?.comment) || null,
    });
    if (insertError) throw insertError;

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Zelloo table feedback error:", error);
    return NextResponse.json(
      { error: "Feedback konnte nicht gespeichert werden." },
      { status: 500 }
    );
  }
}

// Restaurant dashboard: latest table feedback.
export async function GET(request: Request) {
  const restaurantId = await getOwnerRestaurantId(request);
  if (restaurantId === null) {
    return NextResponse.json({ error: "Nicht angemeldet." }, { status: 401 });
  }

  const { data, error } = await getSupabaseAdmin()
    .from("table_feedback")
    .select("id, table_number, rating, comment, created_at")
    .eq("restaurant_id", restaurantId)
    .order("created_at", { ascending: false })
    .limit(LIST_LIMIT);

  // The table may not exist until its SQL migration has been run.
  if (error) {
    console.error("Zelloo table feedback unavailable:", error.message);
    return NextResponse.json(
      { feedback: [] },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  return NextResponse.json(
    {
      feedback: (data || []).map((row) => ({
        id: row.id as string,
        table: row.table_number as string,
        rating: row.rating as number,
        comment: (row.comment as string | null) ?? null,
        createdAt: row.created_at as string,
      })),
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
