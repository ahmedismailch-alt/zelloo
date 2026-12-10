"use client"

import Link from "next/link"
import { usePublicCopy } from "@/components/seo/use-public-copy"

export function OwnerCta() {
  const { t } = usePublicCopy()
  return (
    <p className="mt-12 text-sm text-gray-500">
      {t.ownerQuestion}{" "}
      <Link href="/signup" className="font-semibold text-[#c41e24] underline underline-offset-2">
        {t.ownerCta}
      </Link>
    </p>
  )
}
