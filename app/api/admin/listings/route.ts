import { NextResponse } from "next/server";
import { requireAdmin } from "../../../../lib/supabase-server";
import { saveCoordinates } from "../../../../lib/geocode";
import {
  LISTING_COLUMNS,
  mapListing,
  parseListingFields,
} from "../../../../lib/directory-listings";

export const runtime = "nodejs";

const SETUP_ERROR =
  "Die Tabelle directory_listings fehlt noch. Bitte zuerst das SQL in Supabase ausführen.";

export async function GET(request: Request) {
  try {
    const auth = await requireAdmin(request);
    if (!auth.ok) return auth.response;

    const { data, error } = await auth.supabase
      .from("directory_listings")
      .select(LISTING_COLUMNS)
      .order("created_at", { ascending: false })
      .limit(1000);

    if (error) {
      console.error("Zelloo listings read error:", error.message);
      return NextResponse.json({ error: SETUP_ERROR }, { status: 500 });
    }

    const listings = (data as unknown as Record<string, unknown>[]).map(mapListing);
    return NextResponse.json({ listings });
  } catch (error) {
    console.error("Zelloo listings error:", error);
    return NextResponse.json({ error: "Einträge konnten nicht geladen werden." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const auth = await requireAdmin(request);
    if (!auth.ok) return auth.response;

    const body = await request.json().catch(() => null);
    const parsed = parseListingFields(body);
    if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });

    const { fields } = parsed;
    if (!fields.name || !fields.city) {
      return NextResponse.json({ error: "Name und Stadt sind Pflicht." }, { status: 400 });
    }

    const consent = fields.consent_confirmed === true;
    if (fields.active === true && !consent) {
      return NextResponse.json(
        { error: "Ohne bestätigte Zustimmung kann der Eintrag nicht aktiv sein." },
        { status: 400 }
      );
    }

    const { data, error } = await auth.supabase
      .from("directory_listings")
      .insert({ ...fields, consent_confirmed: consent, active: fields.active === true })
      .select(LISTING_COLUMNS)
      .single();

    if (error) {
      console.error("Zelloo listing create error:", error.message);
      return NextResponse.json({ error: SETUP_ERROR }, { status: 500 });
    }

    const listing = mapListing(data as unknown as Record<string, unknown>);
    await saveCoordinates(auth.supabase, "directory_listings", listing.id, listing.address, listing.city);
    return NextResponse.json({ listing });
  } catch (error) {
    console.error("Zelloo listing create error:", error);
    return NextResponse.json({ error: "Eintrag konnte nicht gespeichert werden." }, { status: 500 });
  }
}
