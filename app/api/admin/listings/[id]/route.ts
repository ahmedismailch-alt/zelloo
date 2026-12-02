import { NextResponse } from "next/server";
import { requireAdmin } from "../../../../../lib/supabase-server";
import { saveCoordinates } from "../../../../../lib/geocode";
import {
  LISTING_COLUMNS,
  isListingId,
  mapListing,
  parseListingFields,
} from "../../../../../lib/directory-listings";

export const runtime = "nodejs";

type Context = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Context) {
  try {
    const auth = await requireAdmin(request);
    if (!auth.ok) return auth.response;

    const { id } = await params;
    if (!isListingId(id)) {
      return NextResponse.json({ error: "Ungültiger Eintrag." }, { status: 400 });
    }

    const body = await request.json().catch(() => null);
    const parsed = parseListingFields(body);
    if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });

    const { data: existing, error: readError } = await auth.supabase
      .from("directory_listings")
      .select("consent_confirmed, active")
      .eq("id", id)
      .maybeSingle();

    if (readError || !existing) {
      return NextResponse.json({ error: "Eintrag nicht gefunden." }, { status: 404 });
    }

    const consent = parsed.fields.consent_confirmed ?? existing.consent_confirmed === true;
    const active = parsed.fields.active ?? existing.active === true;
    if (active && !consent) {
      return NextResponse.json(
        { error: "Ohne bestätigte Zustimmung kann der Eintrag nicht aktiv sein." },
        { status: 400 }
      );
    }

    const { data, error } = await auth.supabase
      .from("directory_listings")
      .update(parsed.fields)
      .eq("id", id)
      .select(LISTING_COLUMNS)
      .single();

    if (error) {
      console.error("Zelloo listing update error:", error.message);
      return NextResponse.json({ error: "Eintrag konnte nicht gespeichert werden." }, { status: 500 });
    }

    const listing = mapListing(data as unknown as Record<string, unknown>);
    if ("address" in parsed.fields || "city" in parsed.fields) {
      await saveCoordinates(auth.supabase, "directory_listings", listing.id, listing.address, listing.city);
    }
    return NextResponse.json({ listing });
  } catch (error) {
    console.error("Zelloo listing update error:", error);
    return NextResponse.json({ error: "Eintrag konnte nicht gespeichert werden." }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: Context) {
  try {
    const auth = await requireAdmin(request);
    if (!auth.ok) return auth.response;

    const { id } = await params;
    if (!isListingId(id)) {
      return NextResponse.json({ error: "Ungültiger Eintrag." }, { status: 400 });
    }

    const { error } = await auth.supabase.from("directory_listings").delete().eq("id", id);
    if (error) {
      console.error("Zelloo listing delete error:", error.message);
      return NextResponse.json({ error: "Eintrag konnte nicht gelöscht werden." }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Zelloo listing delete error:", error);
    return NextResponse.json({ error: "Eintrag konnte nicht gelöscht werden." }, { status: 500 });
  }
}
