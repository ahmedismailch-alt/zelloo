import { NextResponse } from "next/server";
import {
  ADMIN_EMAIL,
  getSupabaseAdmin,
  requireAdmin,
} from "../../../../lib/supabase-server";
import { sendEmail } from "../../../../lib/email";
import {
  REMINDER_LANGS,
  setupReminderEmail,
  type ReminderLang,
  type SetupStep,
} from "../../../../lib/setup-reminder-email";
import { setupUnsubscribeUrl } from "../../../../lib/setup-reminder-token";
import {
  findReminderCandidates,
  setupRemindersEnabled,
  SETUP_REMINDER_SQL,
} from "../../../../lib/setup-reminders";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const STEPS: SetupStep[] = ["menu", "qr", "hours", "location"];

function isStep(value: unknown): value is SetupStep {
  return typeof value === "string" && (STEPS as string[]).includes(value);
}

function isLang(value: unknown): value is ReminderLang {
  return typeof value === "string" && (REMINDER_LANGS as string[]).includes(value);
}

// Read-only: lists who WOULD get the first reminder. Never sends anything.
export async function GET(request: Request) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const found = await findReminderCandidates(getSupabaseAdmin(), new Date());
  if (!found.ok) {
    return NextResponse.json({
      enabled: setupRemindersEnabled(),
      setupRequired: true,
      error: found.error,
      sql: SETUP_REMINDER_SQL,
    });
  }

  return NextResponse.json({
    enabled: setupRemindersEnabled(),
    count: found.candidates.length,
    candidates: found.candidates,
  });
}

// Preview (returns html) or test send. A test is always addressed to the admin, never to a restaurant.
export async function POST(request: Request) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const body = await request.json().catch(() => ({}));
  const step: SetupStep = isStep(body?.step) ? body.step : "menu";
  const lang: ReminderLang = isLang(body?.lang) ? body.lang : "de";
  const send = body?.send === true;

  const { subject, html, text } = setupReminderEmail({
    restaurantName: "Beispiel Restaurant",
    step,
    lang,
    unsubscribeUrl: setupUnsubscribeUrl("test", lang),
  });

  if (!send) return NextResponse.json({ subject, html });

  const ok = await sendEmail({ to: ADMIN_EMAIL, subject: `[TEST] ${subject}`, html, text });
  if (!ok) return NextResponse.json({ error: "Test-E-Mail konnte nicht gesendet werden." }, { status: 502 });
  return NextResponse.json({ sent: true, to: ADMIN_EMAIL });
}
