import type { OrderLang } from "./order-i18n";

export const CALL_KINDS = ["service", "bill"] as const;
export type CallKind = (typeof CALL_KINDS)[number];

export const SERVICE_REASONS = ["help", "water", "order", "other"] as const;
export type ServiceReason = (typeof SERVICE_REASONS)[number];

export const BILL_METHODS = ["twint", "card", "cash"] as const;
export type BillMethod = (typeof BILL_METHODS)[number];

export const MAX_FEEDBACK_COMMENT = 500;

export type TableActionSettings = {
  service: boolean;
  bill: boolean;
  feedback: boolean;
};

export const DEFAULT_TABLE_ACTIONS: TableActionSettings = {
  service: true,
  bill: true,
  feedback: true,
};

export function parseCallKind(value: unknown): CallKind {
  return typeof value === "string" && (CALL_KINDS as readonly string[]).includes(value)
    ? (value as CallKind)
    : "service";
}

// Only values from the allowlist are stored, never free text.
export function parseCallDetail(kind: CallKind, value: unknown): string | null {
  const allowed: readonly string[] = kind === "bill" ? BILL_METHODS : SERVICE_REASONS;
  return typeof value === "string" && allowed.includes(value) ? value : null;
}

const REASON_LABELS_DE: Record<ServiceReason, string> = {
  help: "Hilfe",
  water: "Wasser",
  order: "Nachbestellung",
  other: "Anderes",
};

const METHOD_LABELS_DE: Record<BillMethod, string> = {
  twint: "TWINT",
  card: "Karte",
  cash: "Bar",
};

// German label shown to the restaurant staff.
export function describeCall(kind: string | null | undefined, detail: string | null | undefined) {
  if (kind === "bill") {
    const method = METHOD_LABELS_DE[detail as BillMethod];
    return method ? `Rechnung (${method})` : "Rechnung";
  }
  const reason = REASON_LABELS_DE[detail as ServiceReason];
  return reason ? `Service: ${reason}` : "Service";
}

export type TableActionStrings = {
  heading: string;
  service: string;
  bill: string;
  feedback: string;
  serviceTitle: string;
  billTitle: string;
  feedbackTitle: string;
  reasons: Record<ServiceReason, string>;
  methods: Record<BillMethod, string>;
  commentLabel: string;
  commentPlaceholder: string;
  send: string;
  sending: string;
  close: string;
  sentCall: string;
  sentFeedback: string;
  error: string;
  pickRating: string;
  star: (n: number) => string;
};

export const TABLE_ACTION_STRINGS: Record<OrderLang, TableActionStrings> = {
  de: {
    heading: "Am Tisch",
    service: "Service rufen",
    bill: "Rechnung",
    feedback: "Zufriedenheit",
    serviceTitle: "Wobei können wir helfen?",
    billTitle: "Wie möchten Sie bezahlen?",
    feedbackTitle: "Wie zufrieden sind Sie?",
    reasons: { help: "Hilfe", water: "Wasser", order: "Nachbestellung", other: "Anderes" },
    methods: { twint: "TWINT", card: "Karte", cash: "Bar" },
    commentLabel: "Kommentar (optional)",
    commentPlaceholder: "Was können wir besser machen?",
    send: "Senden",
    sending: "Wird gesendet...",
    close: "Schliessen",
    sentCall: "Gesendet – das Team ist informiert.",
    sentFeedback: "Danke für Ihr Feedback!",
    error: "Das hat leider nicht geklappt. Bitte winken Sie kurz.",
    pickRating: "Bitte Sterne wählen.",
    star: (n) => `${n} von 5 Sternen`,
  },
  fr: {
    heading: "À table",
    service: "Appeler le service",
    bill: "Addition",
    feedback: "Satisfaction",
    serviceTitle: "En quoi pouvons-nous vous aider ?",
    billTitle: "Comment souhaitez-vous payer ?",
    feedbackTitle: "Êtes-vous satisfait ?",
    reasons: { help: "Aide", water: "Eau", order: "Commande suppl.", other: "Autre" },
    methods: { twint: "TWINT", card: "Carte", cash: "Espèces" },
    commentLabel: "Commentaire (facultatif)",
    commentPlaceholder: "Que pouvons-nous améliorer ?",
    send: "Envoyer",
    sending: "Envoi...",
    close: "Fermer",
    sentCall: "Envoyé – l'équipe est informée.",
    sentFeedback: "Merci pour votre avis !",
    error: "Échec de l'envoi. Faites signe au personnel, s'il vous plaît.",
    pickRating: "Veuillez choisir des étoiles.",
    star: (n) => `${n} sur 5 étoiles`,
  },
  it: {
    heading: "Al tavolo",
    service: "Chiama il servizio",
    bill: "Conto",
    feedback: "Soddisfazione",
    serviceTitle: "Come possiamo aiutarti?",
    billTitle: "Come vuoi pagare?",
    feedbackTitle: "Quanto sei soddisfatto?",
    reasons: { help: "Aiuto", water: "Acqua", order: "Altro ordine", other: "Altro" },
    methods: { twint: "TWINT", card: "Carta", cash: "Contanti" },
    commentLabel: "Commento (facoltativo)",
    commentPlaceholder: "Cosa possiamo migliorare?",
    send: "Invia",
    sending: "Invio...",
    close: "Chiudi",
    sentCall: "Inviato – il team è stato informato.",
    sentFeedback: "Grazie per il tuo feedback!",
    error: "Invio non riuscito. Fai un cenno al personale, per favore.",
    pickRating: "Scegli le stelle.",
    star: (n) => `${n} stelle su 5`,
  },
  en: {
    heading: "At your table",
    service: "Call service",
    bill: "Bill",
    feedback: "Feedback",
    serviceTitle: "How can we help?",
    billTitle: "How would you like to pay?",
    feedbackTitle: "How was your visit?",
    reasons: { help: "Help", water: "Water", order: "Order more", other: "Other" },
    methods: { twint: "TWINT", card: "Card", cash: "Cash" },
    commentLabel: "Comment (optional)",
    commentPlaceholder: "What could we do better?",
    send: "Send",
    sending: "Sending...",
    close: "Close",
    sentCall: "Sent – the team has been notified.",
    sentFeedback: "Thank you for your feedback!",
    error: "That didn't work. Please wave to the staff.",
    pickRating: "Please choose a star rating.",
    star: (n) => `${n} out of 5 stars`,
  },
  ar: {
    heading: "على الطاولة",
    service: "نادِ الخدمة",
    bill: "الحساب",
    feedback: "رضاك",
    serviceTitle: "كيف نساعدك؟",
    billTitle: "كيف تريد أن تدفع؟",
    feedbackTitle: "ما مدى رضاك؟",
    reasons: { help: "مساعدة", water: "ماء", order: "طلب إضافي", other: "أخرى" },
    methods: { twint: "TWINT", card: "بطاقة", cash: "نقداً" },
    commentLabel: "تعليق (اختياري)",
    commentPlaceholder: "ماذا يمكننا أن نحسّن؟",
    send: "إرسال",
    sending: "جارٍ الإرسال...",
    close: "إغلاق",
    sentCall: "تم الإرسال – الفريق على علم.",
    sentFeedback: "شكراً على رأيك!",
    error: "تعذّر الإرسال. من فضلك أشر إلى الموظف.",
    pickRating: "من فضلك اختر عدد النجوم.",
    star: (n) => `${n} من 5 نجوم`,
  },
  tr: {
    heading: "Masanızda",
    service: "Servis çağır",
    bill: "Hesap",
    feedback: "Memnuniyet",
    serviceTitle: "Nasıl yardımcı olabiliriz?",
    billTitle: "Nasıl ödemek istersiniz?",
    feedbackTitle: "Ne kadar memnunsunuz?",
    reasons: { help: "Yardım", water: "Su", order: "Ek sipariş", other: "Diğer" },
    methods: { twint: "TWINT", card: "Kart", cash: "Nakit" },
    commentLabel: "Yorum (isteğe bağlı)",
    commentPlaceholder: "Neyi daha iyi yapabiliriz?",
    send: "Gönder",
    sending: "Gönderiliyor...",
    close: "Kapat",
    sentCall: "Gönderildi – ekip bilgilendirildi.",
    sentFeedback: "Geri bildiriminiz için teşekkürler!",
    error: "Gönderilemedi. Lütfen personele el sallayın.",
    pickRating: "Lütfen yıldız seçin.",
    star: (n) => `5 üzerinden ${n} yıldız`,
  },
};
