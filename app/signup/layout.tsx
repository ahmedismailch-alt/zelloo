import type { Metadata } from "next"
import type { ReactNode } from "react"

export const metadata: Metadata = {
  title: "Registrieren · Zelloo",
  description: "Jetzt registrieren und Zelloo 15 Tage gratis testen, ohne Kreditkarte.",
}

export default function SignupLayout({ children }: { children: ReactNode }) {
  return children
}
