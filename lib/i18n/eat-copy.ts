import type { Lang } from "@/components/landing/lang-context"

export type EatCopy = {
  headline: string
  points: [string, string, string]
  results: (count: number) => string
  clearFilters: string
  share: string
  shareLabel: (name: string) => string
  linkCopied: string
  emptyTitle: string
  emptyText: string
  suggest: string
  suggestSubject: string
  remember: string
  restaurantsCount: (count: number) => string
}

export const eatCopy: Record<Lang, EatCopy> = {
  de: {
    headline: "Direkt bei Restaurants in Ihrer Nähe bestellen",
    points: [
      "0% Kommission – keine Plattform dazwischen",
      "Bezahlt wird bei Abholung oder Lieferung",
      "Ihre Bestellung geht direkt ans Lokal",
    ],
    results: (count) => (count === 1 ? "1 Ergebnis" : `${count} Ergebnisse`),
    clearFilters: "Filter zurücksetzen",
    share: "Teilen",
    shareLabel: (name) => `${name} teilen`,
    linkCopied: "Link kopiert",
    emptyTitle: "Bald hier: Restaurants in Ihrer Nähe",
    emptyText: "Die ersten Lokale werden gerade eingetragen. Kennen Sie ein Restaurant, das hier fehlt?",
    suggest: "Restaurant vorschlagen",
    suggestSubject: "Restaurant-Vorschlag für Zelloo Eat",
    remember: "Standort auf diesem Gerät merken",
    restaurantsCount: (count) => (count === 1 ? "1 Restaurant" : `${count} Restaurants`),
  },
  fr: {
    headline: "Commandez directement auprès des restaurants près de chez vous",
    points: [
      "0 % de commission – aucune plateforme entre vous et le restaurant",
      "Paiement au retrait ou à la livraison",
      "Votre commande arrive directement au restaurant",
    ],
    results: (count) => (count === 1 ? "1 résultat" : `${count} résultats`),
    clearFilters: "Réinitialiser les filtres",
    share: "Partager",
    shareLabel: (name) => `Partager ${name}`,
    linkCopied: "Lien copié",
    emptyTitle: "Bientôt ici : des restaurants près de chez vous",
    emptyText: "Les premiers établissements sont en cours d'ajout. Un restaurant manque ? Dites-le-nous.",
    suggest: "Suggérer un restaurant",
    suggestSubject: "Suggestion de restaurant pour Zelloo Eat",
    remember: "Mémoriser la position sur cet appareil",
    restaurantsCount: (count) => (count === 1 ? "1 restaurant" : `${count} restaurants`),
  },
  it: {
    headline: "Ordina direttamente dai ristoranti vicino a te",
    points: [
      "0% di commissione – nessuna piattaforma in mezzo",
      "Si paga al ritiro o alla consegna",
      "Il tuo ordine arriva direttamente al locale",
    ],
    results: (count) => (count === 1 ? "1 risultato" : `${count} risultati`),
    clearFilters: "Azzera i filtri",
    share: "Condividi",
    shareLabel: (name) => `Condividi ${name}`,
    linkCopied: "Link copiato",
    emptyTitle: "Presto qui: ristoranti vicino a te",
    emptyText: "I primi locali vengono inseriti proprio ora. Manca un ristorante? Segnalacelo.",
    suggest: "Suggerisci un ristorante",
    suggestSubject: "Suggerimento di un ristorante per Zelloo Eat",
    remember: "Ricorda la posizione su questo dispositivo",
    restaurantsCount: (count) => (count === 1 ? "1 ristorante" : `${count} ristoranti`),
  },
  en: {
    headline: "Order directly from restaurants near you",
    points: [
      "0% commission – no platform in between",
      "Pay on pickup or delivery",
      "Your order goes straight to the restaurant",
    ],
    results: (count) => (count === 1 ? "1 result" : `${count} results`),
    clearFilters: "Clear filters",
    share: "Share",
    shareLabel: (name) => `Share ${name}`,
    linkCopied: "Link copied",
    emptyTitle: "Coming soon: restaurants near you",
    emptyText: "The first places are being added right now. Is a restaurant missing? Let us know.",
    suggest: "Suggest a restaurant",
    suggestSubject: "Restaurant suggestion for Zelloo Eat",
    remember: "Remember my location on this device",
    restaurantsCount: (count) => (count === 1 ? "1 restaurant" : `${count} restaurants`),
  },
  ar: {
    headline: "اطلب مباشرة من المطاعم القريبة منك",
    points: [
      "عمولة 0% – بدون منصة وسيطة",
      "الدفع عند الاستلام أو التوصيل",
      "طلبك يصل مباشرة إلى المطعم",
    ],
    results: (count) => (count === 1 ? "نتيجة واحدة" : `${count} نتائج`),
    clearFilters: "إعادة ضبط الفلاتر",
    share: "مشاركة",
    shareLabel: (name) => `مشاركة ${name}`,
    linkCopied: "تم نسخ الرابط",
    emptyTitle: "قريباً هنا: مطاعم بالقرب منك",
    emptyText: "يتم الآن إضافة أول المطاعم. هل ينقصك مطعم؟ أخبرنا به.",
    suggest: "اقترح مطعماً",
    suggestSubject: "اقتراح مطعم لـ Zelloo Eat",
    remember: "تذكّر موقعي على هذا الجهاز",
    restaurantsCount: (count) => (count === 1 ? "مطعم واحد" : `${count} مطاعم`),
  },
  tr: {
    headline: "Yakınınızdaki restoranlardan doğrudan sipariş verin",
    points: [
      "%0 komisyon – araya platform girmez",
      "Ödeme teslim alırken veya teslimatta yapılır",
      "Siparişiniz doğrudan restorana gider",
    ],
    results: (count) => `${count} sonuç`,
    clearFilters: "Filtreleri sıfırla",
    share: "Paylaş",
    shareLabel: (name) => `${name} paylaş`,
    linkCopied: "Bağlantı kopyalandı",
    emptyTitle: "Yakında burada: yakınınızdaki restoranlar",
    emptyText: "İlk işletmeler şu anda ekleniyor. Eksik bir restoran mı var? Bize bildirin.",
    suggest: "Restoran öner",
    suggestSubject: "Zelloo Eat için restoran önerisi",
    remember: "Konumumu bu cihazda hatırla",
    restaurantsCount: (count) => `${count} restoran`,
  },
}
