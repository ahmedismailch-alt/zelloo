"use client";

import { useEffect, useState, type FormEvent } from "react";
import { supabase } from "../../lib/supabase";
import {
  DAY_LABELS_DE,
  defaultOpeningHours,
  parseDeliveryMinutes,
  parseDeliveryRadiusKm,
  parseOpeningHours,
  parseWaitMinutes,
  WAIT_MINUTES_OPTIONS,
  type OpeningHours,
} from "../../lib/restaurant-settings";
import { DEFAULT_TABLE_ACTIONS, type TableActionSettings } from "../../lib/table-actions";

const TABLE_ACTION_TOGGLES: { key: keyof TableActionSettings; label: string }[] = [
  { key: "service", label: "Service rufen" },
  { key: "bill", label: "Rechnung" },
  { key: "feedback", label: "Zufriedenheit" },
];

function centsToInput(cents: unknown) {
  const value = Number(cents);
  return Number.isFinite(value) && value > 0 ? (value / 100).toFixed(2) : "";
}

function inputToCents(value: string) {
  const parsed = Number(value.replace(",", "."));
  return Number.isFinite(parsed) && parsed > 0 ? Math.round(parsed * 100) : 0;
}

export function OperationsSettings({ restaurantId }: { restaurantId: number | string }) {
  const [useHours, setUseHours] = useState(false);
  const [hours, setHours] = useState<OpeningHours>(defaultOpeningHours());
  const [fee, setFee] = useState("");
  const [minOrder, setMinOrder] = useState("");
  const [zones, setZones] = useState("");
  const [reservationsEnabled, setReservationsEnabled] = useState(false);
  const [maxParty, setMaxParty] = useState("12");
  const [reservationsAvailable, setReservationsAvailable] = useState(false);
  const [tipsAvailable, setTipsAvailable] = useState(false);
  const [tipsEnabled, setTipsEnabled] = useState(false);
  const [tableActionsAvailable, setTableActionsAvailable] = useState(false);
  const [tableActions, setTableActions] = useState<TableActionSettings>(DEFAULT_TABLE_ACTIONS);
  const [waitAvailable, setWaitAvailable] = useState(false);
  const [waitMinutes, setWaitMinutes] = useState("");
  const [areaAvailable, setAreaAvailable] = useState(false);
  const [radiusKm, setRadiusKm] = useState("");
  const [deliveryMinutes, setDeliveryMinutes] = useState("");
  const [hasCoordinates, setHasCoordinates] = useState(true);
  const [unavailable, setUnavailable] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      const { data, error: readError } = await supabase
        .from("restaurants")
        .select("opening_hours, delivery_fee_cents, delivery_min_order_cents, delivery_zones")
        .eq("id", restaurantId)
        .maybeSingle();
      if (cancelled) return;
      if (readError) {
        setUnavailable(true);
        return;
      }
      const parsed = parseOpeningHours(data?.opening_hours);
      if (parsed) {
        setHours(parsed);
        setUseHours(true);
      }
      setFee(centsToInput(data?.delivery_fee_cents));
      setMinOrder(centsToInput(data?.delivery_min_order_cents));
      setZones(typeof data?.delivery_zones === "string" ? data.delivery_zones : "");

      const { data: waitData, error: waitError } = await supabase
        .from("restaurants")
        .select("wait_minutes")
        .eq("id", restaurantId)
        .maybeSingle();
      if (!cancelled && !waitError && waitData) {
        setWaitAvailable(true);
        const savedWait = parseWaitMinutes(waitData.wait_minutes);
        setWaitMinutes(savedWait ? String(savedWait) : "");
      }

      const { data: tipsData, error: tipsError } = await supabase
        .from("restaurants")
        .select("tips_enabled")
        .eq("id", restaurantId)
        .maybeSingle();
      if (!cancelled && !tipsError && tipsData) {
        setTipsAvailable(true);
        setTipsEnabled(tipsData.tips_enabled === true);
      }

      const { data: actionData, error: actionError } = await supabase
        .from("restaurants")
        .select("table_service_enabled, table_bill_enabled, table_feedback_enabled")
        .eq("id", restaurantId)
        .maybeSingle();
      if (!cancelled && !actionError && actionData) {
        setTableActionsAvailable(true);
        setTableActions({
          service: actionData.table_service_enabled !== false,
          bill: actionData.table_bill_enabled !== false,
          feedback: actionData.table_feedback_enabled !== false,
        });
      }

      const { data: areaData, error: areaError } = await supabase
        .from("restaurants")
        .select("delivery_radius_km, delivery_minutes")
        .eq("id", restaurantId)
        .maybeSingle();
      if (!cancelled && !areaError && areaData) {
        setAreaAvailable(true);
        const savedRadius = parseDeliveryRadiusKm(areaData.delivery_radius_km);
        const savedMinutes = parseDeliveryMinutes(areaData.delivery_minutes);
        setRadiusKm(savedRadius !== null ? String(savedRadius) : "");
        setDeliveryMinutes(savedMinutes !== null ? String(savedMinutes) : "");
        const { data: coordData, error: coordError } = await supabase
          .from("restaurants")
          .select("lat, lng")
          .eq("id", restaurantId)
          .maybeSingle();
        if (!cancelled && !coordError && coordData) {
          setHasCoordinates(coordData.lat !== null && coordData.lng !== null);
        }
      }

      const { data: reservationData, error: reservationError } = await supabase
        .from("restaurants")
        .select("reservations_enabled, reservation_max_party")
        .eq("id", restaurantId)
        .maybeSingle();
      if (cancelled || reservationError || !reservationData) return;
      setReservationsAvailable(true);
      setReservationsEnabled(reservationData.reservations_enabled === true);
      setMaxParty(String(reservationData.reservation_max_party ?? 12));
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, [restaurantId]);

  function updateDay(index: number, patch: Partial<OpeningHours[number]>) {
    setHours((current) =>
      current.map((day, i) => (i === index ? { ...day, ...patch } : day))
    );
    setSaved(false);
  }

  async function handleSave(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError(null);
    setSaved(false);

    const { error: updateError } = await supabase
      .from("restaurants")
      .update({
        opening_hours: useHours ? hours : null,
        delivery_fee_cents: inputToCents(fee),
        delivery_min_order_cents: inputToCents(minOrder),
        delivery_zones: zones.trim(),
      })
      .eq("id", restaurantId);

    if (!updateError) {
      // Marks the hours step as done even for places that are always open (hours stay null).
      // Ignored on purpose when the setup column does not exist yet.
      await supabase
        .from("restaurants")
        .update({ setup_hours_choice: useHours ? "custom" : "always" })
        .eq("id", restaurantId);
    }

    let reservationSaveError = null;
    if (!updateError && waitAvailable) {
      const result = await supabase
        .from("restaurants")
        .update({ wait_minutes: parseWaitMinutes(waitMinutes) })
        .eq("id", restaurantId);
      reservationSaveError = result.error;
    }
    if (!updateError && !reservationSaveError && tipsAvailable) {
      const result = await supabase
        .from("restaurants")
        .update({ tips_enabled: tipsEnabled })
        .eq("id", restaurantId);
      reservationSaveError = result.error;
    }
    if (!updateError && !reservationSaveError && tableActionsAvailable) {
      const result = await supabase
        .from("restaurants")
        .update({
          table_service_enabled: tableActions.service,
          table_bill_enabled: tableActions.bill,
          table_feedback_enabled: tableActions.feedback,
        })
        .eq("id", restaurantId);
      reservationSaveError = result.error;
    }
    if (!updateError && !reservationSaveError && areaAvailable) {
      const result = await supabase
        .from("restaurants")
        .update({
          delivery_radius_km: parseDeliveryRadiusKm(radiusKm.replace(",", ".")),
          delivery_minutes: parseDeliveryMinutes(deliveryMinutes),
        })
        .eq("id", restaurantId);
      reservationSaveError = result.error;
    }
    if (!updateError && !reservationSaveError && reservationsAvailable) {
      const party = Math.min(50, Math.max(1, Math.round(Number(maxParty)) || 12));
      setMaxParty(String(party));
      const result = await supabase
        .from("restaurants")
        .update({
          reservations_enabled: reservationsEnabled,
          reservation_max_party: party,
        })
        .eq("id", restaurantId);
      reservationSaveError = result.error;
    }

    setSaving(false);
    if (updateError || reservationSaveError) {
      setError("Speichern nicht möglich. Bitte später erneut versuchen.");
      return;
    }
    setSaved(true);
  }

  if (unavailable) return null;

  return (
    <form
      onSubmit={handleSave}
      className="bg-white border rounded-2xl p-4 flex flex-col gap-5 mt-4"
    >
      {waitAvailable && (
        <section className="flex flex-col gap-3" aria-labelledby="wait-title">
          <div>
            <h2 id="wait-title" className="text-base font-bold">
              Wartezeit
            </h2>
            <p className="text-xs text-gray-500">
              Gäste sehen vor der Bestellung &quot;Wartezeit: ca. X Min.&quot;. Bei viel Betrieb
              einfach erhöhen. Leer lassen, um nichts anzuzeigen.
            </p>
          </div>
          <select
            value={waitMinutes}
            onChange={(e) => {
              setWaitMinutes(e.target.value);
              setSaved(false);
            }}
            aria-labelledby="wait-title"
            className="min-h-12 rounded-xl border border-gray-300 bg-white px-4 text-base"
          >
            <option value="">Keine Anzeige</option>
            {WAIT_MINUTES_OPTIONS.map((minutes) => (
              <option key={minutes} value={minutes}>
                ca. {minutes} Min.
              </option>
            ))}
          </select>
        </section>
      )}

      {tipsAvailable && (
        <section className="flex flex-col gap-3" aria-labelledby="tips-title">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 id="tips-title" className="text-base font-bold">
                Trinkgeld
              </h2>
              <p className="text-xs text-gray-500">
                Gäste können freiwillig einen Betrag ihrer Wahl als Trinkgeld hinzufügen. Es ist
                nie Pflicht.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={tipsEnabled}
              aria-label="Trinkgeld aktivieren"
              onClick={() => {
                setTipsEnabled((v) => !v);
                setSaved(false);
              }}
              className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
                tipsEnabled ? "bg-orange-500" : "bg-gray-300"
              }`}
            >
              <span
                className={`absolute top-0.5 size-6 rounded-full bg-white transition-all ${
                  tipsEnabled ? "left-[1.4rem]" : "left-0.5"
                }`}
              />
            </button>
          </div>
        </section>
      )}

      {tableActionsAvailable && (
        <section className="flex flex-col gap-3" aria-labelledby="table-actions-title">
          <div>
            <h2 id="table-actions-title" className="text-base font-bold">
              Am Tisch
            </h2>
            <p className="text-xs text-gray-500">
              Diese Buttons sehen Gäste, die den QR-Code am Tisch scannen.
            </p>
          </div>
          {TABLE_ACTION_TOGGLES.map(({ key, label }) => (
            <div key={key} className="flex items-center justify-between gap-3">
              <span className="text-sm font-medium">{label}</span>
              <button
                type="button"
                role="switch"
                aria-checked={tableActions[key]}
                aria-label={`${label} aktivieren`}
                onClick={() => {
                  setTableActions((current) => ({ ...current, [key]: !current[key] }));
                  setSaved(false);
                }}
                className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
                  tableActions[key] ? "bg-orange-500" : "bg-gray-300"
                }`}
              >
                <span
                  className={`absolute top-0.5 size-6 rounded-full bg-white transition-all ${
                    tableActions[key] ? "left-[1.4rem]" : "left-0.5"
                  }`}
                />
              </button>
            </div>
          ))}
        </section>
      )}

      <section className="flex flex-col gap-3" aria-labelledby="hours-title">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 id="hours-title" className="text-base font-bold">
              Öffnungszeiten
            </h2>
            <p className="text-xs text-gray-500">
              Ausserhalb dieser Zeiten werden keine Bestellungen angenommen.
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={useHours}
            aria-label="Öffnungszeiten aktivieren"
            onClick={() => {
              setUseHours((v) => !v);
              setSaved(false);
            }}
            className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
              useHours ? "bg-orange-500" : "bg-gray-300"
            }`}
          >
            <span
              className={`absolute top-0.5 size-6 rounded-full bg-white transition-all ${
                useHours ? "left-[1.4rem]" : "left-0.5"
              }`}
            />
          </button>
        </div>

        {useHours && (
          <ul className="flex flex-col gap-2">
            {hours.map((day, index) => (
              <li
                key={DAY_LABELS_DE[index]}
                className="flex flex-wrap items-center gap-2 rounded-xl bg-gray-50 p-2"
              >
                <span className="w-24 text-sm font-semibold">{DAY_LABELS_DE[index]}</span>
                {day.closed ? (
                  <span className="flex-1 text-sm text-gray-500">Geschlossen</span>
                ) : (
                  <span className="flex flex-1 items-center gap-1">
                    <input
                      type="time"
                      value={day.open}
                      onChange={(e) => updateDay(index, { open: e.target.value })}
                      aria-label={`${DAY_LABELS_DE[index]} Öffnung`}
                      className="min-h-11 w-full min-w-0 rounded-lg border border-gray-300 px-2 text-base"
                    />
                    <span aria-hidden="true">–</span>
                    <input
                      type="time"
                      value={day.close}
                      onChange={(e) => updateDay(index, { close: e.target.value })}
                      aria-label={`${DAY_LABELS_DE[index]} Schluss`}
                      className="min-h-11 w-full min-w-0 rounded-lg border border-gray-300 px-2 text-base"
                    />
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => updateDay(index, { closed: !day.closed })}
                  className="min-h-11 rounded-lg border border-gray-300 bg-white px-3 text-sm font-semibold"
                >
                  {day.closed ? "Öffnen" : "Schliessen"}
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="flex flex-col gap-3" aria-labelledby="delivery-title">
        <h2 id="delivery-title" className="text-base font-bold">
          Lieferung
        </h2>
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-semibold">Liefergebühr (CHF)</span>
          <input
            inputMode="decimal"
            value={fee}
            onChange={(e) => {
              setFee(e.target.value);
              setSaved(false);
            }}
            placeholder="z. B. 3.00"
            className="min-h-12 rounded-xl border border-gray-300 px-4 text-base"
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-semibold">Mindestbestellwert (CHF)</span>
          <input
            inputMode="decimal"
            value={minOrder}
            onChange={(e) => {
              setMinOrder(e.target.value);
              setSaved(false);
            }}
            placeholder="z. B. 25.00"
            className="min-h-12 rounded-xl border border-gray-300 px-4 text-base"
          />
        </label>
        {areaAvailable && (
          <>
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-semibold">Lieferradius (km)</span>
              <span className="text-xs text-gray-500">
                Maximale Entfernung zu Ihrem Restaurant. Leer lassen für keine Begrenzung in
                Kilometern.
              </span>
              <input
                inputMode="decimal"
                value={radiusKm}
                onChange={(e) => {
                  setRadiusKm(e.target.value);
                  setSaved(false);
                }}
                placeholder="z. B. 5"
                className="min-h-12 rounded-xl border border-gray-300 px-4 text-base"
              />
              {radiusKm.trim() !== "" && !hasCoordinates && (
                <span className="text-xs font-medium text-red-700">
                  Ihre Adresse ist noch nicht verortet. Bitte speichern Sie Stadt und Adresse im
                  Profil, damit der Lieferradius gilt.
                </span>
              )}
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-semibold">Lieferzeit (Minuten)</span>
              <input
                inputMode="numeric"
                value={deliveryMinutes}
                onChange={(e) => {
                  setDeliveryMinutes(e.target.value);
                  setSaved(false);
                }}
                placeholder="z. B. 30"
                className="min-h-12 rounded-xl border border-gray-300 px-4 text-base"
              />
            </label>
          </>
        )}
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-semibold">Liefergebiete</span>
          <span className="text-xs text-gray-500">
            PLZ oder Ortsnamen, getrennt durch Komma. Leer lassen, um überall zu liefern.
          </span>
          <input
            value={zones}
            onChange={(e) => {
              setZones(e.target.value);
              setSaved(false);
            }}
            maxLength={300}
            placeholder="8001, 8002, Zürich Altstetten"
            className="min-h-12 rounded-xl border border-gray-300 px-4 text-base"
          />
        </label>
      </section>

      {reservationsAvailable && (
        <section className="flex flex-col gap-3" aria-labelledby="reservations-title">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 id="reservations-title" className="text-base font-bold">
                Tischreservierung
              </h2>
              <p className="text-xs text-gray-500">
                Gäste können online einen Tisch anfragen. Sie bestätigen jede Anfrage selbst.
                Die Zeiten richten sich nach den Öffnungszeiten.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={reservationsEnabled}
              aria-label="Tischreservierung aktivieren"
              onClick={() => {
                setReservationsEnabled((v) => !v);
                setSaved(false);
              }}
              className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
                reservationsEnabled ? "bg-orange-500" : "bg-gray-300"
              }`}
            >
              <span
                className={`absolute top-0.5 size-6 rounded-full bg-white transition-all ${
                  reservationsEnabled ? "left-[1.4rem]" : "left-0.5"
                }`}
              />
            </button>
          </div>
          {reservationsEnabled && (
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-semibold">Maximale Personenzahl pro Reservierung</span>
              <input
                inputMode="numeric"
                value={maxParty}
                onChange={(e) => {
                  setMaxParty(e.target.value.replace(/\D/g, "").slice(0, 2));
                  setSaved(false);
                }}
                className="min-h-12 rounded-xl border border-gray-300 px-4 text-base"
              />
            </label>
          )}
        </section>
      )}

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
