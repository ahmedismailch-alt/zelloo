import type { Lang } from "@/components/landing/lang-context"

export type StartScreenshot = {
  // File inside /public/start/, e.g. "/start/dashboard-orders.png"
  src: string
  width: number
  height: number
  alt: Record<Lang, string>
  caption: Record<Lang, string>
  // Set to true only after checking the image shows no customer name, phone number or email.
  reviewedNoPersonalData: boolean
}

export type StartVideo = {
  // File inside /public/start/, e.g. "/start/zelloo-demo.mp4"
  src: string
  poster?: string
  title: Record<Lang, string>
}

// While this list is empty, or no entry is reviewed, the screenshot section stays hidden.
export const startScreenshots: StartScreenshot[] = [
  {
    src: "/start/dashboard-qr.webp",
    width: 900,
    height: 1493,
    alt: {
      de: "Zelloo-Dashboard: Seite „QR-Codes für Tische“ mit Restaurant-Link und QR-Code",
      fr: "Tableau de bord Zelloo : page « Codes QR pour les tables » avec lien du restaurant et code QR",
      it: "Dashboard Zelloo: pagina «Codici QR per i tavoli» con link del ristorante e codice QR",
      en: "Zelloo dashboard: “QR codes for tables” page with restaurant link and QR code",
      ar: "لوحة تحكم Zelloo: صفحة «رموز QR للطاولات» مع رابط المطعم ورمز QR",
      tr: "Zelloo paneli: restoran bağlantısı ve QR kodu içeren «Masalar için QR kodları» sayfası",
    },
    caption: {
      de: "QR-Codes für jeden Tisch – Gäste scannen und bestellen direkt.",
      fr: "Des codes QR pour chaque table : les clients scannent et commandent directement.",
      it: "Codici QR per ogni tavolo: gli ospiti scansionano e ordinano direttamente.",
      en: "QR codes for every table: guests scan and order directly.",
      ar: "رمز QR لكل طاولة – يمسح الضيوف الرمز ويطلبون مباشرة.",
      tr: "Her masa için QR kodu: misafirler tarar ve doğrudan sipariş verir.",
    },
    reviewedNoPersonalData: true,
  },
  {
    src: "/start/dashboard-marketing.webp",
    width: 900,
    height: 1967,
    alt: {
      de: "Zelloo-Dashboard: Marketing-Seite mit Tischaufsteller-Vorlage und QR-Code",
      fr: "Tableau de bord Zelloo : page Marketing avec modèle de chevalet de table et code QR",
      it: "Dashboard Zelloo: pagina Marketing con modello di segnatavolo e codice QR",
      en: "Zelloo dashboard: marketing page with table stand template and QR code",
      ar: "لوحة تحكم Zelloo: صفحة التسويق مع قالب حامل الطاولة ورمز QR",
      tr: "Zelloo paneli: masa standı şablonu ve QR kodu içeren pazarlama sayfası",
    },
    caption: {
      de: "Fertige Marketing-Vorlagen: Tischaufsteller, Poster und Social Media.",
      fr: "Modèles marketing prêts à l'emploi : chevalets de table, affiches et réseaux sociaux.",
      it: "Modelli di marketing pronti: segnatavolo, poster e social media.",
      en: "Ready-made marketing templates: table stands, posters and social media.",
      ar: "قوالب تسويقية جاهزة: حوامل الطاولات والملصقات ووسائل التواصل الاجتماعي.",
      tr: "Hazır pazarlama şablonları: masa standları, posterler ve sosyal medya.",
    },
    reviewedNoPersonalData: true,
  },
  {
    src: "/start/dashboard-logo-farbe.webp",
    width: 900,
    height: 1282,
    alt: {
      de: "Zelloo-Dashboard: Einstellungen „Logo und Farbe“ mit Farbdesigns und Akzentfarben",
      fr: "Tableau de bord Zelloo : réglages « Logo et couleur » avec thèmes et couleurs d'accent",
      it: "Dashboard Zelloo: impostazioni «Logo e colore» con temi e colori di accento",
      en: "Zelloo dashboard: “Logo and colour” settings with colour themes and accent colours",
      ar: "لوحة تحكم Zelloo: إعدادات «الشعار واللون» مع سمات الألوان وألوان التمييز",
      tr: "Zelloo paneli: renk temaları ve vurgu renkleri içeren «Logo ve renk» ayarları",
    },
    caption: {
      de: "Ihr Logo, Ihre Farben – die Bestellseite im eigenen Design.",
      fr: "Votre logo, vos couleurs : la page de commande à votre image.",
      it: "Il tuo logo, i tuoi colori: la pagina d'ordine nel tuo stile.",
      en: "Your logo, your colours: the order page in your own design.",
      ar: "شعارك وألوانك – صفحة الطلب بتصميمك الخاص.",
      tr: "Logonuz, renkleriniz: sipariş sayfası kendi tasarımınızda.",
    },
    reviewedNoPersonalData: true,
  },
]

// While this is null, the video section stays hidden.
export const startVideo: StartVideo | null = null
