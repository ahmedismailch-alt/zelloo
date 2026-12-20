"use client"

import Link from "next/link"
import { useSyncExternalStore } from "react"
import {
  getConsentSnapshot,
  getServerConsentSnapshot,
  subscribeConsent,
  writeConsent,
} from "@/lib/cookie-consent"
import { useLang, type Lang } from "./lang-context"

const copy: Record<Lang, { text: string; privacy: string; accept: string; decline: string }> = {
  de: {
    text: "Wir nutzen ein Marketing-Pixel (Meta), um unsere Werbung zu messen. Nur mit Ihrer Zustimmung.",
    privacy: "Datenschutz",
    accept: "Akzeptieren",
    decline: "Ablehnen",
  },
  fr: {
    text: "Nous utilisons un pixel marketing (Meta) pour mesurer notre publicité. Uniquement avec votre accord.",
    privacy: "Confidentialité",
    accept: "Accepter",
    decline: "Refuser",
  },
  it: {
    text: "Usiamo un pixel di marketing (Meta) per misurare la nostra pubblicità. Solo con il vostro consenso.",
    privacy: "Privacy",
    accept: "Accetta",
    decline: "Rifiuta",
  },
  en: {
    text: "We use a marketing pixel (Meta) to measure our ads. Only with your consent.",
    privacy: "Privacy",
    accept: "Accept",
    decline: "Decline",
  },
  ar: {
    text: "نستخدم بكسل تسويقي (Meta) لقياس إعلاناتنا، وذلك فقط بموافقتك.",
    privacy: "الخصوصية",
    accept: "قبول",
    decline: "رفض",
  },
  tr: {
    text: "Reklamlarımızı ölçmek için bir pazarlama pikseli (Meta) kullanıyoruz. Yalnızca onayınızla.",
    privacy: "Gizlilik",
    accept: "Kabul et",
    decline: "Reddet",
  },
}

export function CookieBanner() {
  const consent = useSyncExternalStore(subscribeConsent, getConsentSnapshot, getServerConsentSnapshot)
  const { lang } = useLang()
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim()

  if (consent !== "unset") return null
  if (!pixelId || !/^\d{8,20}$/.test(pixelId)) return null

  const t = copy[lang]

  return (
    <div
      role="region"
      aria-label="Cookies"
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="fixed inset-x-0 bottom-0 z-50 border-t border-zinc-200 bg-white px-4 py-3 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]"
    >
      <div className="mx-auto flex max-w-3xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-relaxed text-zinc-700">
          {t.text}{" "}
          <Link href="/privacy" className="font-semibold text-zinc-900 underline">
            {t.privacy}
          </Link>
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => writeConsent("denied")}
            className="min-h-11 flex-1 rounded-lg border border-zinc-300 px-4 text-sm font-semibold text-zinc-900 sm:flex-none"
          >
            {t.decline}
          </button>
          <button
            type="button"
            onClick={() => writeConsent("granted")}
            className="min-h-11 flex-1 rounded-lg bg-[#c41e24] px-4 text-sm font-semibold text-white sm:flex-none"
          >
            {t.accept}
          </button>
        </div>
      </div>
    </div>
  )
}
