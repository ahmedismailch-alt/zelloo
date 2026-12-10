"use client";

import { useLang } from "@/components/landing/lang-context";
import { publicCopy } from "@/lib/i18n/public-copy";

const formatAverage = (average: number) => average.toFixed(1);

export function RatingBadge({
  average,
  count,
  className = "",
}: {
  average: number;
  count: number;
  className?: string;
}) {
  const { lang } = useLang();
  return (
    <span
      className={`inline-flex items-center gap-1 text-sm font-bold ${className}`}
      aria-label={publicCopy[lang].rating(formatAverage(average), count)}
    >
      <svg viewBox="0 0 24 24" className="size-4 fill-orange-500" aria-hidden="true">
        <path d="M12 2.5l2.9 6.17 6.6.68-4.95 4.6 1.3 6.55L12 17.3l-5.85 3.2 1.3-6.55-4.95-4.6 6.6-.68L12 2.5z" />
      </svg>
      <span aria-hidden="true">
        {formatAverage(average)} <span className="font-medium opacity-70">({count})</span>
      </span>
    </span>
  );
}
