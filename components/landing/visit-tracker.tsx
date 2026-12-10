"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { captureTrafficSource } from "@/lib/traffic-source";

const SESSION_KEY = "zelloo_visit_sent";

export function VisitTracker() {
  const pathname = usePathname();

  useEffect(() => {
    // Remember the ad source from whichever page the visitor lands on first.
    const traffic = captureTrafficSource();
    if (pathname !== "/") return;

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
        path: "/",
        source: traffic.source,
        campaign: traffic.campaign,
      }),
      keepalive: true,
    }).catch(() => {});
  }, [pathname]);

  return null;
}
