import { NextResponse } from "next/server";
import {
  ensureRestaurantSlug,
  isNumericRestaurantId,
} from "../../../lib/restaurant-slug";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const id = new URL(request.url).searchParams.get("id") ?? "";
  if (!isNumericRestaurantId(id) || id.length > 18) {
    return NextResponse.json({ slug: null }, { status: 400 });
  }

  const slug = await ensureRestaurantSlug(id).catch(() => null);
  return NextResponse.json({ slug });
}
