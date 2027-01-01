export type ShopLang = "de" | "fr" | "it" | "en" | "ar" | "tr";

const SHOP_LANGS: readonly string[] = ["de", "fr", "it", "en", "ar", "tr"];

// Any UI language the shop has no copy for falls back to English.
export function toShopLang(lang: string): ShopLang {
  return SHOP_LANGS.includes(lang) ? (lang as ShopLang) : "en";
}

export function shopDir(lang: string): "rtl" | "ltr" {
  return lang === "ar" ? "rtl" : "ltr";
}

type ProductCopy = {
  name: string;
  short: string;
  description: string;
  features: string[];
  specs: string[];
};

export type ShopCopy = {
  title: string;
  subtitle: string;
  perks: string[];
  priceNote: string;
  googleNote: string;
  howTitle: string;
  steps: { title: string; text: string }[];
  cardSteps: { title: string; text: string }[];
  specsTitle: string;
  paymentTitle: string;
  paymentText: string;
  vatNote: string;
  whatsappCta: string;
  whatsappMessage: string;
  details: string;
  back: string;
  quantity: string;
  total: string;
  orderTitle: string;
  restaurantName: string;
  logo: string;
  logoRequiredHint: string;
  logoOptionalHint: string;
  logoChoose: string;
  reviewLink: string;
  reviewLinkHint: string;
  shippingTitle: string;
  fullName: string;
  email: string;
  street: string;
  zip: string;
  city: string;
  country: string;
  termsBefore: string;
  termsLink: string;
  termsAfter: string;
  pay: string;
  processing: string;
  soon: string;
  soldOut: string;
  thanksTitle: string;
  thanksText: string;
  backToShop: string;
  errors: Record<string, string>;
  products: Record<string, ProductCopy>;
};

const de: ShopCopy = {
  title: "Zelloo Shop",
  subtitle:
    "Bewertungs-Aufsteller und NFC-Karten für Ihr Geschäft – Restaurant, Café, Hotel, Coiffeur, Bäckerei und mehr, mit Ihrem Namen, Logo und Google-Bewertungslink.",
  perks: ["Versand inbegriffen", "Lieferung nur in die Schweiz", "Lieferzeit ca. 7–10 Werktage"],
  priceNote: "Preise in CHF, ohne MWST.",
  googleNote:
    "Kundinnen und Kunden werden freiwillig auf die Bewertungsmöglichkeit hingewiesen. Zelloo ist nicht mit Google verbunden.",
  howTitle: "So funktioniert's",
  steps: [
    {
      title: "Bestellen",
      text: "Produkt wählen und Name, Logo und Google-Bewertungslink angeben.",
    },
    {
      title: "Wir bereiten alles vor",
      text: "Wir fertigen Ihren Aufsteller mit Ihrem Namen und Logo und senden ihn Ihnen zu.",
    },
    {
      title: "Kunden bewerten",
      text: "Ihre Kundinnen und Kunden halten das Handy an den Aufsteller oder scannen den QR-Code und bewerten Sie auf Google.",
    },
  ],
  cardSteps: [
    {
      title: "Bestellen",
      text: "Karte wählen und Name, Logo (optional) und Google-Bewertungslink angeben.",
    },
    {
      title: "Wir bereiten alles vor",
      text: "Wir programmieren Ihre NFC-Karte mit Ihrem Google-Link und senden sie Ihnen zu.",
    },
    {
      title: "Kunden bewerten",
      text: "Ihre Kundinnen und Kunden halten das Handy an die Karte oder scannen den QR-Code und bewerten Sie auf Google.",
    },
  ],
  specsTitle: "Wichtige Angaben",
  paymentTitle: "Zahlungsarten",
  paymentText: "TWINT und Karte",
  vatNote: "ohne MWST",
  whatsappCta: "Frage vor dem Kauf? Per WhatsApp schreiben",
  whatsappMessage: "Hallo Zelloo, ich habe eine Frage zum Zelloo Shop: ",
  details: "Details ansehen",
  back: "Zurück zum Shop",
  quantity: "Anzahl",
  total: "Total",
  orderTitle: "Bestellung",
  restaurantName: "Name des Geschäfts",
  logo: "Logo",
  logoRequiredHint: "Pflicht. PNG, JPEG oder WebP, max. 5 MB.",
  logoOptionalHint: "Optional. PNG, JPEG oder WebP, max. 5 MB.",
  logoChoose: "Logo auswählen",
  reviewLink: "Google-Bewertungslink",
  reviewLinkHint: "Der Link wird als QR-Code und NFC-Link verwendet. Nur https-Links von Google.",
  shippingTitle: "Lieferadresse (Schweiz)",
  fullName: "Name",
  email: "E-Mail",
  street: "Strasse und Nummer",
  zip: "PLZ",
  city: "Ort",
  country: "Schweiz",
  termsBefore: "Ich habe die ",
  termsLink: "AGB",
  termsAfter:
    " gelesen und akzeptiere sie. Mir ist bewusst, dass personalisierte Produkte vom Umtausch ausgeschlossen sind.",
  pay: "Weiter zur Zahlung",
  processing: "Wird vorbereitet...",
  soon: "Bald verfügbar",
  soldOut: "Ausverkauft",
  thanksTitle: "Vielen Dank für Ihre Bestellung!",
  thanksText:
    "Wir haben Ihnen eine Bestätigung per E-Mail gesendet. Die Lieferung dauert ca. 7–10 Werktage.",
  backToShop: "Zurück zum Shop",
  errors: {
    invalid_input: "Bitte prüfen Sie Ihre Angaben.",
    logo_required: "Für dieses Produkt ist ein Logo erforderlich.",
    logo_invalid: "Das Logo muss ein PNG, JPEG oder WebP Bild sein.",
    logo_too_large: "Das Logo ist zu gross (max. 5 MB).",
    review_link: "Bitte geben Sie einen gültigen Google-Bewertungslink (https) an.",
    zip: "Bitte geben Sie eine gültige Schweizer PLZ an.",
    terms: "Bitte akzeptieren Sie die AGB.",
    closed: "Der Shop ist noch nicht geöffnet.",
    sold_out: "Leider ist dieses Produkt oder diese Menge nicht mehr verfügbar.",
    server: "Die Zahlung konnte nicht gestartet werden. Bitte versuchen Sie es erneut.",
  },
  products: {
    aufsteller: {
      name: "Bewertungs-Aufsteller",
      short: "Aufsteller mit QR-Code und NFC, mit Ihrem Namen und Logo.",
      specs: [
        "Grösse: A6, Material: Acryl",
        "NFC funktioniert mit iPhone und Android",
        "Ihr Geschäft braucht ein Google-Profil (Google Business Profile)",
      ],
      description:
        "Der Aufsteller für Theke, Empfang oder Tische. Kundinnen und Kunden scannen den QR-Code oder halten das Handy an den NFC-Chip und gelangen direkt zu Ihrer Google-Bewertungsseite.",
      features: [
        "Format A6, personalisiert mit Name und Logo",
        "QR-Code und NFC mit Ihrem Google-Link",
        "Logo ist Pflicht",
      ],
    },
    "aufsteller-5er-pack": {
      name: "Aufsteller 5er-Pack",
      short: "5 personalisierte Aufsteller zum Vorteilspreis.",
      specs: [
        "Grösse: A6, Material: Acryl",
        "NFC funktioniert mit iPhone und Android",
        "Ihr Geschäft braucht ein Google-Profil (Google Business Profile)",
      ],
      description:
        "Fünf identische Aufsteller für mehrere Plätze oder Standorte in Ihrem Geschäft, zum Vorteilspreis.",
      features: [
        "5 Stück, alle mit gleichem Namen und Logo",
        "QR-Code und NFC mit Ihrem Google-Link",
        "Logo ist Pflicht",
      ],
    },
    "nfc-karte": {
      name: "NFC-Bewertungskarte",
      short: "Kleine Karte mit NFC-Chip und QR-Code für Theke oder Kasse.",
      specs: [
        "NFC funktioniert mit iPhone und Android",
        "Ihr Geschäft braucht ein Google-Profil (Google Business Profile)",
      ],
      description:
        "Eine handliche Karte mit NFC-Chip und QR-Code. Ideal für die Kasse, die Theke oder zum Mitgeben.",
      features: ["Kartenformat, NFC und QR-Code", "Mit Ihrem Google-Link programmiert", "Logo optional"],
    },
  },
};

const fr: ShopCopy = {
  title: "Boutique Zelloo",
  subtitle:
    "Supports d'avis et cartes NFC pour votre commerce – restaurant, café, hôtel, coiffeur, boulangerie et plus, avec votre nom, votre logo et votre lien d'avis Google.",
  perks: [
    "Livraison incluse",
    "Livraison en Suisse uniquement",
    "Délai de livraison env. 7–10 jours ouvrables",
  ],
  priceNote: "Prix en CHF, hors TVA.",
  googleNote:
    "Les clients sont informés librement de la possibilité de laisser un avis. Zelloo n'est pas affilié à Google.",
  howTitle: "Comment ça marche",
  steps: [
    {
      title: "Commander",
      text: "Choisissez le produit et indiquez le nom, le logo et le lien d'avis Google.",
    },
    {
      title: "Nous préparons tout",
      text: "Nous réalisons votre support avec votre nom et votre logo et vous l'envoyons.",
    },
    {
      title: "Les clients laissent un avis",
      text: "Vos clients approchent leur téléphone du support ou scannent le QR code et vous évaluent sur Google.",
    },
  ],
  cardSteps: [
    {
      title: "Commander",
      text: "Choisissez la carte et indiquez le nom, le logo (facultatif) et le lien d'avis Google.",
    },
    {
      title: "Nous préparons tout",
      text: "Nous programmons votre carte NFC avec votre lien Google et vous l'envoyons.",
    },
    {
      title: "Les clients laissent un avis",
      text: "Vos clients approchent leur téléphone de la carte ou scannent le QR code et vous évaluent sur Google.",
    },
  ],
  specsTitle: "Informations importantes",
  paymentTitle: "Moyens de paiement",
  paymentText: "TWINT et carte",
  vatNote: "hors TVA",
  whatsappCta: "Une question avant l'achat ? Écrivez-nous sur WhatsApp",
  whatsappMessage: "Bonjour Zelloo, j'ai une question sur la boutique Zelloo : ",
  details: "Voir les détails",
  back: "Retour à la boutique",
  quantity: "Quantité",
  total: "Total",
  orderTitle: "Commande",
  restaurantName: "Nom du commerce",
  logo: "Logo",
  logoRequiredHint: "Obligatoire. PNG, JPEG ou WebP, max. 5 Mo.",
  logoOptionalHint: "Facultatif. PNG, JPEG ou WebP, max. 5 Mo.",
  logoChoose: "Choisir le logo",
  reviewLink: "Lien d'avis Google",
  reviewLinkHint: "Le lien sera utilisé comme QR code et lien NFC. Uniquement des liens https de Google.",
  shippingTitle: "Adresse de livraison (Suisse)",
  fullName: "Nom",
  email: "E-mail",
  street: "Rue et numéro",
  zip: "NPA",
  city: "Localité",
  country: "Suisse",
  termsBefore: "J'ai lu les ",
  termsLink: "CGV",
  termsAfter:
    " et je les accepte. Je sais que les produits personnalisés ne sont ni repris ni échangés.",
  pay: "Continuer vers le paiement",
  processing: "Préparation...",
  soon: "Bientôt disponible",
  soldOut: "Épuisé",
  thanksTitle: "Merci pour votre commande !",
  thanksText:
    "Nous vous avons envoyé une confirmation par e-mail. La livraison prend env. 7–10 jours ouvrables.",
  backToShop: "Retour à la boutique",
  errors: {
    invalid_input: "Veuillez vérifier vos informations.",
    logo_required: "Un logo est requis pour ce produit.",
    logo_invalid: "Le logo doit être une image PNG, JPEG ou WebP.",
    logo_too_large: "Le logo est trop volumineux (max. 5 Mo).",
    review_link: "Veuillez indiquer un lien d'avis Google valide (https).",
    zip: "Veuillez indiquer un NPA suisse valide.",
    terms: "Veuillez accepter les CGV.",
    closed: "La boutique n'est pas encore ouverte.",
    sold_out: "Ce produit ou cette quantité n'est malheureusement plus disponible.",
    server: "Le paiement n'a pas pu être démarré. Veuillez réessayer.",
  },
  products: {
    aufsteller: {
      name: "Support d'avis",
      short: "Support avec QR code et NFC, à votre nom et logo.",
      specs: [
        "Taille : A6, matière : acrylique",
        "NFC compatible avec iPhone et Android",
        "Votre commerce doit avoir un profil Google (Google Business Profile)",
      ],
      description:
        "Le support pour le comptoir, la réception ou les tables. Les clients scannent le QR code ou approchent leur téléphone de la puce NFC et arrivent directement sur votre page d'avis Google.",
      features: [
        "Format A6, personnalisé avec nom et logo",
        "QR code et NFC avec votre lien Google",
        "Logo obligatoire",
      ],
    },
    "aufsteller-5er-pack": {
      name: "Pack de 5 supports",
      short: "5 supports personnalisés à prix avantageux.",
      specs: [
        "Taille : A6, matière : acrylique",
        "NFC compatible avec iPhone et Android",
        "Votre commerce doit avoir un profil Google (Google Business Profile)",
      ],
      description:
        "Cinq supports identiques pour plusieurs emplacements de votre commerce, à prix avantageux.",
      features: [
        "5 pièces, toutes avec le même nom et logo",
        "QR code et NFC avec votre lien Google",
        "Logo obligatoire",
      ],
    },
    "nfc-karte": {
      name: "Carte d'avis NFC",
      short: "Petite carte avec puce NFC et QR code pour le comptoir.",
      specs: [
        "NFC compatible avec iPhone et Android",
        "Votre commerce doit avoir un profil Google (Google Business Profile)",
      ],
      description:
        "Une carte pratique avec puce NFC et QR code. Idéale pour la caisse, le comptoir ou à remettre aux clients.",
      features: ["Format carte, NFC et QR code", "Programmée avec votre lien Google", "Logo facultatif"],
    },
  },
};

const it: ShopCopy = {
  title: "Shop Zelloo",
  subtitle:
    "Espositori per recensioni e carte NFC per la tua attività – ristorante, bar, hotel, parrucchiere, panetteria e altro, con nome, logo e link alle recensioni Google.",
  perks: [
    "Spedizione inclusa",
    "Consegna solo in Svizzera",
    "Tempi di consegna ca. 7–10 giorni lavorativi",
  ],
  priceNote: "Prezzi in CHF, IVA esclusa.",
  googleNote:
    "I clienti vengono informati volontariamente della possibilità di recensire. Zelloo non è collegata a Google.",
  howTitle: "Come funziona",
  steps: [
    {
      title: "Ordina",
      text: "Scegli il prodotto e indica nome, logo e link alle recensioni Google.",
    },
    {
      title: "Prepariamo tutto noi",
      text: "Realizziamo il tuo espositore con nome e logo e te lo spediamo.",
    },
    {
      title: "I clienti recensiscono",
      text: "I tuoi clienti avvicinano il telefono all'espositore o scansionano il codice QR e ti recensiscono su Google.",
    },
  ],
  cardSteps: [
    {
      title: "Ordina",
      text: "Scegli la carta e indica nome, logo (facoltativo) e link alle recensioni Google.",
    },
    {
      title: "Prepariamo tutto noi",
      text: "Programmiamo la tua carta NFC con il tuo link Google e te la spediamo.",
    },
    {
      title: "I clienti recensiscono",
      text: "I tuoi clienti avvicinano il telefono alla carta o scansionano il codice QR e ti recensiscono su Google.",
    },
  ],
  specsTitle: "Informazioni importanti",
  paymentTitle: "Metodi di pagamento",
  paymentText: "TWINT e carta",
  vatNote: "IVA esclusa",
  whatsappCta: "Una domanda prima dell'acquisto? Scrivici su WhatsApp",
  whatsappMessage: "Ciao Zelloo, ho una domanda sullo shop Zelloo: ",
  details: "Vedi dettagli",
  back: "Torna allo shop",
  quantity: "Quantità",
  total: "Totale",
  orderTitle: "Ordine",
  restaurantName: "Nome dell'attività",
  logo: "Logo",
  logoRequiredHint: "Obbligatorio. PNG, JPEG o WebP, max. 5 MB.",
  logoOptionalHint: "Facoltativo. PNG, JPEG o WebP, max. 5 MB.",
  logoChoose: "Scegli il logo",
  reviewLink: "Link recensioni Google",
  reviewLinkHint: "Il link sarà usato come codice QR e link NFC. Solo link https di Google.",
  shippingTitle: "Indirizzo di consegna (Svizzera)",
  fullName: "Nome",
  email: "E-mail",
  street: "Via e numero",
  zip: "NPA",
  city: "Località",
  country: "Svizzera",
  termsBefore: "Ho letto le ",
  termsLink: "CGC",
  termsAfter:
    " e le accetto. So che i prodotti personalizzati non possono essere resi o cambiati.",
  pay: "Procedi al pagamento",
  processing: "Preparazione...",
  soon: "Presto disponibile",
  soldOut: "Esaurito",
  thanksTitle: "Grazie per il tuo ordine!",
  thanksText:
    "Ti abbiamo inviato una conferma via e-mail. La consegna richiede ca. 7–10 giorni lavorativi.",
  backToShop: "Torna allo shop",
  errors: {
    invalid_input: "Controlla i tuoi dati.",
    logo_required: "Per questo prodotto è necessario un logo.",
    logo_invalid: "Il logo deve essere un'immagine PNG, JPEG o WebP.",
    logo_too_large: "Il logo è troppo grande (max. 5 MB).",
    review_link: "Inserisci un link di recensione Google valido (https).",
    zip: "Inserisci un NPA svizzero valido.",
    terms: "Accetta le CGC.",
    closed: "Il negozio non è ancora aperto.",
    sold_out: "Purtroppo questo prodotto o questa quantità non è più disponibile.",
    server: "Impossibile avviare il pagamento. Riprova.",
  },
  products: {
    aufsteller: {
      name: "Espositore recensioni",
      short: "Espositore con codice QR e NFC, con nome e logo.",
      specs: [
        "Formato: A6, materiale: acrilico",
        "NFC compatibile con iPhone e Android",
        "La tua attività deve avere un profilo Google (Google Business Profile)",
      ],
      description:
        "L'espositore per il bancone, la reception o i tavoli. I clienti scansionano il codice QR o avvicinano il telefono al chip NFC e arrivano direttamente alla tua pagina di recensioni Google.",
      features: [
        "Formato A6, personalizzato con nome e logo",
        "Codice QR e NFC con il tuo link Google",
        "Logo obbligatorio",
      ],
    },
    "aufsteller-5er-pack": {
      name: "Pacchetto da 5 espositori",
      short: "5 espositori personalizzati a prezzo vantaggioso.",
      specs: [
        "Formato: A6, materiale: acrilico",
        "NFC compatibile con iPhone e Android",
        "La tua attività deve avere un profilo Google (Google Business Profile)",
      ],
      description:
        "Cinque espositori identici per più postazioni della tua attività, a prezzo vantaggioso.",
      features: [
        "5 pezzi, tutti con lo stesso nome e logo",
        "Codice QR e NFC con il tuo link Google",
        "Logo obbligatorio",
      ],
    },
    "nfc-karte": {
      name: "Carta recensioni NFC",
      short: "Piccola carta con chip NFC e codice QR per il bancone.",
      specs: [
        "NFC compatibile con iPhone e Android",
        "La tua attività deve avere un profilo Google (Google Business Profile)",
      ],
      description:
        "Una carta pratica con chip NFC e codice QR. Ideale per la cassa, il bancone o da consegnare ai clienti.",
      features: ["Formato carta, NFC e codice QR", "Programmata con il tuo link Google", "Logo facoltativo"],
    },
  },
};

const en: ShopCopy = {
  title: "Zelloo Shop",
  subtitle:
    "Review stands and NFC cards for your business – restaurant, café, hotel, hair salon, bakery and more, with your name, logo and Google review link.",
  perks: ["Shipping included", "Delivery within Switzerland only", "Delivery in approx. 7–10 working days"],
  priceNote: "Prices in CHF, excl. VAT.",
  googleNote:
    "Customers are pointed to the option to leave a review voluntarily. Zelloo is not affiliated with Google.",
  howTitle: "How it works",
  steps: [
    {
      title: "Order",
      text: "Choose your product and enter your name, logo and Google review link.",
    },
    {
      title: "We prepare everything",
      text: "We make your stand with your name and logo and ship it to you.",
    },
    {
      title: "Customers leave a review",
      text: "Your customers hold their phone to the stand or scan the QR code and review you on Google.",
    },
  ],
  cardSteps: [
    {
      title: "Order",
      text: "Choose the card and enter your name, logo (optional) and Google review link.",
    },
    {
      title: "We prepare everything",
      text: "We program your NFC card with your Google link and ship it to you.",
    },
    {
      title: "Customers leave a review",
      text: "Your customers hold their phone to the card or scan the QR code and review you on Google.",
    },
  ],
  specsTitle: "Good to know",
  paymentTitle: "Payment methods",
  paymentText: "TWINT and card",
  vatNote: "excl. VAT",
  whatsappCta: "Question before buying? Message us on WhatsApp",
  whatsappMessage: "Hello Zelloo, I have a question about the Zelloo shop: ",
  details: "View details",
  back: "Back to shop",
  quantity: "Quantity",
  total: "Total",
  orderTitle: "Order",
  restaurantName: "Business name",
  logo: "Logo",
  logoRequiredHint: "Required. PNG, JPEG or WebP, max. 5 MB.",
  logoOptionalHint: "Optional. PNG, JPEG or WebP, max. 5 MB.",
  logoChoose: "Choose logo",
  reviewLink: "Google review link",
  reviewLinkHint: "The link is used as QR code and NFC link. Only https links from Google.",
  shippingTitle: "Delivery address (Switzerland)",
  fullName: "Name",
  email: "Email",
  street: "Street and number",
  zip: "Postcode",
  city: "City",
  country: "Switzerland",
  termsBefore: "I have read the ",
  termsLink: "terms",
  termsAfter:
    " and accept them. I understand that personalised products cannot be exchanged or returned.",
  pay: "Continue to payment",
  processing: "Preparing...",
  soon: "Coming soon",
  soldOut: "Sold out",
  thanksTitle: "Thank you for your order!",
  thanksText:
    "We have sent you a confirmation by email. Delivery takes approx. 7–10 working days.",
  backToShop: "Back to shop",
  errors: {
    invalid_input: "Please check your details.",
    logo_required: "A logo is required for this product.",
    logo_invalid: "The logo must be a PNG, JPEG or WebP image.",
    logo_too_large: "The logo is too large (max. 5 MB).",
    review_link: "Please enter a valid Google review link (https).",
    zip: "Please enter a valid Swiss postcode.",
    terms: "Please accept the terms.",
    closed: "The shop is not open yet.",
    sold_out: "Sorry, this product or quantity is no longer available.",
    server: "Payment could not be started. Please try again.",
  },
  products: {
    aufsteller: {
      name: "Review stand",
      short: "Stand with QR code and NFC, with your name and logo.",
      specs: [
        "Size: A6, material: acrylic",
        "NFC works with iPhone and Android",
        "Your business needs a Google profile (Google Business Profile)",
      ],
      description:
        "The stand for your counter, reception or tables. Customers scan the QR code or hold their phone to the NFC chip and land directly on your Google review page.",
      features: [
        "A6 format, personalised with name and logo",
        "QR code and NFC with your Google link",
        "Logo required",
      ],
    },
    "aufsteller-5er-pack": {
      name: "Stand 5-pack",
      short: "5 personalised stands at a bundle price.",
      specs: [
        "Size: A6, material: acrylic",
        "NFC works with iPhone and Android",
        "Your business needs a Google profile (Google Business Profile)",
      ],
      description: "Five identical stands for several spots in your business, at a bundle price.",
      features: [
        "5 pieces, all with the same name and logo",
        "QR code and NFC with your Google link",
        "Logo required",
      ],
    },
    "nfc-karte": {
      name: "NFC review card",
      short: "Small card with NFC chip and QR code for the counter.",
      specs: [
        "NFC works with iPhone and Android",
        "Your business needs a Google profile (Google Business Profile)",
      ],
      description:
        "A handy card with NFC chip and QR code. Ideal for the till, the counter or to hand out.",
      features: ["Card format, NFC and QR code", "Programmed with your Google link", "Logo optional"],
    },
  },
};

const ar: ShopCopy = {
  title: "متجر Zelloo",
  subtitle:
    "ستاندات تقييم وبطاقات NFC لعملك – مطعم، مقهى، فندق، صالون حلاقة، مخبز وغيرها، مع اسمك وشعارك ورابط التقييم على Google.",
  perks: ["الشحن مشمول", "التوصيل داخل سويسرا فقط", "مدة التوصيل حوالي 7–10 أيام عمل"],
  priceNote: "الأسعار بالفرنك السويسري (CHF)، بدون ضريبة القيمة المضافة.",
  googleNote:
    "يتم تنبيه الزبائن إلى إمكانية التقييم بشكل طوعي. Zelloo غير تابعة لشركة Google.",
  howTitle: "كيف يعمل",
  steps: [
    {
      title: "اطلب",
      text: "اختر المنتج وأدخل الاسم والشعار ورابط التقييم على Google.",
    },
    {
      title: "نحن نجهّز كل شيء",
      text: "نصنع الستاند باسمك وشعارك ونرسله إليك.",
    },
    {
      title: "الزبائن يقيّمون",
      text: "يقرّب زبائنك هاتفهم من الستاند أو يمسحون رمز QR ويقيّمونك على Google.",
    },
  ],
  cardSteps: [
    {
      title: "اطلب",
      text: "اختر البطاقة وأدخل الاسم والشعار (اختياري) ورابط التقييم على Google.",
    },
    {
      title: "نحن نجهّز كل شيء",
      text: "نبرمج بطاقة NFC برابط Google الخاص بك ونرسلها إليك.",
    },
    {
      title: "الزبائن يقيّمون",
      text: "يقرّب زبائنك هاتفهم من البطاقة أو يمسحون رمز QR ويقيّمونك على Google.",
    },
  ],
  specsTitle: "معلومات مهمة",
  paymentTitle: "طرق الدفع",
  paymentText: "TWINT وبطاقة مصرفية",
  vatNote: "بدون ضريبة القيمة المضافة",
  whatsappCta: "عندك سؤال قبل الشراء؟ راسلنا عبر واتساب",
  whatsappMessage: "مرحباً Zelloo، عندي سؤال عن متجر Zelloo: ",
  details: "عرض التفاصيل",
  back: "العودة إلى المتجر",
  quantity: "الكمية",
  total: "المجموع",
  orderTitle: "الطلب",
  restaurantName: "اسم المحل",
  logo: "الشعار",
  logoRequiredHint: "إلزامي. PNG أو JPEG أو WebP، حتى 5 ميغابايت.",
  logoOptionalHint: "اختياري. PNG أو JPEG أو WebP، حتى 5 ميغابايت.",
  logoChoose: "اختيار الشعار",
  reviewLink: "رابط التقييم على Google",
  reviewLinkHint: "يُستخدم الرابط كرمز QR وكرابط NFC. روابط https من Google فقط.",
  shippingTitle: "عنوان التوصيل (سويسرا)",
  fullName: "الاسم",
  email: "البريد الإلكتروني",
  street: "الشارع ورقم المبنى",
  zip: "الرمز البريدي",
  city: "المدينة",
  country: "سويسرا",
  termsBefore: "قرأت ",
  termsLink: "الشروط والأحكام",
  termsAfter:
    " وأوافق عليها. أدرك أنه لا يمكن استبدال أو إرجاع المنتجات المخصّصة.",
  pay: "المتابعة إلى الدفع",
  processing: "جارٍ التحضير...",
  soon: "قريباً",
  soldOut: "نفدت الكمية",
  thanksTitle: "شكراً على طلبك!",
  thanksText:
    "أرسلنا لك تأكيداً عبر البريد الإلكتروني. يستغرق التوصيل حوالي 7–10 أيام عمل.",
  backToShop: "العودة إلى المتجر",
  errors: {
    invalid_input: "يرجى التحقق من بياناتك.",
    logo_required: "الشعار مطلوب لهذا المنتج.",
    logo_invalid: "يجب أن يكون الشعار صورة بصيغة PNG أو JPEG أو WebP.",
    logo_too_large: "حجم الشعار كبير جداً (الحد الأقصى 5 ميغابايت).",
    review_link: "يرجى إدخال رابط تقييم Google صالح (https).",
    zip: "يرجى إدخال رمز بريدي سويسري صالح.",
    terms: "يرجى الموافقة على الشروط والأحكام.",
    closed: "المتجر لم يفتح بعد.",
    sold_out: "عذراً، هذا المنتج أو هذه الكمية لم تعد متوفرة.",
    server: "تعذّر بدء الدفع. يرجى المحاولة مرة أخرى.",
  },
  products: {
    aufsteller: {
      name: "ستاند التقييم",
      short: "ستاند برمز QR وNFC، باسمك وشعارك.",
      specs: [
        "المقاس: A6، الخامة: أكريليك",
        "NFC يعمل مع آيفون وأندرويد",
        "يجب أن يكون لمحلك ملف على Google (Google Business Profile)",
      ],
      description:
        "الستاند المناسب للكاونتر أو الاستقبال أو الطاولات. يمسح الزبائن رمز QR أو يقرّبون هاتفهم من شريحة NFC ليصلوا مباشرة إلى صفحة التقييم الخاصة بك على Google.",
      features: [
        "مقاس A6، مخصّص بالاسم والشعار",
        "رمز QR وNFC برابط Google الخاص بك",
        "الشعار إلزامي",
      ],
    },
    "aufsteller-5er-pack": {
      name: "باقة 5 ستاندات",
      short: "5 ستاندات مخصّصة بسعر مخفّض.",
      specs: [
        "المقاس: A6، الخامة: أكريليك",
        "NFC يعمل مع آيفون وأندرويد",
        "يجب أن يكون لمحلك ملف على Google (Google Business Profile)",
      ],
      description:
        "خمسة ستاندات متطابقة لعدة أماكن في محلك، بسعر مخفّض.",
      features: [
        "5 قطع، كلها بنفس الاسم والشعار",
        "رمز QR وNFC برابط Google الخاص بك",
        "الشعار إلزامي",
      ],
    },
    "nfc-karte": {
      name: "بطاقة تقييم NFC",
      short: "بطاقة صغيرة بشريحة NFC ورمز QR للكاونتر أو الصندوق.",
      specs: [
        "NFC يعمل مع آيفون وأندرويد",
        "يجب أن يكون لمحلك ملف على Google (Google Business Profile)",
      ],
      description:
        "بطاقة عملية بشريحة NFC ورمز QR. مثالية للصندوق أو الكاونتر أو لتقديمها للزبائن.",
      features: ["شكل بطاقة، NFC ورمز QR", "مبرمجة برابط Google الخاص بك", "الشعار اختياري"],
    },
  },
};

const tr: ShopCopy = {
  title: "Zelloo Mağaza",
  subtitle:
    "İşletmeniz için yorum standları ve NFC kartları – restoran, kafe, otel, kuaför, fırın ve daha fazlası; adınız, logonuz ve Google yorum bağlantınızla.",
  perks: ["Kargo dahil", "Teslimat yalnızca İsviçre içine", "Teslimat süresi yaklaşık 7–10 iş günü"],
  priceNote: "Fiyatlar CHF cinsindendir, KDV hariç.",
  googleNote:
    "Müşteriler yorum yapma imkânına isteğe bağlı olarak yönlendirilir. Zelloo, Google ile bağlantılı değildir.",
  howTitle: "Nasıl çalışır",
  steps: [
    {
      title: "Sipariş verin",
      text: "Ürünü seçin ve adınızı, logonuzu ve Google yorum bağlantınızı girin.",
    },
    {
      title: "Her şeyi biz hazırlarız",
      text: "Standınızı adınız ve logonuzla hazırlayıp size göndeririz.",
    },
    {
      title: "Müşteriler yorum yapar",
      text: "Müşterileriniz telefonunu standa yaklaştırır veya QR kodu okutur ve sizi Google'da değerlendirir.",
    },
  ],
  cardSteps: [
    {
      title: "Sipariş verin",
      text: "Kartı seçin ve adınızı, logonuzu (isteğe bağlı) ve Google yorum bağlantınızı girin.",
    },
    {
      title: "Her şeyi biz hazırlarız",
      text: "NFC kartınızı Google bağlantınızla programlayıp size göndeririz.",
    },
    {
      title: "Müşteriler yorum yapar",
      text: "Müşterileriniz telefonunu karta yaklaştırır veya QR kodu okutur ve sizi Google'da değerlendirir.",
    },
  ],
  specsTitle: "Önemli bilgiler",
  paymentTitle: "Ödeme yöntemleri",
  paymentText: "TWINT ve kart",
  vatNote: "KDV hariç",
  whatsappCta: "Satın almadan önce sorunuz mu var? WhatsApp'tan yazın",
  whatsappMessage: "Merhaba Zelloo, Zelloo mağazası hakkında bir sorum var: ",
  details: "Detayları gör",
  back: "Mağazaya dön",
  quantity: "Adet",
  total: "Toplam",
  orderTitle: "Sipariş",
  restaurantName: "İşletme adı",
  logo: "Logo",
  logoRequiredHint: "Zorunlu. PNG, JPEG veya WebP, en fazla 5 MB.",
  logoOptionalHint: "İsteğe bağlı. PNG, JPEG veya WebP, en fazla 5 MB.",
  logoChoose: "Logo seç",
  reviewLink: "Google yorum bağlantısı",
  reviewLinkHint: "Bağlantı QR kod ve NFC bağlantısı olarak kullanılır. Yalnızca Google'ın https bağlantıları.",
  shippingTitle: "Teslimat adresi (İsviçre)",
  fullName: "Ad soyad",
  email: "E-posta",
  street: "Sokak ve numara",
  zip: "Posta kodu",
  city: "Şehir",
  country: "İsviçre",
  termsBefore: "",
  termsLink: "Genel Şartlar'ı",
  termsAfter:
    " okudum ve kabul ediyorum. Kişiselleştirilmiş ürünlerin değiştirilemeyeceğini veya iade edilemeyeceğini biliyorum.",
  pay: "Ödemeye geç",
  processing: "Hazırlanıyor...",
  soon: "Çok yakında",
  soldOut: "Tükendi",
  thanksTitle: "Siparişiniz için teşekkürler!",
  thanksText:
    "Size e-posta ile bir onay gönderdik. Teslimat yaklaşık 7–10 iş günü sürer.",
  backToShop: "Mağazaya dön",
  errors: {
    invalid_input: "Lütfen bilgilerinizi kontrol edin.",
    logo_required: "Bu ürün için logo gereklidir.",
    logo_invalid: "Logo PNG, JPEG veya WebP formatında bir görsel olmalıdır.",
    logo_too_large: "Logo çok büyük (en fazla 5 MB).",
    review_link: "Lütfen geçerli bir Google yorum bağlantısı (https) girin.",
    zip: "Lütfen geçerli bir İsviçre posta kodu girin.",
    terms: "Lütfen Genel Şartlar'ı kabul edin.",
    closed: "Mağaza henüz açılmadı.",
    sold_out: "Maalesef bu ürün veya bu adet artık mevcut değil.",
    server: "Ödeme başlatılamadı. Lütfen tekrar deneyin.",
  },
  products: {
    aufsteller: {
      name: "Yorum standı",
      short: "QR kodlu ve NFC'li stand, adınız ve logonuzla.",
      specs: [
        "Boyut: A6, malzeme: akrilik",
        "NFC, iPhone ve Android ile çalışır",
        "İşletmenizin bir Google profili olmalıdır (Google Business Profile)",
      ],
      description:
        "Tezgâh, resepsiyon veya masalar için stand. Müşteriler QR kodu okutur veya telefonunu NFC çipine yaklaştırır ve doğrudan Google yorum sayfanıza ulaşır.",
      features: [
        "A6 boyut, ad ve logoyla kişiselleştirilmiş",
        "Google bağlantınızla QR kod ve NFC",
        "Logo zorunlu",
      ],
    },
    "aufsteller-5er-pack": {
      name: "5'li stand paketi",
      short: "Avantajlı fiyatla 5 kişiselleştirilmiş stand.",
      specs: [
        "Boyut: A6, malzeme: akrilik",
        "NFC, iPhone ve Android ile çalışır",
        "İşletmenizin bir Google profili olmalıdır (Google Business Profile)",
      ],
      description:
        "İşletmenizdeki birden fazla nokta için aynı ada ve logoya sahip beş stand, avantajlı fiyatla.",
      features: [
        "5 adet, hepsi aynı ad ve logoyla",
        "Google bağlantınızla QR kod ve NFC",
        "Logo zorunlu",
      ],
    },
    "nfc-karte": {
      name: "NFC yorum kartı",
      short: "Tezgâh veya kasa için NFC çipli ve QR kodlu küçük kart.",
      specs: [
        "NFC, iPhone ve Android ile çalışır",
        "İşletmenizin bir Google profili olmalıdır (Google Business Profile)",
      ],
      description:
        "NFC çipli ve QR kodlu pratik bir kart. Kasa, tezgâh veya müşteriye vermek için ideal.",
      features: ["Kart formatı, NFC ve QR kod", "Google bağlantınızla programlı", "Logo isteğe bağlı"],
    },
  },
};

export const SHOP_COPY: Record<ShopLang, ShopCopy> = { de, fr, it, en, ar, tr };
