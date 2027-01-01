"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { useLang, type Lang } from "./language-switcher"

export const navCopy: Record<
  Lang,
  { eat: string; shop: string; pricing: string; faq: string; contact: string; open: string; close: string }
> = {
  de: { eat: "Zelloo Eat", shop: "Shop", pricing: "Preise", faq: "FAQ", contact: "Kontakt", open: "Menü öffnen", close: "Menü schliessen" },
  fr: { eat: "Zelloo Eat", shop: "Boutique", pricing: "Tarifs", faq: "FAQ", contact: "Contact", open: "Ouvrir le menu", close: "Fermer le menu" },
  it: { eat: "Zelloo Eat", shop: "Shop", pricing: "Prezzi", faq: "FAQ", contact: "Contatto", open: "Apri il menu", close: "Chiudi il menu" },
  en: { eat: "Zelloo Eat", shop: "Shop", pricing: "Pricing", faq: "FAQ", contact: "Contact", open: "Open menu", close: "Close menu" },
  ar: { eat: "Zelloo Eat", shop: "المتجر", pricing: "الأسعار", faq: "الأسئلة الشائعة", contact: "تواصل معنا", open: "فتح القائمة", close: "إغلاق القائمة" },
  tr: { eat: "Zelloo Eat", shop: "Mağaza", pricing: "Fiyatlar", faq: "SSS", contact: "İletişim", open: "Menüyü aç", close: "Menüyü kapat" },
}

export function SiteNav() {
  const { lang } = useLang()
  const t = navCopy[lang]
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [open])

  const linkClass = "inline-flex min-h-11 items-center px-3 text-sm font-semibold text-gray-600 hover:text-black"
  const mobileLinkClass = "flex min-h-12 items-center px-6 text-base font-semibold text-gray-800 active:bg-gray-50"

  return (
    <>
      <nav className="hidden md:flex items-center" aria-label="Zelloo">
        <Link href="/eat" className={linkClass}>
          {t.eat}
        </Link>
        <Link href="/shop" className={linkClass}>
          {t.shop}
        </Link>
        <Link href="/pricing" className={linkClass}>
          {t.pricing}
        </Link>
        <a href="#faq" className={linkClass}>
          {t.faq}
        </a>
        <a href="mailto:info@zelloo.ch" className={linkClass}>
          {t.contact}
        </a>
      </nav>

      <button
        type="button"
        className="md:hidden inline-flex size-11 items-center justify-center rounded-lg text-gray-800 hover:bg-gray-50"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? t.close : t.open}
        onClick={() => setOpen((value) => !value)}
      >
        <svg className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Zelloo"
          dir={lang === "ar" ? "rtl" : "ltr"}
          className="md:hidden absolute inset-x-0 top-full z-40 border-b border-black/5 bg-white py-2 shadow-lg"
        >
          <Link href="/eat" className={mobileLinkClass} onClick={() => setOpen(false)}>
            {t.eat}
          </Link>
          <Link href="/shop" className={mobileLinkClass} onClick={() => setOpen(false)}>
            {t.shop}
          </Link>
          <Link href="/pricing" className={mobileLinkClass} onClick={() => setOpen(false)}>
            {t.pricing}
          </Link>
          <a href="#faq" className={mobileLinkClass} onClick={() => setOpen(false)}>
            {t.faq}
          </a>
          <a href="mailto:info@zelloo.ch" className={mobileLinkClass} onClick={() => setOpen(false)}>
            {t.contact}
          </a>
        </nav>
      ) : null}
    </>
  )
}
