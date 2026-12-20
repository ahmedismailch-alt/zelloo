import type { Metadata } from "next"
import type { ReactNode } from "react"

export const metadata: Metadata = {
  title: "Preise · Zelloo",
  description:
    "Zelloo kostet CHF 39 pro Monat oder CHF 390 pro Jahr, ohne Kommission pro Bestellung. 15 Tage gratis testen, ohne Kreditkarte.",
}

export default function PricingLayout({ children }: { children: ReactNode }) {
  return children
}
