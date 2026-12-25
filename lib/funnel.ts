import { isOwnerDevice } from "@/lib/owner-device";
import { captureTrafficSource } from "@/lib/traffic-source";

export type FunnelEvent = "demo_click" | "signup_start";

// Internal, anonymous counting (event, ad source, time). No cookie, IP or user id,
// so it does not depend on the cookie banner. Each event is counted once per session.
export function trackFunnel(event: FunnelEvent) {
  if (typeof window === "undefined") return;
  if (isOwnerDevice()) return;

  const sessionKey = `zelloo_funnel_${event}`;
  try {
    if (window.sessionStorage.getItem(sessionKey)) return;
    window.sessionStorage.setItem(sessionKey, "1");
  } catch {
    // Without session storage a repeat may be counted twice; acceptable.
  }

  const traffic = captureTrafficSource();
  void fetch("/api/funnel", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      event,
      source: traffic.source,
      campaign: traffic.campaign,
    }),
    keepalive: true,
  }).catch(() => {});
}
