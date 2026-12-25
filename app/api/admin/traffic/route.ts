import { NextResponse } from "next/server";
import { ADMIN_EMAIL, requireAdmin } from "../../../../lib/supabase-server";

export const runtime = "nodejs";

const DAY_MS = 24 * 60 * 60 * 1000;
const WINDOW_DAYS = 30;
const MAX_VIEWS = 20000;
const MAX_USER_PAGES = 10;

const MAX_FUNNEL_EVENTS = 20000;
const MAX_MENU_CHECKS = 300;

type SourceRow = {
  source: string;
  visits: number;
  startVisits: number;
  demoClicks: number;
  signupStarts: number;
  signups: number;
  trialStarted: number;
  menuCreated: number;
  qrOpened: number;
  paying: number;
};

function isMissingTable(error: { code?: string } | null) {
  // 42P01 / PGRST205 = table missing: the SQL has not been run yet.
  return error?.code === "42P01" || error?.code === "PGRST205";
}

function isMissingColumn(error: { code?: string } | null) {
  return error?.code === "42703" || error?.code === "PGRST204";
}

function zurichDay(value: string | number | Date) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Zurich" }).format(
    new Date(value)
  );
}

export async function GET(request: Request) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;
  const { supabase } = auth;

  try {
    const now = Date.now();
    const since = new Date(now - WINDOW_DAYS * DAY_MS).toISOString();

    const { data: views, error } = await supabase
      .from("page_views")
      .select("source, path, created_at")
      .gte("created_at", since)
      .order("created_at", { ascending: false })
      .limit(MAX_VIEWS);

    if (error) {
      if (isMissingTable(error)) {
        return NextResponse.json({ setupRequired: true });
      }
      throw error;
    }

    const bySource = new Map<string, SourceRow>();
    const row = (source: string) => {
      let entry = bySource.get(source);
      if (!entry) {
        entry = {
          source,
          visits: 0,
          startVisits: 0,
          demoClicks: 0,
          signupStarts: 0,
          signups: 0,
          trialStarted: 0,
          menuCreated: 0,
          qrOpened: 0,
          paying: 0,
        };
        bySource.set(source, entry);
      }
      return entry;
    };

    // Demo clicks and signup starts live in their own table; the rest of the funnel is read from existing data.
    let funnelSetupRequired = false;
    const { data: funnelEvents, error: funnelError } = await supabase
      .from("funnel_events")
      .select("event, source")
      .gte("created_at", since)
      .limit(MAX_FUNNEL_EVENTS);
    if (funnelError) {
      if (isMissingTable(funnelError)) funnelSetupRequired = true;
      else throw funnelError;
    }
    for (const event of funnelEvents || []) {
      const entry = row(event.source || "direct");
      if (event.event === "demo_click") entry.demoClicks += 1;
      if (event.event === "signup_start") entry.signupStarts += 1;
    }

    const today = zurichDay(now);
    let visitsToday = 0;
    let visitsWeek = 0;
    let startVisitsToday = 0;
    let startVisitsWeek = 0;
    let startVisitsMonth = 0;
    for (const view of views || []) {
      const time = new Date(view.created_at).getTime();
      const isToday = zurichDay(time) === today;
      const isWeek = now - time < 7 * DAY_MS;
      if (isToday) visitsToday += 1;
      if (isWeek) visitsWeek += 1;
      const entry = row(view.source || "direct");
      entry.visits += 1;
      if (view.path === "/start") {
        entry.startVisits += 1;
        startVisitsMonth += 1;
        if (isToday) startVisitsToday += 1;
        if (isWeek) startVisitsWeek += 1;
      }
    }

    // The ad source is stored in each owner's auth metadata at signup, so no restaurants column is needed.
    const recentUsers: { id: string; source: string; createdAt: number }[] = [];
    for (let page = 1; page <= MAX_USER_PAGES; page += 1) {
      const { data, error: usersError } = await supabase.auth.admin.listUsers({
        page,
        perPage: 1000,
      });
      if (usersError) throw usersError;
      const users = data?.users ?? [];
      for (const user of users) {
        if (user.email?.toLowerCase() === ADMIN_EMAIL) continue;
        const createdAt = new Date(user.created_at).getTime();
        if (now - createdAt > WINDOW_DAYS * DAY_MS) continue;
        const metaSource = (user.user_metadata as Record<string, unknown> | null)
          ?.signup_source;
        recentUsers.push({
          id: user.id,
          source:
            typeof metaSource === "string" && metaSource ? metaSource : "direct",
          createdAt,
        });
      }
      if (users.length < 1000) break;
    }

    type RestaurantRow = {
      id: number | string;
      owner_id: string | null;
      subscription_status: string | null;
      is_demo: boolean | null;
      setup_qr_opened_at?: string | null;
    };

    // setup_qr_opened_at comes from the setup-reminder SQL; without it the QR step cannot be counted.
    let qrUnavailable = false;
    let restaurants: RestaurantRow[] = [];
    const withQr = await supabase
      .from("restaurants")
      .select("id, owner_id, subscription_status, is_demo, setup_qr_opened_at");
    if (withQr.error) {
      if (!isMissingColumn(withQr.error)) throw withQr.error;
      qrUnavailable = true;
      const withoutQr = await supabase
        .from("restaurants")
        .select("id, owner_id, subscription_status, is_demo");
      if (withoutQr.error) throw withoutQr.error;
      restaurants = (withoutQr.data || []) as RestaurantRow[];
    } else {
      restaurants = (withQr.data || []) as RestaurantRow[];
    }

    const restaurantByOwner = new Map<string, RestaurantRow>();
    for (const restaurant of restaurants) {
      if (restaurant.owner_id && !restaurant.is_demo) {
        restaurantByOwner.set(String(restaurant.owner_id), restaurant);
      }
    }

    // The restaurant row is created on the owner's first dashboard visit (after email confirmation).
    const cohortRestaurants = recentUsers
      .map((user) => restaurantByOwner.get(user.id))
      .filter((r): r is RestaurantRow => Boolean(r))
      .slice(0, MAX_MENU_CHECKS);
    const withMenu = new Set<string>();
    await Promise.all(
      cohortRestaurants.map(async (restaurant) => {
        const { data } = await supabase
          .from("menu_items")
          .select("id")
          .eq("restaurant_id", restaurant.id)
          .eq("is_confirmed", true)
          .limit(1);
        if (data && data.length > 0) withMenu.add(String(restaurant.id));
      })
    );

    let signupsToday = 0;
    let signupsWeek = 0;
    for (const user of recentUsers) {
      if (zurichDay(user.createdAt) === today) signupsToday += 1;
      if (now - user.createdAt < 7 * DAY_MS) signupsWeek += 1;
      const entry = row(user.source);
      entry.signups += 1;
      const restaurant = restaurantByOwner.get(user.id);
      if (!restaurant) continue;
      entry.trialStarted += 1;
      if (withMenu.has(String(restaurant.id))) entry.menuCreated += 1;
      if (restaurant.setup_qr_opened_at) entry.qrOpened += 1;
      if (restaurant.subscription_status === "active") entry.paying += 1;
    }

    const sources = [...bySource.values()].sort(
      (a, b) => b.visits + b.signups - (a.visits + a.signups)
    );
    const sum = (pick: (s: SourceRow) => number) =>
      sources.reduce((total, s) => total + pick(s), 0);
    const totalVisits = sum((s) => s.visits);
    const totalSignups = sum((s) => s.signups);
    const totalPaying = sum((s) => s.paying);

    return NextResponse.json({
      stats: {
        visitsToday,
        visitsWeek,
        visitsMonth: totalVisits,
        startVisitsToday,
        startVisitsWeek,
        startVisitsMonth,
        signupsToday,
        signupsWeek,
        signupsMonth: totalSignups,
        payingMonth: totalPaying,
      },
      funnel: {
        visits: totalVisits,
        demoClicks: sum((s) => s.demoClicks),
        signupStarts: sum((s) => s.signupStarts),
        signups: totalSignups,
        trialStarted: sum((s) => s.trialStarted),
        menuCreated: sum((s) => s.menuCreated),
        qrOpened: sum((s) => s.qrOpened),
        paying: totalPaying,
      },
      funnelSetupRequired,
      qrUnavailable,
      sources,
    });
  } catch (error) {
    console.error("Zelloo admin traffic error:", error);
    return NextResponse.json(
      { error: "Besucherdaten konnten nicht geladen werden." },
      { status: 500 }
    );
  }
}
