import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSupabaseAdmin } from "../../lib/supabase-server";
import { verifySetupUnsubscribeToken } from "../../lib/setup-reminder-token";
import { toReminderLang, type ReminderLang } from "../../lib/setup-reminder-email";

export const metadata: Metadata = {
  title: "Setup-Erinnerungen | Zelloo",
  robots: { index: false, follow: false },
};

const COPY: Record<
  ReminderLang,
  { title: string; body: string; button: string; done: string; invalid: string }
> = {
  de: {
    title: "Keine Setup-Erinnerungen mehr",
    body: "Wir senden Ihnen dann keine E-Mails mehr zur Einrichtung Ihres Zelloo-Kontos. Andere wichtige E-Mails, etwa zu Ihrem Abo, bleiben unverändert.",
    button: "Erinnerungen abbestellen",
    done: "Erledigt. Sie erhalten keine Setup-Erinnerungen mehr.",
    invalid: "Dieser Link ist ungültig. Schreiben Sie uns an info@zelloo.ch.",
  },
  fr: {
    title: "Ne plus recevoir de rappels de configuration",
    body: "Vous ne recevrez plus d'e-mails sur la configuration de votre compte Zelloo. Les autres e-mails importants, par exemple sur votre abonnement, ne changent pas.",
    button: "Se désabonner des rappels",
    done: "C'est fait. Vous ne recevrez plus de rappels de configuration.",
    invalid: "Ce lien n'est pas valide. Écrivez-nous à info@zelloo.ch.",
  },
  it: {
    title: "Non ricevere più promemoria di configurazione",
    body: "Non riceverai più e-mail sulla configurazione del tuo account Zelloo. Le altre e-mail importanti, ad esempio sull'abbonamento, restano invariate.",
    button: "Annulla i promemoria",
    done: "Fatto. Non riceverai più promemoria di configurazione.",
    invalid: "Questo link non è valido. Scrivici a info@zelloo.ch.",
  },
  en: {
    title: "No more setup reminders",
    body: "You will no longer get emails about setting up your Zelloo account. Other important emails, such as those about your subscription, stay the same.",
    button: "Stop reminders",
    done: "Done. You will no longer receive setup reminders.",
    invalid: "This link is not valid. Write to us at info@zelloo.ch.",
  },
  ar: {
    title: "لا مزيد من تذكيرات الإعداد",
    body: "لن تصلكم بعد الآن رسائل بخصوص إعداد حسابكم في Zelloo. الرسائل المهمة الأخرى، مثل رسائل الاشتراك، تبقى كما هي.",
    button: "إيقاف التذكيرات",
    done: "تم. لن تصلكم تذكيرات الإعداد بعد الآن.",
    invalid: "هذا الرابط غير صالح. راسلونا على info@zelloo.ch.",
  },
  tr: {
    title: "Kurulum hatırlatmaları istemiyorum",
    body: "Zelloo hesabınızın kurulumuyla ilgili e-posta almayacaksınız. Aboneliğiniz gibi diğer önemli e-postalar aynen devam eder.",
    button: "Hatırlatmaları durdur",
    done: "Tamam. Artık kurulum hatırlatması almayacaksınız.",
    invalid: "Bu bağlantı geçerli değil. Bize info@zelloo.ch adresinden yazın.",
  },
};

type SearchParams = Promise<{ r?: string; t?: string; l?: string; done?: string }>;

export default async function SetupReminderUnsubscribePage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { r = "", t = "", l, done } = await searchParams;
  const lang = toReminderLang(l);
  const copy = COPY[lang];
  const valid = /^\d{1,20}$/.test(r) && verifySetupUnsubscribeToken(r, t);

  async function unsubscribe() {
    "use server";
    if (!valid) return;
    const supabase = getSupabaseAdmin();
    await supabase.from("restaurants").update({ setup_reminders_opt_out: true }).eq("id", r);
    const params = new URLSearchParams({ r, t, l: lang, done: "1" });
    redirect(`/setup-erinnerungen?${params.toString()}`);
  }

  return (
    <main
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="min-h-screen bg-white text-black flex items-center justify-center p-5"
    >
      <div className="w-full max-w-md">
        <p className="mb-6 text-xl font-black tracking-widest">ZELLOO</p>
        {!valid ? (
          <p role="alert" className="text-base">
            {copy.invalid}
          </p>
        ) : done ? (
          <p role="status" className="text-base font-semibold">
            {copy.done}
          </p>
        ) : (
          <form action={unsubscribe}>
            <h1 className="text-2xl font-black text-balance">{copy.title}</h1>
            <p className="mt-3 text-base text-gray-600 text-pretty">{copy.body}</p>
            <button
              type="submit"
              className="mt-6 flex min-h-12 w-full items-center justify-center rounded-xl bg-black px-4 text-base font-bold text-white"
            >
              {copy.button}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
