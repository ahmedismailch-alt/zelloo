"use client";

import { useEffect, useState, type FormEvent } from "react";
import { supabase } from "../../lib/supabase";
import { CUISINES, readCuisine } from "../../lib/cuisines";

export function EatSettings({ restaurantId }: { restaurantId: number | string }) {
  const [available, setAvailable] = useState(false);
  const [cuisine, setCuisine] = useState("");
  const [listed, setListed] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      const { data, error: readError } = await supabase
        .from("restaurants")
        .select("cuisine, listed_in_eat")
        .eq("id", restaurantId)
        .maybeSingle();
      if (cancelled || readError || !data) return;
      setAvailable(true);
      setCuisine(readCuisine(data.cuisine) ?? "");
      setListed(data.listed_in_eat !== false);
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, [restaurantId]);

  async function handleSave(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError(null);
    setSaved(false);

    const { error: updateError } = await supabase
      .from("restaurants")
      .update({ cuisine: readCuisine(cuisine), listed_in_eat: listed })
      .eq("id", restaurantId);

    setSaving(false);
    if (updateError) {
      setError("Speichern nicht möglich. Bitte später erneut versuchen.");
      return;
    }
    setSaved(true);
  }

  if (!available) return null;

  return (
    <form
      onSubmit={handleSave}
      className="bg-white border rounded-2xl p-4 flex flex-col gap-4 mt-4"
      aria-labelledby="eat-title"
    >
      <div>
        <h2 id="eat-title" className="text-base font-bold">
          Zelloo Eat
        </h2>
        <p className="text-xs text-gray-500">
          Gäste finden Ihr Lokal auf zelloo.ch/eat und bestellen direkt bei Ihnen, ohne Kommission.
        </p>
      </div>

      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-semibold">Küche</span>
        <select
          value={cuisine}
          onChange={(event) => {
            setCuisine(event.target.value);
            setSaved(false);
          }}
          className="min-h-12 rounded-xl border border-gray-300 bg-white px-4 text-base"
        >
          <option value="">Keine Angabe</option>
          {CUISINES.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </label>

      <div className="flex items-center justify-between gap-3">
        <div>
          <p id="eat-listed-label" className="text-sm font-semibold">
            Auf Zelloo Eat sichtbar
          </p>
          <p className="text-xs text-gray-500">
            Nur mit Stadt in den Angaben oben und aktivem Abo.
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={listed}
          aria-labelledby="eat-listed-label"
          onClick={() => {
            setListed((value) => !value);
            setSaved(false);
          }}
          className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
            listed ? "bg-orange-500" : "bg-gray-300"
          }`}
        >
          <span
            className={`absolute top-0.5 size-6 rounded-full bg-white transition-all ${
              listed ? "left-[1.4rem]" : "left-0.5"
            }`}
          />
        </button>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}
      {saved && !error && <p className="text-sm text-green-600">Gespeichert.</p>}

      <button
        type="submit"
        disabled={saving}
        className="min-h-12 rounded-xl bg-orange-500 text-white font-black text-base disabled:opacity-60"
      >
        {saving ? "Wird gespeichert..." : "Speichern"}
      </button>
    </form>
  );
}
