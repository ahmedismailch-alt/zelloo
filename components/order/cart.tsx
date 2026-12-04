"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import type { OrderLang, OrderStrings } from "../../lib/order-i18n";
import { pickupSlotsToday } from "../../lib/pickup-slots";
import {
  MAX_TIP_CENTS,
  parseCancelReason,
  type CancelReason,
  type OpeningHours,
} from "../../lib/restaurant-settings";
import { playReadyChime, unlockReadyChime } from "../../lib/ready-chime";
import { DemoResult, type DemoSummary } from "./demo-result";
import { NotifyReadyButton } from "./notify-ready-button";
import type { PublicMenuItem } from "../../lib/supabase-server";
import { optionsKey, resolveSelection } from "../../lib/menu-options";
import { formatChf } from "./format";

export type CartLine = {
  menuItemId: string;
  options: string[];
  quantity: number;
  note: string | null;
};

export type DeliveryInfo = { feeCents: number; minCents: number; minutes?: number | null };

export function cartLineKey(menuItemId: string, options: string[]) {
  return options.length > 0 ? `${menuItemId}::${optionsKey(options)}` : menuItemId;
}

export function lastOrderStorageKey(restaurantId: string) {
  return `zelloo-last-order-${restaurantId}`;
}

type OrderStatus =
  | "new"
  | "accepted"
  | "preparing"
  | "ready"
  | "completed"
  | "cancelled";

const STATUS_POLL_MS = 10000;

const progressSteps = ["new", "accepted", "preparing", "ready"] as const;

function statusHeadline(status: OrderStatus, t: OrderStrings) {
  switch (status) {
    case "accepted":
    case "preparing":
    case "ready":
    case "cancelled":
      return t.headline[status];
    case "completed":
      return t.headline.ready;
    default:
      return t.headline.new;
  }
}

type Props = {
  restaurantId: string;
  table: string | null;
  cart: Record<string, CartLine>;
  menuById: Map<string, PublicMenuItem>;
  t: OrderStrings;
  lang: OrderLang;
  dir: "ltr" | "rtl";
  showArabic: boolean;
  delivery: DeliveryInfo;
  isDemo?: boolean;
  quickOrder?: boolean;
  googleReviewUrl?: string | null;
  openingHours?: OpeningHours | null;
  waitMinutes?: number | null;
  tipsEnabled?: boolean;
  onSetQuantity: (key: string, quantity: number) => void;
  onOrdered: () => void;
};

function parseTipCents(input: string) {
  const normalized = input.trim().replace(",", ".");
  if (!normalized) return 0;
  const value = Number(normalized);
  if (!Number.isFinite(value) || value <= 0) return 0;
  return Math.min(Math.round(value * 100), MAX_TIP_CENTS);
}

export function Cart({
  restaurantId,
  table,
  cart,
  menuById,
  t,
  lang,
  dir,
  showArabic,
  delivery,
  isDemo = false,
  quickOrder = false,
  googleReviewUrl = null,
  openingHours = null,
  waitMinutes = null,
  tipsEnabled = false,
  onSetQuantity,
  onOrdered,
}: Props) {
  const [demoSummary, setDemoSummary] = useState<DemoSummary | null>(null);
  const [tipInput, setTipInput] = useState("");
  const [cancelReason, setCancelReason] = useState<CancelReason | null>(null);
  const labelFor = (item: PublicMenuItem) =>
    showArabic && item.nameAr ? item.nameAr : item.name;
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [orderType, setOrderType] = useState<"pickup" | "delivery">("pickup");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [confirmed, setConfirmed] = useState<{
    id: string;
    orderNumber: number | null;
    totalCents: number;
    pickupTime: string | null;
  } | null>(null);
  const [orderStatus, setOrderStatus] = useState<OrderStatus>("new");
  const lastStatusRef = useRef<OrderStatus>("new");
  const [prepMinutes, setPrepMinutes] = useState<number | null>(null);
  const [rating, setRating] = useState<number | null>(null);
  const [ratingComment, setRatingComment] = useState("");
  const [ratingSent, setRatingSent] = useState(false);
  const [ratingError, setRatingError] = useState(false);
  const [ratingSending, setRatingSending] = useState(false);
  const [loyalty, setLoyalty] = useState<{
    count: number;
    target: number;
    reward: string;
  } | null>(null);

  useEffect(() => {
    const trimmed = phone.trim();
    if (table || trimmed.length < 6) {
      setLoyalty(null);
      return;
    }

    let cancelled = false;
    const timer = window.setTimeout(async () => {
      try {
        const response = await fetch(
          `/api/loyalty?restaurantId=${encodeURIComponent(restaurantId)}&phone=${encodeURIComponent(trimmed)}`,
          { cache: "no-store" }
        );
        if (!response.ok || cancelled) return;
        const data = await response.json();
        if (cancelled) return;
        setLoyalty(
          data.enabled
            ? { count: data.count, target: data.target, reward: data.reward }
            : null
        );
      } catch {
        if (!cancelled) setLoyalty(null);
      }
    }, 500);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [phone, restaurantId, table]);

  async function submitRating() {
    if (!confirmed || rating === null || ratingSending || ratingSent) return;
    setRatingSending(true);
    setRatingError(false);
    try {
      const response = await fetch(
        `/api/orders/${encodeURIComponent(confirmed.id)}/rating`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            restaurantId,
            rating,
            comment: ratingComment.trim() || undefined,
          }),
        }
      );
      if (!response.ok) throw new Error("rating failed");
      setRatingSent(true);
    } catch {
      setRatingError(true);
    } finally {
      setRatingSending(false);
    }
  }

  const confirmedId = confirmed?.id;

  useEffect(() => {
    if (!confirmedId) return;

    let cancelled = false;
    let timer: number | undefined;

    async function poll() {
      try {
        const response = await fetch(
          `/api/orders/${encodeURIComponent(confirmedId!)}?restaurant=${encodeURIComponent(restaurantId)}`,
          { cache: "no-store" }
        );
        if (response.ok) {
          const data = (await response.json()) as {
            status: OrderStatus;
            prepMinutes?: number | null;
            cancelReason?: string | null;
          };
          if (cancelled) return;
          setCancelReason(parseCancelReason(data.cancelReason));
          if (data.status === "ready" && lastStatusRef.current !== "ready") {
            playReadyChime();
          }
          lastStatusRef.current = data.status;
          setOrderStatus(data.status);
          setPrepMinutes(
            typeof data.prepMinutes === "number" ? data.prepMinutes : null
          );
          if (data.status === "completed" || data.status === "cancelled") {
            return;
          }
        }
      } catch {
        // Network hiccup: keep the last known status and try again.
      }
      if (!cancelled) timer = window.setTimeout(poll, STATUS_POLL_MS);
    }

    timer = window.setTimeout(poll, STATUS_POLL_MS);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [confirmedId, restaurantId]);

  const lines = Object.entries(cart)
    .map(([key, line]) => {
      const item = menuById.get(line.menuItemId);
      if (!item) return null;
      const selection = resolveSelection(item.options, line.options);
      return {
        key,
        ...line,
        item,
        optionNames: selection.ok ? selection.choices.map((choice) => choice.name) : [],
        unitCents: item.priceCents + (selection.ok ? selection.extraCents : 0),
      };
    })
    .filter((line): line is NonNullable<typeof line> => line !== null);

  const count = lines.reduce((sum, line) => sum + line.quantity, 0);
  const subtotalCents = lines.reduce(
    (sum, line) => sum + line.quantity * line.unitCents,
    0
  );
  const pickupOnly = Boolean(table) || quickOrder;
  const isDelivery = !pickupOnly && orderType === "delivery";
  const deliveryFeeCents = isDelivery ? delivery.feeCents : 0;
  const tipCents = tipsEnabled ? parseTipCents(tipInput) : 0;
  const estimatedCents = subtotalCents + deliveryFeeCents + tipCents;
  const belowMinimum =
    isDelivery && delivery.minCents > 0 && subtotalCents < delivery.minCents;
  const pickupSlots = useMemo(
    () => (open ? pickupSlotsToday(openingHours, waitMinutes) : []),
    [open, openingHours, waitMinutes]
  );
  const showPickupTime =
    !table && !isDelivery && (isDemo || pickupSlots.length > 0);
  const chosenPickupTime = !showPickupTime
    ? ""
    : isDemo
      ? /^([01]\d|2[0-3]):[0-5]\d$/.test(pickupTime)
        ? pickupTime
        : ""
      : pickupSlots.includes(pickupTime)
        ? pickupTime
        : "";

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (sending || lines.length === 0) return;
    unlockReadyChime();

    if (!table && (!name.trim() || (!quickOrder && !phone.trim()))) {
      setError(t.missingContactError);
      return;
    }

    if (isDelivery && !address.trim()) {
      setError(t.missingAddressError);
      return;
    }

    if (belowMinimum) {
      setError(t.minOrderError(formatChf(delivery.minCents)));
      return;
    }

    setSending(true);
    setError("");

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          restaurantId,
          table,
          customerName: name,
          customerPhone: phone,
          orderType: pickupOnly ? "pickup" : orderType,
          customerAddress: isDelivery ? address : "",
          notes,
          pickupTime: isDemo ? undefined : chosenPickupTime || undefined,
          tipCents: tipCents > 0 ? tipCents : undefined,
          items: lines.map((line) => ({
            menuItemId: line.menuItemId,
            quantity: line.quantity,
            note: line.note,
            options: line.options,
          })),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        const messages: Record<string, string> = {
          paused: t.pausedError,
          closed: t.closedError,
          zone: t.zoneError,
          address: t.addressNotFoundError,
          pickup_time: t.pickupTimeError,
          min_order: t.minOrderError(formatChf(delivery.minCents)),
        };
        throw new Error(messages[data?.code as string] ?? t.sendError);
      }

      try {
        window.localStorage.setItem(
          lastOrderStorageKey(restaurantId),
          JSON.stringify(
            lines.map((line) => ({
              menuItemId: line.menuItemId,
              options: line.options,
              quantity: line.quantity,
              note: line.note,
            }))
          )
        );
      } catch {
        // Storage can be blocked; reordering is a convenience only.
      }

      lastStatusRef.current = "new";
      setOrderStatus("new");
      setPrepMinutes(null);
      if (isDemo) {
        setDemoSummary({
          orderId: String(data.orderId),
          totalCents: data.totalCents,
          orderType: pickupOnly ? "pickup" : orderType,
          table,
          customerName: name.trim(),
          customerPhone: phone.trim(),
          customerAddress: isDelivery ? address.trim() : "",
          notes: notes.trim(),
          pickupTime: chosenPickupTime || null,
          lines: lines.map((line) => ({
            name: [labelFor(line.item), ...line.optionNames].join(", "),
            quantity: line.quantity,
          })),
        });
      }
      setConfirmed({
        id: String(data.orderId),
        orderNumber:
          typeof data.orderNumber === "number" ? data.orderNumber : null,
        totalCents: data.totalCents,
        pickupTime: chosenPickupTime || null,
      });
      setNotes("");
      setPickupTime("");
      setTipInput("");
      setCancelReason(null);
      onOrdered();
    } catch (err) {
      setError(err instanceof Error ? err.message : t.sendError);
    } finally {
      setSending(false);
    }
  }

  if (confirmed && isDemo && demoSummary) {
    return (
      <DemoResult
        summary={demoSummary}
        lang={lang}
        onClose={() => {
          setConfirmed(null);
          setDemoSummary(null);
          setOpen(false);
        }}
      />
    );
  }

  if (confirmed) {
    const isReady = orderStatus === "ready" || orderStatus === "completed";
    const isCancelled = orderStatus === "cancelled";
    const reachedIndex = isReady
      ? progressSteps.length - 1
      : progressSteps.findIndex((step) => step === orderStatus);

    return (
      <div
        dir={dir}
        className={`fixed inset-x-0 bottom-0 z-20 text-white rounded-t-3xl px-5 pt-6 pb-8 transition-colors ${
          isReady ? "bg-green-700" : isCancelled ? "bg-red-800" : "bg-black"
        }`}
      >
        <div className="max-w-xl mx-auto flex flex-col gap-2" role="status" aria-live="polite">
          <p
            className={`text-xs font-bold tracking-widest ${
              isReady || isCancelled ? "text-white" : "text-orange-500"
            }`}
          >
            {isCancelled ? t.badgeCancelled : isReady ? t.badgeReady : t.badgeSent}
          </p>
          <p className="text-2xl font-black text-balance">{statusHeadline(orderStatus, t)}</p>
          {isCancelled && cancelReason && (
            <p className="text-base font-semibold text-white/90" dir="auto">
              {t.cancelReasonPrefix}: {t.cancelReasons[cancelReason]}
            </p>
          )}
          {prepMinutes !== null &&
            (orderStatus === "accepted" || orderStatus === "preparing") && (
              <p className="text-base font-bold text-orange-400">
                {t.prepTime(prepMinutes)}
              </p>
            )}

          {!isCancelled && (
            <ol className="flex gap-1 mt-2" aria-label={t.statusLabel}>
              {progressSteps.map((step, index) => {
                const done = index <= reachedIndex;
                return (
                  <li key={step} className="flex-1 flex flex-col gap-1">
                    <span
                      className={`h-1.5 rounded-full ${done ? "bg-white" : "bg-white/25"}`}
                    />
                    <span
                      className={`text-xs ${done ? "text-white font-semibold" : "text-white/50"}`}
                    >
                      {t.steps[step]}
                    </span>
                  </li>
                );
              })}
            </ol>
          )}

          {confirmed.orderNumber !== null && (
            <div
              className={
                isReady
                  ? "flex flex-col items-center gap-1 mt-3 py-4 rounded-2xl bg-white/15"
                  : "flex items-baseline gap-3 mt-1"
              }
            >
              <span
                className={`text-sm font-bold ${isReady ? "text-white" : "text-white/70"}`}
              >
                {t.pickupNumber}
              </span>
              <span
                dir="ltr"
                className={`font-black tabular-nums leading-none ${
                  isReady ? "text-8xl" : "text-5xl"
                }`}
              >
                #{confirmed.orderNumber}
              </span>
            </div>
          )}

          {confirmed.pickupTime && !isCancelled && (
            <p className="text-lg font-black text-orange-400" dir="auto">
              {t.pickupAt(confirmed.pickupTime)}
            </p>
          )}

          <p className="text-sm text-white/70 mt-1">
            {t.orderNumber(
              confirmed.orderNumber !== null
                ? String(confirmed.orderNumber)
                : confirmed.id.slice(0, 8),
              formatChf(confirmed.totalCents)
            )}
          </p>

          {!isReady && !isCancelled && (
            <NotifyReadyButton
              orderId={confirmed.id}
              restaurantId={restaurantId}
              lang={lang}
              t={t}
            />
          )}

          {isReady && (
            <div className="mt-2 rounded-2xl bg-white/10 p-4 flex flex-col gap-2">
              {ratingSent ? (
                <p className="text-sm font-bold">{t.rateThanks}</p>
              ) : (
                <>
                  <p className="text-sm font-bold">{t.rateTitle}</p>
                  <div className="flex gap-1" dir="ltr">
                    {[1, 2, 3, 4, 5].map((star) => {
                      const filled = rating !== null && star <= rating;
                      return (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          disabled={ratingSending}
                          aria-pressed={rating === star}
                          aria-label={t.rateStar(star)}
                          className="size-11 flex items-center justify-center disabled:opacity-60"
                        >
                          <svg
                            viewBox="0 0 24 24"
                            className={`size-7 ${filled ? "fill-orange-500" : "fill-none stroke-white/60 stroke-2"}`}
                            aria-hidden="true"
                          >
                            <path d="M12 2.5l2.9 6.17 6.6.68-4.95 4.6 1.3 6.55L12 17.3l-5.85 3.2 1.3-6.55-4.95-4.6 6.6-.68L12 2.5z" />
                          </svg>
                        </button>
                      );
                    })}
                  </div>
                  {rating !== null && (
                    <>
                      <label htmlFor="rating-comment" className="text-sm text-white/80">
                        {t.rateComment}
                      </label>
                      <textarea
                        id="rating-comment"
                        value={ratingComment}
                        onChange={(event) => setRatingComment(event.target.value)}
                        maxLength={500}
                        rows={3}
                        disabled={ratingSending}
                        className="w-full rounded-xl bg-white p-3 text-base text-black"
                      />
                      <button
                        type="button"
                        onClick={submitRating}
                        disabled={ratingSending}
                        className="min-h-11 rounded-xl bg-white px-4 font-bold text-black disabled:opacity-60"
                      >
                        {t.rateSubmit}
                      </button>
                    </>
                  )}
                  {ratingError && (
                    <p role="alert" className="text-xs text-white/80">
                      {t.rateError}
                    </p>
                  )}
                </>
              )}
              {googleReviewUrl && (
                <a
                  href={googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 min-h-11 flex items-center justify-center rounded-xl border border-white/40 px-4 text-sm font-bold text-white"
                >
                  {t.rateGoogle}
                </a>
              )}
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              setConfirmed(null);
              setOpen(false);
              setRating(null);
              setRatingComment("");
              setRatingSent(false);
              setRatingError(false);
            }}
            className="mt-3 min-h-11 rounded-xl bg-white text-black font-bold px-4 py-3"
          >
            {t.anotherOrder}
          </button>
        </div>
      </div>
    );
  }

  if (count === 0) return null;

  return (
    <div dir={dir} className="fixed inset-x-0 bottom-0 z-20 bg-white border-t rounded-t-3xl shadow-[0_-8px_30px_rgba(0,0,0,0.08)]">
      <div className="max-w-xl mx-auto px-4 pt-3 pb-6 flex flex-col gap-3">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          className="min-h-12 flex items-center justify-between gap-3 rounded-xl bg-black text-white px-4 py-3 font-bold"
        >
          <span>{open ? t.closeCart : t.viewCart(count)}</span>
          <span dir="ltr">{formatChf(estimatedCents)}</span>
        </button>

        {open && (
          <form onSubmit={submit} className="flex flex-col gap-4 max-h-[65vh] overflow-y-auto">
            <ul className="flex flex-col gap-2">
              {lines.map((line) => (
                <li key={line.key} className="flex items-center justify-between gap-3 border-b pb-2">
                  <div className="min-w-0 flex flex-col">
                    <span className="font-semibold break-words" dir="auto">{labelFor(line.item)}</span>
                    {showArabic && line.item.nameAr && (
                      <span className="text-xs text-gray-400 break-words" dir="ltr" lang="de">
                        {line.item.name}
                      </span>
                    )}
                    {line.optionNames.length > 0 && (
                      <span className="text-sm text-gray-600 break-words" dir="auto">
                        {line.optionNames.join(", ")}
                      </span>
                    )}
                    {line.note && <span className="text-sm text-gray-500">{line.note}</span>}
                    <span className="text-sm font-semibold" dir="ltr">
                      {formatChf(line.unitCents * line.quantity)}
                    </span>
                  </div>
                  <div className="shrink-0 flex items-center gap-1" dir="ltr">
                    <button
                      type="button"
                      onClick={() => onSetQuantity(line.key, line.quantity - 1)}
                      aria-label={t.remove(labelFor(line.item))}
                      className="size-11 rounded-full border text-xl font-bold"
                    >
                      {"−"}
                    </button>
                    <span className="w-6 text-center font-black">{line.quantity}</span>
                    <button
                      type="button"
                      onClick={() => onSetQuantity(line.key, line.quantity + 1)}
                      aria-label={t.add(labelFor(line.item))}
                      className="size-11 rounded-full border text-xl font-bold"
                    >
                      +
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            {!table && (
              <p className="text-sm text-gray-600 bg-gray-50 rounded-xl p-3 leading-relaxed">
                {t.noTableHint}
              </p>
            )}

            {!pickupOnly && (
              <div className="flex flex-col gap-2 text-sm font-semibold">
                {t.orderTypeLabel}
                <div className="flex gap-2" dir="ltr">
                  <button
                    type="button"
                    onClick={() => setOrderType("pickup")}
                    aria-pressed={orderType === "pickup"}
                    className={`flex-1 min-h-11 rounded-xl border px-3 py-2 font-bold ${
                      orderType === "pickup"
                        ? "bg-black text-white border-black"
                        : "bg-white text-black border-gray-300"
                    }`}
                  >
                    {t.pickupOption}
                  </button>
                  <button
                    type="button"
                    onClick={() => setOrderType("delivery")}
                    aria-pressed={orderType === "delivery"}
                    className={`flex-1 min-h-11 rounded-xl border px-3 py-2 font-bold ${
                      orderType === "delivery"
                        ? "bg-black text-white border-black"
                        : "bg-white text-black border-gray-300"
                    }`}
                  >
                    {t.deliveryOption}
                  </button>
                </div>
              </div>
            )}

            {showPickupTime && (
              <label className="flex flex-col gap-1 text-sm font-semibold">
                {t.pickupTimeLabel}
                {isDemo ? (
                  <input
                    type="time"
                    value={pickupTime}
                    onChange={(event) => setPickupTime(event.target.value)}
                    dir="ltr"
                    className="min-h-12 rounded-xl border bg-white p-3 text-base font-normal"
                  />
                ) : (
                  <select
                    value={chosenPickupTime}
                    onChange={(event) => setPickupTime(event.target.value)}
                    dir="ltr"
                    className="min-h-12 rounded-xl border bg-white p-3 text-base font-normal"
                  >
                    <option value="">{t.pickupAsap}</option>
                    {pickupSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                )}
              </label>
            )}

            {isDelivery && delivery.minCents > 0 && (
              <p
                role="status"
                className={`text-sm rounded-xl p-3 ${
                  belowMinimum
                    ? "bg-amber-50 text-amber-900 border border-amber-300"
                    : "bg-gray-50 text-gray-600"
                }`}
              >
                {t.deliveryMinInfo(formatChf(delivery.minCents))}
              </p>
            )}

            {isDelivery && delivery.minutes ? (
              <p role="status" className="text-sm rounded-xl p-3 bg-gray-50 text-gray-600">
                {t.deliveryTimeInfo(delivery.minutes)}
              </p>
            ) : null}

            {isDelivery && (
              <label className="flex flex-col gap-1 text-sm font-semibold">
                {t.addressLabel}
                <input
                  value={address}
                  onChange={(event) => setAddress(event.target.value)}
                  maxLength={200}
                  required
                  autoComplete="street-address"
                  placeholder={t.addressPlaceholder}
                  dir="auto"
                  className="rounded-xl border p-3 text-base font-normal"
                />
              </label>
            )}

            <label className="flex flex-col gap-1 text-sm font-semibold">
              {table ? t.nameLabel : t.nameLabelRequired}
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                maxLength={60}
                required={!table}
                autoComplete="given-name"
                className="rounded-xl border p-3 text-base font-normal"
              />
            </label>

            {!table && (
              <label className="flex flex-col gap-1 text-sm font-semibold">
                {quickOrder ? t.phoneLabelOptional : t.phoneLabel}
                <input
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  maxLength={30}
                  type="tel"
                  required={!quickOrder}
                  autoComplete="tel"
                  placeholder={t.phonePlaceholder}
                  className="rounded-xl border p-3 text-base font-normal"
                />
              </label>
            )}

            {loyalty && (
              <div
                className="rounded-xl bg-orange-50 border border-orange-200 p-3 text-sm font-semibold text-orange-900"
                role="status"
              >
                {loyalty.count >= loyalty.target
                  ? t.loyaltyReached(loyalty.reward)
                  : t.loyaltyProgress(loyalty.count, loyalty.target)}
              </div>
            )}

            <label className="flex flex-col gap-1 text-sm font-semibold">
              {t.noteLabel}
              <input
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                maxLength={300}
                placeholder={t.notePlaceholder}
                dir="auto"
                className="rounded-xl border p-3 text-base font-normal"
              />
            </label>

            {tipsEnabled && (
              <label className="flex flex-col gap-1 text-sm font-semibold">
                {t.tipLabel}
                <input
                  value={tipInput}
                  onChange={(event) => setTipInput(event.target.value)}
                  inputMode="decimal"
                  maxLength={7}
                  placeholder="0.00"
                  dir="ltr"
                  className="rounded-xl border p-3 text-base font-normal"
                />
                <span className="text-xs font-normal text-gray-500">{t.tipHint}</span>
              </label>
            )}

            <dl className="flex flex-col gap-1 rounded-xl bg-gray-50 p-3 text-sm">
              <div className="flex justify-between gap-3">
                <dt>{t.subtotalLabel}</dt>
                <dd dir="ltr">{formatChf(subtotalCents)}</dd>
              </div>
              {isDelivery && (
                <div className="flex justify-between gap-3">
                  <dt>{t.deliveryFeeLabel}</dt>
                  <dd dir="ltr">{formatChf(deliveryFeeCents)}</dd>
                </div>
              )}
              {tipCents > 0 && (
                <div className="flex justify-between gap-3">
                  <dt>{t.tipLine}</dt>
                  <dd dir="ltr">{formatChf(tipCents)}</dd>
                </div>
              )}
              <div className="flex justify-between gap-3 border-t pt-1 font-black">
                <dt>Total</dt>
                <dd dir="ltr">{formatChf(estimatedCents)}</dd>
              </div>
            </dl>

            <p className="text-xs text-gray-500">
              {t.finalPriceInfo}
            </p>

            {error && (
              <p role="alert" className="text-sm text-red-700 bg-red-50 rounded-lg p-3">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={sending}
              className="min-h-12 flex items-center justify-center gap-2 rounded-xl bg-[var(--brand,#f97316)] text-[var(--brand-fg,#000)] font-black px-4 py-3 disabled:opacity-70"
            >
              {sending && (
                <span
                  aria-hidden="true"
                  className="size-4 shrink-0 animate-spin rounded-full border-2 border-black/30 border-t-black"
                />
              )}
              {sending ? t.sending : t.order(formatChf(estimatedCents))}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
