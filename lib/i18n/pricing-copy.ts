import type { Lang } from "@/components/landing/lang-context"

export type PricingCopy = {
  loading: string
  back: string
  subscribeTitle: string
  title: string
  intro: string
  twoMonthsFree: string
  perMonth: string
  perYear: string
  equalsBefore: string
  equalsAfter: string
  features: [string, string, string, string]
  subscribe: string
  backToDashboard: string
  trialCta: string
  backToHome: string
  planMonthly: string
  planYearly: string
}

export const pricingCopy: Record<Lang, PricingCopy> = {
  de: {
    loading: "Wird geladen...",
    back: "← Zurück zur Auswahl",
    subscribeTitle: "Abonnieren",
    title: "Preise",
    intro: "Ein Preis, keine Provision pro Bestellung. Jederzeit kündbar. Preise ohne MWST (nicht MWST-pflichtig).",
    twoMonthsFree: "2 Monate gratis",
    perMonth: "Monat",
    perYear: "Jahr",
    equalsBefore: "entspricht",
    equalsAfter: "/ Monat",
    features: [
      "Unbegrenzte Bestellungen",
      "QR-Code Bestellsystem je Tisch",
      "KI-Speisekarten-Erkennung",
      "Keine Provision pro Bestellung",
    ],
    subscribe: "Jetzt abonnieren",
    backToDashboard: "Zurück zum Dashboard",
    trialCta: "15 Tage gratis testen",
    backToHome: "Zur Startseite",
    planMonthly: "Monatlich",
    planYearly: "Jährlich",
  },
  fr: {
    loading: "Chargement...",
    back: "← Retour au choix",
    subscribeTitle: "S'abonner",
    title: "Tarifs",
    intro: "Un seul prix, aucune commission par commande. Annulable à tout moment. Prix sans TVA (non assujetti à la TVA).",
    twoMonthsFree: "2 mois gratuits",
    perMonth: "mois",
    perYear: "an",
    equalsBefore: "soit",
    equalsAfter: "/ mois",
    features: [
      "Commandes illimitées",
      "Système de commande par code QR pour chaque table",
      "Reconnaissance IA du menu",
      "Aucune commission par commande",
    ],
    subscribe: "S'abonner maintenant",
    backToDashboard: "Retour au tableau de bord",
    trialCta: "Essayer 15 jours gratuitement",
    backToHome: "Retour à l'accueil",
    planMonthly: "Mensuel",
    planYearly: "Annuel",
  },
  it: {
    loading: "Caricamento...",
    back: "← Torna alla scelta",
    subscribeTitle: "Abbonati",
    title: "Prezzi",
    intro: "Un solo prezzo, nessuna commissione per ordine. Disdici quando vuoi. Prezzi senza IVA (non soggetti a IVA).",
    twoMonthsFree: "2 mesi gratis",
    perMonth: "mese",
    perYear: "anno",
    equalsBefore: "equivale a",
    equalsAfter: "/ mese",
    features: [
      "Ordini illimitati",
      "Sistema di ordinazione con codice QR per ogni tavolo",
      "Riconoscimento IA del menu",
      "Nessuna commissione per ordine",
    ],
    subscribe: "Abbonati ora",
    backToDashboard: "Torna alla dashboard",
    trialCta: "Prova 15 giorni gratis",
    backToHome: "Torna alla home",
    planMonthly: "Mensile",
    planYearly: "Annuale",
  },
  en: {
    loading: "Loading...",
    back: "← Back to selection",
    subscribeTitle: "Subscribe",
    title: "Pricing",
    intro: "One price, no commission per order. Cancel anytime. Prices exclude VAT (not VAT-registered).",
    twoMonthsFree: "2 months free",
    perMonth: "month",
    perYear: "year",
    equalsBefore: "equals",
    equalsAfter: "/ month",
    features: [
      "Unlimited orders",
      "QR code ordering for every table",
      "AI menu recognition",
      "No commission per order",
    ],
    subscribe: "Subscribe now",
    backToDashboard: "Back to dashboard",
    trialCta: "Try free for 15 days",
    backToHome: "Back to home",
    planMonthly: "Monthly",
    planYearly: "Yearly",
  },
  ar: {
    loading: "جارٍ التحميل...",
    back: "← العودة إلى الاختيار",
    subscribeTitle: "اشتراك",
    title: "الأسعار",
    intro: "سعر واحد، بدون عمولة على كل طلب. إلغاء في أي وقت. الأسعار بدون MWST (غير خاضع لضريبة القيمة المضافة).",
    twoMonthsFree: "شهران مجاناً",
    perMonth: "شهر",
    perYear: "سنة",
    equalsBefore: "يعادل",
    equalsAfter: "/ شهر",
    features: [
      "طلبات غير محدودة",
      "نظام طلب برمز QR لكل طاولة",
      "تعرّف بالذكاء الاصطناعي على قائمة الطعام",
      "بدون عمولة على كل طلب",
    ],
    subscribe: "اشتركوا الآن",
    backToDashboard: "العودة إلى لوحة التحكم",
    trialCta: "جرّبوا 15 يوماً مجاناً",
    backToHome: "العودة إلى الرئيسية",
    planMonthly: "شهري",
    planYearly: "سنوي",
  },
  tr: {
    loading: "Yükleniyor...",
    back: "← Seçime geri dön",
    subscribeTitle: "Abone ol",
    title: "Fiyatlar",
    intro: "Tek fiyat, sipariş başına komisyon yok. İstediğiniz zaman iptal. Fiyatlara KDV (MWST) dahil değildir; KDV mükellefi değiliz.",
    twoMonthsFree: "2 ay ücretsiz",
    perMonth: "ay",
    perYear: "yıl",
    equalsBefore: "aylık",
    equalsAfter: "karşılığı",
    features: [
      "Sınırsız sipariş",
      "Her masa için QR kodlu sipariş sistemi",
      "Yapay zekâ ile menü tanıma",
      "Sipariş başına komisyon yok",
    ],
    subscribe: "Hemen abone ol",
    backToDashboard: "Panele geri dön",
    trialCta: "15 gün ücretsiz dene",
    backToHome: "Ana sayfaya dön",
    planMonthly: "Aylık",
    planYearly: "Yıllık",
  },
}
