"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { useCookieBannerVisible } from "@/components/landing/use-cookie-banner-visible"

export const START_HERO_CTA_ID = "start-hero-cta"
export const START_FINAL_CTA_ID = "start-final-cta"

// Mobile-only bar. It stays hidden while the hero or final CTA is on screen (no duplicate buttons)
// and while the cookie banner is open (it occupies the same bottom edge).
export function StartStickyCta({ label }: { label: string }) {
  const bannerVisible = useCookieBannerVisible()
  const [heroInView, setHeroInView] = useState(true)
  const [finalInView, setFinalInView] = useState(false)

  useEffect(() => {
    const hero = document.getElementById(START_HERO_CTA_ID)
    const final = document.getElementById(START_FINAL_CTA_ID)
    if (!hero || !final) return

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === hero) setHeroInView(entry.isIntersecting)
        if (entry.target === final) setFinalInView(entry.isIntersecting)
      }
    })
    observer.observe(hero)
    observer.observe(final)
    return () => observer.disconnect()
  }, [])

  const show = !heroInView && !finalInView && !bannerVisible

  return (
    <div
      inert={!show}
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-zinc-200 bg-white px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(0,0,0,0.08)] transition-transform duration-200 md:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <Link
        href="/signup"
        tabIndex={show ? 0 : -1}
        className="flex min-h-12 items-center justify-center rounded-lg bg-[#c41e24] px-6 text-base font-semibold text-white"
      >
        {label}
      </Link>
    </div>
  )
}
