import { NextResponse } from "next/server";
import { requireAdmin } from "../../../../lib/supabase-server";

export const runtime = "nodejs";

type ActivityRow = {
  id: number | string;
  type: string;
  detail: string | null;
  known: boolean | null;
  created_at: string;
  restaurants: { name: string | null } | null;
};

const DAY_MS = 24 * 60 * 60 * 1000;

export async function GET(request: Request) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;
  const { supabase } = auth;

  try {
    const { data, error } = await supabase
      .from("activity_events")
      .select("id, type, detail, known, created_at, restaurants(name)")
      .order("created_at", { ascending: false })
      .limit(300);

    if (error) {
      // 42P01 = table missing: the SQL has not been run yet.
      if (error.code === "42P01" || error.code === "PGRST205") {
        return NextResponse.json({ setupRequired: true });
      }
      throw error;
    }

    const rows = (data || []) as unknown as ActivityRow[];
    const now = Date.now();
    const demoRows = rows.filter((row) => row.type === "demo_open");
    const questionRows = rows.filter((row) => row.type === "assistant_question");
    const since = (list: ActivityRow[], ms: number) =>
      list.filter((row) => now - new Date(row.created_at).getTime() < ms).length;

    return NextResponse.json({
      stats: {
        demoToday: since(demoRows, DAY_MS),
        demoWeek: since(demoRows, 7 * DAY_MS),
        questionsWeek: since(questionRows, 7 * DAY_MS),
        unansweredWeek: since(
          questionRows.filter((row) => row.known === false),
          7 * DAY_MS
        ),
      },
      questions: questionRows.slice(0, 40).map((row) => ({
        id: row.id,
        restaurantName: row.restaurants?.name || "Unbekannt",
        question: row.detail || "",
        known: row.known,
        createdAt: row.created_at,
      })),
      demos: demoRows.slice(0, 15).map((row) => ({
        id: row.id,
        detail: row.detail || "",
        createdAt: row.created_at,
      })),
    });
  } catch (error) {
    console.error("Zelloo admin activity error:", error);
    return NextResponse.json(
      { error: "Aktivität konnte nicht geladen werden." },
      { status: 500 }
    );
  }
}
