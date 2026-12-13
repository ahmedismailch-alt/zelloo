type PixelParams = Record<string, string | number>

declare global {
  interface Window {
    fbq?: (command: "track", event: string, params?: PixelParams) => void
  }
}

export function trackPixel(event: string, params?: PixelParams) {
  if (typeof window === "undefined" || typeof window.fbq !== "function") return
  window.fbq("track", event, params)
}
