import { createHmac, timingSafeEqual } from "crypto";

const SITE_URL = "https://zelloo.ch";

function sign(restaurantId: string) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return null;
  return createHmac("sha256", secret)
    .update(`setup-unsubscribe:${restaurantId}`)
    .digest("hex")
    .slice(0, 32);
}

export function setupUnsubscribeUrl(restaurantId: number | string, lang: string) {
  const id = String(restaurantId);
  const token = sign(id);
  if (!token) return null;
  const params = new URLSearchParams({ r: id, t: token, l: lang });
  return `${SITE_URL}/setup-erinnerungen?${params.toString()}`;
}

export function verifySetupUnsubscribeToken(restaurantId: string, token: string) {
  const expected = sign(restaurantId);
  if (!expected || token.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(expected), Buffer.from(token));
}
