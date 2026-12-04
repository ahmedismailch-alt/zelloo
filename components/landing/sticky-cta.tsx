"use client"

import { useEffect, useState } from "react"
import { heroCopy, useLang } from "./language-switcher"

export function StickyCta() {
  const { lang } = useLang()
  const h = heroCopy[lang]
  const [ctaOnScreen, setCtaOnScreen] = useState(true)

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll("[data-cta]"))
    if (targets.length === 0) {
      setCtaOnScreen(false)
      return
    }
    const onScreen = new Set<Element>()
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) onScreen.add(entry.target)
        else onScreen.delete(entry.target)
      }
      setCtaOnScreen(onScreen.size > 0)
    })
    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [])

  const visible = !ctaOnScreen

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-white/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur transition-transform duration-300 md:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      aria-hidden={!visible}
    >
      <a
        href="/dashboard"
        tabIndex={visible ? 0 : -1}
        className="flex min-h-12 w-full items-center justify-center rounded-lg bg-[#c41e24] px-4 py-3 text-center font-bold text-white"
      >
        {h.cta}
      </a>
    </div>
  )
}
