import { randomInt } from "node:crypto";
import { stripe } from "./stripe";
import { getPlanById } from "./products";
import { getSupabaseAdmin } from "./supabase-server";

// Each successful referral credits one monthly fee, up to this many per restaurant.
export const REFERRAL_MAX_REWARDS = 12;

const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const CODE_PATTERN = /^[A-Z0-9]{6,12}$/;

export function normalizeReferralCode(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const code = value.trim().toUpperCase();
  return CODE_PATTERN.test(code) ? code : null;
}

export function isMissingColumnError(error: { code?: string; message?: string } | null) {
  if (!error) return false;
  return (
    error.code === "42703" ||
    error.code === "PGRST204" ||
    /referral|referred_by/i.test(error.message || "")
  );
}

export async function getAuthenticatedUser(request: Request) {
  const authHeader = request.headers.get("authorization") || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;
  if (!token) return null;

  const { data, error } = await getSupabaseAdmin().auth.getUser(token);
  if (error || !data.user) return null;
  return data.user;
}

function generateCode() {
  let code = "";
  for (let i = 0; i < 8; i += 1) {
    code += CODE_ALPHABET[randomInt(CODE_ALPHABET.length)];
  }
  return code;
}

export async function getOrCreateReferralCode(restaurantId: number | string) {
  const supabase = getSupabaseAdmin();

  const { data: existing, error: readError } = await supabase
    .from("restaurants")
    .select("referral_code")
    .eq("id", restaurantId)
    .maybeSingle();

  if (readError) throw readError;
  if (existing?.referral_code) return existing.referral_code as string;

  for (let attempt = 0; attempt < 5; attempt += 1) {
    const code = generateCode();
    const { data, error } = await supabase
      .from("restaurants")
      .update({ referral_code: code })
      .eq("id", restaurantId)
      .is("referral_code", null)
      .select("referral_code")
      .maybeSingle();

    if (!error && data?.referral_code) return data.referral_code as string;
    // 23505 = code collision, try another one; anything else is a real failure.
    if (error && error.code !== "23505") throw error;
    if (!error && !data) {
      const { data: raced } = await supabase
        .from("restaurants")
        .select("referral_code")
        .eq("id", restaurantId)
        .maybeSingle();
      if (raced?.referral_code) return raced.referral_code as string;
    }
  }

  throw new Error("Referral code could not be generated.");
}

async function ensureStripeCustomer(restaurant: {
  id: number | string;
  name: string | null;
  email: string | null;
  stripe_customer_id: string | null;
}) {
  if (restaurant.stripe_customer_id) return restaurant.stripe_customer_id;

  // Same idempotency key as the checkout route, so both always resolve to one customer.
  const customer = await stripe.customers.create(
    {
      email: restaurant.email || undefined,
      name: restaurant.name || undefined,
      metadata: { restaurantId: String(restaurant.id) },
    },
    {
      idempotencyKey: `zelloo-customer-${restaurant.id}-${restaurant.email ?? ""}-${restaurant.name ?? ""}`,
    }
  );

  await getSupabaseAdmin()
    .from("restaurants")
    .update({ stripe_customer_id: customer.id })
    .eq("id", restaurant.id);

  return customer.id;
}

/**
 * Called after a restaurant's first real payment. Credits the referrer one
 * monthly fee on their Stripe balance. Safe to call repeatedly: the
 * `referral_rewarded_at` claim makes it run at most once per referred restaurant.
 */
export async function rewardReferrer(referredRestaurantId: number | string) {
  const supabase = getSupabaseAdmin();

  const { data: claimed, error: claimError } = await supabase
    .from("restaurants")
    .update({ referral_rewarded_at: new Date().toISOString() })
    .eq("id", referredRestaurantId)
    .not("referred_by", "is", null)
    .is("referral_rewarded_at", null)
    .select("referred_by")
    .maybeSingle();

  if (claimError) {
    if (isMissingColumnError(claimError)) return;
    throw claimError;
  }
  if (!claimed?.referred_by) return;

  const referrerId = claimed.referred_by as number | string;

  const { count } = await supabase
    .from("restaurants")
    .select("id", { count: "exact", head: true })
    .eq("referred_by", referrerId)
    .not("referral_rewarded_at", "is", null);

  if ((count ?? 0) > REFERRAL_MAX_REWARDS) return;

  try {
    const { data: referrer, error: referrerError } = await supabase
      .from("restaurants")
      .select("id, name, email, stripe_customer_id")
      .eq("id", referrerId)
      .maybeSingle();

    if (referrerError || !referrer) throw referrerError ?? new Error("Referrer not found.");

    const plan = getPlanById("zelloo-monthly");
    if (!plan) throw new Error("Monthly plan missing.");

    const customerId = await ensureStripeCustomer(referrer);

    await stripe.customers.createBalanceTransaction(
      customerId,
      {
        amount: -plan.priceInCents,
        currency: "chf",
        description: "Zelloo Empfehlung: 1 Monat gratis",
        metadata: { referredRestaurantId: String(referredRestaurantId) },
      },
      { idempotencyKey: `zelloo-referral-${referredRestaurantId}` }
    );
  } catch (error) {
    // Release the claim so the webhook retry can try again.
    await supabase
      .from("restaurants")
      .update({ referral_rewarded_at: null })
      .eq("id", referredRestaurantId);
    throw error;
  }
}
