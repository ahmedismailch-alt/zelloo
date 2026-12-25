import type { Lang } from "@/components/landing/lang-context"

export type StartScreenshot = {
  // File inside /public/start/, e.g. "/start/dashboard-orders.png"
  src: string
  width: number
  height: number
  alt: Record<Lang, string>
  caption: Record<Lang, string>
  // Set to true only after checking the image shows no customer name, phone number or email.
  reviewedNoPersonalData: boolean
}

export type StartVideo = {
  // File inside /public/start/, e.g. "/start/zelloo-demo.mp4"
  src: string
  poster?: string
  title: Record<Lang, string>
}

// While this list is empty, or no entry is reviewed, the screenshot section stays hidden.
export const startScreenshots: StartScreenshot[] = []

// While this is null, the video section stays hidden.
export const startVideo: StartVideo | null = null
