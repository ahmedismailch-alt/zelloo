"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { captureTrafficSource } from "@/lib/traffic-source";

const SESSION_KEY = "zelloo_visit_sent";
const OWNER_KEY = "zelloo_no_track";
// A session is counted once, on whichever of these pages the visitor lands on first.
const TRACKED_PATHS = ["/", "/start"];

// Opening /?notrack=1 once marks this device as the owner's; /?notrack=0 undoes it.
function isOwnerDevice() {
  try {
    const flag = new URLSearchParams(window.location.search).get("notrack");
    if (flag === "1") window.localStorage.setItem(OWNER_KEY, "1");
    if (flag === "0") window.localStorage.removeItem(OWNER_KEY);
    return window.localStorage.getItem(OWNER_KEY) === "1";
  } catch {
    return false;
  }
}

export function VisitTracker() {
  const pathname = usePathname();

  useEffect(() => {
    // Remember the ad source from whichever page the visitor lands on first.
    const traffic = captureTrafficSource();
    if (!TRACKED_PATHS.includes(pathname)) return;
    if (isOwnerDevice()) return;

    try {
      if (window.sessionStorage.getItem(SESSION_KEY)) return;
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Without session storage we may count a reload twice; acceptable.
    }

    void fetch("/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        path: pathname,
        source: traffic.source,
        campaign: traffic.campaign,
      }),
      keepalive: true,
    }).catch(() => {});
  }, [pathname]);

  return null;
}
