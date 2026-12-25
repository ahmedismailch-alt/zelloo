import type { SupabaseClient } from "@supabase/supabase-js";
import { TEST_ORDER_NAME } from "./test-order";
import { toReminderLang, type ReminderLang, type SetupStep } from "./setup-reminder-email";

const DAY_MS = 24 * 60 * 60 * 1000;
// Wait a day after sign-up; stop caring after two weeks (inactive accounts are not mailed).
const MIN_AGE_DAYS = 1;
const MAX_AGE_DAYS = 14;
const GONE_STATUSES = ["canceled", "unpaid", "incomplete_expired"];

export const SETUP_REMINDER_SQL = `alter table restaurants
  add column if not exists setup_hours_choice text,
  add column if not exists setup_qr_opened_at timestamptz,
  add column if not exists setup_reminder_sent_at timestamptz,
  add column if not exists setup_reminders_opt_out boolean not null default false;`;

export function setupRemindersEnabled() {
  return process.env.SETUP_REMINDERS_ENABLED === "true";
}

type Row = {
  id: number | string;
  name: string | null;
  email: string | null;
  owner_id: string | null;
  subscription_status: string | null;
  is_demo: boolean | null;
  created_at: string | null;
  city: string | null;
  address: string | null;
  opening_hours: unknown;
  setup_hours_choice: string | null;
  setup_qr_opened_at: string | null;
};

export type ReminderCandidate = {
  id: number | string;
  name: string;
  recipient: string;
  lang: ReminderLang;
  step: SetupStep;
  createdAt: string;
};

export async function findReminderCandidates(
  supabase: SupabaseClient,
  now: Date
): Promise<{ ok: true; candidates: ReminderCandidate[] } | { ok: false; error: string }> {
  const newest = new Date(now.getTime() - MIN_AGE_DAYS * DAY_MS).toISOString();
  const oldest = new Date(now.getTime() - MAX_AGE_DAYS * DAY_MS).toISOString();

  const { data, error } = await supabase
    .from("restaurants")
    .select(
      "id, name, email, owner_id, subscription_status, is_demo, created_at, city, address, opening_hours, setup_hours_choice, setup_qr_opened_at"
    )
    .is("setup_reminder_sent_at", null)
    .eq("setup_reminders_opt_out", false)
    .lte("created_at", newest)
    .gte("created_at", oldest);

  if (error) return { ok: false, error: error.message };

  const candidates: ReminderCandidate[] = [];

  for (const row of (data ?? []) as Row[]) {
    if (row.is_demo) continue;
    if (GONE_STATUSES.includes(row.subscription_status || "")) continue;

    const [{ count: menuItems }, { count: orders }] = await Promise.all([
      supabase
        .from("menu_items")
        .select("id", { count: "exact", head: true })
        .eq("restaurant_id", row.id)
        .eq("is_confirmed", true),
      supabase
        .from("orders")
        .select("id", { count: "exact", head: true })
        .eq("restaurant_id", row.id)
        .neq("customer_name", TEST_ORDER_NAME),
    ]);

    // A restaurant that already received a real order is activated.
    if ((orders ?? 0) > 0) continue;

    const hasHours = Boolean(row.opening_hours) || Boolean(row.setup_hours_choice);
    const hasLocation = Boolean(row.city?.trim()) && Boolean(row.address?.trim());

    let step: SetupStep | null = null;
    if ((menuItems ?? 0) === 0) step = "menu";
    else if (!row.setup_qr_opened_at) step = "qr";
    else if (!hasHours) step = "hours";
    else if (!hasLocation) step = "location";
    if (!step) continue;

    let recipient = row.email?.trim() || null;
    let lang: ReminderLang = "de";
    if (row.owner_id) {
      const { data: owner } = await supabase.auth.admin.getUserById(row.owner_id);
      recipient = recipient || owner?.user?.email || null;
      lang = toReminderLang(owner?.user?.user_metadata?.language);
    }
    if (!recipient) continue;

    candidates.push({
      id: row.id,
      name: row.name?.trim() || "",
      recipient,
      lang,
      step,
      createdAt: row.created_at ?? "",
    });
  }

  return { ok: true, candidates };
}
