type PixelParams = Record<string, string | number>

declare global {
  interface Window {
    fbq?: (command: "track", event: string, params?: PixelParams) => void
  }
}

const RETRY_INTERVAL_MS = 200
const MAX_ATTEMPTS = 50

// The pixel script loads after hydration, so an event fired from a mount effect
// can run before fbq exists. Retry briefly instead of dropping it.
export function trackPixel(event: string, params?: PixelParams) {
  if (typeof window === "undefined") return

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
