"use client"

import { useLang } from "@/components/landing/lang-context"
import { startFaq, startFaqTitle } from "@/lib/i18n/start-faq"

export function StartFaq() {
  const { lang } = useLang()
  const items = startFaq[lang]

  return (
    <section aria-labelledby="start-faq-heading" className="mt-12">
      <h2 id="start-faq-heading" className="text-xl font-bold">
        {startFaqTitle[lang]}
      </h2>
      <div className="mt-4 divide-y divide-zinc-200 border-y border-zinc-200">
        {items.map((item) => (
          <details key={item.q} className="group">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 py-3 font-semibold [&::-webkit-details-marker]:hidden">
              <span className="text-pretty">{item.q}</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                className="size-5 shrink-0 text-zinc-500 transition-transform group-open:rotate-180"
                fill="currentColor"
              >
                <path d="M5.3 7.3a1 1 0 011.4 0L10 10.6l3.3-3.3a1 1 0 111.4 1.4l-4 4a1 1 0 01-1.4 0l-4-4a1 1 0 010-1.4z" />
              </svg>
            </summary>
            <p className="pb-4 leading-relaxed text-zinc-600">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
