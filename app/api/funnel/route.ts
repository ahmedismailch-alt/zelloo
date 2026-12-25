import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "../../../lib/supabase-server";
import { cleanTag } from "../../../lib/traffic-source";

export const runtime = "nodejs";

const BOT_PATTERN = /bot|crawl|spider|slurp|preview|headless|facebookexternalhit|lighthouse/i;
const ALLOWED_EVENTS = ["demo_click", "signup_start"];

// No IP address, cookie or user id is stored: only the event, the ad source and the time.
// This is internal counting for the admin; it never sends anything to Meta.
export async function POST(request: Request) {
  const userAgent = request.headers.get("user-agent") || "";
  if (!userAgent || BOT_PATTERN.test(userAgent)) {
    return new NextResponse(null, { status: 204 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Ungültige Anfrage." }, { status: 400 });
  }

  const input = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;
  const event = input.event;
  if (typeof event !== "string" || !ALLOWED_EVENTS.includes(event)) {
    return NextResponse.json({ error: "Ungültige Anfrage." }, { status: 400 });
  }

  try {
    const { error } = await getSupabaseAdmin()
      .from("funnel_events")
      .insert({
        event,
        source: cleanTag(input.source) ?? "direct",
        campaign: cleanTag(input.campaign),
      });
    // The table may not exist until the SQL has been run: never fail the page for that.
    if (error) console.error("Zelloo funnel error:", error.message);
  } catch (error) {
    console.error("Zelloo funnel error:", error);
  }

  return new NextResponse(null, { status: 204 });
}
