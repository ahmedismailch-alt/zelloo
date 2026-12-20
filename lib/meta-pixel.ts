import { getConsentSnapshot, subscribeConsent } from "@/lib/cookie-consent"

type PixelParams = Record<string, string | number>

declare global {
  interface Window {
    fbq?: (command: "track", event: string, params?: PixelParams) => void
  }
}

const RETRY_INTERVAL_MS = 200
const MAX_ATTEMPTS = 50

type PendingEvent = { event: string; params?: PixelParams }

// Events fired before the visitor has chosen are kept until they accept.
// A refusal drops them.
const pending: PendingEvent[] = []
let watchingConsent = false

function watchConsent() {
  if (watchingConsent) return
  watchingConsent = true
  subscribeConsent(() => {
    const consent = getConsentSnapshot()
    if (consent === "unset") return
    const queued = pending.splice(0, pending.length)
    if (consent === "granted") queued.forEach((item) => sendEvent(item.event, item.params))
  })
}

// The pixel script loads after hydration (and only after consent), so an event
// fired from a mount effect can run before fbq exists. Retry briefly instead of
// dropping it.
function sendEvent(event: string, params?: PixelParams) {
  let attempts = 0
  const send = () => {
    if (typeof window.fbq === "function") {
      window.fbq("track", event, params)
      return
    }
    attempts += 1
    if (attempts < MAX_ATTEMPTS) window.setTimeout(send, RETRY_INTERVAL_MS)
  }
  send()
}

export function trackPixel(event: string, params?: PixelParams) {
  if (typeof window === "undefined") return

  const consent = getConsentSnapshot()
  if (consent === "denied") return
  if (consent === "unset") {
    pending.push({ event, params })
    watchConsent()
    return
  }
  sendEvent(event, params)
}
