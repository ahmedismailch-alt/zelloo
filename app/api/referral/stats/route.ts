import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "../../../../lib/supabase-server";
import { getPlanById } from "../../../../lib/products";
import {
  REFERRAL_MAX_REWARDS,
  getAuthenticatedUser,
  getOrCreateReferralCode,
  isMissingColumnError,
} from "../../../../lib/referral";

export const runtime = "nodejs";

export async function GET(request: Request) {
  try {
    const user = await getAuthenticatedUser(request);
    if (!user) {
      return NextResponse.json({ error: "Nicht angemeldet." }, { status: 401 });
    }

    const supabase = getSupabaseAdmin();

    const { data: restaurant, error: restaurantError } = await supabase
      .from("restaurants")
      .select("id")
      .eq("owner_id", user.id)
      .maybeSingle();

    if (restaurantError || !restaurant) {
      return NextResponse.json({ error: "Restaurant nicht gefunden." }, { status: 404 });
    }

    let code: string;
    try {
      code = await getOrCreateReferralCode(restaurant.id);
    } catch (error) {
      if (isMissingColumnError(error as { code?: string; message?: string })) {
        return NextResponse.json({ unavailable: true });
      }
      throw error;
    }

    const [{ count: signedUp }, { count: paid }] = await Promise.all([
      supabase
        .from("restaurants")
        .select("id", { count: "exact", head: true })
        .eq("referred_by", restaurant.id),
      supabase
        .from("restaurants")
        .select("id", { count: "exact", head: true })
        .eq("referred_by", restaurant.id)
        .not("referral_rewarded_at", "is", null),
    ]);

    const origin = new URL(request.url).origin;
    const monthly = getPlanById("zelloo-monthly");

    return NextResponse.json({
      code,
      link: `${origin}/signup?ref=${code}`,
      signedUp: signedUp ?? 0,
      paid: paid ?? 0,
      freeMonths: Math.min(paid ?? 0, REFERRAL_MAX_REWARDS),
      maxMonths: REFERRAL_MAX_REWARDS,
      monthlyPriceChf: monthly ? monthly.priceInCents / 100 : 39,
    });
  } catch (error) {
    console.error("Zelloo referral stats error:", error);
    return NextResponse.json({ error: "Empfehlungen konnten nicht geladen werden." }, { status: 500 });
  }
}
