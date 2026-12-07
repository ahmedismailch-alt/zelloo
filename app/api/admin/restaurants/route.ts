import { NextResponse } from "next/server";
import { requireAdmin } from "../../../../lib/supabase-server";

export const runtime = "nodejs";

// Only Zelloo's own account may view this data. This is an internal
// business-overview endpoint, not a per-restaurant resource.

type AdminRestaurant = {
  id: number | string;
  name: string;
  subscription_status: string | null;
  is_demo?: boolean;
  referred_by?: number | string | null;
  created_at?: string | null;
};

export async function GET(request: Request) {
  try {
    const auth = await requireAdmin(request);
    if (!auth.ok) return auth.response;
    const { supabase } = auth;

    const columns =
      "id, name, email, owner_id, stripe_subscription_id, subscription_status, subscription_plan, current_period_end";

    // Optional columns may not exist yet (SQL not run): try the richest select first.
    const selects = [
      `${columns}, is_demo, referred_by, created_at`,
      `${columns}, is_demo, referred_by`,
      `${columns}, is_demo`,
      columns,
    ];

    let data: AdminRestaurant[] | null = null;
    let error: unknown = null;

    for (const select of selects) {
      const result = await supabase
        .from("restaurants")
        .select(select)
        .order("name", { ascending: true });
      data = result.data as unknown as AdminRestaurant[] | null;
      error = result.error;
      if (!error) break;
    }

    if (error) throw error;

    const all = data || [];
    const nameById = new Map(all.map((r) => [String(r.id), r.name]));

    const restaurants = all
      .filter((restaurant) => !restaurant.is_demo)
      .map((restaurant) => ({
        ...restaurant,
        referred_by_name: restaurant.referred_by
          ? nameById.get(String(restaurant.referred_by)) ?? null
          : null,
      }));
    const activeStatuses = new Set(["active", "trialing"]);

    const summary = {
      total: restaurants.length,
      active: restaurants.filter((r) => activeStatuses.has(r.subscription_status || "")).length,
      trialing: restaurants.filter((r) => r.subscription_status === "trialing").length,
      canceled: restaurants.filter((r) =>
        ["canceled", "unpaid", "past_due", "incomplete_expired"].includes(r.subscription_status || "")
      ).length,
      noSubscription: restaurants.filter((r) => !r.subscription_status).length,
    };

    return NextResponse.json({ summary, restaurants });
  } catch (error) {
    console.error("Zelloo admin restaurants error:", error);
    return NextResponse.json({ error: "Daten konnten nicht geladen werden." }, { status: 500 });
  }
}
