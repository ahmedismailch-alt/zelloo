"use client"

import { useSyncExternalStore } from "react"
import {
  getConsentSnapshot,
  getServerConsentSnapshot,
  subscribeConsent,
} from "@/lib/cookie-consent"

// True exactly when CookieBanner renders: a valid Meta pixel is configured and no choice was made yet.
export function useCookieBannerVisible(): boolean {
  const consent = useSyncExternalStore(subscribeConsent, getConsentSnapshot, getServerConsentSnapshot)
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim()
  return consent === "unset" && !!pixelId && /^\d{8,20}$/.test(pixelId)
}
