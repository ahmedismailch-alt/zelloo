import { NextResponse } from "next/server";
import {
  getSupabaseAdmin,
  isValidRestaurantId,
} from "../../../../../lib/supabase-server";

export const runtime = "nodejs";

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const MAX_COMMENT_LENGTH = 500;

function cleanComment(value: unknown) {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, MAX_COMMENT_LENGTH);
}

async function saveRating(
  id: string,
  restaurantId: string,
  values: Record<string, unknown>
) {
  return getSupabaseAdmin()
    .from("orders")
    .update(values)
    .eq("id", id)
    .eq("restaurant_id", restaurantId)
    .is("rating", null)
    .select("id")
    .maybeSingle();
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Ungültige Anfrage." }, { status: 400 });
  }

  const { restaurantId, rating, comment } = (body ?? {}) as {
    restaurantId?: unknown;
    rating?: unknown;
    comment?: unknown;
  };

  if (
    !UUID_PATTERN.test(id) ||
    !isValidRestaurantId(restaurantId) ||
    typeof rating !== "number" ||
    !Number.isInteger(rating) ||
    rating < 1 ||
    rating > 5
  ) {
    return NextResponse.json({ error: "Ungültige Anfrage." }, { status: 400 });
  }

  const text = cleanComment(comment);

  try {
    let result = await saveRating(
      id,
      restaurantId,
      text ? { rating, rating_comment: text } : { rating }
    );

    // The comment column may not exist yet; the stars must still be saved.
    if (result.error && text) {
      console.error("Zelloo rating comment not saved:", result.error);
      result = await saveRating(id, restaurantId, { rating });
    }

    if (result.error) throw result.error;
    if (!result.data) {
      return NextResponse.json(
        { error: "Bestellung nicht gefunden oder bereits bewertet." },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Zelloo order rating error:", error);
    return NextResponse.json(
      { error: "Bewertung konnte nicht gespeichert werden." },
      { status: 500 }
    );
  }
}
