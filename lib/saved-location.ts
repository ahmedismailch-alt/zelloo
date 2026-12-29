"use client"

import { useMemo, useSyncExternalStore } from "react"
import { readLatLng } from "@/lib/geo"
import type { UserLocation } from "@/components/eat/location-bar"

const STORAGE_KEY = "zelloo-eat-location"
const CHANGE_EVENT = "zelloo-eat-location-change"

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange)
  window.addEventListener("storage", onChange)
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange)
    window.removeEventListener("storage", onChange)
  }
}

function readRaw(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

function parse(raw: string | null): UserLocation | null {
  if (!raw) return null
  try {
    const value = JSON.parse(raw) as { lat?: unknown; lng?: unknown; label?: unknown }
    const point = readLatLng(value.lat, value.lng)
    if (!point || typeof value.label !== "string") return null
    return { ...point, label: value.label.slice(0, 120) }
  } catch {
    return null
  }
}

// Only written when the visitor ticks "remember my location"; it never leaves this device.
export function useSavedLocation(): UserLocation | null {
  const raw = useSyncExternalStore(subscribe, readRaw, () => null)
  return useMemo(() => parse(raw), [raw])
}

export function saveLocation(location: UserLocation) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(location))
    window.dispatchEvent(new Event(CHANGE_EVENT))
  } catch {
    // Storage can be blocked; remembering is optional.
  }
}

export function clearSavedLocation() {
  try {
    localStorage.removeItem(STORAGE_KEY)
    window.dispatchEvent(new Event(CHANGE_EVENT))
  } catch {
    // Nothing to clear when storage is blocked.
  }
}
