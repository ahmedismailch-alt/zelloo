import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "../../../../lib/supabase-server";
import {
  getAuthenticatedUser,
  isMissingColumnError,
  normalizeReferralCode,
} from "../../../../lib/referral";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const user = await getAuthenticatedUser(request);
    if (!user) {
      return NextResponse.json({ error: "Nicht angemeldet." }, { status: 401 });
    }

    const code = normalizeReferralCode(user.user_metadata?.referral_code);
    if (!code) return NextResponse.json({ ok: true, linked: false });

    const supabase = getSupabaseAdmin();

    const { data: own, error: ownError } = await supabase
      .from("restaurants")
      .select("id, referred_by")
      .eq("owner_id", user.id)
      .maybeSingle();

    if (ownError) {
      if (isMissingColumnError(ownError)) return NextResponse.json({ ok: true, linked: false });
      throw ownError;
    }
    if (!own || own.referred_by) return NextResponse.json({ ok: true, linked: false });

    const { data: referrer } = await supabase
      .from("restaurants")
      .select("id, owner_id")
      .eq("referral_code", code)
      .maybeSingle();

    if (!referrer || referrer.id === own.id || referrer.owner_id === user.id) {
      return NextResponse.json({ ok: true, linked: false });
    }

    const { error: updateError } = await supabase
      .from("restaurants")
      .update({ referred_by: referrer.id })
      .eq("id", own.id)
      .is("referred_by", null);

    if (updateError) throw updateError;

    return NextResponse.json({ ok: true, linked: true });
  } catch (error) {
    console.error("Zelloo referral claim error:", error);
    return NextResponse.json({ error: "Empfehlung konnte nicht gespeichert werden." }, { status: 500 });
  }
}
