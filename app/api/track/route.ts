import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "../../../lib/supabase-server";
import { cleanTag } from "../../../lib/traffic-source";

export const runtime = "nodejs";

const BOT_PATTERN = /bot|crawl|spider|slurp|preview|headless|facebookexternalhit|lighthouse/i;

// No IP address, cookie or user id is stored: only the page, the ad source and the time.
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
  const path = input.path;
  if (path !== "/" && path !== "/start") {
    return NextResponse.json({ error: "Ungültige Anfrage." }, { status: 400 });
  }

  try {
    const { error } = await getSupabaseAdmin()
      .from("page_views")
      .insert({
        path,
        source: cleanTag(input.source) ?? "direct",
        campaign: cleanTag(input.campaign),
      });
    // The table may not exist until the SQL has been run: never fail the page for that.
    if (error) console.error("Zelloo track error:", error.message);
  } catch (error) {
    console.error("Zelloo track error:", error);
  }

  return new NextResponse(null, { status: 204 });
}
