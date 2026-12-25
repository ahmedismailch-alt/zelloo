import { escapeHtml } from "./email";

export type SetupStep = "menu" | "qr" | "hours" | "location";
export type ReminderLang = "de" | "fr" | "it" | "en" | "ar" | "tr";

export const REMINDER_LANGS: ReminderLang[] = ["de", "fr", "it", "en", "ar", "tr"];

export function toReminderLang(value: unknown): ReminderLang {
  return REMINDER_LANGS.includes(value as ReminderLang) ? (value as ReminderLang) : "de";
}

const SITE_URL = "https://zelloo.ch";

const STEP_PATH: Record<SetupStep, string> = {
  menu: "/menu",
  qr: "/dashboard/tables",
  hours: "/dashboard/settings#hours-title",
  location: "/dashboard/settings#google",
};

type Copy = {
  subject: string;
  intro: (name: string) => string;
  cta: string;
  help: string;
  unsubscribe: string;
  steps: Record<SetupStep, { title: string; body: string }>;
};

const COPY: Record<ReminderLang, Copy> = {
  de: {
    subject: "Ihr Zelloo-Konto ist fast bereit",
    intro: (name) =>
      `Hallo, vor Kurzem haben Sie sich mit ${name} bei Zelloo registriert. Ein Schritt fehlt noch, bis Ihre Gäste bestellen können:`,
    cta: "Jetzt weitermachen",
    help: "Bei Fragen antworten Sie einfach auf diese E-Mail.",
    unsubscribe: "Keine Setup-Erinnerungen mehr",
    steps: {
      menu: { title: "Menü hochladen", body: "Fotografieren Sie Ihre Speisekarte. Die KI liest Gerichte und Preise für Sie aus." },
      qr: { title: "QR-Codes für Ihre Tische ansehen", body: "Drucken Sie die QR-Codes aus, damit Gäste direkt bestellen können." },
      hours: { title: "Öffnungszeiten festlegen", body: "So sehen Gäste, wann Sie Bestellungen annehmen." },
      location: { title: "Ort und Adresse eintragen", body: "Damit Sie bei Google und im Zelloo-Verzeichnis gefunden werden." },
    },
  },
  fr: {
    subject: "Votre compte Zelloo est presque prêt",
    intro: (name) =>
      `Bonjour, vous vous êtes récemment inscrit chez Zelloo avec ${name}. Il manque encore une étape avant que vos clients puissent commander :`,
    cta: "Continuer maintenant",
    help: "Pour toute question, répondez simplement à cet e-mail.",
    unsubscribe: "Ne plus recevoir de rappels de configuration",
    steps: {
      menu: { title: "Importer le menu", body: "Photographiez votre carte. L'IA lit les plats et les prix pour vous." },
      qr: { title: "Voir les codes QR de vos tables", body: "Imprimez les codes QR pour que vos clients commandent directement." },
      hours: { title: "Définir les horaires d'ouverture", body: "Vos clients voient ainsi quand vous prenez des commandes." },
      location: { title: "Saisir la ville et l'adresse", body: "Pour être trouvé sur Google et dans l'annuaire Zelloo." },
    },
  },
  it: {
    subject: "Il tuo account Zelloo è quasi pronto",
    intro: (name) =>
      `Ciao, ti sei registrato di recente su Zelloo con ${name}. Manca ancora un passaggio prima che i tuoi clienti possano ordinare:`,
    cta: "Continua ora",
    help: "In caso di domande, rispondi semplicemente a questa e-mail.",
    unsubscribe: "Non ricevere più promemoria di configurazione",
    steps: {
      menu: { title: "Carica il menu", body: "Fotografa il tuo menu. L'IA legge piatti e prezzi per te." },
      qr: { title: "Guarda i codici QR per i tuoi tavoli", body: "Stampa i codici QR così i clienti possono ordinare subito." },
      hours: { title: "Imposta gli orari di apertura", body: "Così i clienti vedono quando accetti ordini." },
      location: { title: "Inserisci città e indirizzo", body: "Per essere trovato su Google e nella directory Zelloo." },
    },
  },
  en: {
    subject: "Your Zelloo account is almost ready",
    intro: (name) =>
      `Hello, you recently signed up for Zelloo with ${name}. One step is still missing before your guests can order:`,
    cta: "Continue now",
    help: "If you have any questions, just reply to this email.",
    unsubscribe: "No more setup reminders",
    steps: {
      menu: { title: "Upload your menu", body: "Take a photo of your menu. The AI reads dishes and prices for you." },
      qr: { title: "View the QR codes for your tables", body: "Print the QR codes so guests can order right away." },
      hours: { title: "Set your opening hours", body: "This shows guests when you accept orders." },
      location: { title: "Enter your city and address", body: "So you can be found on Google and in the Zelloo directory." },
    },
  },
  ar: {
    subject: "حسابك في Zelloo جاهز تقريبًا",
    intro: (name) =>
      `مرحبًا، سجّلتم مؤخرًا في Zelloo باسم ${name}. بقيت خطوة واحدة قبل أن يتمكن ضيوفكم من الطلب:`,
    cta: "تابعوا الآن",
    help: "لأي سؤال، ما عليكم سوى الرد على هذه الرسالة.",
    unsubscribe: "لا مزيد من تذكيرات الإعداد",
    steps: {
      menu: { title: "رفع القائمة", body: "صوّروا قائمة الطعام وسيقرأ الذكاء الاصطناعي الأطباق والأسعار عنكم." },
      qr: { title: "عرض رموز QR لطاولاتكم", body: "اطبعوا رموز QR ليطلب الضيوف مباشرة." },
      hours: { title: "تحديد ساعات العمل", body: "ليعرف الضيوف متى تستقبلون الطلبات." },
      location: { title: "إدخال المدينة والعنوان", body: "ليتم العثور عليكم في Google وفي دليل Zelloo." },
    },
  },
  tr: {
    subject: "Zelloo hesabınız neredeyse hazır",
    intro: (name) =>
      `Merhaba, yakın zamanda ${name} ile Zelloo'ya kaydoldunuz. Misafirleriniz sipariş verebilmeden önce bir adım daha kaldı:`,
    cta: "Şimdi devam edin",
    help: "Sorularınız için bu e-postayı yanıtlamanız yeterli.",
    unsubscribe: "Kurulum hatırlatmaları istemiyorum",
    steps: {
      menu: { title: "Menüyü yükleyin", body: "Menünüzün fotoğrafını çekin. Yapay zekâ yemekleri ve fiyatları sizin için okur." },
      qr: { title: "Masalarınızın QR kodlarını görün", body: "QR kodlarını yazdırın, misafirler hemen sipariş versin." },
      hours: { title: "Çalışma saatlerini belirleyin", body: "Misafirler siparişleri ne zaman kabul ettiğinizi görür." },
      location: { title: "Şehir ve adresi girin", body: "Google'da ve Zelloo rehberinde bulunabilmeniz için." },
    },
  },
};

type Input = {
  restaurantName: string;
  step: SetupStep;
  lang: ReminderLang;
  unsubscribeUrl: string | null;
};

export function setupReminderEmail({ restaurantName, step, lang, unsubscribeUrl }: Input) {
  const copy = COPY[lang];
  const name = restaurantName.trim() || "Zelloo";
  const intro = copy.intro(name);
  const item = copy.steps[step];
  const stepUrl = `${SITE_URL}${STEP_PATH[step]}`;
  const dir = lang === "ar" ? "rtl" : "ltr";

  const text = [
    intro,
    "",
    `${item.title}: ${item.body}`,
    "",
    `${copy.cta}: ${stepUrl}`,
    "",
    copy.help,
    "",
    "Zelloo · info@zelloo.ch",
    ...(unsubscribeUrl ? ["", `${copy.unsubscribe}: ${unsubscribeUrl}`] : []),
  ].join("\n");

  const html = `<!doctype html>
<html lang="${lang}" dir="${dir}">
  <body style="margin:0;padding:0;background:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#18181b;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f5;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border-radius:16px;padding:32px 24px;">
            <tr>
              <td>
                <p style="margin:0 0 24px;font-size:22px;font-weight:800;letter-spacing:1px;">ZELLOO</p>
                <p style="margin:0 0 20px;font-size:16px;line-height:1.6;">${escapeHtml(intro)}</p>
                <div style="margin:0 0 28px;padding:16px;border-radius:12px;background:#f4f4f5;">
                  <p style="margin:0 0 6px;font-size:18px;font-weight:700;line-height:1.4;">${escapeHtml(item.title)}</p>
                  <p style="margin:0;font-size:15px;line-height:1.6;color:#3f3f46;">${escapeHtml(item.body)}</p>
                </div>
                <a href="${escapeHtml(stepUrl)}" style="display:inline-block;background:#ff6600;color:#000000;font-weight:700;font-size:16px;text-decoration:none;padding:14px 28px;border-radius:10px;">${escapeHtml(copy.cta)}</a>
                <p style="margin:28px 0 0;font-size:14px;line-height:1.6;color:#52525b;">${escapeHtml(copy.help)}</p>
                <p style="margin:24px 0 0;font-size:13px;line-height:1.6;color:#71717a;">Zelloo · info@zelloo.ch${
                  unsubscribeUrl
                    ? `<br /><a href="${escapeHtml(unsubscribeUrl)}" style="color:#71717a;text-decoration:underline;">${escapeHtml(copy.unsubscribe)}</a>`
                    : ""
                }</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject: copy.subject, html, text };
}
