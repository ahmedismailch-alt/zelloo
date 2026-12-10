export const TRAFFIC_STORAGE_KEY = "zelloo_src";

export type TrafficSource = { source: string; campaign: string | null };

const TAG = /^[a-z0-9._-]{1,40}$/;

export function cleanTag(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const lowered = value.trim().toLowerCase();
  return TAG.test(lowered) ? lowered : null;
}

// Browser only. The first source wins, so a later direct visit never overwrites the ad that brought the person.
export function readTrafficSource(): TrafficSource {
  try {
    const stored = window.localStorage.getItem(TRAFFIC_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as Partial<TrafficSource>;
      const source = cleanTag(parsed.source);
      if (source) return { source, campaign: cleanTag(parsed.campaign) };
    }
  } catch {
    // Storage can be blocked; fall through to "direct".
  }
  return { source: "direct", campaign: null };
}

export function captureTrafficSource(): TrafficSource {
  const existing = readTrafficSource();
  if (existing.source !== "direct") return existing;

  const params = new URLSearchParams(window.location.search);
  let source = cleanTag(params.get("utm_source"));
  const campaign = cleanTag(params.get("utm_campaign"));

  if (!source && document.referrer) {
    try {
      const host = new URL(document.referrer).hostname
        .replace(/^www\./, "")
        .toLowerCase();
      if (host && host !== window.location.hostname.replace(/^www\./, "")) {
        source = cleanTag(host);
      }
    } catch {
      // Ignore malformed referrers.
    }
  }

  if (!source) return existing;

  const result = { source, campaign };
  try {
    window.localStorage.setItem(TRAFFIC_STORAGE_KEY, JSON.stringify(result));
  } catch {
    // Attribution is best-effort.
  }
  return result;
}
