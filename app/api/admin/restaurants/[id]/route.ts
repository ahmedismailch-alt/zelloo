import { NextResponse } from "next/server";
import { stripe } from "../../../../../lib/stripe";
import { isValidRestaurantId, requireAdmin } from "../../../../../lib/supabase-server";

export const runtime = "nodejs";

type AdminClient = Extract<Awaited<ReturnType<typeof requireAdmin>>, { ok: true }>["supabase"];

const ORDER_BATCH = 500;

function isMissingRelation(error: { code?: string } | null) {
  // 42P01 = undefined table, 42703 = undefined column, PGRST205/204 = not in schema cache.
  return Boolean(error?.code && ["42P01", "42703", "PGRST205", "PGRST204"].includes(error.code));
}

async function deleteByRestaurant(supabase: AdminClient, table: string, id: string) {
  const { error } = await supabase.from(table).delete().eq("restaurant_id", id);
  if (error && !isMissingRelation(error)) throw error;
}

async function deleteOrders(supabase: AdminClient, id: string) {
  for (;;) {
    const { data, error } = await supabase
      .from("orders")
      .select("id")
      .eq("restaurant_id", id)
      .limit(ORDER_BATCH);
    if (error) throw error;
    const ids = (data ?? []).map((row) => row.id);
    if (ids.length === 0) return;

    const pushResult = await supabase.from("order_push_subscriptions").delete().in("order_id", ids);
    if (pushResult.error && !isMissingRelation(pushResult.error)) throw pushResult.error;

    const itemsResult = await supabase.from("order_items").delete().in("order_id", ids);
    if (itemsResult.error && !isMissingRelation(itemsResult.error)) throw itemsResult.error;

    const ordersResult = await supabase.from("orders").delete().in("id", ids);
    if (ordersResult.error) throw ordersResult.error;
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  if (!isValidRestaurantId(id)) {
    return NextResponse.json({ error: "Ungültiges Restaurant." }, { status: 400 });
  }

  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;
  const { supabase, userId } = auth;

  try {
    const { data: restaurant, error: restaurantError } = await supabase
      .from("restaurants")
      .select("id, owner_id, stripe_subscription_id")
      .eq("id", id)
      .maybeSingle();

    if (restaurantError) throw restaurantError;
    if (!restaurant) {
      return NextResponse.json({ error: "Restaurant nicht gefunden." }, { status: 404 });
    }

    if (restaurant.owner_id && restaurant.owner_id === userId) {
      return NextResponse.json(
        { error: "Das eigene Admin-Konto kann nicht gelöscht werden." },
        { status: 400 }
      );
    }

    if (restaurant.stripe_subscription_id) {
      let subscription: Awaited<ReturnType<typeof stripe.subscriptions.retrieve>> | null = null;
      try {
        subscription = await stripe.subscriptions.retrieve(restaurant.stripe_subscription_id);
      } catch (stripeError) {
        const code = (stripeError as { code?: string })?.code;
        if (code !== "resource_missing") throw stripeError;
      }

      if (subscription && subscription.status !== "canceled") {
        if (!subscription.cancel_at_period_end) {
          return NextResponse.json(
            { error: "Aktives Abonnement. Bitte zuerst das Abonnement kündigen." },
            { status: 409 }
          );
        }
        await stripe.subscriptions.cancel(subscription.id);
      }
    }

    await deleteOrders(supabase, id);
    await deleteByRestaurant(supabase, "menu_items", id);
    await deleteByRestaurant(supabase, "reservations", id);
    await deleteByRestaurant(supabase, "waiter_calls", id);
    await deleteByRestaurant(supabase, "admin_messages", id);
    await deleteByRestaurant(supabase, "activity_events", id);

    const { error: deleteRestaurantError } = await supabase
      .from("restaurants")
      .delete()
      .eq("id", id);
    if (deleteRestaurantError) throw deleteRestaurantError;

    if (restaurant.owner_id) {
      const { error: deleteUserError } = await supabase.auth.admin.deleteUser(restaurant.owner_id);
      if (deleteUserError && deleteUserError.status !== 404) {
        console.error("Zelloo admin delete auth user error:", deleteUserError);
        return NextResponse.json({
          ok: true,
          warning: "Restaurant gelöscht, aber das Login-Konto konnte nicht entfernt werden.",
        });
      }
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Zelloo admin delete restaurant error:", error);
    const detail = (error as { message?: string })?.message;
    return NextResponse.json(
      { error: detail ? `Konto konnte nicht gelöscht werden: ${detail}` : "Konto konnte nicht gelöscht werden." },
      { status: 500 }
    );
  }
}
