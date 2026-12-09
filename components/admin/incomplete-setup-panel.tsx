"use client";

export type SetupProgress = { menuItems: number; orders: number };

export type SetupRestaurant = {
  id: number | string;
  name: string;
  email: string | null;
  created_at?: string | null;
  setup?: SetupProgress;
};

type Props = {
  restaurants: SetupRestaurant[];
  onContact: (restaurantId: string) => void;
};

function daysSince(value: string | null | undefined) {
  if (!value) return 0;
  return Math.floor((Date.now() - new Date(value).getTime()) / 86_400_000);
}

function missingStep(setup: SetupProgress) {
  if (setup.menuItems === 0) return "Keine Speisekarte";
  if (setup.orders === 0) return "Noch keine Bestellung";
  return null;
}

export function IncompleteSetupPanel({ restaurants, onContact }: Props) {
  const stuck = restaurants
    .filter((r) => r.setup && missingStep(r.setup))
    .sort((a, b) => daysSince(b.created_at) - daysSince(a.created_at));

  if (stuck.length === 0) return null;

  return (
    <section
      aria-labelledby="incomplete-setup-heading"
      className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden mb-6"
    >
      <div className="p-4 border-b border-zinc-800 flex items-center justify-between gap-3">
        <div>
          <h2 id="incomplete-setup-heading" className="font-bold">
            Einrichtung nicht abgeschlossen
          </h2>
          <p className="text-gray-400 text-xs mt-0.5">
            Seit über 24 Stunden registriert, aber noch nicht gestartet.
          </p>
        </div>
        <span className="bg-orange-500 text-black text-xs font-bold rounded-full px-2 py-0.5 shrink-0">
          {stuck.length}
        </span>
      </div>

      <ul className="divide-y divide-zinc-800">
        {stuck.map((restaurant) => {
          const step = restaurant.setup ? missingStep(restaurant.setup) : null;
          const days = daysSince(restaurant.created_at);

          return (
            <li
              key={restaurant.id}
              className="p-4 flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <p className="font-semibold text-sm break-words">
                  {restaurant.name}
                </p>
                <p className="text-gray-400 text-xs mt-0.5">
                  {step}
                  {" · seit "}
                  {days === 1 ? "1 Tag" : `${days} Tagen`}
                </p>
                {restaurant.email && (
                  <p className="text-gray-500 text-xs break-all mt-0.5">
                    {restaurant.email}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => onContact(String(restaurant.id))}
                className="shrink-0 min-h-11 px-4 rounded-xl bg-orange-500 text-black font-bold text-sm"
              >
                Nachricht
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
