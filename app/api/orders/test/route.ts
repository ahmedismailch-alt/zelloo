import { NextResponse } from "next/server";
import { getOrderableMenu, getSupabaseAdmin } from "../../../../lib/supabase-server";
import { TEST_ORDER_NAME } from "../../../../lib/test-order";

export const runtime = "nodejs";

type OwnerResult =
  | { ok: true; restaurantId: string | number }
  | { ok: false; response: NextResponse };

async function findOwnerRestaurant(request: Request): Promise<OwnerResult> {
  const admin = getSupabaseAdmin();

  const authHeader = request.headers.get("authorization") || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;
  if (!token) {
    return {
      ok: false,
      response: NextResponse.json({ error: "Nicht angemeldet." }, { status: 401 }),
    };
  }

  const { data: userData, error: userError } = await admin.auth.getUser(token);
  if (userError || !userData.user) {
    return {
      ok: false,
      response: NextResponse.json({ error: "Nicht angemeldet." }, { status: 401 }),
    };
  }

  const { data: restaurant, error } = await admin
    .from("restaurants")
    .select("id")
    .eq("owner_id", userData.user.id)
    .maybeSingle();

  if (error || !restaurant) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Restaurant konnte nicht gefunden werden." },
        { status: 403 }
      ),
    };
  }

  return { ok: true, restaurantId: restaurant.id };
}

async function deleteTestOrders(restaurantId: string | number) {
  const admin = getSupabaseAdmin();
  const { data: rows } = await admin
    .from("orders")
    .select("id")
    .eq("restaurant_id", restaurantId)
    .eq("customer_name", TEST_ORDER_NAME);

  const ids = (rows || []).map((row) => row.id);
  if (ids.length === 0) return;

  await admin.from("order_items").delete().in("order_id", ids);
  await admin.from("orders").delete().in("id", ids);
}

export async function POST(request: Request) {
  try {
    const owner = await findOwnerRestaurant(request);
    if (!owner.ok) return owner.response;

    const menu = await getOrderableMenu(String(owner.restaurantId));
    const item = menu[0];
    if (!item) {
      return NextResponse.json(
        { error: "Bitte zuerst Artikel zur Speisekarte hinzufügen." },
        { status: 400 }
      );
    }

    await deleteTestOrders(owner.restaurantId);

    const admin = getSupabaseAdmin();
    const { data: order, error: orderError } = await admin
      .from("orders")
      .insert({
        restaurant_id: owner.restaurantId,
        customer_name: TEST_ORDER_NAME,
        customer_phone: null,
        customer_address: null,
        order_type: "pickup",
        status: "new",
        total_cents: item.priceCents,
        notes: "Das ist eine Testbestellung. Sie wird nicht in den Zahlen gezählt.",
        table_number: null,
      })
      .select("id")
      .single();

    if (orderError || !order) throw orderError;

    const { error: itemError } = await admin.from("order_items").insert({
      order_id: order.id,
      item_name: item.name,
      quantity: 1,
      unit_price_cents: item.priceCents,
      notes: null,
    });

    if (itemError) {
      await admin.from("orders").delete().eq("id", order.id);
      throw itemError;
    }

    return NextResponse.json({ orderId: order.id });
  } catch (error) {
    console.error("Zelloo test order error:", error);
    return NextResponse.json(
      { error: "Testbestellung konnte nicht gesendet werden." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const owner = await findOwnerRestaurant(request);
    if (!owner.ok) return owner.response;

    await deleteTestOrders(owner.restaurantId);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Zelloo test order delete error:", error);
    return NextResponse.json(
      { error: "Testbestellung konnte nicht entfernt werden." },
      { status: 500 }
    );
  }
}
