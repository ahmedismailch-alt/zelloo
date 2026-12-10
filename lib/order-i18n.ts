export const ORDER_LANGS = ["de", "fr", "it", "en", "ar", "tr"] as const;
export type OrderLang = (typeof ORDER_LANGS)[number];

export const LANG_LABELS: Record<OrderLang, string> = {
  de: "DE",
  fr: "FR",
  it: "IT",
  en: "EN",
  ar: "عربي",
  tr: "TR",
};

export const LANG_STORAGE_KEY = "zelloo-lang";
const LEGACY_LANG_STORAGE_KEY = "zelloo-order-lang";

export function isOrderLang(value: unknown): value is OrderLang {
  return typeof value === "string" && (ORDER_LANGS as readonly string[]).includes(value);
}

export function readSavedLang(): OrderLang | null {
  try {
    const shared = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (isOrderLang(shared)) return shared;
    const legacy = window.localStorage.getItem(LEGACY_LANG_STORAGE_KEY);
    return isOrderLang(legacy) ? legacy : null;
  } catch {
    return null;
  }
}

export function detectLang(languages: readonly string[]): OrderLang {
  for (const entry of languages) {
    const code = entry.toLowerCase().split("-")[0];
    if (isOrderLang(code)) return code;
  }
  return "de";
}

export type OrderStrings = {
  languageLabel: string;
  table: (table: string) => string;
  payAtCounter: string;
  contactPhone: (phone: string) => string;
  menuUnavailableTitle: string;
  menuUnavailableText: string;
  menuLabel: string;
  otherCategory: string;
  searchPlaceholder: string;
  allCategories: string;
  searchNoResults: string;
  add: (name: string) => string;
  remove: (name: string) => string;
  itemNotePlaceholder: string;
  popularBadge: string;
  dealBadge: string;
  dealWasPrice: string;
  dealNowPrice: string;
  upsellTitle: string;
  shareButton: string;
  shareMessage: (name: string) => string;
  shareCopied: string;
  aiTitle: string;
  aiExample: string;
  aiLabel: string;
  aiPlaceholder: string;
  aiSubmit: string;
  aiLoading: string;
  aiAdded: (count: number) => string;
  aiAddedOne: (quantity: number, name: string) => string;
  aiNotFound: (list: string) => string;
  aiNothing: string;
  aiError: string;
  micStart: string;
  micStop: string;
  micListening: string;
  micTranscribing: string;
  micDenied: string;
  micUnsupported: string;
  micError: string;
  didYouMean: string;
  confirmChoice: string;
  viewCart: (count: number) => string;
  closeCart: string;
  nameLabel: string;
  nameLabelRequired: string;
  phoneLabel: string;
  phoneLabelOptional: string;
  phonePlaceholder: string;
  noTableHint: string;
  missingContactError: string;
  orderTypeLabel: string;
  pickupOption: string;
  deliveryOption: string;
  addressLabel: string;
  addressPlaceholder: string;
  missingAddressError: string;
  noteLabel: string;
  notePlaceholder: string;
  finalPriceInfo: string;
  sending: string;
  order: (total: string) => string;
  sendError: string;
  statusLabel: string;
  steps: { new: string; accepted: string; preparing: string; ready: string };
  badgeSent: string;
  pickupNumber: string;
  pausedTitle: string;
  pausedText: string;
  pausedError: string;
  unavailableTitle: string;
  unavailableText: string;
  prepTime: (minutes: number) => string;
  waitTime: (minutes: number) => string;
  busyNotice: string;
  closedTitle: string;
  closedText: string;
  opensToday: (time: string) => string;
  opensTomorrow: (time: string) => string;
  opensOnDay: (day: string, time: string) => string;
  closedError: string;
  chooseOptions: string;
  requiredOption: string;
  optionalOption: string;
  pickOne: string;
  pickAny: string;
  addToCart: (price: string) => string;
  optionsMissingError: string;
  pickUpTo: (max: number) => string;
  extraCostNote: string;
  drinksTitle: string;
  addQtyToCart: (quantity: number, price: string) => string;
  subtotalLabel: string;
  deliveryFeeLabel: string;
  deliveryMinInfo: (min: string) => string;
  minOrderError: (min: string) => string;
  zoneError: string;
  addressNotFoundError: string;
  deliveryTimeInfo: (minutes: number) => string;
  pickupTimeLabel: string;
  pickupAsap: string;
  pickupAt: (time: string) => string;
  pickupTimeError: string;
  reorderButton: string;
  reorderAdded: string;
  reorderUnavailable: string;
  badgeReady: string;
  badgeCancelled: string;
  cancelReasonPrefix: string;
  cancelReasons: Record<"sold_out" | "closed" | "busy" | "mistake" | "other", string>;
  tipLabel: string;
  tipHint: string;
  tipLine: string;
  waiterCallButton: string;
  waiterCallSent: string;
  waiterCallError: string;
  headline: {
    new: string;
    accepted: string;
    preparing: string;
    ready: string;
    cancelled: string;
  };
  orderNumber: (id: string, total: string) => string;
  anotherOrder: string;
  rateTitle: string;
  rateStar: (n: number) => string;
  rateSubmit: string;
  rateThanks: string;
  rateError: string;
  rateGoogle: string;
  rateComment: string;
  notifyButton: string;
  notifyOn: string;
  notifyDenied: string;
  notifyError: string;
  loyaltyProgress: (count: number, target: number) => string;
  loyaltyReached: (reward: string) => string;
};

const de: OrderStrings = {
  languageLabel: "Sprache",
  table: (t) => `Tisch ${t}`,
  payAtCounter: "Bezahlung an der Kasse",
  contactPhone: (phone) => `Fragen? Rufen Sie an: ${phone}`,
  menuUnavailableTitle: "Speisekarte noch nicht verfügbar",
  menuUnavailableText: "Bitte bestellen Sie direkt beim Personal.",
  menuLabel: "Speisekarte",
  otherCategory: "Weitere",
  searchPlaceholder: "Speisekarte durchsuchen",
  allCategories: "Alle",
  searchNoResults: "Keine Treffer. Bitte anders suchen.",
  add: (n) => `${n} hinzufügen`,
  remove: (n) => `${n} entfernen`,
  itemNotePlaceholder: "Wunsch, z. B. ohne Zwiebeln",
  popularBadge: "Beliebt",
    dealBadge: "Angebot",
    dealWasPrice: "Statt",
    dealNowPrice: "Jetzt",
  upsellTitle: "Noch ein Getränk dazu?",
  shareButton: "Restaurant teilen",
  shareMessage: (name) => `Schau dir ${name} an – ganz einfach online bestellen mit Zelloo:`,
  shareCopied: "Link kopiert!",
  aiTitle: "Einfach schreiben, was Sie möchten",
  aiExample: "Zum Beispiel: «2 Cappuccino und ein Gipfeli»",
  aiLabel: "Bestellung in eigenen Worten",
  aiPlaceholder: "Ich hätte gerne...",
  aiSubmit: "Zum Warenkorb hinzufügen",
  aiLoading: "Wird verstanden...",
  aiAdded: (c) => `${c} Artikel zum Warenkorb hinzugefügt.`,
  aiAddedOne: (q, n) => `${q}× ${n} zum Warenkorb hinzugefügt.`,
  aiNotFound: (l) => `Nicht gefunden: ${l}`,
  aiNothing: "Keine passenden Artikel gefunden. Bitte anders formulieren.",
  aiError: "Bestellung konnte nicht verstanden werden.",
  micStart: "Tippen und sprechen",
  micStop: "Aufnahme beenden",
  micListening: "Ich höre zu...",
  micTranscribing: "Wird umgewandelt...",
  micDenied: "Kein Zugriff aufs Mikrofon. Bitte schreiben Sie Ihre Bestellung.",
  micUnsupported: "Sprachaufnahme wird hier nicht unterstützt. Bitte schreiben Sie.",
  micError: "Wir konnten Sie nicht verstehen. Bitte nochmals versuchen.",
  didYouMean: "Meinten Sie:",
  confirmChoice: "Bestätigen",
  viewCart: (c) => `Warenkorb ansehen (${c})`,
  closeCart: "Warenkorb schliessen",
  nameLabel: "Ihr Name (optional)",
  nameLabelRequired: "Ihr Name",
  phoneLabel: "Telefonnummer",
  phoneLabelOptional: "Telefonnummer (optional)",
  phonePlaceholder: "z. B. 079 123 45 67",
  noTableHint:
    "Kein Tisch gescannt. Bitte Name und Telefonnummer angeben, damit wir Sie finden können.",
  missingContactError: "Bitte Name und Telefonnummer angeben.",
  orderTypeLabel: "Abholung oder Lieferung?",
  pickupOption: "Abholung",
  deliveryOption: "Lieferung",
  addressLabel: "Lieferadresse",
  addressPlaceholder: "Strasse, Hausnummer, PLZ, Ort",
  missingAddressError: "Bitte Lieferadresse angeben.",
  noteLabel: "Hinweis (optional)",
  notePlaceholder: "z. B. Allergien",
  finalPriceInfo: "Der Endbetrag wird vom Restaurant anhand der aktuellen Preise berechnet.",
  sending: "Wird gesendet...",
  order: (t) => `Bestellen · ${t}`,
  sendError: "Bestellung konnte nicht gesendet werden.",
  statusLabel: "Bestellstatus",
  steps: { new: "Eingegangen", accepted: "Angenommen", preparing: "In Zubereitung", ready: "Bereit" },
  badgeSent: "BESTELLUNG GESENDET",
  pickupNumber: "Ihre Nummer",
  pausedTitle: "Bestellungen derzeit pausiert",
  pausedText:
    "Das Restaurant nimmt im Moment keine Bestellungen an. Bitte versuchen Sie es später erneut.",
  pausedError: "Das Restaurant nimmt gerade keine Bestellungen an.",
  unavailableTitle: "Online-Bestellung nicht verfügbar",
  unavailableText:
    "Online-Bestellungen sind bei diesem Restaurant im Moment nicht möglich. Bitte bestellen Sie direkt vor Ort oder telefonisch.",
  prepTime: (minutes) => `Fertig in ca. ${minutes} Min.`,
  waitTime: (minutes) => `Wartezeit: ca. ${minutes} Min.`,
  busyNotice: "Aktuell viel los – die Zubereitung kann etwas länger dauern.",
  closedTitle: "Restaurant derzeit geschlossen",
    closedText: "Das Restaurant ist gerade ausserhalb der Öffnungszeiten. Bitte versuchen Sie es später erneut.",
    opensToday: (time) => `Öffnet heute um ${time} Uhr.`,
    opensTomorrow: (time) => `Öffnet morgen um ${time} Uhr.`,
    opensOnDay: (day, time) => `Öffnet am ${day} um ${time} Uhr.`,
  closedError: "Das Restaurant ist derzeit geschlossen.",
  chooseOptions: "Optionen wählen",
  requiredOption: "Pflicht",
  optionalOption: "Optional",
  pickOne: "Eine Auswahl",
  pickAny: "Mehrfachauswahl möglich",
  addToCart: (p) => `In den Warenkorb · ${p}`,
    optionsMissingError: "Bitte alle Pflichtoptionen wählen.",
    pickUpTo: (n) => `Wähle bis zu ${n}`,
    extraCostNote: "Es können zusätzliche Kosten anfallen.",
    drinksTitle: "Getränke hinzufügen",
    addQtyToCart: (q, p) => `${q} in den Warenkorb · ${p}`,
  subtotalLabel: "Zwischensumme",
  deliveryFeeLabel: "Liefergebühr",
  deliveryMinInfo: (m) => `Mindestbestellwert für Lieferung: ${m}`,
  minOrderError: (m) => `Mindestbestellwert für Lieferung: ${m}`,
  zoneError: "Wir liefern leider nicht an diese Adresse.",
  addressNotFoundError: "Adresse nicht gefunden. Bitte mit Strasse, PLZ und Ort angeben.",
  deliveryTimeInfo: (m) => `Lieferzeit: ca. ${m} Min.`,
  pickupTimeLabel: "Abholzeit",
  pickupAsap: "So schnell wie möglich",
  pickupAt: (time) => `Abholung um ${time} Uhr`,
  pickupTimeError: "Diese Abholzeit ist nicht mehr verfügbar. Bitte eine andere wählen.",
  reorderButton: "Letzte Bestellung wiederholen",
  reorderAdded: "Letzte Bestellung wurde in den Warenkorb gelegt.",
  reorderUnavailable: "Einige Artikel der letzten Bestellung sind nicht mehr verfügbar.",
  badgeReady: "BEREIT",
  badgeCancelled: "STORNIERT",
  cancelReasonPrefix: "Grund",
  cancelReasons: {
    sold_out: "Ein Artikel ist leider ausverkauft",
    closed: "Wir haben leider geschlossen",
    busy: "Es ist gerade zu viel los",
    mistake: "Die Bestellung war fehlerhaft",
    other: "Anderer Grund",
  },
  tipLabel: "Trinkgeld (freiwillig)",
  tipHint: "Betrag in CHF, Sie bestimmen selbst",
  tipLine: "Trinkgeld",
  waiterCallButton: "Kellner rufen",
  waiterCallSent: "Der Kellner wurde benachrichtigt und kommt gleich.",
  waiterCallError: "Der Kellner konnte nicht gerufen werden. Bitte winken Sie kurz.",
  headline: {
    new: "Danke! Ihre Bestellung ist eingegangen.",
    accepted: "Ihre Bestellung wurde angenommen.",
    preparing: "Ihre Bestellung wird zubereitet.",
    ready: "Ihre Bestellung ist bereit!",
    cancelled: "Ihre Bestellung wurde storniert.",
  },
  orderNumber: (id, t) => `Nr. #${id} · ${t} · Bezahlung an der Kasse`,
  anotherOrder: "Weitere Bestellung",
  rateTitle: "Wie war Ihre Bestellung?",
  rateStar: (n) => `${n} von 5 Sternen`,
  rateSubmit: "Bewertung senden",
  rateThanks: "Danke für Ihre Bewertung!",
  rateError: "Bewertung konnte nicht gesendet werden.",
  rateGoogle: "Auch auf Google bewerten",
  rateComment: "Möchten Sie etwas hinzufügen? (optional)",
  notifyButton: "Benachrichtigen, wenn bereit",
  notifyOn: "Sie werden benachrichtigt, sobald Ihre Bestellung bereit ist.",
  notifyDenied: "Benachrichtigungen sind im Browser blockiert.",
  notifyError: "Benachrichtigung konnte nicht aktiviert werden.",
  loyaltyProgress: (count, target) =>
    `Treuepunkte: ${count} von ${target} Bestellungen. Noch ${Math.max(target - count, 0)} bis zur Belohnung!`,
  loyaltyReached: (reward) => `Geschafft! Sie haben sich ${reward} verdient.`,
};

const fr: OrderStrings = {
  languageLabel: "Langue",
  table: (t) => `Table ${t}`,
  payAtCounter: "Paiement à la caisse",
  contactPhone: (phone) => `Des questions ? Appelez : ${phone}`,
  menuUnavailableTitle: "Carte pas encore disponible",
  menuUnavailableText: "Veuillez commander directement auprès du personnel.",
  menuLabel: "Carte",
  otherCategory: "Autres",
  searchPlaceholder: "Rechercher dans la carte",
  allCategories: "Tout",
  searchNoResults: "Aucun résultat. Essayez une autre recherche.",
  add: (n) => `Ajouter ${n}`,
  remove: (n) => `Retirer ${n}`,
  itemNotePlaceholder: "Souhait, p. ex. sans oignons",
  popularBadge: "Populaire",
    dealBadge: "Offre",
    dealWasPrice: "Au lieu de",
    dealNowPrice: "Maintenant",
  upsellTitle: "Une boisson en plus ?",
  shareButton: "Partager le restaurant",
  shareMessage: (name) => `Découvre ${name} – commande facilement en ligne avec Zelloo :`,
  shareCopied: "Lien copié !",
  aiTitle: "Écrivez simplement ce que vous voulez",
  aiExample: "Par exemple : «2 cappuccinos et un croissant»",
  aiLabel: "Commande avec vos propres mots",
  aiPlaceholder: "Je voudrais...",
  aiSubmit: "Ajouter au panier",
  aiLoading: "Analyse en cours...",
  aiAdded: (c) => `${c} article(s) ajouté(s) au panier.`,
  aiAddedOne: (q, n) => `${q}× ${n} ajouté au panier.`,
  aiNotFound: (l) => `Introuvable : ${l}`,
  aiNothing: "Aucun article correspondant. Veuillez reformuler.",
  aiError: "La commande n'a pas pu être comprise.",
  micStart: "Touchez et parlez",
  micStop: "Arrêter l'enregistrement",
  micListening: "Je vous écoute...",
  micTranscribing: "Conversion en cours...",
  micDenied: "Pas d'accès au micro. Veuillez écrire votre commande.",
  micUnsupported: "L'enregistrement vocal n'est pas pris en charge ici. Veuillez écrire.",
  micError: "Nous n'avons pas pu vous comprendre. Veuillez réessayer.",
  didYouMean: "Vouliez-vous dire :",
  confirmChoice: "Confirmer",
  viewCart: (c) => `Voir le panier (${c})`,
  closeCart: "Fermer le panier",
  nameLabel: "Votre nom (facultatif)",
  nameLabelRequired: "Votre nom",
  phoneLabel: "Numéro de téléphone",
  phoneLabelOptional: "Numéro de téléphone (facultatif)",
  phonePlaceholder: "p. ex. 079 123 45 67",
  noTableHint:
    "Aucune table scannée. Merci d'indiquer votre nom et votre numéro de téléphone pour que nous puissions vous retrouver.",
  missingContactError: "Merci d'indiquer votre nom et votre numéro de téléphone.",
  orderTypeLabel: "À emporter ou livraison ?",
  pickupOption: "À emporter",
  deliveryOption: "Livraison",
  addressLabel: "Adresse de livraison",
  addressPlaceholder: "Rue, numéro, NPA, localité",
  missingAddressError: "Merci d'indiquer l'adresse de livraison.",
  noteLabel: "Remarque (facultatif)",
  notePlaceholder: "p. ex. allergies",
  finalPriceInfo: "Le montant final est calculé par le restaurant selon les prix actuels.",
  sending: "Envoi en cours...",
  order: (t) => `Commander · ${t}`,
  sendError: "La commande n'a pas pu être envoyée.",
  statusLabel: "Statut de la commande",
  steps: { new: "Reçue", accepted: "Accept��e", preparing: "En préparation", ready: "Prête" },
  badgeSent: "COMMANDE ENVOYÉE",
  pickupNumber: "Votre numéro",
  pausedTitle: "Commandes en pause",
  pausedText:
    "Le restaurant n'accepte pas de commandes pour le moment. Veuillez réessayer plus tard.",
  pausedError: "Le restaurant n'accepte pas de commandes pour le moment.",
  unavailableTitle: "Commande en ligne indisponible",
  unavailableText:
    "Les commandes en ligne ne sont pas possibles pour ce restaurant pour le moment. Veuillez commander directement sur place ou par téléphone.",
  prepTime: (minutes) => `Prête dans environ ${minutes} min`,
  waitTime: (minutes) => `Attente : environ ${minutes} min`,
  busyNotice: "Beaucoup de monde en ce moment – la préparation peut prendre un peu plus de temps.",
  closedTitle: "Restaurant actuellement fermé",
    closedText: "Le restaurant est en dehors de ses heures d'ouverture. Veuillez réessayer plus tard.",
    opensToday: (time) => `Ouverture aujourd'hui à ${time}.`,
    opensTomorrow: (time) => `Ouverture demain à ${time}.`,
    opensOnDay: (day, time) => `Ouverture ${day} à ${time}.`,
  closedError: "Le restaurant est actuellement fermé.",
  chooseOptions: "Choisir les options",
  requiredOption: "Obligatoire",
  optionalOption: "Facultatif",
  pickOne: "Un seul choix",
  pickAny: "Plusieurs choix possibles",
  addToCart: (p) => `Ajouter au panier · ${p}`,
    optionsMissingError: "Veuillez choisir toutes les options obligatoires.",
    pickUpTo: (n) => `Choisir jusqu'à ${n}`,
    extraCostNote: "Des frais supplémentaires peuvent s'appliquer.",
    drinksTitle: "Ajouter des boissons",
    addQtyToCart: (q, p) => `Ajouter ${q} au panier · ${p}`,
  subtotalLabel: "Sous-total",
  deliveryFeeLabel: "Frais de livraison",
  deliveryMinInfo: (m) => `Commande minimum pour la livraison : ${m}`,
  minOrderError: (m) => `Commande minimum pour la livraison : ${m}`,
  zoneError: "Nous ne livrons malheureusement pas à cette adresse.",
  addressNotFoundError: "Adresse introuvable. Indiquez la rue, le NPA et la localité.",
  deliveryTimeInfo: (m) => `Délai de livraison : env. ${m} min`,
  pickupTimeLabel: "Heure de retrait",
  pickupAsap: "Dès que possible",
  pickupAt: (time) => `Retrait à ${time}`,
  pickupTimeError: "Cette heure de retrait n'est plus disponible. Veuillez en choisir une autre.",
  reorderButton: "Répéter la dernière commande",
  reorderAdded: "La dernière commande a été ajoutée au panier.",
  reorderUnavailable: "Certains articles de la dernière commande ne sont plus disponibles.",
  badgeReady: "PRÊTE",
  badgeCancelled: "ANNULÉE",
  cancelReasonPrefix: "Motif",
  cancelReasons: {
    sold_out: "Un article est malheureusement épuisé",
    closed: "Nous sommes malheureusement fermés",
    busy: "Il y a trop de monde en ce moment",
    mistake: "La commande était erronée",
    other: "Autre motif",
  },
  tipLabel: "Pourboire (facultatif)",
  tipHint: "Montant en CHF, à votre guise",
  tipLine: "Pourboire",
  waiterCallButton: "Appeler le serveur",
  waiterCallSent: "Le serveur a été prévenu et arrive tout de suite.",
  waiterCallError: "Impossible d'appeler le serveur. Faites-lui signe, s'il vous plaît.",
  headline: {
    new: "Merci ! Votre commande a été reçue.",
    accepted: "Votre commande a été acceptée.",
    preparing: "Votre commande est en préparation.",
    ready: "Votre commande est prête !",
    cancelled: "Votre commande a été annulée.",
  },
  orderNumber: (id, t) => `N° #${id} · ${t} · Paiement à la caisse`,
  anotherOrder: "Nouvelle commande",
  rateTitle: "Comment était votre commande?",
  rateStar: (n) => `${n} sur 5 étoiles`,
  rateSubmit: "Envoyer l'évaluation",
  rateThanks: "Merci pour votre évaluation!",
  rateError: "L'évaluation n'a pas pu être envoyée.",
  rateGoogle: "Évaluer aussi sur Google",
  rateComment: "Souhaitez-vous ajouter quelque chose ? (facultatif)",
  notifyButton: "Me prévenir quand c'est prêt",
  notifyOn: "Vous serez prévenu dès que votre commande sera prête.",
  notifyDenied: "Les notifications sont bloquées dans le navigateur.",
  notifyError: "Les notifications n'ont pas pu être activées.",
  loyaltyProgress: (count, target) =>
    `Points fidélité : ${count} sur ${target} commandes. Encore ${Math.max(target - count, 0)} pour la récompense !`,
  loyaltyReached: (reward) => `Bravo ! Vous avez gagné ${reward}.`,
};

const it: OrderStrings = {
  languageLabel: "Lingua",
  table: (t) => `Tavolo ${t}`,
  payAtCounter: "Pagamento alla cassa",
  contactPhone: (phone) => `Domande? Chiamate: ${phone}`,
  menuUnavailableTitle: "Menù non ancora disponibile",
  menuUnavailableText: "Si prega di ordinare direttamente al personale.",
  menuLabel: "Menù",
  otherCategory: "Altro",
  searchPlaceholder: "Cerca nel menù",
  allCategories: "Tutto",
  searchNoResults: "Nessun risultato. Prova un'altra ricerca.",
  add: (n) => `Aggiungi ${n}`,
  remove: (n) => `Rimuovi ${n}`,
  itemNotePlaceholder: "Richiesta, es. senza cipolle",
  popularBadge: "Popolare",
    dealBadge: "Offerta",
    dealWasPrice: "Invece di",
    dealNowPrice: "Ora",
  upsellTitle: "Aggiungi una bevanda?",
  shareButton: "Condividi il ristorante",
  shareMessage: (name) => `Guarda ${name} – ordina facilmente online con Zelloo:`,
  shareCopied: "Link copiato!",
  aiTitle: "Scrivi semplicemente cosa desideri",
  aiExample: "Per esempio: «2 cappuccini e un cornetto»",
  aiLabel: "Ordine con parole tue",
  aiPlaceholder: "Vorrei...",
  aiSubmit: "Aggiungi al carrello",
  aiLoading: "Sto capendo...",
  aiAdded: (c) => `${c} articolo/i aggiunto/i al carrello.`,
  aiAddedOne: (q, n) => `${q}× ${n} aggiunto al carrello.`,
  aiNotFound: (l) => `Non trovato: ${l}`,
  aiNothing: "Nessun articolo corrispondente. Prova a riformulare.",
  aiError: "Non è stato possibile capire l'ordine.",
  micStart: "Tocca e parla",
  micStop: "Termina registrazione",
  micListening: "Ti ascolto...",
  micTranscribing: "Conversione in corso...",
  micDenied: "Nessun accesso al microfono. Scrivi il tuo ordine.",
  micUnsupported: "La registrazione vocale non è supportata qui. Scrivi il tuo ordine.",
  micError: "Non siamo riusciti a capirti. Riprova.",
  didYouMean: "Intendevi:",
  confirmChoice: "Conferma",
  viewCart: (c) => `Vedi carrello (${c})`,
  closeCart: "Chiudi carrello",
  nameLabel: "Il tuo nome (facoltativo)",
  nameLabelRequired: "Il tuo nome",
  phoneLabel: "Numero di telefono",
  phoneLabelOptional: "Numero di telefono (facoltativo)",
  phonePlaceholder: "es. 079 123 45 67",
  noTableHint:
    "Nessun tavolo scansionato. Indica nome e numero di telefono per permetterci di trovarti.",
  missingContactError: "Indica nome e numero di telefono.",
  orderTypeLabel: "Ritiro o consegna?",
  pickupOption: "Ritiro",
  deliveryOption: "Consegna",
  addressLabel: "Indirizzo di consegna",
  addressPlaceholder: "Via, numero, CAP, città",
  missingAddressError: "Indica l'indirizzo di consegna.",
  noteLabel: "Nota (facoltativo)",
  notePlaceholder: "es. allergie",
  finalPriceInfo: "L'importo finale viene calcolato dal ristorante in base ai prezzi attuali.",
  sending: "Invio in corso...",
  order: (t) => `Ordina · ${t}`,
  sendError: "Non è stato possibile inviare l'ordine.",
  statusLabel: "Stato dell'ordine",
  steps: { new: "Ricevuto", accepted: "Accettato", preparing: "In preparazione", ready: "Pronto" },
  badgeSent: "ORDINE INVIATO",
  pickupNumber: "Il tuo numero",
  pausedTitle: "Ordini in pausa",
  pausedText:
    "Il ristorante al momento non accetta ordini. Riprovi più tardi.",
  pausedError: "Il ristorante al momento non accetta ordini.",
  unavailableTitle: "Ordine online non disponibile",
  unavailableText:
    "Gli ordini online non sono al momento possibili per questo ristorante. Ordini direttamente sul posto o per telefono.",
  prepTime: (minutes) => `Pronto tra circa ${minutes} min`,
  waitTime: (minutes) => `Attesa: circa ${minutes} min`,
  busyNotice: "Molto lavoro in questo momento – la preparazione potrebbe richiedere più tempo.",
  closedTitle: "Ristorante attualmente chiuso",
    closedText: "Il ristorante è fuori orario di apertura. Riprova più tardi.",
    opensToday: (time) => `Apre oggi alle ${time}.`,
    opensTomorrow: (time) => `Apre domani alle ${time}.`,
    opensOnDay: (day, time) => `Apre ${day} alle ${time}.`,
  closedError: "Il ristorante è attualmente chiuso.",
  chooseOptions: "Scegli le opzioni",
  requiredOption: "Obbligatorio",
  optionalOption: "Facoltativo",
  pickOne: "Una sola scelta",
  pickAny: "Scelta multipla possibile",
  addToCart: (p) => `Aggiungi al carrello · ${p}`,
    optionsMissingError: "Scegli tutte le opzioni obbligatorie.",
    pickUpTo: (n) => `Scegli fino a ${n}`,
    extraCostNote: "Potrebbero essere addebitati costi aggiuntivi.",
    drinksTitle: "Aggiungi bevande",
    addQtyToCart: (q, p) => `Aggiungi ${q} al carrello · ${p}`,
  subtotalLabel: "Subtotale",
  deliveryFeeLabel: "Costo di consegna",
  deliveryMinInfo: (m) => `Ordine minimo per la consegna: ${m}`,
  minOrderError: (m) => `Ordine minimo per la consegna: ${m}`,
  zoneError: "Purtroppo non consegniamo a questo indirizzo.",
  addressNotFoundError: "Indirizzo non trovato. Indica via, NPA e località.",
  deliveryTimeInfo: (m) => `Tempo di consegna: circa ${m} min`,
  pickupTimeLabel: "Orario di ritiro",
  pickupAsap: "Il prima possibile",
  pickupAt: (time) => `Ritiro alle ${time}`,
  pickupTimeError: "Questo orario di ritiro non è più disponibile. Scegline un altro.",
  reorderButton: "Ripeti l'ultimo ordine",
  reorderAdded: "L'ultimo ordine è stato aggiunto al carrello.",
  reorderUnavailable: "Alcuni articoli dell'ultimo ordine non sono più disponibili.",
  badgeReady: "PRONTO",
  badgeCancelled: "ANNULLATO",
  cancelReasonPrefix: "Motivo",
  cancelReasons: {
    sold_out: "Un articolo è purtroppo esaurito",
    closed: "Siamo purtroppo chiusi",
    busy: "Al momento c'è troppo lavoro",
    mistake: "L'ordine era errato",
    other: "Altro motivo",
  },
  tipLabel: "Mancia (facoltativa)",
  tipHint: "Importo in CHF, a tua scelta",
  tipLine: "Mancia",
  waiterCallButton: "Chiama il cameriere",
  waiterCallSent: "Il cameriere è stato avvisato e arriva subito.",
  waiterCallError: "Impossibile chiamare il cameriere. Fai un cenno, per favore.",
  headline: {
    new: "Grazie! Il tuo ordine è stato ricevuto.",
    accepted: "Il tuo ordine è stato accettato.",
    preparing: "Il tuo ordine è in preparazione.",
    ready: "Il tuo ordine è pronto!",
    cancelled: "Il tuo ordine è stato annullato.",
  },
  orderNumber: (id, t) => `N. #${id} · ${t} · Pagamento alla cassa`,
  anotherOrder: "Nuovo ordine",
  rateTitle: "Com'è andato il tuo ordine?",
  rateStar: (n) => `${n} su 5 stelle`,
  rateSubmit: "Invia valutazione",
  rateThanks: "Grazie per la tua valutazione!",
  rateError: "Non è stato possibile inviare la valutazione.",
  rateGoogle: "Valuta anche su Google",
  rateComment: "Vuoi aggiungere qualcosa? (facoltativo)",
  notifyButton: "Avvisami quando è pronto",
  notifyOn: "Riceverai un avviso appena il tuo ordine sarà pronto.",
  notifyDenied: "Le notifiche sono bloccate nel browser.",
  notifyError: "Non è stato possibile attivare le notifiche.",
  loyaltyProgress: (count, target) =>
    `Punti fedeltà: ${count} di ${target} ordini. Ancora ${Math.max(target - count, 0)} per la ricompensa!`,
  loyaltyReached: (reward) => `Ce l'hai fatta! Hai guadagnato ${reward}.`,
};

const en: OrderStrings = {
  languageLabel: "Language",
  table: (t) => `Table ${t}`,
  payAtCounter: "Pay at the counter",
  contactPhone: (phone) => `Questions? Call: ${phone}`,
  menuUnavailableTitle: "Menu not available yet",
  menuUnavailableText: "Please order directly with the staff.",
  menuLabel: "Menu",
  otherCategory: "Other",
  searchPlaceholder: "Search the menu",
  allCategories: "All",
  searchNoResults: "No matches. Try a different search.",
  add: (n) => `Add ${n}`,
  remove: (n) => `Remove ${n}`,
  itemNotePlaceholder: "Request, e.g. no onions",
  popularBadge: "Popular",
    dealBadge: "Deal",
    dealWasPrice: "Was",
    dealNowPrice: "Now",
  upsellTitle: "Add a drink?",
  shareButton: "Share restaurant",
  shareMessage: (name) => `Check out ${name} – order easily online with Zelloo:`,
  shareCopied: "Link copied!",
  aiTitle: "Just write what you'd like",
  aiExample: "For example: «2 cappuccinos and a croissant»",
  aiLabel: "Order in your own words",
  aiPlaceholder: "I'd like...",
  aiSubmit: "Add to cart",
  aiLoading: "Understanding...",
  aiAdded: (c) => `${c} item(s) added to cart.`,
  aiAddedOne: (q, n) => `${q}× ${n} added to cart.`,
  aiNotFound: (l) => `Not found: ${l}`,
  aiNothing: "No matching items found. Please try different words.",
  aiError: "Your order could not be understood.",
  micStart: "Tap and speak",
  micStop: "Stop recording",
  micListening: "Listening...",
  micTranscribing: "Converting...",
  micDenied: "No microphone access. Please type your order.",
  micUnsupported: "Voice recording isn't supported here. Please type your order.",
  micError: "We couldn't understand you. Please try again.",
  didYouMean: "Did you mean:",
  confirmChoice: "Confirm",
  viewCart: (c) => `View cart (${c})`,
  closeCart: "Close cart",
  nameLabel: "Your name (optional)",
  nameLabelRequired: "Your name",
  phoneLabel: "Phone number",
  phoneLabelOptional: "Phone number (optional)",
  phonePlaceholder: "e.g. 079 123 45 67",
  noTableHint:
    "No table scanned. Please provide your name and phone number so we can find you.",
  missingContactError: "Please provide your name and phone number.",
  orderTypeLabel: "Pickup or delivery?",
  pickupOption: "Pickup",
  deliveryOption: "Delivery",
  addressLabel: "Delivery address",
  addressPlaceholder: "Street, house number, postal code, city",
  missingAddressError: "Please provide a delivery address.",
  noteLabel: "Note (optional)",
  notePlaceholder: "e.g. allergies",
  finalPriceInfo: "The final amount is calculated by the restaurant using current prices.",
  sending: "Sending...",
  order: (t) => `Order · ${t}`,
  sendError: "Your order could not be sent.",
  statusLabel: "Order status",
  steps: { new: "Received", accepted: "Accepted", preparing: "Preparing", ready: "Ready" },
  badgeSent: "ORDER SENT",
  pickupNumber: "Your number",
  pausedTitle: "Orders are paused",
  pausedText:
    "The restaurant is not taking orders right now. Please try again later.",
  pausedError: "The restaurant is not taking orders right now.",
  unavailableTitle: "Online ordering unavailable",
  unavailableText:
    "Online orders are currently not possible at this restaurant. Please order directly on site or by phone.",
  prepTime: (minutes) => `Ready in about ${minutes} min`,
  waitTime: (minutes) => `Wait time: about ${minutes} min`,
  busyNotice: "We are very busy right now – preparation may take a little longer.",
  closedTitle: "Restaurant currently closed",
    closedText: "The restaurant is outside its opening hours. Please try again later.",
    opensToday: (time) => `Opens today at ${time}.`,
    opensTomorrow: (time) => `Opens tomorrow at ${time}.`,
    opensOnDay: (day, time) => `Opens on ${day} at ${time}.`,
  closedError: "The restaurant is currently closed.",
  chooseOptions: "Choose options",
  requiredOption: "Required",
  optionalOption: "Optional",
  pickOne: "Choose one",
  pickAny: "You can choose several",
  addToCart: (p) => `Add to cart · ${p}`,
    optionsMissingError: "Please choose all required options.",
    pickUpTo: (n) => `Choose up to ${n}`,
    extraCostNote: "Additional charges may apply.",
    drinksTitle: "Add drinks",
    addQtyToCart: (q, p) => `Add ${q} to cart · ${p}`,
  subtotalLabel: "Subtotal",
  deliveryFeeLabel: "Delivery fee",
  deliveryMinInfo: (m) => `Minimum order for delivery: ${m}`,
  minOrderError: (m) => `Minimum order for delivery: ${m}`,
  zoneError: "Sorry, we do not deliver to this address.",
  addressNotFoundError: "Address not found. Please enter street, postcode and town.",
  deliveryTimeInfo: (m) => `Delivery time: approx. ${m} min`,
  pickupTimeLabel: "Pickup time",
  pickupAsap: "As soon as possible",
  pickupAt: (time) => `Pickup at ${time}`,
  pickupTimeError: "This pickup time is no longer available. Please choose another one.",
  reorderButton: "Repeat last order",
  reorderAdded: "Your last order was added to the cart.",
  reorderUnavailable: "Some items from your last order are no longer available.",
  badgeReady: "READY",
  badgeCancelled: "CANCELLED",
  cancelReasonPrefix: "Reason",
  cancelReasons: {
    sold_out: "An item is sold out, sorry",
    closed: "We are closed, sorry",
    busy: "We are too busy right now",
    mistake: "The order was incorrect",
    other: "Other reason",
  },
  tipLabel: "Tip (optional)",
  tipHint: "Amount in CHF, entirely up to you",
  tipLine: "Tip",
  waiterCallButton: "Call the waiter",
  waiterCallSent: "The waiter has been notified and will be right with you.",
  waiterCallError: "Couldn't call the waiter. Please wave to them.",
  headline: {
    new: "Thank you! Your order has been received.",
    accepted: "Your order has been accepted.",
    preparing: "Your order is being prepared.",
    ready: "Your order is ready!",
    cancelled: "Your order has been cancelled.",
  },
  orderNumber: (id, t) => `No. #${id} · ${t} · Pay at the counter`,
  anotherOrder: "New order",
  rateTitle: "How was your order?",
  rateStar: (n) => `${n} out of 5 stars`,
  rateSubmit: "Send rating",
  rateThanks: "Thanks for your rating!",
  rateError: "Your rating could not be sent.",
  rateGoogle: "Also review us on Google",
  rateComment: "Want to add something? (optional)",
  notifyButton: "Notify me when it's ready",
  notifyOn: "We'll notify you as soon as your order is ready.",
  notifyDenied: "Notifications are blocked in your browser.",
  notifyError: "Notifications could not be enabled.",
  loyaltyProgress: (count, target) =>
    `Loyalty points: ${count} of ${target} orders. ${Math.max(target - count, 0)} more for your reward!`,
  loyaltyReached: (reward) => `You made it! You earned ${reward}.`,
};

const ar: OrderStrings = {
  languageLabel: "اللغة",
  table: (t) => `طاولة ${t}`,
  payAtCounter: "الدفع ع��د الصندوق",
  contactPhone: (phone) => `أسئلة؟ اتصل بنا: ${phone}`,
  menuUnavailableTitle: "قائمة الطعام غي�� متوفرة بعد",
  menuUnavailableText: "يرجى الطلب مباشرة من الموظفين.",
  menuLabel: "قائمة الطعام",
  otherCategory: "أخرى",
  searchPlaceholder: "ابحث في قائمة الطعام",
  allCategories: "الكل",
  searchNoResults: "لا توجد نتائج. جرّب بحثاً مختلفاً.",
  add: (n) => `إضافة ${n}`,
  remove: (n) => `إزالة ${n}`,
  itemNotePlaceholder: "طلب خاص، مثلاً بدون بصل",
  popularBadge: "الأكثر طلباً",
    dealBadge: "عرض",
    dealWasPrice: "بدلاً من",
    dealNowPrice: "الآن",
  upsellTitle: "تحب تضيف مشروب؟",
  shareButton: "شارك المطعم",
  shareMessage: (name) => `شوف ${name} – اطلب أونلاين بسهولة مع Zelloo:`,
  shareCopied: "تم نسخ الرابط!",
  aiTitle: "اكتب ببساطة ما تريد",
  aiExample: "مثلاً: «٢ كابتشينو وكرواسون»",
  aiLabel: "اكتب طلبك بكلماتك",
  aiPlaceholder: "بدي...",
  aiSubmit: "أضف إلى السلة",
  aiLoading: "جارٍ الفهم...",
  aiAdded: (c) => `تمت إضافة ${c} صنف إلى السلة.`,
  aiAddedOne: (q, n) => `تمت إضافة ${q}× ${n} إلى السلة.`,
  aiNotFound: (l) => `غير موجود: ${l}`,
  aiNothing: "لم نجد أصنافاً مطابقة. جرّب كتابة الطلب بطريقة أخرى.",
  aiError: "لم نتمكن من فهم ��لطلب.",
  micStart: "اضغط وتكلّم",
  micStop: "إيقاف التسجيل",
  micListening: "جاري الاستماع...",
  micTranscribing: "جاري التحوي�� إلى نص...",
  micDenied: "لا يوجد إذن للميكروفون. يرجى كتابة طلبك.",
  micUnsupported: "التسج��ل الصوتي غير مدعوم هنا. يرجى كتابة طلبك.",
  micError: "لم نتمكن من فهم الصوت. يرجى المحاولة مرة أخرى.",
  didYouMean: "هل تقصد:",
  confirmChoice: "تأكيد",
  viewCart: (c) => `عرض السلة (${c})`,
  closeCart: "إغلاق السلة",
  nameLabel: "اسمك (اختياري)",
  nameLabelRequired: "اسمك",
  phoneLabel: "رقم الهاتف",
  phoneLabelOptional: "رقم الهاتف (اختياري)",
  phonePlaceholder: "مثلاً 079 123 45 67",
  noTableHint: "لم يتم مسح رمز طاولة. يرجى كتابة اسمك ورقم هاتفك لنتمكن من الوصول إليك.",
  missingContactError: "يرجى كتابة الاسم ورقم الهاتف.",
  orderTypeLabel: "استلام أو توصيل؟",
  pickupOption: "استلام",
  deliveryOption: "توصيل",
  addressLabel: "عنوان التوصيل",
  addressPlaceholder: "الشارع، رقم المبنى، الرمز البريدي، المدينة",
  missingAddressError: "يرجى كتابة عنوان التوصيل.",
  noteLabel: "ملاح��ة (اختياري)",
  notePlaceholder: "مثلاً: حساسية",
  finalPriceInfo: "يحسب المطعم المبلغ النهائي حسب الأسعار الحالية.",
  sending: "جارٍ الإرسال...",
  order: (t) => `اطلب · ${t}`,
  sendError: "لم نتمكن من إرسال الطلب.",
  statusLabel: "حالة الطلب",
  steps: { new: "تم الاستلام", accepted: "تم القبول", preparing: "قيد التحضير", ready: "جاهز" },
  badgeSent: "تم إرسال الطلب",
  pickupNumber: "رقمك",
  pausedTitle: "الطلبات متوقفة مؤقتاً",
  pausedText: "المطعم لا يستقبل طلبات حالياً. يرجى المحاولة لاحقاً.",
  pausedError: "المطعم لا يستقبل طلبات حالياً.",
  unavailableTitle: "الطلب عبر الإنترنت غير متاح",
  unavailableText:
    "الطلبات ��بر الإنترنت غير متاحة في هذا المطعم حالياً. يرجى الطلب مباشرة في المطعم أو عبر الهاتف.",
  prepTime: (minutes) => `جاهز خلال حوالي ${minutes} دقيقة`,
  waitTime: (minutes) => `وقت الانتظار: حوالي ${minutes} دقيقة`,
  busyNotice: "المطعم مزدحم حالياً، وقد يستغرق التحضير وقتاً أط��ل.",
  closedTitle: "المطعم مغلق حالياً",
    closedText: "المطعم خارج ساعات العمل. يرجى المحاولة لاحقاً.",
    opensToday: (time) => `يفتح اليوم الساعة ${time}.`,
    opensTomorrow: (time) => `يفتح غداً الساعة ${time}.`,
    opensOnDay: (day, time) => `يفتح يوم ${day} الساعة ${time}.`,
  closedError: "المطعم مغلق حالياً.",
  chooseOptions: "اختيار الخيارات",
  requiredOption: "إلزامي",
  optionalOption: "اختياري",
  pickOne: "اختيار واحد",
  pickAny: "يمكن اختيار أكثر من واحد",
  addToCart: (p) => `أضف إلى السلة · ${p}`,
    optionsMissingError: "يرجى اختيار كل الخيارات الإلزامية.",
    pickUpTo: (n) => `اختر حتى ${n}`,
    extraCostNote: "ممكن تنحسب تكلفة إضافية.",
    drinksTitle: "أضف مشروبات",
    addQtyToCart: (q, p) => `أضف ${q} إلى السلة · ${p}`,
  subtotalLabel: "المجموع الفرعي",
  deliveryFeeLabel: "رسوم التوصيل",
  deliveryMinInfo: (m) => `الحد الأدنى للط��ب للتوصيل: ${m}`,
  minOrderError: (m) => `الحد الأدنى للطلب للتوصيل: ${m}`,
  zoneError: "للأسف لا نوصّل إلى هذا العنوان.",
  addressNotFoundError: "لم نجد العنوان. يرجى كتابة الشارع والرمز البريدي والمدينة.",
  deliveryTimeInfo: (m) => `وقت التوصيل: حوالي ${m} دقيقة`,
  pickupTimeLabel: "وقت الاستلام",
  pickupAsap: "في أقرب وقت ممكن",
  pickupAt: (time) => `الاستلام الساعة ${time}`,
  pickupTimeError: "وقت الاستلام هذا لم يعد متاحاً. يرجى اختيار وقت آخر.",
  reorderButton: "إعادة الطلب السابق",
  reorderAdded: "تمت إضافة طلبك السابق إلى السلة.",
  reorderUnavailable: "بعض أصناف طلبك السابق لم تعد متوفرة.",
  badgeReady: "جاهز",
  badgeCancelled: "ملغى",
  cancelReasonPrefix: "السبب",
  cancelReasons: {
    sold_out: "للأسف أحد الأصناف نفد",
    closed: "للأسف نحن مغلقون",
    busy: "لدينا ضغط كبير حالياً",
    mistake: "كان الطلب خاطئاً",
    other: "سبب آخر",
  },
  tipLabel: "إكرامية (اختيارية)",
  tipHint: "المبلغ بالفرنك، وأنت من يقرر",
  tipLine: "إكرامية",
  waiterCallButton: "نادِ النادل",
  waiterCallSent: "تم إبلاغ النادل وسيأتي حالاً.",
  waiterCallError: "تعذّر نداء النادل. من فضلك أشر إليه.",
  headline: {
    new: "شكراً! تم استلام طلبك.",
    accepted: "تم قبول طلبك.",
    preparing: "طلبك قيد التحضير.",
    ready: "طلبك جاهز!",
    cancelled: "تم إلغاء طلبك.",
  },
  orderNumber: (id, t) => `رقم #${id} · ${t} · الدفع عند الصندوق`,
  anotherOrder: "طلب جديد",
  rateTitle: "كيف كان طلبك؟",
  rateStar: (n) => `${n} من 5 نجوم`,
  rateSubmit: "إرسال التقييم",
  loyaltyProgress: (count, target) =>
    `نقاط الولاء: ${count} من ${target} طلبات. باقي ${Math.max(target - count, 0)} للحصول على الهدية!`,
  loyaltyReached: (reward) => `برافو! حصلت على ${reward}.`,
  rateThanks: "شكراً على تقييمك!",
  rateError: "لم نتمكن من إرسال التقييم.",
  rateGoogle: "قيّمنا أيضاً على Google",
  rateComment: "هل تريد إضافة شيء؟ (اختياري)",
  notifyButton: "نبّهني عندما يكون جاهزاً",
  notifyOn: "سننبّهك فور أن يصبح طلبك جاهزاً.",
  notifyDenied: "الإشعارات محظورة في المتصفح.",
  notifyError: "تعذّر تفعيل الإشعارات.",
};

const tr: OrderStrings = {
  languageLabel: "Dil",
  table: (t) => `Masa ${t}`,
  payAtCounter: "Ödeme kasada",
  contactPhone: (phone) => `Sorunuz mu var? Arayın: ${phone}`,
  menuUnavailableTitle: "Menü henüz hazır değil",
  menuUnavailableText: "Lütfen doğrudan personelden sipariş verin.",
  menuLabel: "Menü",
  otherCategory: "Diğer",
  searchPlaceholder: "Menüde ara",
  allCategories: "Tümü",
  searchNoResults: "Sonuç yok. Başka bir arama deneyin.",
  add: (n) => `${n} ekle`,
  remove: (n) => `${n} çıkar`,
  itemNotePlaceholder: "İstek, ör. soğansız",
  popularBadge: "Popüler",
  dealBadge: "Fırsat",
  dealWasPrice: "Eski fiyat",
  dealNowPrice: "Şimdi",
  upsellTitle: "Yanına bir içecek ekleyelim mi?",
  shareButton: "Restoranı paylaş",
  shareMessage: (name) => `${name} mekanına göz at – Zelloo ile kolayca online sipariş ver:`,
  shareCopied: "Bağlantı kopyalandı!",
  aiTitle: "Ne istediğinizi yazmanız yeterli",
  aiExample: "Örneğin: «2 kapuçino ve bir kruvasan»",
  aiLabel: "Siparişi kendi kelimelerinizle yazın",
  aiPlaceholder: "Şunu istiyorum...",
  aiSubmit: "Sepete ekle",
  aiLoading: "Anlaşılıyor...",
  aiAdded: (c) => `${c} ürün sepete eklendi.`,
  aiAddedOne: (q, n) => `${q}× ${n} sepete eklendi.`,
  aiNotFound: (l) => `Bulunamadı: ${l}`,
  aiNothing: "Eşleşen ürün bulunamadı. Lütfen farklı yazın.",
  aiError: "Siparişiniz anlaşılamadı.",
  micStart: "Dokunun ve konuşun",
  micStop: "Kaydı durdur",
  micListening: "Dinliyorum...",
  micTranscribing: "Metne çevriliyor...",
  micDenied: "Mikrofon erişimi yok. Lütfen siparişinizi yazın.",
  micUnsupported: "Sesli kayıt burada desteklenmiyor. Lütfen siparişinizi yazın.",
  micError: "Sizi anlayamadık. Lütfen tekrar deneyin.",
  didYouMean: "Şunu mu demek istediniz:",
  confirmChoice: "Onayla",
  viewCart: (c) => `Sepeti gör (${c})`,
  closeCart: "Sepeti kapat",
  nameLabel: "Adınız (isteğe bağlı)",
  nameLabelRequired: "Adınız",
  phoneLabel: "Telefon numarası",
  phoneLabelOptional: "Telefon numarası (isteğe bağlı)",
  phonePlaceholder: "ör. 079 123 45 67",
  noTableHint:
    "Masa kodu okutulmadı. Sizi bulabilmemiz için lütfen adınızı ve telefon numaranızı yazın.",
  missingContactError: "Lütfen adınızı ve telefon numaranızı yazın.",
  orderTypeLabel: "Gel-al mı, teslimat mı?",
  pickupOption: "Gel-al",
  deliveryOption: "Teslimat",
  addressLabel: "Teslimat adresi",
  addressPlaceholder: "Sokak, bina no, posta kodu, şehir",
  missingAddressError: "Lütfen teslimat adresini yazın.",
  noteLabel: "Not (isteğe bağlı)",
  notePlaceholder: "ör. alerji",
  finalPriceInfo: "Nihai tutar, restoran tarafından güncel fiyatlarla hesaplanır.",
  sending: "Gönderiliyor...",
  order: (t) => `Sipariş ver · ${t}`,
  sendError: "Sipariş gönderilemedi.",
  statusLabel: "Sipariş durumu",
  steps: { new: "Alındı", accepted: "Onaylandı", preparing: "Hazırlanıyor", ready: "Hazır" },
  badgeSent: "SİPARİŞ GÖNDERİLDİ",
  pickupNumber: "Numaranız",
  pausedTitle: "Siparişler geçici olarak durduruldu",
  pausedText: "Restoran şu anda sipariş almıyor. Lütfen daha sonra tekrar deneyin.",
  pausedError: "Restoran şu anda sipariş almıyor.",
  unavailableTitle: "Online sipariş kullanılamıyor",
  unavailableText:
    "Bu restoranda şu anda online sipariş verilemiyor. Lütfen doğrudan yerinde veya telefonla sipariş verin.",
  prepTime: (minutes) => `Yaklaşık ${minutes} dk içinde hazır`,
  waitTime: (minutes) => `Bekleme süresi: yaklaşık ${minutes} dk`,
  busyNotice: "Şu an çok yoğunuz – hazırlık biraz daha uzun sürebilir.",
  closedTitle: "Restoran şu anda kapalı",
  closedText: "Restoran çalışma saatleri dışında. Lütfen daha sonra tekrar deneyin.",
  opensToday: (time) => `Bugün saat ${time}'de açılıyor.`,
  opensTomorrow: (time) => `Yarın saat ${time}'de açılıyor.`,
  opensOnDay: (day, time) => `${day} günü saat ${time}'de açılıyor.`,
  closedError: "Restoran şu anda kapalı.",
  chooseOptions: "Seçenekleri seçin",
  requiredOption: "Zorunlu",
  optionalOption: "İsteğe bağlı",
  pickOne: "Tek seçim",
  pickAny: "Birden fazla seçilebilir",
  addToCart: (p) => `Sepete ekle · ${p}`,
  optionsMissingError: "Lütfen tüm zorunlu seçenekleri seçin.",
  pickUpTo: (n) => `En fazla ${n} seçin`,
  extraCostNote: "Ek ücret uygulanabilir.",
  drinksTitle: "İçecek ekle",
  addQtyToCart: (q, p) => `${q} adet sepete ekle · ${p}`,
  subtotalLabel: "Ara toplam",
  deliveryFeeLabel: "Teslimat ücreti",
  deliveryMinInfo: (m) => `Teslimat için minimum sipariş tutarı: ${m}`,
  minOrderError: (m) => `Teslimat için minimum sipariş tutarı: ${m}`,
  zoneError: "Maalesef bu adrese teslimat yapmıyoruz.",
  addressNotFoundError: "Adres bulunamadı. Lütfen sokak, posta kodu ve şehri yazın.",
  deliveryTimeInfo: (m) => `Teslimat süresi: yaklaşık ${m} dk.`,
  pickupTimeLabel: "Teslim alma saati",
  pickupAsap: "En kısa sürede",
  pickupAt: (time) => `Saat ${time} teslim alma`,
  pickupTimeError: "Bu teslim alma saati artık uygun değil. Lütfen başka bir saat seçin.",
  reorderButton: "Son siparişi tekrarla",
  reorderAdded: "Son siparişiniz sepete eklendi.",
  reorderUnavailable: "Son siparişinizdeki bazı ürünler artık mevcut değil.",
  badgeReady: "HAZIR",
  badgeCancelled: "İPTAL EDİLDİ",
  cancelReasonPrefix: "Sebep",
  cancelReasons: {
    sold_out: "Bir ürün maalesef tükendi",
    closed: "Maalesef kapalıyız",
    busy: "Şu anda çok yoğunuz",
    mistake: "Sipariş hatalıydı",
    other: "Başka bir sebep",
  },
  tipLabel: "Bahşiş (isteğe bağlı)",
  tipHint: "CHF cinsinden tutar, size kalmış",
  tipLine: "Bahşiş",
  waiterCallButton: "Garsonu çağır",
  waiterCallSent: "Garson bilgilendirildi, hemen gelecek.",
  waiterCallError: "Garson çağrılamadı. Lütfen el sallayın.",
  headline: {
    new: "Teşekkürler! Siparişiniz alındı.",
    accepted: "Siparişiniz onaylandı.",
    preparing: "Siparişiniz hazırlanıyor.",
    ready: "Siparişiniz hazır!",
    cancelled: "Siparişiniz iptal edildi.",
  },
  orderNumber: (id, t) => `No. #${id} · ${t} · Ödeme kasada`,
  anotherOrder: "Yeni sipariş",
  rateTitle: "Siparişiniz nasıldı?",
  rateStar: (n) => `5 yıldızdan ${n}`,
  rateSubmit: "Değerlendirmeyi gönder",
  rateThanks: "Değerlendirmeniz için teşekkürler!",
  rateError: "Değerlendirme gönderilemedi.",
  rateGoogle: "Google'da da değerlendirin",
  rateComment: "Eklemek ister misiniz? (isteğe bağlı)",
  notifyButton: "Hazır olunca haber ver",
  notifyOn: "Siparişiniz hazır olur olmaz size haber vereceğiz.",
  notifyDenied: "Bildirimler tarayıcıda engellenmiş.",
  notifyError: "Bildirimler etkinleştirilemedi.",
  loyaltyProgress: (count, target) =>
    `Sadakat puanı: ${target} siparişten ${count}. Ödüle ${Math.max(target - count, 0)} sipariş kaldı!`,
  loyaltyReached: (reward) => `Başardınız! ${reward} kazandınız.`,
};

export const ORDER_STRINGS: Record<OrderLang, OrderStrings> = { de, fr, it, en, ar, tr };
