import { NextResponse } from "next/server";
import { ADMIN_EMAIL, requireAdmin } from "../../../../lib/supabase-server";

export const runtime = "nodejs";

const DAY_MS = 24 * 60 * 60 * 1000;
const WINDOW_DAYS = 30;
const MAX_VIEWS = 20000;
const MAX_USER_PAGES = 10;

type SourceRow = {
  source: string;
  visits: number;
  startVisits: number;
  signups: number;
  paying: number;
};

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
      // 42P01 = table missing: the SQL has not been run yet.
      if (error.code === "42P01" || error.code === "PGRST205") {
        return NextResponse.json({ setupRequired: true });
      }
      throw error;
    }

    const bySource = new Map<string, SourceRow>();
    const row = (source: string) => {
      let entry = bySource.get(source);
      if (!entry) {
        entry = { source, visits: 0, startVisits: 0, signups: 0, paying: 0 };
        bySource.set(source, entry);
      }
      return entry;
    };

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

    const { data: restaurants } = await supabase
      .from("restaurants")
      .select("owner_id, subscription_status, is_demo");
    const payingOwners = new Set(
      (restaurants || [])
        .filter((r) => r.subscription_status === "active" && !r.is_demo)
        .map((r) => String(r.owner_id))
    );

    let signupsToday = 0;
    let signupsWeek = 0;
    for (const user of recentUsers) {
      if (zurichDay(user.createdAt) === today) signupsToday += 1;
      if (now - user.createdAt < 7 * DAY_MS) signupsWeek += 1;
      const entry = row(user.source);
      entry.signups += 1;
      if (payingOwners.has(user.id)) entry.paying += 1;
    }

    const sources = [...bySource.values()].sort(
      (a, b) => b.visits + b.signups - (a.visits + a.signups)
    );
    const totalVisits = sources.reduce((sum, s) => sum + s.visits, 0);
    const totalSignups = sources.reduce((sum, s) => sum + s.signups, 0);
    const totalPaying = sources.reduce((sum, s) => sum + s.paying, 0);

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
