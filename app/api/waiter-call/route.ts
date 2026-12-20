import { NextResponse } from "next/server";
import { parseCallDetail, parseCallKind } from "../../../lib/table-actions";
import {
  getRestaurant,
  getSupabaseAdmin,
  isDemoRestaurant,
  isValidRestaurantId,
  normalizeTable,
} from "../../../lib/supabase-server";

export const runtime = "nodejs";

const REPEAT_COOLDOWN_MS = 60 * 1000;
const OPEN_CALL_TTL_MS = 2 * 60 * 60 * 1000;
const MAX_OPEN_CALLS = 20;

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function getOwnerRestaurantId(request: Request) {
  const authHeader = request.headers.get("authorization") || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;
  if (!token) return null;

  const supabase = getSupabaseAdmin();
  const { data: auth, error: authError } = await supabase.auth.getUser(token);
  if (authError || !auth.user) return null;

  const { data: restaurant } = await supabase
    .from("restaurants")
    .select("id")
    .eq("owner_id", auth.user.id)
    .maybeSingle();

  return restaurant?.id ?? null;
}

// Customer at a table asks for the waiter.
export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const restaurantId = body?.restaurantId;
    const table = normalizeTable(body?.table);

    if (!isValidRestaurantId(restaurantId) || !table) {
      return NextResponse.json({ error: "Ungültige Anfrage." }, { status: 400 });
    }

    const restaurant = await getRestaurant(restaurantId);
    if (!restaurant) {
      return NextResponse.json({ error: "Ungültiges Restaurant." }, { status: 404 });
    }

    if (await isDemoRestaurant(restaurantId)) {
      return NextResponse.json({ ok: true });
    }

    const kind = parseCallKind(body?.kind);
    const detail = parseCallDetail(kind, body?.detail);

    const supabase = getSupabaseAdmin();
    const now = Date.now();
    const openSince = new Date(now - OPEN_CALL_TTL_MS).toISOString();

    // The kind column may not exist until its SQL migration has been run.
    let hasKindColumn = true;
    let openResult = await supabase
      .from("waiter_calls")
      .select("id, table_number, created_at, resolved_at, kind")
      .eq("restaurant_id", restaurantId)
      .gte("created_at", openSince)
      .order("created_at", { ascending: false })
      .limit(50);

    if (openResult.error) {
      hasKindColumn = false;
      openResult = (await supabase
        .from("waiter_calls")
        .select("id, table_number, created_at, resolved_at")
        .eq("restaurant_id", restaurantId)
        .gte("created_at", openSince)
        .order("created_at", { ascending: false })
        .limit(50)) as typeof openResult;
    }
    if (openResult.error) throw openResult.error;

    const calls = (openResult.data || []) as {
      table_number: string;
      created_at: string;
      resolved_at: string | null;
      kind?: string | null;
    }[];
    const callKind = (call: { kind?: string | null }) => call.kind ?? "service";
    const latestForTable = calls.find(
      (call) => call.table_number === table && (!hasKindColumn || callKind(call) === kind)
    );
    if (latestForTable) {
      const age = now - new Date(latestForTable.created_at).getTime();
      if (age < REPEAT_COOLDOWN_MS || !latestForTable.resolved_at) {
        return NextResponse.json({ ok: true });
      }
    }

    if (calls.filter((call) => !call.resolved_at).length >= MAX_OPEN_CALLS) {
      return NextResponse.json({ ok: true });
    }

    const { error: insertError } = await supabase.from("waiter_calls").insert(
      hasKindColumn
        ? { restaurant_id: restaurantId, table_number: table, kind, detail }
        : { restaurant_id: restaurantId, table_number: table }
    );

    if (insertError) throw insertError;

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Zelloo waiter call error:", error);
    return NextResponse.json(
      { error: "Der Kellner konnte nicht gerufen werden." },
      { status: 500 }
    );
  }
}

// Restaurant dashboard: open calls.
export async function GET(request: Request) {
  const restaurantId = await getOwnerRestaurantId(request);
  if (restaurantId === null) {
    return NextResponse.json({ error: "Nicht angemeldet." }, { status: 401 });
  }

  const since = new Date(Date.now() - OPEN_CALL_TTL_MS).toISOString();
  const loadCalls = (columns: string) =>
    getSupabaseAdmin()
      .from("waiter_calls")
      .select(columns)
      .eq("restaurant_id", restaurantId)
      .is("resolved_at", null)
      .gte("created_at", since)
      .order("created_at", { ascending: true })
      .limit(MAX_OPEN_CALLS);

  // The kind and detail columns may not exist until their SQL migration has been run.
  let result = await loadCalls("id, table_number, created_at, kind, detail");
  if (result.error) result = await loadCalls("id, table_number, created_at");
  const { error } = result;
  const data = result.data as unknown as
    | {
        id: string;
        table_number: string;
        created_at: string;
        kind?: string | null;
        detail?: string | null;
      }[]
    | null;

  // The table may not exist until its SQL migration has been run.
  if (error) {
    console.error("Zelloo waiter calls unavailable:", error.message);
    return NextResponse.json(
      { calls: [] },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  return NextResponse.json(
    {
      calls: (data || []).map((call) => ({
        id: call.id as string,
        table: call.table_number as string,
        createdAt: call.created_at as string,
        kind: call.kind === "bill" ? "bill" : "service",
        detail: typeof call.detail === "string" ? call.detail : null,
      })),
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}

// Restaurant dashboard: mark a call as handled.
export async function PATCH(request: Request) {
  const restaurantId = await getOwnerRestaurantId(request);
  if (restaurantId === null) {
    return NextResponse.json({ error: "Nicht angemeldet." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const callId = body?.callId;
  if (typeof callId !== "string" || !UUID_PATTERN.test(callId)) {
    return NextResponse.json({ error: "Ungültige Anfrage." }, { status: 400 });
  }

  const { error } = await getSupabaseAdmin()
    .from("waiter_calls")
    .update({ resolved_at: new Date().toISOString() })
    .eq("id", callId)
    .eq("restaurant_id", restaurantId);

  if (error) {
    console.error("Zelloo waiter call resolve error:", error.message);
    return NextResponse.json({ error: "Anfrage fehlgeschlagen." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
