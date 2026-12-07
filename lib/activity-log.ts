import { getSupabaseAdmin } from "./supabase-server";

export type ActivityType = "demo_open" | "assistant_question";

type ActivityInput = {
  type: ActivityType;
  detail?: string | null;
  restaurantId?: number | string | null;
  known?: boolean | null;
};

// Best-effort: the activity table may not exist yet and must never break the page that logs to it.
export async function logActivity(input: ActivityInput) {
  try {
    const { error } = await getSupabaseAdmin()
      .from("activity_events")
      .insert({
        type: input.type,
        detail: input.detail ? input.detail.slice(0, 1000) : null,
        restaurant_id: input.restaurantId ?? null,
        known: input.known ?? null,
      });
    if (error) console.error("Zelloo activity log error:", error.message);
  } catch (error) {
    console.error("Zelloo activity log error:", error);
  }
}
