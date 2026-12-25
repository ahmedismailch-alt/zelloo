import Link from "next/link";

export type OnboardingStatus = {
  menuItemsCount: number;
  totalOrders: number;
  hasLocation: boolean | null;
  googleConfirmed: boolean | null;
  qrOpened: boolean | null;
  hoursDone: boolean | null;
};

type Step = {
  done: boolean;
  label: string;
  href?: string;
  cta?: string;
};

export function buildOnboardingSteps(status: OnboardingStatus): Step[] {
  const steps: Step[] = [
    {
      done: status.menuItemsCount > 0,
      label: "Menü hinzufügen",
      href: "/menu",
      cta: "Zur Speisekarte",
    },
  ];

  if (status.qrOpened !== null) {
    steps.push({
      done: status.qrOpened,
      label: "QR-Codes für Tische ansehen",
      href: "/dashboard/tables",
      cta: "Ansehen",
    });
  }

  if (status.hoursDone !== null) {
    steps.push({
      done: status.hoursDone,
      label: "Öffnungszeiten festlegen",
      href: "/dashboard/settings#hours-title",
      cta: "Festlegen",
    });
  }

  if (status.hasLocation !== null) {
    steps.push({
      done: status.hasLocation,
      label: "Ort und Adresse eintragen (für Google)",
      href: "/dashboard/settings#google",
      cta: "Eintragen",
    });
  }

  if (status.googleConfirmed !== null) {
    steps.push({
      done: status.googleConfirmed,
      label: "Bestell-Link bei Google eintragen",
      href: "/dashboard/settings#google",
      cta: "Anleitung",
    });
  }

  steps.push({ done: status.totalOrders > 0, label: "Erste Bestellung erhalten" });

  return steps;
}

export function OnboardingChecklist({ status }: { status: OnboardingStatus }) {
  const steps = buildOnboardingSteps(status);
  if (steps.every((step) => step.done)) return null;

  return (
    <div className="mb-6 bg-white border rounded-2xl p-4">
      <div className="mb-3">
        <p className="text-sm font-black">Erste Schritte</p>
        <p className="text-xs text-gray-500 mt-0.5">
          So werden Sie gefunden und die ersten Bestellungen kommen an.
        </p>
      </div>

      <ul className="flex flex-col gap-2">
        {steps.map((step) => (
          <li
            key={step.label}
            className="flex items-center justify-between gap-3 rounded-xl border border-gray-100 bg-gray-50 px-3 py-2.5"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                className={`shrink-0 h-5 w-5 rounded-full flex items-center justify-center text-[11px] font-bold ${
                  step.done ? "bg-green-600 text-white" : "bg-gray-200 text-gray-500"
                }`}
                aria-hidden="true"
              >
                {step.done ? "✓" : ""}
              </span>
              <span
                className={`text-sm font-semibold truncate ${
                  step.done ? "text-gray-400" : "text-black"
                }`}
              >
                {step.label}
              </span>
            </div>

            {!step.done && step.href && (
              <Link
                href={step.href}
                className="shrink-0 text-xs font-bold text-orange-600 underline"
              >
                {step.cta}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
