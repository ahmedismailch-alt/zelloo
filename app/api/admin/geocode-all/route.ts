import { NextResponse } from "next/server";
import { requireAdmin } from "../../../../lib/supabase-server";
import { saveCoordinates } from "../../../../lib/geocode";
import { readAddress, readCity } from "../../../../lib/restaurant-location";

export const runtime = "nodejs";
export const maxDuration = 60;

const CONCURRENCY = 5;
const TIME_BUDGET_MS = 50_000;

type Job = {
  table: "restaurants" | "directory_listings";
  id: string | number;
  address: string | null;
  city: string | null;
};

export async function POST(request: Request) {
  try {
    const auth = await requireAdmin(request);
    if (!auth.ok) return auth.response;
    const supabase = auth.supabase;

    const [restaurants, listings] = await Promise.all([
      supabase.from("restaurants").select("id, city, address").is("lat", null).not("city", "is", null),
      supabase.from("directory_listings").select("id, city, address").is("lat", null),
    ]);

    if (restaurants.error || listings.error) {
      return NextResponse.json(
        { error: "Die Spalten lat und lng fehlen noch. Bitte zuerst das SQL in Supabase ausführen." },
        { status: 500 }
      );
    }

    const jobs: Job[] = [
      ...(restaurants.data ?? []).map((row) => ({
        table: "restaurants" as const,
        id: row.id as string | number,
        address: readAddress(row.address),
        city: readCity(row.city),
      })),
      ...(listings.data ?? []).map((row) => ({
        table: "directory_listings" as const,
        id: row.id as string | number,
        address: readAddress(row.address),
        city: readCity(row.city),
      })),
    ];

    const deadline = Date.now() + TIME_BUDGET_MS;
    let located = 0;
    let notFound = 0;
    let processed = 0;
    let cursor = 0;

    async function worker() {
      while (cursor < jobs.length && Date.now() < deadline) {
        const job = jobs[cursor++];
        const ok = await saveCoordinates(supabase, job.table, job.id, job.address, job.city);
        processed++;
        if (ok) located++;
        else notFound++;
      }
    }

    await Promise.all(Array.from({ length: CONCURRENCY }, worker));

    return NextResponse.json({ located, notFound, remaining: jobs.length - processed });
  } catch (error) {
    console.error("Zelloo geocode-all error:", error);
    return NextResponse.json({ error: "Adressen konnten nicht verortet werden." }, { status: 500 });
  }
}
