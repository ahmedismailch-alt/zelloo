export type ConsentState = "granted" | "denied" | "unset"

const CONSENT_KEY = "zelloo-cookie-consent"
const listeners = new Set<() => void>()
let memoryOverride: "granted" | "denied" | null = null

export function readConsent(): ConsentState {
  try {
    const value = window.localStorage.getItem(CONSENT_KEY)
    return value === "granted" || value === "denied" ? value : "unset"
  } catch {
    return "unset"
  }
}

export function resetConsent() {
  const wasGranted = getConsentSnapshot() === "granted"
  try {
    window.localStorage.removeItem(CONSENT_KEY)
  } catch {
    // Storage can be blocked (private mode); nothing persisted to remove.
  }
  memoryOverride = null
  listeners.forEach((callback) => callback())
  // A loaded pixel script cannot be unloaded; a reload is the only reliable way to stop it.
  if (wasGranted) window.location.reload()
}

export function writeConsent(value: "granted" | "denied") {
  try {
    window.localStorage.setItem(CONSENT_KEY, value)
  } catch {
    // Storage can be blocked (private mode); the choice then lasts until reload.
  }
  memoryOverride = value
  listeners.forEach((callback) => callback())
}


export function getConsentSnapshot(): ConsentState {
  return memoryOverride ?? readConsent()
}

// On the server nothing is rendered for either the banner or the pixel.
export function getServerConsentSnapshot(): ConsentState {
  return "denied"
}

export function subscribeConsent(callback: () => void) {
  listeners.add(callback)
  window.addEventListener("storage", callback)
  return () => {
    listeners.delete(callback)
    window.removeEventListener("storage", callback)
  }
}
