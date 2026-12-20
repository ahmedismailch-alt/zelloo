import { after } from "next/server";
import { unstable_cache } from "next/cache";
import { redirect } from "next/navigation";
import { getSupabaseAdmin } from "../../lib/supabase-server";
import { ensureRestaurantSlug } from "../../lib/restaurant-slug";
import { logActivity } from "../../lib/activity-log";
import { DemoChooser, isDemoLang } from "../../components/demo/demo-chooser";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Zelloo ausprobieren",
  robots: { index: false },
};

type DemoRow = { id: string | number; venue_type?: string | null };

function isCafe(row: DemoRow) {
  return (row.venue_type ?? "restaurant") !== "restaurant";
}

async function findDemoId(type: "restaurant" | "cafe") {
  const db = getSupabaseAdmin();

  let rows: DemoRow[] = [];
  const withType = await db
    .from("restaurants")
    .select("id, venue_type")
    .eq("is_demo", true)
    .order("id")
    .limit(20);

  if (!withType.error && withType.data) {
    rows = withType.data as DemoRow[];
  } else {
    // The venue_type column may not exist yet; fall back to any demo.
    const plain = await db.from("restaurants").select("id").eq("is_demo", true).order("id").limit(20);
    rows = (plain.data ?? []) as DemoRow[];
  }

  const match = rows.find((row) => isCafe(row) === (type === "cafe")) ?? rows[0];
  return match?.id ?? null;
}

// Resolves straight to the final /r/<slug> path so the visitor skips both the
// database lookup and the numeric-id to slug redirect on every click.
const ONE_HOUR = 60 * 60;

const resolveDemoPath = unstable_cache(
  async (type: "restaurant" | "cafe") => {
    const demoId = await findDemoId(type);
    if (demoId === null) throw new Error("No demo restaurant found");
    const slug = await ensureRestaurantSlug(String(demoId)).catch(() => null);
    return `/r/${slug ?? demoId}`;
  },
  ["demo-path"],
  { revalidate: ONE_HOUR, tags: ["demo-path"] }
);

async function getDemoPath(type: "restaurant" | "cafe") {
  // A thrown error is never cached, so a missing demo is retried on the next click.
  return resolveDemoPath(type).catch(() => null);
}

export default async function DemoPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string | string[]; lang?: string | string[]; reserve?: string | string[] }>;
}) {
  const params = await searchParams;
  const type = params.type;
  const lang = isDemoLang(params.lang) ? params.lang : "de";

  if (type !== "restaurant" && type !== "cafe") {
    after(() => logActivity({ type: "demo_open", detail: "chooser" }));
    return <DemoChooser lang={lang} />;
  }

  after(() => logActivity({ type: "demo_open", detail: type }));
  const demoPath = await getDemoPath(type);
  const reserve = params.reserve === "1" ? "&reserve=1" : "";
  redirect(demoPath ? `${demoPath}?lang=${lang}${reserve}` : "/");
}
