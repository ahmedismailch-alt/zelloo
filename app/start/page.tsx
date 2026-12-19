import type { Metadata } from "next"
import { StartContent } from "@/components/landing/start-content"

export const metadata: Metadata = {
  title: "Zelloo: Bestellungen ohne Kommission, 15 Tage gratis",
  description:
    "QR-Bestellung für Restaurants und Cafés in der Schweiz. 0% Kommission, CHF 39/Monat, 15 Tage gratis ohne Kreditkarte.",
  robots: { index: false },
}

export default function StartPage() {
  return <StartContent />
}
