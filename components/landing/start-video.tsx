"use client"

import { useLang } from "@/components/landing/lang-context"
import { startVideo } from "@/lib/start-media"

export function StartVideo() {
  const { lang } = useLang()
  if (!startVideo) return null

  return (
    <section aria-labelledby="start-video-heading" className="mt-12">
      <h2 id="start-video-heading" className="text-xl font-bold">
        {startVideo.title[lang]}
      </h2>
      <video
        controls
        playsInline
        preload="none"
        poster={startVideo.poster}
        className="mt-4 aspect-video w-full rounded-xl bg-zinc-900"
      >
        <source src={startVideo.src} type="video/mp4" />
      </video>
    </section>
  )
}
