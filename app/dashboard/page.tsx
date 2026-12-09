"use client";

import { Logo } from "@/components/logo";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "../../lib/supabase";
import { OrderBell } from "../../lib/order-bell";
import { isAutoPrintEnabled } from "../../lib/auto-print";
import { readLogoUrl } from "../../lib/branding";
import { DashboardShell } from "../../components/dashboard/dashboard-shell";
import { BaristaView } from "../../components/dashboard/barista-view";
import { NewReservationsBanner } from "../../components/dashboard/new-reservations-banner";
import { useNewReservations } from "../../lib/use-new-reservations";
import { useWaiterCalls } from "../../lib/use-waiter-calls";
import { WaiterCallBanner } from "../../components/dashboard/waiter-call-banner";
import { ConnectionBanner } from "../../components/dashboard/connection-banner";
import { StartGuide } from "../../components/dashboard/start-guide";
import { TEST_ORDER_NAME, isTestOrder } from "../../lib/test-order";
import type { Access } from "../../lib/subscription";
import {
  CANCEL_REASONS,
  CANCEL_REASON_LABELS_DE,
  parseCancelReason,
  type CancelReason,
} from "../../lib/restaurant-settings";

type Restaurant = {
  id: number | string;
  name: string;
  source_url: string | null;
  phone: string | null;
  subscription_status: string | null;
  subscription_plan: string | null;
  current_period_end: string | null;
};

type OrderStatus =
  | "new"
  | "accepted"
  | "preparing"
  | "ready"
  | "completed"
  | "cancelled";

type OrderItem = {
  id: string;
  item_name: string;
  quantity: number;
  unit_price_cents: number;
  notes: string | null;
};

type Order = {
  id: string;
  order_number: number | null;
  customer_name: string;
  customer_phone: string | null;
  customer_address: string | null;
  order_type: "pickup" | "delivery";
  status: OrderStatus;
  total_cents: number;
  notes: string | null;
  table_number: string | null;
  created_at: string;
  paid_at?: string | null;
  pickup_at?: string | null;
  tip_cents?: number | null;
  cancel_reason?: string | null;
  order_items: OrderItem[];
};

type PaidFilter = "all" | "unpaid" | "paid";

const paidFilterOptions: { value: PaidFilter; label: string }[] = [
  { value: "all", label: "Alle" },
  { value: "unpaid", label: "Offen" },
  { value: "paid", label: "Bezahlt" },
];

function orderColumns(withPaid: boolean, withPickup = false, withExtras = false) {
  return `
    id,
    order_number,
    customer_name,
    customer_phone,
    customer_address,
    order_type,
    status,
    total_cents,
    notes,
    table_number,
    created_at,
    ${withPaid ? "paid_at," : ""}
    ${withPickup ? "pickup_at," : ""}
    ${withExtras ? "tip_cents, cancel_reason," : ""}
    order_items (
      id,
      item_name,
      quantity,
      unit_price_cents,
      notes
    )
  `;
}

type DashboardStats = {
  orders_today: number | string;
  new_orders: number | string;
  revenue_today_cents: number | string;
};

type AdminMessage = {
  id: string;
  message: string;
  created_at: string;
};

type OrderFilter = "all" | "table" | "pickup" | "delivery";

const filterOptions: { value: OrderFilter; label: string }[] = [
  { value: "all", label: "Alle" },
  { value: "table", label: "Tische" },
  { value: "pickup", label: "Abholung" },
  { value: "delivery", label: "Lieferung" },
];

const statusOptions: { value: OrderStatus; label: string }[] = [
  { value: "new", label: "Neu" },
  { value: "accepted", label: "Angenommen" },
  { value: "preparing", label: "In Zubereitung" },
  { value: "ready", label: "Bereit" },
  { value: "completed", label: "Abgeschlossen" },
  { value: "cancelled", label: "Storniert" },
];

const nextStep: Partial<
  Record<OrderStatus, { status: OrderStatus; label: string }>
> = {
  new: { status: "accepted", label: "Annehmen" },
  accepted: { status: "ready", label: "Bereit" },
  preparing: { status: "ready", label: "Bereit" },
  ready: { status: "completed", label: "Abschliessen" },
};

const statusBadge: Record<OrderStatus, string> = {
  new: "bg-orange-100 text-orange-800",
  accepted: "bg-blue-100 text-blue-800",
  preparing: "bg-yellow-100 text-yellow-800",
  ready: "bg-green-100 text-green-800",
  completed: "bg-gray-100 text-gray-700",
  cancelled: "bg-red-100 text-red-800",
};

const PREP_MINUTE_OPTIONS = [10, 15, 20, 30];

const POLL_INTERVAL_MS = 10000;
const HIGHLIGHT_MS = 8000;
const BELL_REPEAT_MS = 3000;
const STUCK_ORDER_MINUTES = 3;

function subscribeToOnlineStatus(onChange: () => void) {
  window.addEventListener("online", onChange);
  window.addEventListener("offline", onChange);
  return () => {
    window.removeEventListener("online", onChange);
    window.removeEventListener("offline", onChange);
  };
}

function formatMoney(cents: number | string) {
  return new Intl.NumberFormat("de-CH", {
    style: "currency",
    currency: "CHF",
  }).format(Number(cents) / 100);
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("de-CH", {
    timeZone: "Europe/Zurich",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

function formatTime(value: string) {
  return new Intl.DateTimeFormat("de-CH", {
    timeZone: "Europe/Zurich",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

function safeRestaurantUrl(value: string | null) {
  if (!value) return null;

  try {
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol)
      ? url.href
      : null;
  } catch {
    return null;
  }
}

async function claimReferral(metadataCode: unknown) {
  if (typeof metadataCode !== "string" || !metadataCode) return;

  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session) return;

  try {
    await fetch("/api/referral/claim", {
      method: "POST",
      headers: { Authorization: `Bearer ${session.access_token}` },
    });
  } catch (error) {
    console.error("Zelloo referral claim failed:", error);
  }
}

export default function DashboardPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [access, setAccess] = useState<Access | null>(null);
  const [email, setEmail] = useState("");
  const [pageError, setPageError] = useState("");

  const [orders, setOrders] = useState<Order[]>([]);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [ordersLoaded, setOrdersLoaded] = useState(false);
  const [ordersError, setOrdersError] = useState("");
  const [pollFailures, setPollFailures] = useState(0);
  const browserOnline = useSyncExternalStore(
    subscribeToOnlineStatus,
    () => navigator.onLine,
    () => true
  );
  const [actionError, setActionError] = useState("");
  const [savingId, setSavingId] = useState<string | null>(null);
  const [openingBilling, setOpeningBilling] = useState(false);
  const [refreshVersion, setRefreshVersion] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const [highlighted, setHighlighted] = useState<Set<string>>(new Set());
  const [orderFilter, setOrderFilter] = useState<OrderFilter>("all");
  const [orderSearch, setOrderSearch] = useState("");
  const [paidFilter, setPaidFilter] = useState<PaidFilter>("all");
  const [acceptingOrders, setAcceptingOrders] = useState(true);
  const [togglingAccepting, setTogglingAccepting] = useState(false);
  const [busyMode, setBusyMode] = useState(false);
  const [togglingBusy, setTogglingBusy] = useState(false);
  const [nowTick, setNowTick] = useState(() => Date.now());
  const [prepMinutes, setPrepMinutes] = useState(15);
  const [cancelTarget, setCancelTarget] = useState<Order | null>(null);
  const [view, setView] = useState<"active" | "history">("active");
  const [isCafeMode, setIsCafeMode] = useState(false);
  const [receiptLogoUrl, setReceiptLogoUrl] = useState<string | null>(null);
  const [baristaMode, setBaristaMode] = useState(false);
  const [adminMessages, setAdminMessages] = useState<AdminMessage[]>([]);
  const [dismissingMessageId, setDismissingMessageId] = useState<string | null>(null);
  const [onboarding, setOnboarding] = useState<{
    menuItemsCount: number;
    totalOrders: number;
    hasLocation: boolean | null;
    googleConfirmed: boolean | null;
  } | null>(null);

  const welcomeRequestedRef = useRef(false);
  const knownIdsRef = useRef<Set<string> | null>(null);
  const bellRef = useRef<OrderBell | null>(null);
  const [printingOrder, setPrintingOrder] = useState<Order | null>(null);
  const printingRef = useRef<Order | null>(null);
  const printQueueRef = useRef<Order[]>([]);

  useEffect(() => {
    printingRef.current = printingOrder;
  }, [printingOrder]);

  useEffect(() => {
    if (!printingOrder) return;
    // Render the hidden receipt first, then print on the next frame so the
    // browser has painted it. A same-page print (no popup, no iframe) is the
    // only approach that works reliably across iOS Safari and Android Chrome.
    const frame = window.requestAnimationFrame(() => {
      window.print();
    });
    const handleAfterPrint = () => setPrintingOrder(printQueueRef.current.shift() ?? null);
    window.addEventListener("afterprint", handleAfterPrint);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("afterprint", handleAfterPrint);
    };
  }, [printingOrder]);

  async function enableSound() {
    try {
      const bell = bellRef.current ?? new OrderBell();
      bellRef.current = bell;
      await bell.enable();
      bell.ring();
      setSoundOn(true);
    } catch (error) {
      console.error(error);
      setActionError("Ton konnte nicht aktiviert werden.");
    }
  }

  useEffect(() => {
    function handleVisibility() {
      if (document.visibilityState === "visible") {
        void bellRef.current?.resume();
      }
    }
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      bellRef.current?.dispose();
      bellRef.current = null;
    };
  }, []);

  const pendingOrders = orders.filter((order) => order.status === "new");
  const hasPending = pendingOrders.length > 0;
  const oldestPendingMinutes = pendingOrders.reduce(
    (max, order) =>
      Math.max(
        max,
        Math.floor((nowTick - new Date(order.created_at).getTime()) / 60000)
      ),
    0
  );

  const restaurantId = restaurant?.id;
  const newReservations = useNewReservations(restaurantId);
  const { calls: waiterCalls, resolve: resolveWaiterCall } =
    useWaiterCalls(restaurantId);
  const connectionLost = !browserOnline || pollFailures >= 2;
  const shouldRing =
    hasPending ||
    newReservations > 0 ||
    waiterCalls.length > 0 ||
    connectionLost;

  useEffect(() => {
    if (restaurantId === undefined) return;
    let cancelled = false;

    // venue_type may not exist yet; the barista toggle then stays hidden.
    void supabase
      .from("restaurants")
      .select("venue_type")
      .eq("id", restaurantId)
      .maybeSingle()
      .then(({ data }) => {
        if (cancelled || !data?.venue_type) return;
        setIsCafeMode(data.venue_type !== "restaurant");
      });

    // logo_url may not exist yet; the receipt then prints the name only.
    void supabase
      .from("restaurants")
      .select("logo_url")
      .eq("id", restaurantId)
      .maybeSingle()
      .then(({ data }) => {
        if (cancelled) return;
        setReceiptLogoUrl(readLogoUrl(data?.logo_url));
      });

    try {
      setBaristaMode(window.localStorage.getItem("zelloo-barista-view") === "1");
    } catch {
      setBaristaMode(false);
    }

    return () => {
      cancelled = true;
    };
  }, [restaurantId]);

  useEffect(() => {
    if (!soundOn || !shouldRing) return;
    bellRef.current?.ring();
    const timer = window.setInterval(() => {
      bellRef.current?.ring();
    }, BELL_REPEAT_MS);
    return () => window.clearInterval(timer);
  }, [soundOn, shouldRing]);

  useEffect(() => {
    if (restaurantId === undefined) return;
    let cancelled = false;

    async function loadAccess() {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session?.access_token) return;

      const response = await fetch("/api/subscription/status", {
        headers: { Authorization: `Bearer ${session.access_token}` },
        cache: "no-store",
      });
      if (!response.ok) return;
      const result = (await response.json()) as Access;
      if (!cancelled) setAccess(result);
    }

    void loadAccess().catch((error) => console.error(error));

    return () => {
      cancelled = true;
    };
  }, [restaurantId, restaurant?.subscription_status]);

  useEffect(() => {
    let cancelled = false;

    async function loadRestaurant() {
      try {
        const {
          data: { user },
          error: userError,
        } = await supabase.auth.getUser();

        if (cancelled) return;

        if (userError || !user) {
          router.replace("/login");
          return;
        }

        setEmail(user.email || "");

        const { data: existing, error: readError } = await supabase
          .from("restaurants")
          .select(
            "id, name, source_url, phone, subscription_status, subscription_plan, current_period_end"
          )
          .eq("owner_id", user.id)
          .maybeSingle();

        if (readError) throw readError;
        if (cancelled) return;

        if (existing) {
          setRestaurant(existing as Restaurant);
          return;
        }

        const metadataName =
          typeof user.user_metadata?.restaurant_name === "string"
            ? user.user_metadata.restaurant_name
            : "Mein Restaurant";

        const metadataUrl =
          typeof user.user_metadata?.restaurant_url === "string"
            ? user.user_metadata.restaurant_url
            : "";

        const rawVenueType = user.user_metadata?.venue_type;
        const metadataVenueType =
          rawVenueType === "cafe" || rawVenueType === "shisha_bar"
            ? rawVenueType
            : "restaurant";

        const baseRow = {
          owner_id: user.id,
          name: metadataName,
          source_url: metadataUrl,
          email: user.email || "",
        };
        const createdColumns =
          "id, name, source_url, subscription_status, subscription_plan, current_period_end";

        const metadataCity =
          typeof user.user_metadata?.city === "string"
            ? user.user_metadata.city.trim().replace(/\s+/g, " ").slice(0, 60)
            : "";

        // Optional columns (city, venue_type) may not exist yet; fall back to fewer fields.
        const candidateRows = [
          ...(metadataCity
            ? [{ ...baseRow, venue_type: metadataVenueType, city: metadataCity }]
            : []),
          { ...baseRow, venue_type: metadataVenueType },
          baseRow,
        ];

        let created: Awaited<
          ReturnType<typeof insertRestaurant>
        >["data"] = null;
        let insertError: Awaited<
          ReturnType<typeof insertRestaurant>
        >["error"] = null;

        function insertRestaurant(row: (typeof candidateRows)[number]) {
          return supabase
            .from("restaurants")
            .insert(row)
            .select(createdColumns)
            .single();
        }

        for (const row of candidateRows) {
          const result = await insertRestaurant(row);
          created = result.data;
          insertError = result.error;
          if (!insertError) break;
        }

        if (insertError) throw insertError;

        await claimReferral(user.user_metadata?.referral_code);

        if (!cancelled) {
          setRestaurant(created as Restaurant);
        }
      } catch (error) {
        console.error(error);

        if (!cancelled) {
          setPageError(
            "Restaurant konnte nicht geladen werden. Bitte versuchen Sie es erneut."
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void loadRestaurant();

    return () => {
      cancelled = true;
    };
  }, [router]);

  useEffect(() => {
    if (restaurantId === undefined) return;

    let cancelled = false;

    async function loadAcceptingOrders() {
      let { data, error } = await supabase
        .from("restaurants")
        .select("accepting_orders, busy")
        .eq("id", restaurantId)
        .maybeSingle();

      // The busy column may not exist yet; fall back to accepting_orders only.
      if (error) {
        const fallback = await supabase
          .from("restaurants")
          .select("accepting_orders")
          .eq("id", restaurantId)
          .maybeSingle();
        data = fallback.data ? { ...fallback.data, busy: false } : null;
        error = fallback.error;
      }

      // The column may not exist yet; keep the default (open) in that case.
      if (cancelled || error || !data) return;
      setAcceptingOrders(data.accepting_orders !== false);
      setBusyMode(data.busy === true);
    }

    void loadAcceptingOrders();

    return () => {
      cancelled = true;
    };
  }, [restaurantId]);

  useEffect(() => {
    const timer = window.setInterval(() => setNowTick(Date.now()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (restaurantId === undefined) return;

    let cancelled = false;

    async function loadAdminMessages() {
      try {
        const { data } = await supabase.auth.getSession();
        const token = data.session?.access_token;
        if (!token) return;

        const response = await fetch("/api/restaurant-messages", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const body = await response.json();
        if (!cancelled && response.ok) {
          setAdminMessages(body.messages || []);
        }
      } catch (error) {
        console.error(error);
      }
    }

    void loadAdminMessages();

    return () => {
      cancelled = true;
    };
  }, [restaurantId]);

  useEffect(() => {
    if (restaurantId === undefined) return;

    let cancelled = false;

    async function loadOnboardingStatus() {
      try {
        const [menuItemsResult, ordersResult, cityResult, confirmResult] =
          await Promise.all([
          supabase
            .from("menu_items")
            .select("id", { count: "exact", head: true })
            .eq("restaurant_id", restaurantId)
            .eq("is_confirmed", true),
          supabase
            .from("orders")
            .select("id", { count: "exact", head: true })
            .eq("restaurant_id", restaurantId)
            .neq("customer_name", TEST_ORDER_NAME),
          supabase
            .from("restaurants")
            .select("city, address")
            .eq("id", restaurantId)
            .maybeSingle(),
          supabase
            .from("restaurants")
            .select("google_listing_confirmed_at")
            .eq("id", restaurantId)
            .maybeSingle(),
        ]);

        if (cancelled) return;

        // A missing google_listing_confirmed_at column must not nag the owner.
        const googleConfirmed =
          confirmResult.error || !confirmResult.data
            ? null
            : Boolean(confirmResult.data.google_listing_confirmed_at);

        // If the city / address columns are missing or unreadable, don't nag the owner.
        const hasLocation =
          cityResult.error || !cityResult.data
            ? null
            : Boolean(String(cityResult.data.city ?? "").trim()) &&
              Boolean(String(cityResult.data.address ?? "").trim());

        setOnboarding({
          menuItemsCount: menuItemsResult.count ?? 0,
          totalOrders: ordersResult.count ?? 0,
          hasLocation,
          googleConfirmed,
        });
      } catch (error) {
        console.error(error);
      }
    }

    void loadOnboardingStatus();

    return () => {
      cancelled = true;
    };
  }, [restaurantId, refreshVersion]);

  async function removeTestOrder() {
    const { data } = await supabase.auth.getSession();
    const token = data.session?.access_token;
    if (!token) return;
    await fetch("/api/orders/test", {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    setRefreshVersion((current) => current + 1);
  }

  useEffect(() => {
    if (restaurantId === undefined || welcomeRequestedRef.current) return;
    welcomeRequestedRef.current = true;

    async function requestWelcomeEmail() {
      try {
        const { data } = await supabase.auth.getSession();
        const token = data.session?.access_token;
        if (!token) return;

        await fetch("/api/welcome-email", {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
        });
      } catch (error) {
        console.error(error);
      }
    }

    void requestWelcomeEmail();
  }, [restaurantId]);

  async function dismissAdminMessage(messageId: string) {
    setDismissingMessageId(messageId);

    try {
      const { data } = await supabase.auth.getSession();
      const token = data.session?.access_token;

      const response = await fetch("/api/restaurant-messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ messageId }),
      });

      if (response.ok) {
        setAdminMessages((current) =>
          current.filter((item) => item.id !== messageId)
        );
      }
    } catch (error) {
      console.error(error);
    } finally {
      setDismissingMessageId(null);
    }
  }

  useEffect(() => {
    if (restaurantId === undefined) return;

    let cancelled = false;
    let inFlight = false;

    async function loadOrders() {
      if (inFlight || cancelled) return;
      inFlight = true;
      setOrdersLoading(true);

      try {
        const fetchOrders = (withPaid: boolean, withPickup = false, withExtras = false) =>
          supabase
            .from("orders")
            .select(orderColumns(withPaid, withPickup, withExtras))
            .eq("restaurant_id", restaurantId)
            .order("created_at", { ascending: false })
            .limit(50);

        const [statsResult, firstOrdersResult] = await Promise.all([
          supabase
            .rpc("get_dashboard_stats", {
              p_restaurant_id: restaurantId,
            })
            .single(),
          fetchOrders(true, true, true),
        ]);

        // paid_at / pickup_at / tip_cents / cancel_reason columns may not exist yet; step back one at a time.
        let ordersResult = firstOrdersResult;
        if (ordersResult.error) ordersResult = await fetchOrders(true, true);
        if (ordersResult.error) ordersResult = await fetchOrders(true);
        if (ordersResult.error) ordersResult = await fetchOrders(false);

        if (statsResult.error) throw statsResult.error;
        if (ordersResult.error) throw ordersResult.error;
        if (cancelled) return;

        const fetched = (ordersResult.data || []) as unknown as Order[];
        const known = knownIdsRef.current;

        if (known) {
          const arrivedOrders = fetched.filter(
            (order) => order.status === "new" && !known.has(order.id)
          );
          const arrived = arrivedOrders.map((order) => order.id);

          if (arrivedOrders.length > 0 && isAutoPrintEnabled()) {
            const oldestFirst = [...arrivedOrders].reverse();
            if (printingRef.current) {
              printQueueRef.current.push(...oldestFirst);
            } else {
              const [first, ...rest] = oldestFirst;
              printingRef.current = first;
              printQueueRef.current.push(...rest);
              setPrintingOrder(first);
            }
          }

          if (arrived.length > 0) {
            setHighlighted((current) => new Set([...current, ...arrived]));
            window.setTimeout(() => {
              setHighlighted((current) => {
                const next = new Set(current);
                arrived.forEach((id) => next.delete(id));
                return next;
              });
            }, HIGHLIGHT_MS);
          }
        }

        knownIdsRef.current = new Set([
          ...(known ?? []),
          ...fetched.map((order) => order.id),
        ]);

        setStats(statsResult.data as DashboardStats);
        setOrders(fetched);
        setOrdersLoaded(true);
        setOrdersError("");
        setPollFailures(0);
      } catch (error) {
        console.error(error);

        if (!cancelled) {
          setPollFailures((count) => count + 1);
          setOrdersError(
            "Bestellungen konnten nicht aktualisiert werden. Angezeigte Daten können veraltet sein."
          );
        }
      } finally {
        inFlight = false;

        if (!cancelled) setOrdersLoading(false);
      }
    }

    void loadOrders();

    const timer = window.setInterval(() => {
      void loadOrders();
    }, POLL_INTERVAL_MS);

    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [restaurantId, refreshVersion]);

  async function toggleAcceptingOrders() {
    if (restaurantId === undefined || togglingAccepting) return;

    const next = !acceptingOrders;
    setTogglingAccepting(true);
    setActionError("");

    try {
      const { error } = await supabase
        .from("restaurants")
        .update({ accepting_orders: next })
        .eq("id", restaurantId);

      if (error) throw error;
      setAcceptingOrders(next);
    } catch (error) {
      console.error(error);
      setActionError(
        "Bestellannahme konnte nicht geändert werden. Bitte versuchen Sie es erneut."
      );
    } finally {
      setTogglingAccepting(false);
    }
  }

  async function toggleBusyMode() {
    if (restaurantId === undefined || togglingBusy) return;

    const next = !busyMode;
    setTogglingBusy(true);
    setActionError("");

    try {
      const { error } = await supabase
        .from("restaurants")
        .update({ busy: next })
        .eq("id", restaurantId);

      if (error) throw error;
      setBusyMode(next);
    } catch (error) {
      console.error(error);
      setActionError(
        "Der Status „Viel los“ konnte nicht geändert werden. Bitte versuchen Sie es erneut."
      );
    } finally {
      setTogglingBusy(false);
    }
  }

  function toggleBaristaMode(on: boolean) {
    setBaristaMode(on);
    try {
      window.localStorage.setItem("zelloo-barista-view", on ? "1" : "0");
    } catch {
      // The preference is only a convenience; ignore storage failures.
    }
  }

  function waitingMinutes(createdAt: string) {
    const minutes = Math.floor((nowTick - new Date(createdAt).getTime()) / 60000);
    return Math.max(minutes, 0);
  }

  async function changeStatus(
    order: Order,
    nextStatus: OrderStatus,
    prep?: number,
    cancelReason?: CancelReason
  ) {
    if (
      restaurantId === undefined ||
      savingId ||
      nextStatus === order.status
    ) {
      return;
    }

    setSavingId(order.id);
    setActionError("");

    try {
      const runUpdate = (values: Record<string, unknown>) =>
        supabase
          .from("orders")
          .update(values)
          .eq("id", order.id)
          .eq("restaurant_id", restaurantId)
          .eq("status", order.status)
          .select("id, status")
          .single();

      let { error } = await runUpdate({
        status: nextStatus,
        ...(prep ? { prep_minutes: prep } : {}),
        ...(cancelReason ? { cancel_reason: cancelReason } : {}),
      });

      // prep_minutes / cancel_reason columns may not exist yet; still save the status.
      if (error && (prep || cancelReason)) {
        ({ error } = await runUpdate({ status: nextStatus }));
      }

      if (error) throw error;

      setOrders((current) =>
        current.map((item) =>
          item.id === order.id
            ? {
                ...item,
                status: nextStatus,
                ...(cancelReason ? { cancel_reason: cancelReason } : {}),
              }
            : item
        )
      );

      if (nextStatus === "ready") {
        void notifyCustomerReady(order.id);
      }

      setRefreshVersion((current) => current + 1);
    } catch (error) {
      console.error(error);

      setActionError(
        "Status konnte nicht gespeichert werden. Bitte aktualisieren Sie die Bestellungen und versuchen Sie es erneut."
      );
    } finally {
      setSavingId(null);
    }
  }

  async function setPaid(order: Order, paid: boolean) {
    if (restaurantId === undefined || savingId) return;

    setSavingId(order.id);
    setActionError("");

    const paidAt = paid ? new Date().toISOString() : null;

    try {
      const { error } = await supabase
        .from("orders")
        .update({ paid_at: paidAt })
        .eq("id", order.id)
        .eq("restaurant_id", restaurantId);

      if (error) throw error;

      setOrders((current) =>
        current.map((item) =>
          item.id === order.id ? { ...item, paid_at: paidAt } : item
        )
      );
    } catch (error) {
      console.error(error);
      setActionError(
        "Zahlung konnte nicht gespeichert werden. Bitte versuchen Sie es erneut."
      );
    } finally {
      setSavingId(null);
    }
  }

  async function notifyCustomerReady(orderId: string) {
    try {
      const { data } = await supabase.auth.getSession();
      const token = data.session?.access_token;
      if (!token) return;

      await fetch(`/api/orders/${encodeURIComponent(orderId)}/notify-ready`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
    } catch (error) {
      console.error(error);
    }
  }

  async function handleLogout() {
    setActionError("");

    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;

      router.replace("/login");
    } catch (error) {
      console.error(error);
      setActionError("Abmelden fehlgeschlagen. Bitte erneut versuchen.");
    }
  }

  async function handleManageBilling() {
    setActionError("");
    setOpeningBilling(true);

    try {
      const { data } = await supabase.auth.getSession();
      const token = data.session?.access_token;

      const response = await fetch("/api/stripe/portal", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ returnUrl: window.location.href }),
      });

      const body = await response.json();
      if (!response.ok || !body.url) {
        throw new Error(body?.error || "Konnte nicht geöffnet werden.");
      }

      window.location.href = body.url;
    } catch (error) {
      console.error(error);
      setActionError("Abonnement konnte nicht geöffnet werden.");
    } finally {
      setOpeningBilling(false);
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center">
        <p className="text-gray-400">Wird geladen...</p>
      </main>
    );
  }

  if (pageError || !restaurant) {
    return (
      <main className="min-h-screen bg-[#f8f9fb] p-5 flex items-center justify-center">
        <div className="bg-white border rounded-2xl p-6 max-w-md">
          <p role="alert" className="text-red-700">
            {pageError || "Kein Restaurant gefunden."}
          </p>

          <button
            onClick={() => window.location.reload()}
            className="mt-4 bg-black text-white rounded-xl px-4 py-3 font-bold"
          >
            Erneut versuchen
          </button>
        </div>
      </main>
    );
  }

  const restaurantUrl = safeRestaurantUrl(restaurant.source_url);
  const restaurantName = restaurant.name;

  function printOrder(order: Order) {
    // Render the receipt into a hidden section of this same page and print
    // the page itself (print CSS shows only the receipt). iframes and
    // window.open popups are unreliable on iOS Safari and get blocked on
    // Android Chrome, so an in-page print is the only approach that works
    // consistently on mobile.
    setPrintingOrder(order);
  }

  const revenueToday = stats ? formatMoney(stats.revenue_today_cents) : "—";
  const revenueTodayShort = stats
    ? new Intl.NumberFormat("de-CH", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(Number(stats.revenue_today_cents) / 100)
    : "—";

  const cards: {
    label: string;
    mobileLabel?: string;
    value: string;
    mobileValue?: string;
  }[] = [
    {
      label: "Neue Bestellungen",
      value: stats ? String(stats.new_orders) : "—",
    },
    {
      label: "Bestellungen heute",
      value: stats ? String(stats.orders_today) : "—",
    },
    {
      label: "Umsatz heute",
      mobileLabel: "Umsatz (CHF)",
      value: revenueToday,
      mobileValue: revenueTodayShort,
    },
  ];

  const isOpenStatus = (status: OrderStatus) =>
    status !== "completed" && status !== "cancelled";

  // Orders already arrive newest-first; a stable sort by status group keeps
  // that order inside each group and shows the work in the order it needs
  // doing: new, then in preparation, then ready, then finished.
  const statusRank: Record<OrderStatus, number> = {
    new: 0,
    accepted: 1,
    preparing: 1,
    ready: 2,
    completed: 3,
    cancelled: 3,
  };
  const sortedOrders = [...orders].sort(
    (a, b) => statusRank[a.status] - statusRank[b.status]
  );

  const matchesFilter = (order: Order, filter: OrderFilter) => {
    if (filter === "table") return Boolean(order.table_number);
    if (filter === "pickup") {
      return !order.table_number && order.order_type === "pickup";
    }
    if (filter === "delivery") {
      return !order.table_number && order.order_type === "delivery";
    }
    return true;
  };

  const openOrders = sortedOrders.filter((order) =>
    isOpenStatus(order.status)
  );
  const historyOrders = sortedOrders.filter(
    (order) => !isOpenStatus(order.status)
  );

  const searchTerm = orderSearch.trim().toLowerCase().replace(/^#/, "");
  const matchesSearch = (order: Order) => {
    if (!searchTerm) return true;
    return [
      order.order_number !== null ? String(order.order_number) : "",
      order.customer_name,
      order.table_number ? `tisch ${order.table_number}` : "",
      order.customer_phone ?? "",
    ].some((value) => value.toLowerCase().includes(searchTerm));
  };

  const visibleOrders = (view === "active" ? openOrders : historyOrders).filter(
    (order) =>
      matchesFilter(order, orderFilter) &&
      matchesSearch(order) &&
      (paidFilter === "all" ||
        (paidFilter === "paid" ? Boolean(order.paid_at) : !order.paid_at))
  );

  const baristaActive = isCafeMode && baristaMode && view === "active";

  if (access && !access.allowed) {
    return (
      <>
        <DashboardShell restaurantName={restaurantName} />
        <main className="min-h-screen bg-[#f8f9fb] text-black p-5 pb-24 md:pb-5 md:pl-[17rem]">
          <div className="max-w-xl mx-auto mt-10 bg-white border rounded-2xl p-6 text-center">
            <h1 className="text-2xl font-black text-balance">
              Ihre Testphase ist beendet
            </h1>
            <p className="text-gray-600 mt-3 leading-relaxed">
              Ihre 15 Tage gratis sind abgelaufen. Damit Ihre Gäste wieder
              online bestellen können und Sie neue Bestellungen erhalten,
              wählen Sie bitte ein Abonnement. Ihre Speisekarte und Ihre Daten
              bleiben erhalten.
            </p>
            <Link
              href="/pricing"
              className="inline-block w-full min-h-12 rounded-xl bg-orange-500 text-black font-bold px-4 py-3 mt-6 hover:bg-orange-400 transition-colors"
            >
              Jetzt abonnieren
            </Link>
            <p className="text-sm text-gray-500 mt-4">
              Fragen? Schreiben Sie uns an info@zelloo.ch
            </p>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
    <DashboardShell restaurantName={restaurantName} />
    <main className="min-h-screen bg-[#f8f9fb] text-black p-5 pb-24 md:pb-5 md:pl-[17rem] print:hidden print:md:pl-0">
      <div className="sticky top-0 z-50 -mx-5 -mt-5 mb-5 empty:hidden">
      <ConnectionBanner
        lost={connectionLost}
        soundOn={soundOn}
        onRetry={() => window.location.reload()}
      />
      <WaiterCallBanner
        calls={waiterCalls}
        now={nowTick}
        onResolve={(callId) => void resolveWaiterCall(callId)}
      />
      {hasPending && (
        <div
          role="alert"
          aria-live="assertive"
          className={`text-white px-5 py-4 shadow-lg ${
            oldestPendingMinutes >= STUCK_ORDER_MINUTES ? "bg-red-800" : "bg-red-600"
          }`}
        >
          <div className="max-w-5xl mx-auto flex flex-col gap-3">
            <div>
              <p className="text-xl font-black animate-pulse">
                {pendingOrders.length === 1
                  ? "Neue Bestellung!"
                  : `${pendingOrders.length} neue Bestellungen!`}
              </p>
              {oldestPendingMinutes >= STUCK_ORDER_MINUTES && (
                <p className="text-sm font-black">
                  Achtung: Seit {oldestPendingMinutes} Min. unbeantwortet!
                </p>
              )}
              <p className="text-sm font-semibold">
                {pendingOrders[pendingOrders.length - 1].table_number
                  ? `Tisch ${pendingOrders[pendingOrders.length - 1].table_number}`
                  : pendingOrders[pendingOrders.length - 1].customer_name}
                {" · "}
                {formatMoney(pendingOrders[pendingOrders.length - 1].total_cents)}
                {!soundOn && " · Ton ist aus"}
              </p>
            </div>
            <div
              role="radiogroup"
              aria-label="Zubereitungszeit"
              className="flex items-center gap-2"
            >
              <span className="text-xs font-bold shrink-0">Fertig in</span>
              {PREP_MINUTE_OPTIONS.map((minutes) => (
                <button
                  key={minutes}
                  type="button"
                  role="radio"
                  aria-checked={prepMinutes === minutes}
                  onClick={() => setPrepMinutes(minutes)}
                  className={`flex-1 min-h-11 rounded-lg text-sm font-black ${
                    prepMinutes === minutes
                      ? "bg-white text-red-700"
                      : "bg-red-700 text-white border border-white/40"
                  }`}
                >
                  {minutes} Min
                </button>
              ))}
            </div>
            <button
              type="button"
              disabled={savingId !== null}
              onClick={() =>
                void changeStatus(
                  pendingOrders[pendingOrders.length - 1],
                  "accepted",
                  prepMinutes
                )
              }
              className="w-full min-h-12 rounded-xl bg-white text-red-700 font-black text-lg px-4 py-3 disabled:opacity-60"
            >
              {savingId !== null ? "Wird gespeichert..." : "Annehmen"}
            </button>
          </div>
        </div>
      )}
      </div>

      {cancelTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cancel-dialog-title"
          className="fixed inset-0 z-[60] flex items-end justify-center bg-black/50 p-3 sm:items-center"
          onClick={() => setCancelTarget(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <h2 id="cancel-dialog-title" className="text-lg font-black">
              {cancelTarget.status === "new"
                ? "Bestellung ablehnen?"
                : "Bestellung stornieren?"}
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Wählen Sie einen Grund. Der Kunde sieht ihn in seiner Bestellung.
            </p>
            <div className="mt-4 flex flex-col gap-2">
              {CANCEL_REASONS.map((reason) => (
                <button
                  key={reason}
                  type="button"
                  disabled={savingId !== null}
                  onClick={() => {
                    const target = cancelTarget;
                    setCancelTarget(null);
                    void changeStatus(target, "cancelled", undefined, reason);
                  }}
                  className="min-h-12 rounded-xl border border-gray-300 bg-white px-4 text-left text-base font-bold active:bg-gray-100 disabled:opacity-60"
                >
                  {CANCEL_REASON_LABELS_DE[reason]}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setCancelTarget(null)}
              className="mt-3 w-full min-h-12 rounded-xl bg-gray-100 text-base font-bold"
            >
              Zurück
            </button>
          </div>
        </div>
      )}

      <div className="max-w-5xl mx-auto">
        <NewReservationsBanner count={newReservations} />

        {access && (access.kind === "trial" || access.kind === "grace") && (
          <div
            role="status"
            className={`mb-6 rounded-xl border px-4 py-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between ${
              access.kind === "grace"
                ? "bg-red-50 border-red-200"
                : "bg-orange-50 border-orange-200"
            }`}
          >
            <p className="text-sm font-semibold text-gray-900">
              {access.kind === "grace"
                ? `Ihre Testphase ist abgelaufen. Noch ${access.daysLeft} ${
                    access.daysLeft === 1 ? "Tag" : "Tage"
                  } Kulanzfrist, danach können keine Bestellungen mehr eingehen.`
                : `Gratis-Testphase: noch ${access.daysLeft} ${
                    access.daysLeft === 1 ? "Tag" : "Tage"
                  }. Keine Kreditkarte nötig.`}
            </p>
            <Link
              href="/pricing"
              className="shrink-0 text-center min-h-11 flex items-center justify-center rounded-lg bg-orange-500 text-black font-bold px-4 text-sm"
            >
              Jetzt abonnieren
            </Link>
          </div>
        )}

        {access?.pastDue && (
          <div
            role="alert"
            className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
          >
            <p className="text-sm font-semibold text-gray-900">
              Die letzte Zahlung ist fehlgeschlagen. Bitte aktualisieren Sie
              Ihre Zahlungsmethode, damit Ihr Konto aktiv bleibt.
            </p>
            <button
              type="button"
              onClick={() => void handleManageBilling()}
              disabled={openingBilling}
              className="shrink-0 min-h-11 rounded-lg bg-red-600 text-white font-bold px-4 text-sm disabled:opacity-60"
            >
              {openingBilling ? "Wird geöffnet..." : "Zahlung aktualisieren"}
            </button>
          </div>
        )}

        {adminMessages.length > 0 && (
          <div className="mb-6 flex flex-col gap-3">
            {adminMessages.map((item) => (
              <div
                key={item.id}
                role="status"
                className="bg-orange-50 border border-orange-200 rounded-xl px-4 py-3 flex items-start justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-xs font-bold text-orange-600">
                    Nachricht von Zelloo
                  </p>
                  <p className="text-sm text-gray-800 mt-0.5 break-words">
                    {item.message}
                  </p>
                </div>

                <button
                  type="button"
                  disabled={dismissingMessageId === item.id}
                  onClick={() => void dismissAdminMessage(item.id)}
                  className="shrink-0 text-xs font-semibold text-orange-600 underline disabled:opacity-60"
                >
                  {dismissingMessageId === item.id ? "..." : "Verstanden"}
                </button>
              </div>
            ))}
          </div>
        )}

        {onboarding && restaurantId !== undefined && (
          <StartGuide
            restaurantId={restaurantId}
            menuItemsCount={onboarding.menuItemsCount}
            realOrdersCount={onboarding.totalOrders}
            onTestOrderSent={() => setRefreshVersion((current) => current + 1)}
          />
        )}

        {onboarding &&
          (onboarding.menuItemsCount === 0 ||
            onboarding.totalOrders === 0 ||
            onboarding.hasLocation === false ||
            onboarding.googleConfirmed === false) && (
            <div className="mb-6 bg-white border rounded-2xl p-4">
              <div className="mb-3">
                <p className="text-sm font-black">Erste Schritte</p>
                <p className="text-xs text-gray-500 mt-0.5">
                  So werden Sie gefunden und die ersten Bestellungen kommen an.
                </p>
              </div>

              <ul className="flex flex-col gap-2">
                {[
                  {
                    done: onboarding.menuItemsCount > 0,
                    label: "Menü hinzufügen",
                    href: "/menu",
                    cta: "Zur Speisekarte",
                  },
                  {
                    done: true,
                    label: "Tisch-QR-Codes einrichten",
                    href: "/dashboard/tables",
                    cta: "QR-Codes ansehen",
                    optional: true,
                  },
                  ...(onboarding.hasLocation === null
                    ? []
                    : [
                        {
                          done: onboarding.hasLocation,
                          label: "Ort und Adresse eintragen (für Google)",
                          href: "/dashboard/settings#google",
                          cta: "Eintragen",
                        },
                      ]),
                  ...(onboarding.googleConfirmed === null
                    ? []
                    : [
                        {
                          done: onboarding.googleConfirmed,
                          label: "Bestell-Link bei Google eintragen",
                          href: "/dashboard/settings#google",
                          cta: "Anleitung",
                        },
                      ]),
                  {
                    done: onboarding.totalOrders > 0,
                    label: "Erste Bestellung erhalten",
                  },
                ].map((step) => (
                  <li
                    key={step.label}
                    className="flex items-center justify-between gap-3 rounded-xl border border-gray-100 bg-gray-50 px-3 py-2.5"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`shrink-0 h-5 w-5 rounded-full flex items-center justify-center text-[11px] font-bold ${
                          step.done
                            ? "bg-green-600 text-white"
                            : "bg-gray-200 text-gray-500"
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
          )}

        <div className="flex justify-between items-start gap-4 mb-4 md:mb-6">
          <div className="min-w-0">
            <div className="hidden md:block">
              <Logo size="sm" className="text-orange-500" />
            </div>

            <h1 className="text-xl md:text-2xl font-black md:mt-1 break-words">
              {restaurant.name}
            </h1>

            <p className="hidden md:block text-gray-500 mt-1 break-all text-sm">
              {email}
            </p>
          </div>

          <div className="hidden md:flex gap-2">
            <Link
              href="/dashboard/settings"
              className="border border-gray-300 bg-white rounded-xl px-4 py-2 text-sm font-semibold"
            >
              Einstellungen
            </Link>

            <button
              onClick={handleLogout}
              className="border border-gray-300 bg-white rounded-xl px-4 py-2 text-sm font-semibold"
            >
              Abmelden
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-2 md:gap-3 mb-4 md:mb-6">
          <button
            type="button"
            role="switch"
            aria-checked={acceptingOrders}
            disabled={togglingAccepting}
            onClick={() => void toggleAcceptingOrders()}
            className={`w-full md:w-auto flex items-center justify-between gap-4 min-h-12 rounded-xl border px-4 py-2 text-sm font-bold disabled:opacity-60 ${
              acceptingOrders
                ? "bg-green-50 border-green-300 text-green-900"
                : "bg-amber-50 border-amber-400 text-amber-900"
            }`}
          >
            <span>
              Bestellannahme:{" "}
              <span className="font-black">
                {acceptingOrders ? "Offen" : "Pausiert"}
              </span>
            </span>
            <span
              aria-hidden="true"
              className={`relative inline-block h-6 w-11 rounded-full ${
                acceptingOrders ? "bg-green-600" : "bg-gray-400"
              }`}
            >
              <span
                className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${
                  acceptingOrders ? "left-[1.4rem]" : "left-0.5"
                }`}
              />
            </span>
          </button>

          <button
            type="button"
            role="switch"
            aria-checked={busyMode}
            disabled={togglingBusy || !acceptingOrders}
            onClick={() => void toggleBusyMode()}
            className={`w-full md:w-auto flex items-center justify-between gap-4 min-h-12 rounded-xl border px-4 py-2 text-sm font-bold disabled:opacity-50 ${
              busyMode
                ? "bg-orange-50 border-orange-400 text-orange-900"
                : "bg-white border-gray-300 text-gray-800"
            }`}
          >
            <span>
              Viel los:{" "}
              <span className="font-black">{busyMode ? "Ja" : "Nein"}</span>
            </span>
            <span
              aria-hidden="true"
              className={`relative inline-block h-6 w-11 rounded-full ${
                busyMode ? "bg-orange-500" : "bg-gray-400"
              }`}
            >
              <span
                className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${
                  busyMode ? "left-[1.4rem]" : "left-0.5"
                }`}
              />
            </span>
          </button>
        </div>

        {(ordersError || actionError) && (
          <div
            role="alert"
            className="bg-red-50 border border-red-200 text-red-800 rounded-xl p-4 mb-6"
          >
            {ordersError && <p>{ordersError}</p>}
            {actionError && <p>{actionError}</p>}
          </div>
        )}

        <div className="grid grid-cols-3 gap-2 md:gap-4 mb-4 md:mb-5">
          {cards.map((card) => (
            <div
              key={card.label}
              className="bg-white border rounded-xl md:rounded-2xl p-2.5 md:p-6"
            >
              <p className="text-[11px] leading-tight md:text-base text-gray-500">
                <span className="md:hidden">
                  {card.mobileLabel ?? card.label}
                </span>
                <span className="hidden md:inline">{card.label}</span>
              </p>
              <p className="font-black mt-1 md:mt-2 text-xl md:text-4xl break-words">
                <span className="md:hidden">
                  {card.mobileValue ?? card.value}
                </span>
                <span className="hidden md:inline">{card.value}</span>
              </p>
            </div>
          ))}
        </div>

        <section className="bg-white border rounded-2xl p-3 md:p-6 mb-6 w-full">
          <div className="flex justify-between items-center gap-3 mb-3">
            <h2 className="text-lg font-black">Bestellungen</h2>

            <button
              disabled={ordersLoading || savingId !== null}
              onClick={() => setRefreshVersion((current) => current + 1)}
              className="border rounded-xl px-3 py-2 text-sm font-semibold disabled:opacity-50"
            >
              {ordersLoading ? "Wird geladen..." : "Aktualisieren"}
            </button>
          </div>

          <p className="hidden md:block text-sm text-gray-500 mb-4">
            Letzte 50 Bestellungen · Aktualisierung alle 10 Sekunden
          </p>

          {soundOn ? (
            <div className="flex items-center gap-2 min-h-11 rounded-xl bg-green-50 border border-green-200 px-3 mb-3">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5 shrink-0 text-green-800"
                aria-hidden="true"
              >
                <path
                  d="M4 10v4h3l5 4V6L7 10H4Zm12.5 2a3.5 3.5 0 0 0-2-3.15v6.3a3.5 3.5 0 0 0 2-3.15Zm-2-6.7v1.9a6 6 0 0 1 0 9.6v1.9a8 8 0 0 0 0-13.4Z"
                  fill="currentColor"
                />
              </svg>
              <p className="text-sm font-bold text-green-800">Ton aktiv</p>
              <p className="hidden md:block text-xs text-green-800/80">
                Klingelt bis zur Annahme
              </p>
              <button
                type="button"
                onClick={() => bellRef.current?.ring()}
                className="ml-auto min-h-9 rounded-lg border border-green-300 bg-white px-3 text-xs font-bold text-green-800 active:bg-green-100"
              >
                Testen
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => void enableSound()}
              className="w-full min-h-11 rounded-xl px-4 py-2.5 font-bold mb-3 bg-orange-500 text-black"
            >
              Ton aktivieren
            </button>
          )}

          <div
            role="tablist"
            aria-label="Ansicht"
            className="grid grid-cols-2 gap-1 rounded-xl bg-gray-100 p-1 mb-3"
          >
            {(
              [
                ["active", "Aktiv"],
                ["history", "Verlauf"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                role="tab"
                aria-selected={view === value}
                onClick={() => setView(value)}
                className={`min-h-10 rounded-lg text-sm font-bold flex items-center justify-center gap-2 ${
                  view === value
                    ? "bg-white text-black shadow-sm"
                    : "text-gray-500"
                }`}
              >
                {label}
                {value === "active" && (
                  <span
                    className={`inline-flex min-w-5 h-5 items-center justify-center rounded-full px-1.5 text-xs font-black text-white ${
                      openOrders.length > 0 ? "bg-orange-500" : "bg-gray-300"
                    }`}
                  >
                    {openOrders.length}
                  </span>
                )}
              </button>
            ))}
          </div>

          {isCafeMode && view === "active" && (
            <button
              type="button"
              aria-pressed={baristaMode}
              onClick={() => toggleBaristaMode(!baristaMode)}
              className={`w-full min-h-11 rounded-xl border-2 px-4 mb-3 text-sm font-bold ${
                baristaMode
                  ? "bg-black text-white border-black"
                  : "bg-white text-black border-gray-300"
              }`}
            >
              {baristaMode
                ? "Barista-Ansicht an – zur Liste wechseln"
                : "Barista-Ansicht einschalten"}
            </button>
          )}

          {baristaActive ? (
            <BaristaView
              orders={openOrders}
              highlighted={highlighted}
              savingId={savingId}
              prepMinutes={prepMinutes}
              waitingMinutes={waitingMinutes}
              onChangeStatus={changeStatus}
            />
          ) : (
          <>
          <input
            type="search"
            inputMode="search"
            value={orderSearch}
            onChange={(event) => setOrderSearch(event.target.value)}
            placeholder="Suche: Nummer, Name oder Tisch"
            aria-label="Bestellungen durchsuchen"
            className="w-full min-h-11 rounded-lg border border-gray-300 bg-white px-3 text-base mb-3"
          />
          <div
            role="group"
            aria-label="Nach Zahlung filtern"
            className="flex gap-1.5 mb-3"
          >
            {paidFilterOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                aria-pressed={paidFilter === option.value}
                onClick={() => setPaidFilter(option.value)}
                className={`min-h-9 rounded-full px-3 text-xs font-bold ${
                  paidFilter === option.value
                    ? "bg-green-700 text-white"
                    : "bg-white border border-gray-300 text-gray-700"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
          <div className="relative mb-3">
            <div
              role="tablist"
              aria-label="Bestellungen filtern"
              className="flex gap-1.5 overflow-x-auto pr-6"
            >
              {(isCafeMode
                ? filterOptions.filter((option) => option.value !== "delivery")
                : filterOptions
              ).map((option) => {
                const active = orderFilter === option.value;
                const count = openOrders.filter((order) =>
                  matchesFilter(order, option.value)
                ).length;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setOrderFilter(option.value)}
                    className={`shrink-0 min-h-9 rounded-full pl-2.5 py-1 text-xs font-bold flex items-center gap-1 ${
                      view === "active" ? "pr-1.5" : "pr-2.5"
                    } ${
                      active
                        ? "bg-black text-white"
                        : "bg-white border border-gray-300 text-gray-700"
                    }`}
                  >
                    {option.label}
                    {view === "active" && (
                      <span
                        className={`inline-flex min-w-5 h-5 items-center justify-center rounded-full px-1.5 text-xs font-black text-white ${
                          count > 0 ? "bg-orange-500" : "bg-gray-300"
                        }`}
                      >
                        {count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-white to-transparent md:hidden"
            />
          </div>

          {soundOn && (
            <p className="hidden md:block text-xs text-gray-500 mb-3">
              Bildschirm bleibt an. Lautstärke am Gerät auf Maximum stellen.
            </p>
          )}

          {!ordersLoaded && !ordersError && (
            <p className="text-gray-500">Bestellungen werden geladen...</p>
          )}

          {ordersLoaded && orders.length === 0 && (
            <div className="border border-dashed rounded-xl p-6 text-center">
              <p className="font-bold">Noch keine Bestellungen</p>
              <p className="text-sm text-gray-500 mt-2">
                Sobald eine Bestellung gespeichert wird, erscheint sie hier.
              </p>
            </div>
          )}

          {ordersLoaded && orders.length > 0 && visibleOrders.length === 0 && (
            <div className="border border-dashed rounded-xl p-6 text-center">
              <p className="font-bold">
                {view === "active"
                  ? "Keine offenen Bestellungen"
                  : "Keine abgeschlossenen Bestellungen"}
              </p>
              <p className="text-sm text-gray-500 mt-2">
                {orderFilter === "all"
                  ? view === "active"
                    ? "Neue Bestellungen erscheinen hier."
                    : "Erledigte und stornierte Bestellungen erscheinen hier."
                  : "Versuchen Sie einen anderen Filter."}
              </p>
            </div>
          )}

          <div className="space-y-3">
            {visibleOrders.map((order) => (
              <article
                key={order.id}
                className={`border rounded-xl p-3 transition-colors ${
                  highlighted.has(order.id)
                    ? "bg-orange-50 border-orange-400"
                    : ""
                }`}
              >
                <div className="flex flex-wrap justify-between gap-3">
                  <div>
                    {order.order_number !== null && (
                      <p className="text-2xl font-black leading-none tabular-nums mb-1">
                        #{order.order_number}
                      </p>
                    )}
                    <p className="text-xs text-gray-500">
                      {order.order_number === null
                        ? `#${order.id.slice(0, 8)} · `
                        : ""}
                      {formatDate(order.created_at)}
                    </p>

                    {(order.status === "new" ||
                      order.status === "accepted" ||
                      order.status === "preparing") && (
                      <p
                        className={`text-xs font-bold mt-1 ${
                          waitingMinutes(order.created_at) >= 10
                            ? "text-red-700"
                            : "text-orange-700"
                        }`}
                      >
                        {waitingMinutes(order.created_at) < 1
                          ? "Gerade eingegangen"
                          : `Wartet seit ${waitingMinutes(order.created_at)} Min.`}
                      </p>
                    )}

                    <h3 className="font-bold mt-1 text-sm">{order.customer_name}</h3>

                    {isTestOrder(order.customer_name) && (
                      <div className="mt-1 flex items-center gap-2">
                        <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-black text-blue-700">
                          TEST
                        </span>
                        <button
                          type="button"
                          onClick={() => void removeTestOrder()}
                          className="min-h-8 text-xs font-bold text-blue-700 underline"
                        >
                          Test beenden
                        </button>
                      </div>
                    )}

                    <p className="text-sm text-gray-500 mt-1">
                      {order.table_number
                        ? `Tisch ${order.table_number}`
                        : order.order_type === "delivery"
                          ? "Lieferung"
                          : "Abholung"}
                    </p>

                    {order.pickup_at && (
                      <p className="mt-2 inline-block rounded-full bg-black px-3 py-1 text-sm font-black text-white">
                        Abholung um {formatTime(order.pickup_at)} Uhr
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <p className="font-black text-sm">
                      {formatMoney(order.total_cents)}
                    </p>
                    <span
                      className={`text-xs font-bold rounded-full px-2 py-1 ${statusBadge[order.status]}`}
                    >
                      {statusOptions.find((o) => o.value === order.status)
                        ?.label ?? order.status}
                    </span>
                    {order.paid_at && order.status !== "cancelled" && (
                      <span className="text-xs font-bold rounded-full px-2 py-1 bg-green-100 text-green-800">
                        Bezahlt {formatTime(order.paid_at)}
                      </span>
                    )}
                  </div>
                </div>

                {order.customer_phone && (
                  <p className="text-sm mt-3">
                    Telefon:{" "}
                    <a
                      href={`tel:${order.customer_phone.replace(/[^\d+]/g, "")}`}
                      className="inline-flex min-h-11 items-center font-bold text-orange-700 underline"
                    >
                      {order.customer_phone}
                    </a>
                  </p>
                )}

                {order.customer_address && (
                  <p className="text-sm mt-1 break-words">
                    Adresse: {order.customer_address}
                  </p>
                )}

                <ul className="mt-3 space-y-2">
                  {(order.order_items || []).map((item) => (
                    <li key={item.id} className="text-sm">
                      <div className="flex justify-between gap-3">
                        <span>
                          {item.quantity} × {item.item_name}
                        </span>
                        <span className="whitespace-nowrap">
                          {formatMoney(item.quantity * item.unit_price_cents)}
                        </span>
                      </div>

                      {item.notes && (
                        <p className="text-gray-500 mt-1">{item.notes}</p>
                      )}
                    </li>
                  ))}
                  {order.order_type === "delivery" &&
                    (() => {
                      const itemsTotal = (order.order_items || []).reduce(
                        (sum, item) => sum + item.quantity * item.unit_price_cents,
                        0
                      );
                      const fee = order.total_cents - itemsTotal;
                      return fee > 0 ? (
                        <li className="text-sm flex justify-between gap-3 text-gray-600">
                          <span>Liefergebühr</span>
                          <span className="whitespace-nowrap">{formatMoney(fee)}</span>
                        </li>
                      ) : null;
                    })()}
                  {typeof order.tip_cents === "number" && order.tip_cents > 0 && (
                    <li className="text-sm flex justify-between gap-3 font-semibold text-gray-700">
                      <span>Trinkgeld</span>
                      <span className="whitespace-nowrap">
                        {formatMoney(order.tip_cents)}
                      </span>
                    </li>
                  )}
                </ul>

                {order.status === "cancelled" &&
                  parseCancelReason(order.cancel_reason) && (
                    <p className="text-sm font-semibold text-red-700 mt-3">
                      Grund:{" "}
                      {CANCEL_REASON_LABELS_DE[parseCancelReason(order.cancel_reason)!]}
                    </p>
                  )}

                {order.notes && (
                  <p className="text-sm font-bold bg-yellow-100 text-yellow-950 border border-yellow-300 rounded-lg p-3 mt-3">
                    Hinweis: {order.notes}
                  </p>
                )}

                {order.status === "new" && (
                  <div
                    role="radiogroup"
                    aria-label="Zubereitungszeit"
                    className="flex items-center gap-2 mt-4"
                  >
                    <span className="text-xs font-bold text-gray-500 shrink-0">
                      Fertig in
                    </span>
                    {PREP_MINUTE_OPTIONS.map((minutes) => (
                      <button
                        key={minutes}
                        type="button"
                        role="radio"
                        aria-checked={prepMinutes === minutes}
                        onClick={() => setPrepMinutes(minutes)}
                        className={`flex-1 min-h-11 rounded-lg text-sm font-bold border ${
                          prepMinutes === minutes
                            ? "bg-black text-white border-black"
                            : "bg-white text-black border-gray-300"
                        }`}
                      >
                        {minutes} Min
                      </button>
                    ))}
                  </div>
                )}

                <div className="flex gap-2 mt-4">
                  {nextStep[order.status] && (
                    <button
                      type="button"
                      disabled={savingId !== null}
                      onClick={() =>
                        void changeStatus(
                          order,
                          nextStep[order.status]!.status,
                          order.status === "new" ? prepMinutes : undefined
                        )
                      }
                      className={`flex-[2] min-h-12 rounded-xl font-black text-base px-3 py-2.5 disabled:opacity-50 ${
                        order.status === "new"
                          ? "bg-orange-500 text-black"
                          : "bg-black text-white"
                      }`}
                    >
                      {nextStep[order.status]!.label}
                    </button>
                  )}
                  {isOpenStatus(order.status) && (
                    <button
                      type="button"
                      disabled={savingId !== null}
                      onClick={() => setCancelTarget(order)}
                      className="flex-1 min-h-12 rounded-xl border border-red-200 text-red-700 font-semibold text-sm px-3 py-2.5 disabled:opacity-50"
                    >
                      {order.status === "new" ? "Ablehnen" : "Stornieren"}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => printOrder(order)}
                    className={`min-h-12 rounded-xl border border-gray-300 text-black font-semibold text-sm px-3 py-2.5 active:bg-gray-100 ${
                      isOpenStatus(order.status) ? "" : "flex-1"
                    }`}
                  >
                    Drucken
                  </button>
                </div>

                {order.status !== "cancelled" && (
                  <button
                    type="button"
                    disabled={savingId !== null}
                    onClick={() => void setPaid(order, !order.paid_at)}
                    className={`w-full min-h-11 rounded-xl mt-2 text-sm font-bold px-3 py-2.5 disabled:opacity-50 ${
                      order.paid_at
                        ? "border border-gray-300 text-gray-600 bg-white"
                        : "bg-green-700 text-white"
                    }`}
                  >
                    {order.paid_at
                      ? "Zahlung zurücknehmen"
                      : "Als bezahlt markieren"}
                  </button>
                )}

                <details className="mt-1">
                  <summary className="text-xs text-gray-400 cursor-pointer min-h-9 flex items-center">
                    Mehr
                  </summary>
                <label className="block text-sm font-semibold mt-2">
                  Status
                  <select
                    value={order.status}
                    disabled={savingId !== null}
                    onChange={(event) =>
                      void changeStatus(
                        order,
                        event.target.value as OrderStatus
                      )
                    }
                    className="block w-full bg-white border rounded-xl p-3 mt-2 disabled:opacity-50"
                  >
                    {statusOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>
                </details>

                {savingId === order.id && (
                  <p role="status" className="text-sm text-gray-500 mt-2">
                    Wird gespeichert...
                  </p>
                )}
              </article>
            ))}
          </div>
          </>
          )}
        </section>

        <section className="bg-white border rounded-2xl p-5 mb-6">
          <h2 className="text-xl font-black mb-2">Restaurant</h2>

          <div className="border rounded-xl p-4 mt-4">
            <p className="text-xs text-gray-500">Restaurantname</p>
            <p className="font-bold mt-1">{restaurant.name}</p>
          </div>

          {restaurantUrl && (
            <div className="border rounded-xl p-4 mt-3">
              <p className="text-xs text-gray-500">Restaurant-Link</p>

              <a
                href={restaurantUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-orange-500 break-all mt-1 block"
              >
                {restaurantUrl}
              </a>
            </div>
          )}
        </section>

        <section className="bg-white border rounded-2xl p-5 mb-6">
          <h2 className="text-xl font-black mb-2">Abonnement</h2>

          {restaurant.subscription_status === "active" ||
          restaurant.subscription_status === "trialing" ||
          restaurant.subscription_status === "past_due" ? (
            <>
              <div className="border rounded-xl p-4 mt-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs text-gray-500">Status</p>
                  <p className="font-bold mt-1 text-green-700">
                    {restaurant.subscription_plan === "zelloo-yearly"
                      ? "Jährlich · Aktiv"
                      : "Monatlich · Aktiv"}
                  </p>
                  {restaurant.current_period_end && (
                    <p className="text-sm text-gray-500 mt-1">
                      Verlängert am{" "}
                      {new Date(
                        restaurant.current_period_end
                      ).toLocaleDateString("de-CH")}
                    </p>
                  )}
                </div>
                <span className="w-3 h-3 rounded-full bg-green-500 shrink-0" />
              </div>

              <button
                type="button"
                onClick={() => void handleManageBilling()}
                disabled={openingBilling}
                className="w-full min-h-12 rounded-xl border border-gray-300 text-black font-semibold px-4 py-3 mt-4 disabled:opacity-50"
              >
                {openingBilling ? "Wird geöffnet..." : "Abonnement verwalten"}
              </button>
            </>
          ) : (
            <>
              <div className="border rounded-xl p-4 mt-4">
                <p className="text-xs text-gray-500">Status</p>
                {access?.kind === "trial" || access?.kind === "grace" ? (
                  <p className="font-bold mt-1 text-orange-600">
                    Gratis-Testphase
                    {access.trialEndsAt &&
                      ` · bis ${new Date(access.trialEndsAt).toLocaleDateString("de-CH")}`}
                  </p>
                ) : access?.kind === "exempt" ? (
                  <p className="font-bold mt-1 text-gray-700">Kein Abonnement nötig</p>
                ) : (
                  <p className="font-bold mt-1 text-red-700">Kein aktives Abonnement</p>
                )}
              </div>

              <Link
                href="/pricing"
                className="inline-block w-full text-center min-h-12 rounded-xl bg-orange-500 text-black font-bold px-4 py-3 mt-4 hover:bg-orange-400 transition-colors"
              >
                Jetzt abonnieren
              </Link>
            </>
          )}
        </section>

        <section className="bg-black text-white rounded-2xl p-5">
          <p className="text-sm text-gray-400">Zelloo AI</p>
          <h2 className="text-xl font-black mt-1">Speisekarte verwalten</h2>

          <p className="text-gray-400 mt-2 text-sm">
            Laden Sie Ihre Speisekarte hoch, prüfen Sie die erkannten
            Gerichte und bestätigen Sie Ihre Auswahl.
          </p>

          <Link
            href="/menu"
            className="inline-block mt-4 bg-orange-500 text-black font-bold px-5 py-3 rounded-xl hover:bg-orange-400 transition-colors"
          >
            Speisekarte öffnen
          </Link>
        </section>

        <section className="bg-white border rounded-2xl p-5 mt-6">
          <h2 className="text-xl font-black">QR-Codes für Tische</h2>
          <p className="text-gray-500 mt-2 text-sm leading-relaxed">
            Ihr Restaurant-Link und ein QR-Code pro Tisch, bereit zum Drucken.
          </p>
          <Link
            href="/dashboard/tables"
            className="inline-block mt-4 bg-black text-white font-bold px-5 py-3 rounded-xl"
          >
            QR-Codes öffnen
          </Link>
        </section>

        <section className="bg-white border rounded-2xl p-5 mt-6">
          <h2 className="text-xl font-black">Statistik</h2>
          <p className="text-gray-500 mt-2 text-sm leading-relaxed">
            Umsatz, meistverkaufte Artikel und Ihre stärksten Zeiten.
          </p>
          <Link
            href="/dashboard/stats"
            className="inline-block mt-4 bg-orange-500 text-black font-bold px-5 py-3 rounded-xl hover:bg-orange-400 transition-colors"
          >
            Statistik öffnen
          </Link>
        </section>
      </div>
    </main>

      {printingOrder && (
        <div className="hidden print:block p-6 font-mono text-black">
          {receiptLogoUrl && (
             
            <img
              src={receiptLogoUrl}
              alt=""
              crossOrigin="anonymous"
              className="mx-auto mb-2 max-h-20 max-w-[60%] object-contain grayscale contrast-200"
            />
          )}
          <h1 className="text-lg font-bold mb-1 text-center">{restaurantName}</h1>
          {restaurant.phone && (
            <p className="text-sm mb-2 text-center">Tel. {restaurant.phone}</p>
          )}
          {printingOrder.order_number !== null && (
            <p className="text-4xl font-bold m-0">#{printingOrder.order_number}</p>
          )}
          <p className="text-sm m-0">
            {printingOrder.order_number === null
              ? `#${printingOrder.id.slice(0, 8)} · `
              : ""}
            {formatDate(printingOrder.created_at)}
          </p>
          <p className="text-sm m-0">
            {printingOrder.table_number
              ? `Tisch ${printingOrder.table_number}`
              : printingOrder.order_type === "delivery"
                ? "Lieferung"
                : "Abholung"}
          </p>
          {printingOrder.pickup_at && (
            <p className="text-lg font-bold m-0">
              Abholung um {formatTime(printingOrder.pickup_at)} Uhr
            </p>
          )}
          {printingOrder.customer_phone && (
            <p className="text-sm m-0">Telefon: {printingOrder.customer_phone}</p>
          )}
          {printingOrder.customer_address && (
            <p className="text-sm m-0">Adresse: {printingOrder.customer_address}</p>
          )}
          <hr className="border-t border-dashed border-black my-3" />
          <table className="w-full border-collapse text-sm">
            <tbody>
              {(printingOrder.order_items || []).map((item) => (
                <tr key={item.id}>
                  <td className="py-1 align-top">
                    {item.quantity} × {item.item_name}
                    {item.notes && (
                      <div className="text-xs text-gray-600 pl-3">{item.notes}</div>
                    )}
                  </td>
                  <td className="py-1 text-right whitespace-nowrap align-top">
                    {formatMoney(item.quantity * item.unit_price_cents)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-black font-bold">
                <td className="pt-2">Total</td>
                <td className="pt-2 text-right">{formatMoney(printingOrder.total_cents)}</td>
              </tr>
            </tfoot>
          </table>
          {printingOrder.notes && (
            <>
              <hr className="border-t border-dashed border-black my-3" />
              <p className="text-sm m-0">Hinweis: {printingOrder.notes}</p>
            </>
          )}
        </div>
      )}
    </>
  );
}
