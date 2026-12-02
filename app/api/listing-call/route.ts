import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "../../../lib/supabase-server";
import { isListingId } from "../../../lib/directory-listings";

export const runtime = "nodejs";

// Counts a tap on "Anrufen" so the owner can show a restaurant how much interest it gets.
export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const id = body && typeof body === "object" ? (body as { id?: unknown }).id : null;
    if (!isListingId(id)) return NextResponse.json({ ok: false }, { status: 400 });

    const supabase = getSupabaseAdmin();
    const { data } = await supabase
      .from("directory_listings")
      .select("call_clicks")
      .eq("id", id)
      .eq("active", true)
      .maybeSingle();

    if (data) {
      const current = Number.isInteger(data.call_clicks) ? (data.call_clicks as number) : 0;
      await supabase
        .from("directory_listings")
        .update({ call_clicks: current + 1 })
        .eq("id", id);
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Zelloo listing call error:", error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
