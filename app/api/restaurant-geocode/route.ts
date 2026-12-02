import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "../../../lib/supabase-server";
import { saveCoordinates } from "../../../lib/geocode";
import { readAddress, readCity } from "../../../lib/restaurant-location";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const admin = getSupabaseAdmin();

    const authHeader = request.headers.get("authorization") || "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;
    if (!token) {
      return NextResponse.json({ error: "Nicht angemeldet." }, { status: 401 });
    }

    const { data: userData, error: userError } = await admin.auth.getUser(token);
    if (userError || !userData.user) {
      return NextResponse.json({ error: "Nicht angemeldet." }, { status: 401 });
    }

    const { data: restaurant, error: restaurantError } = await admin
      .from("restaurants")
      .select("id, city, address")
      .eq("owner_id", userData.user.id)
      .maybeSingle();

    if (restaurantError || !restaurant) {
      return NextResponse.json(
        { error: "Restaurant konnte nicht gefunden werden." },
        { status: 403 }
      );
    }

    const located = await saveCoordinates(
      admin,
      "restaurants",
      restaurant.id,
      readAddress(restaurant.address),
      readCity(restaurant.city)
    );
    return NextResponse.json({ located });
  } catch (error) {
    console.error("Zelloo restaurant geocode error:", error);
    return NextResponse.json({ error: "Standort konnte nicht berechnet werden." }, { status: 500 });
  }
}
