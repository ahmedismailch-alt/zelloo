"use client"

import { useLang } from "@/components/landing/lang-context"
import { publicCopy } from "@/lib/i18n/public-copy"

export function usePublicCopy() {
  const { lang } = useLang()
  return { lang, t: publicCopy[lang], dir: lang === "ar" ? ("rtl" as const) : ("ltr" as const) }
}
