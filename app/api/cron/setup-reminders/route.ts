import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "../../../../lib/supabase-server";
import { sendEmail } from "../../../../lib/email";
import { setupReminderEmail } from "../../../../lib/setup-reminder-email";
import { setupUnsubscribeUrl } from "../../../../lib/setup-reminder-token";
import {
  findReminderCandidates,
  setupRemindersEnabled,
} from "../../../../lib/setup-reminders";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_PER_RUN = 25;

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) {
    return NextResponse.json({ error: "CRON_SECRET is not set." }, { status: 500 });
  }
  if (request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!setupRemindersEnabled()) {
    return NextResponse.json({ enabled: false, sent: 0 });
  }

  const supabase = getSupabaseAdmin();
  const found = await findReminderCandidates(supabase, new Date());
  if (!found.ok) {
    console.error("Setup reminders: query failed", found.error);
    return NextResponse.json({ error: found.error }, { status: 500 });
  }

  let sent = 0;
  let failed = 0;

  for (const candidate of found.candidates.slice(0, MAX_PER_RUN)) {
    // Claim first so overlapping runs cannot mail the same restaurant twice.
    const { data: claimed, error: claimError } = await supabase
      .from("restaurants")
      .update({ setup_reminder_sent_at: new Date().toISOString() })
      .eq("id", candidate.id)
      .is("setup_reminder_sent_at", null)
      .select("id");

    if (claimError || !claimed || claimed.length === 0) continue;

    const unsubscribeUrl = setupUnsubscribeUrl(candidate.id, candidate.lang);
    const { subject, html, text } = setupReminderEmail({
      restaurantName: candidate.name,
      step: candidate.step,
      lang: candidate.lang,
      unsubscribeUrl,
    });
    const ok = await sendEmail({
      to: candidate.recipient,
      subject,
      html,
      text,
      headers: unsubscribeUrl ? { "List-Unsubscribe": `<${unsubscribeUrl}>` } : undefined,
    });

    if (ok) {
      sent += 1;
    } else {
      failed += 1;
      await supabase
        .from("restaurants")
        .update({ setup_reminder_sent_at: null })
        .eq("id", candidate.id);
    }
  }

  return NextResponse.json({ enabled: true, candidates: found.candidates.length, sent, failed });
}
