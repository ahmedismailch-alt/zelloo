"use client"

import { useLang, type Lang } from "@/components/landing/lang-context"
import { socialProof } from "@/lib/social-proof"

const titles: Record<Lang, string> = {
  de: "Restaurants, die Zelloo nutzen",
  fr: "Restaurants qui utilisent Zelloo",
  it: "Ristoranti che usano Zelloo",
  en: "Restaurants using Zelloo",
  ar: "مطاعم تستخدم Zelloo",
  tr: "Zelloo kullanan restoranlar",
}

export function SocialProof() {
  const { lang } = useLang()
  if (socialProof.length === 0) return null

  return (
    <section aria-labelledby="social-proof-heading" className="mt-12">
      <h2 id="social-proof-heading" className="text-xl font-bold">
        {titles[lang]}
      </h2>
      <ul className="mt-4 divide-y divide-zinc-200">
        {socialProof.map((entry) => (
          <li key={entry.name} className="py-4">
            <p className="font-semibold">
              {entry.name}
              <span className="font-normal text-zinc-500">, {entry.city}</span>
            </p>
            {entry.quote ? (
              <blockquote className="mt-1 leading-relaxed text-zinc-600">
                {entry.quote}
              </blockquote>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  )
}
