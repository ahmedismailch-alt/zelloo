import type { Lang } from "@/components/landing/lang-context"

export type PublicCopy = {
  order: string
  ownerQuestion: string
  ownerCta: string
  restaurants: {
    h1: string
    intro: string
    stepsTitle: string
    steps: { title: string; text: string }[]
    soonBefore: string
    soonLink: string
    soonAfter: string
    cities: string
    all: string
  }
  city: {
    allCities: string
    h1: (city: string) => string
    intro: (city: string) => string
    findNearby: string
    byCuisine: (city: string) => string
  }
  category: {
    back: (city: string) => string
    h1: (cuisine: string, city: string) => string
    intro: (cuisine: string, city: string) => string
  }
  list: { delivery: (minutes: number) => string }
  rating: (average: string, count: number) => string
  eat: {
    tagline: string
    citiesLabel: string
    byCity: string
  }
  search: {
    label: string
    placeholder: string
    openNow: string
    delivery: string
    bestRated: string
    nothingTitle: string
    nothingText: string
    membersTitle: string
    listingsTitle: string
    listingsNote: string
    open: string
    closed: string
    isNew: string
    minutes: (minutes: number) => string
    pickup: string
    from: (price: string) => string
    upTo: (km: number) => string
    orderNow: string
    call: string
    website: string
    discover: string
    showAll: string
    partners: (count: number) => string
    freeDelivery: string
    noFee: string
    pickupMode: string
    deliveryMode: string
    modeLabel: string
    categoriesTitle: string
    done: string
    reset: string
    popular: string
    others: string
    showPartners: (count: number) => string
    filters: string
    allCuisines: string
  }
  location: {
    near: string
    reset: string
    myLocation: string
    useGps: string
    locating: string
    enterAddress: string
    noGeolocation: string
    denied: string
    addressLabel: string
    addressPlaceholder: string
    noAddress: string
  }
}

export const publicCopy: Record<Lang, PublicCopy> = {
  de: {
    order: "Bestellen",
    ownerQuestion: "Sie führen ein Restaurant oder Café?",
    ownerCta: "Jetzt kostenlos testen",
    restaurants: {
      h1: "Direkt bestellen in Ihrer Stadt",
      intro:
        "Restaurants und Cafés, bei denen Sie ohne App und ohne Wartezeit bestellen können. Keine Plattform dazwischen, keine Kommission – Ihre Bestellung geht direkt an das Lokal.",
      stepsTitle: "So bestellen Sie direkt",
      steps: [
        {
          title: "QR-Code scannen oder Link öffnen",
          text: "Die Speisekarte öffnet sich direkt im Browser – ohne App und ohne Konto.",
        },
        {
          title: "Bestellen und bezahlen",
          text: "Auf Wunsch per Sprache oder Text. Abholung, Tisch oder Lieferung – Sie wählen.",
        },
        {
          title: "Direkt beim Lokal",
          text: "Die Bestellung geht ohne Plattform dazwischen an das Restaurant. Keine Kommission.",
        },
      ],
      soonBefore:
        "Die ersten Restaurants und Cafés werden gerade eingetragen. Schauen Sie sich in der Zwischenzeit unter ",
      soonLink: "Zelloo Eat",
      soonAfter: " um.",
      cities: "Städte",
      all: "Alle Restaurants",
    },
    city: {
      allCities: "Alle Städte",
      h1: (city) => `Restaurants in ${city} online bestellen`,
      intro: (city) =>
        `Restaurants und Cafés in ${city}, bei denen Sie direkt bestellen können – zur Abholung oder mit Lieferung, ohne App und ohne Wartezeit. Ihre Bestellung geht ohne Plattform dazwischen direkt an das Lokal.`,
      findNearby: "Restaurants in meiner Nähe finden",
      byCuisine: (city) => `Nach Küche in ${city}`,
    },
    category: {
      back: (city) => `Alle Restaurants in ${city}`,
      h1: (cuisine, city) => `${cuisine} in ${city} online bestellen`,
      intro: (cuisine, city) =>
        `${cuisine} in ${city} direkt beim Restaurant bestellen – zur Abholung oder mit Lieferung, ohne App und ohne Plattform-Kommission.`,
    },
    list: { delivery: (minutes) => `Lieferung ca. ${minutes} Min.` },
    rating: (average, count) => `${average} von 5 Sternen, ${count} Bewertungen`,
    eat: {
      tagline: "Direkt beim Restaurant bestellen. 0% Kommission. Bezahlt wird bei Abholung oder Lieferung.",
      citiesLabel: "Städte",
      byCity: "Restaurants nach Stadt",
    },
    search: {
      label: "Ort, PLZ oder Restaurant",
      placeholder: "Ort, PLZ oder Restaurant",
      openNow: "Jetzt geöffnet",
      delivery: "Lieferung",
      bestRated: "Beste Bewertung",
      nothingTitle: "Kein Restaurant gefunden.",
      nothingText: "Versuchen Sie einen anderen Ort oder entfernen Sie einen Filter.",
      membersTitle: "Direkt online bestellen",
      listingsTitle: "Weitere Restaurants",
      listingsNote: "Noch nicht bei Zelloo. Hier erhalten Sie nur die Kontaktdaten und bestellen telefonisch.",
      open: "Geöffnet",
      closed: "Geschlossen",
      isNew: "Neu",
      minutes: (minutes) => `ca. ${minutes} Min.`,
      pickup: "Abholung",
      from: (price) => `ab ${price}`,
      upTo: (km) => `bis ${km} km`,
      orderNow: "Jetzt bestellen",
      call: "Anrufen",
      website: "Webseite",
      discover: "Entdecke, was dir schmeckt",
      showAll: "Alle anzeigen",
      partners: (count) => `Bei ${count} Partnern bestellen`,
      freeDelivery: "Kostenlose Lieferung",
      noFee: "Keine Liefergebühr",
      pickupMode: "Abholung",
      deliveryMode: "Lieferung",
      modeLabel: "Bestellart",
      categoriesTitle: "Kategorien auswählen",
      done: "Fertig",
      reset: "Zurücksetzen",
      popular: "Beliebte Kategorien",
      others: "Alle anderen Kategorien (A–Z)",
      showPartners: (count) => `${count} Partner anzeigen`,
      filters: "Filter",
      allCuisines: "Alle",
    },
    location: {
      near: "Nähe: ",
      reset: "Zurücksetzen",
      myLocation: "Mein Standort",
      useGps: "Meinen Standort verwenden",
      locating: "Standort wird gesucht...",
      enterAddress: "Adresse eingeben",
      noGeolocation: "Ihr Browser unterstützt keine Standortabfrage. Bitte geben Sie Ihre Adresse ein.",
      denied: "Standort nicht freigegeben. Bitte geben Sie stattdessen Ihre Adresse ein.",
      addressLabel: "Ihre Adresse oder PLZ",
      addressPlaceholder: "Strasse, PLZ oder Ort",
      noAddress: "Keine Adresse gefunden.",
    },
  },
  fr: {
    order: "Commander",
    ownerQuestion: "Vous gérez un restaurant ou un café ?",
    ownerCta: "Essayer gratuitement",
    restaurants: {
      h1: "Commandez directement dans votre ville",
      intro:
        "Restaurants et cafés où vous pouvez commander sans application et sans attente. Aucune plateforme intermédiaire, aucune commission – votre commande arrive directement chez le restaurateur.",
      stepsTitle: "Comment commander directement",
      steps: [
        {
          title: "Scannez le code QR ou ouvrez le lien",
          text: "La carte s'ouvre directement dans le navigateur – sans application et sans compte.",
        },
        {
          title: "Commandez et payez",
          text: "À la voix ou par texte, si vous le souhaitez. À emporter, sur place ou livraison – vous choisissez.",
        },
        {
          title: "Directement chez le restaurateur",
          text: "La commande arrive au restaurant sans plateforme intermédiaire. Aucune commission.",
        },
      ],
      soonBefore:
        "Les premiers restaurants et cafés sont en cours d'ajout. En attendant, jetez un œil à ",
      soonLink: "Zelloo Eat",
      soonAfter: ".",
      cities: "Villes",
      all: "Tous les restaurants",
    },
    city: {
      allCities: "Toutes les villes",
      h1: (city) => `Commander en ligne dans les restaurants de ${city}`,
      intro: (city) =>
        `Restaurants et cafés de ${city} où vous pouvez commander directement – à emporter ou en livraison, sans application et sans attente. Votre commande arrive directement chez le restaurateur, sans plateforme intermédiaire.`,
      findNearby: "Trouver des restaurants près de moi",
      byCuisine: (city) => `Par cuisine à ${city}`,
    },
    category: {
      back: (city) => `Tous les restaurants à ${city}`,
      h1: (cuisine, city) => `${cuisine} à ${city} : commander en ligne`,
      intro: (cuisine, city) =>
        `Commandez ${cuisine} à ${city} directement auprès du restaurant – à emporter ou en livraison, sans application et sans commission de plateforme.`,
    },
    list: { delivery: (minutes) => `Livraison env. ${minutes} min` },
    rating: (average, count) => `${average} sur 5 étoiles, ${count} avis`,
    eat: {
      tagline:
        "Commandez directement auprès du restaurant. 0 % de commission. Paiement au retrait ou à la livraison.",
      citiesLabel: "Villes",
      byCity: "Restaurants par ville",
    },
    search: {
      label: "Lieu, NPA ou restaurant",
      placeholder: "Lieu, NPA ou restaurant",
      openNow: "Ouvert maintenant",
      delivery: "Livraison",
      bestRated: "Mieux notés",
      nothingTitle: "Aucun restaurant trouvé.",
      nothingText: "Essayez un autre lieu ou retirez un filtre.",
      membersTitle: "Commander directement en ligne",
      listingsTitle: "Autres restaurants",
      listingsNote:
        "Pas encore chez Zelloo. Vous n'obtenez ici que les coordonnées et commandez par téléphone.",
      open: "Ouvert",
      closed: "Fermé",
      isNew: "Nouveau",
      minutes: (minutes) => `env. ${minutes} min`,
      pickup: "À emporter",
      from: (price) => `dès ${price}`,
      upTo: (km) => `jusqu'à ${km} km`,
      orderNow: "Commander maintenant",
      call: "Appeler",
      website: "Site web",
      discover: "Découvrez ce qui vous plaît",
      showAll: "Tout afficher",
      partners: (count) => `Commander chez ${count} partenaires`,
      freeDelivery: "Livraison gratuite",
      noFee: "Pas de frais de livraison",
      pickupMode: "À emporter",
      deliveryMode: "Livraison",
      modeLabel: "Mode de commande",
      categoriesTitle: "Choisir des catégories",
      done: "Terminé",
      reset: "Réinitialiser",
      popular: "Catégories populaires",
      others: "Toutes les autres catégories (A–Z)",
      showPartners: (count) => `Afficher ${count} partenaires`,
      filters: "Filtres",
      allCuisines: "Tout",
    },
    location: {
      near: "Proche : ",
      reset: "Réinitialiser",
      myLocation: "Ma position",
      useGps: "Utiliser ma position",
      locating: "Recherche de la position...",
      enterAddress: "Saisir une adresse",
      noGeolocation:
        "Votre navigateur ne prend pas en charge la localisation. Veuillez saisir votre adresse.",
      denied: "Position non autorisée. Veuillez saisir votre adresse à la place.",
      addressLabel: "Votre adresse ou NPA",
      addressPlaceholder: "Rue, NPA ou lieu",
      noAddress: "Aucune adresse trouvée.",
    },
  },
  it: {
    order: "Ordina",
    ownerQuestion: "Gestisci un ristorante o un caffè?",
    ownerCta: "Prova gratis ora",
    restaurants: {
      h1: "Ordina direttamente nella tua città",
      intro:
        "Ristoranti e caffè dove puoi ordinare senza app e senza attese. Nessuna piattaforma in mezzo, nessuna commissione – il tuo ordine arriva direttamente al locale.",
      stepsTitle: "Come ordinare direttamente",
      steps: [
        {
          title: "Scansiona il codice QR o apri il link",
          text: "Il menu si apre direttamente nel browser – senza app e senza account.",
        },
        {
          title: "Ordina e paga",
          text: "A voce o per testo, se preferisci. Ritiro, tavolo o consegna – scegli tu.",
        },
        {
          title: "Direttamente dal locale",
          text: "L'ordine arriva al ristorante senza piattaforme intermedie. Nessuna commissione.",
        },
      ],
      soonBefore:
        "I primi ristoranti e caffè vengono inseriti proprio ora. Nel frattempo dai un'occhiata a ",
      soonLink: "Zelloo Eat",
      soonAfter: ".",
      cities: "Città",
      all: "Tutti i ristoranti",
    },
    city: {
      allCities: "Tutte le città",
      h1: (city) => `Ordina online nei ristoranti di ${city}`,
      intro: (city) =>
        `Ristoranti e caffè a ${city} dove puoi ordinare direttamente – per il ritiro o con consegna, senza app e senza attese. Il tuo ordine arriva direttamente al locale, senza piattaforme intermedie.`,
      findNearby: "Trova ristoranti vicino a me",
      byCuisine: (city) => `Per cucina a ${city}`,
    },
    category: {
      back: (city) => `Tutti i ristoranti a ${city}`,
      h1: (cuisine, city) => `${cuisine} a ${city}: ordina online`,
      intro: (cuisine, city) =>
        `Ordina ${cuisine} a ${city} direttamente dal ristorante – per il ritiro o con consegna, senza app e senza commissioni di piattaforma.`,
    },
    list: { delivery: (minutes) => `Consegna ca. ${minutes} min` },
    rating: (average, count) => `${average} su 5 stelle, ${count} recensioni`,
    eat: {
      tagline: "Ordina direttamente dal ristorante. 0% di commissione. Si paga al ritiro o alla consegna.",
      citiesLabel: "Città",
      byCity: "Ristoranti per città",
    },
    search: {
      label: "Luogo, NPA o ristorante",
      placeholder: "Luogo, NPA o ristorante",
      openNow: "Aperto ora",
      delivery: "Consegna",
      bestRated: "Meglio valutati",
      nothingTitle: "Nessun ristorante trovato.",
      nothingText: "Prova un altro luogo o rimuovi un filtro.",
      membersTitle: "Ordina direttamente online",
      listingsTitle: "Altri ristoranti",
      listingsNote: "Non ancora su Zelloo. Qui trovi solo i contatti e ordini per telefono.",
      open: "Aperto",
      closed: "Chiuso",
      isNew: "Nuovo",
      minutes: (minutes) => `ca. ${minutes} min`,
      pickup: "Ritiro",
      from: (price) => `da ${price}`,
      upTo: (km) => `fino a ${km} km`,
      orderNow: "Ordina ora",
      call: "Chiama",
      website: "Sito web",
      discover: "Scopri cosa ti piace",
      showAll: "Mostra tutti",
      partners: (count) => `Ordina da ${count} partner`,
      freeDelivery: "Consegna gratuita",
      noFee: "Nessun costo di consegna",
      pickupMode: "Ritiro",
      deliveryMode: "Consegna",
      modeLabel: "Tipo di ordine",
      categoriesTitle: "Scegli le categorie",
      done: "Fatto",
      reset: "Reimposta",
      popular: "Categorie popolari",
      others: "Tutte le altre categorie (A–Z)",
      showPartners: (count) => `Mostra ${count} partner`,
      filters: "Filtri",
      allCuisines: "Tutti",
    },
    location: {
      near: "Vicino: ",
      reset: "Reimposta",
      myLocation: "La mia posizione",
      useGps: "Usa la mia posizione",
      locating: "Ricerca della posizione...",
      enterAddress: "Inserisci un indirizzo",
      noGeolocation: "Il tuo browser non supporta la geolocalizzazione. Inserisci il tuo indirizzo.",
      denied: "Posizione non consentita. Inserisci invece il tuo indirizzo.",
      addressLabel: "Il tuo indirizzo o NPA",
      addressPlaceholder: "Via, NPA o luogo",
      noAddress: "Nessun indirizzo trovato.",
    },
  },
  en: {
    order: "Order",
    ownerQuestion: "Do you run a restaurant or café?",
    ownerCta: "Try it free now",
    restaurants: {
      h1: "Order directly in your city",
      intro:
        "Restaurants and cafés where you can order without an app and without waiting. No platform in between, no commission – your order goes straight to the venue.",
      stepsTitle: "How to order directly",
      steps: [
        {
          title: "Scan the QR code or open the link",
          text: "The menu opens right in your browser – no app and no account.",
        },
        {
          title: "Order and pay",
          text: "By voice or text, if you like. Pickup, table or delivery – you choose.",
        },
        {
          title: "Straight from the venue",
          text: "Your order reaches the restaurant with no platform in between. No commission.",
        },
      ],
      soonBefore:
        "The first restaurants and cafés are being added right now. In the meantime, take a look at ",
      soonLink: "Zelloo Eat",
      soonAfter: ".",
      cities: "Cities",
      all: "All restaurants",
    },
    city: {
      allCities: "All cities",
      h1: (city) => `Order online from restaurants in ${city}`,
      intro: (city) =>
        `Restaurants and cafés in ${city} where you can order directly – for pickup or delivery, without an app and without waiting. Your order goes straight to the venue, with no platform in between.`,
      findNearby: "Find restaurants near me",
      byCuisine: (city) => `By cuisine in ${city}`,
    },
    category: {
      back: (city) => `All restaurants in ${city}`,
      h1: (cuisine, city) => `Order ${cuisine} online in ${city}`,
      intro: (cuisine, city) =>
        `Order ${cuisine} in ${city} directly from the restaurant – for pickup or delivery, without an app and without platform commission.`,
    },
    list: { delivery: (minutes) => `Delivery approx. ${minutes} min` },
    rating: (average, count) => `${average} out of 5 stars, ${count} reviews`,
    eat: {
      tagline: "Order directly from the restaurant. 0% commission. You pay on pickup or delivery.",
      citiesLabel: "Cities",
      byCity: "Restaurants by city",
    },
    search: {
      label: "Place, postcode or restaurant",
      placeholder: "Place, postcode or restaurant",
      openNow: "Open now",
      delivery: "Delivery",
      bestRated: "Top rated",
      nothingTitle: "No restaurant found.",
      nothingText: "Try another place or remove a filter.",
      membersTitle: "Order directly online",
      listingsTitle: "More restaurants",
      listingsNote: "Not on Zelloo yet. Here you only get the contact details and order by phone.",
      open: "Open",
      closed: "Closed",
      isNew: "New",
      minutes: (minutes) => `approx. ${minutes} min`,
      pickup: "Pickup",
      from: (price) => `from ${price}`,
      upTo: (km) => `up to ${km} km`,
      orderNow: "Order now",
      call: "Call",
      website: "Website",
      discover: "Discover what you like",
      showAll: "Show all",
      partners: (count) => `Order from ${count} partners`,
      freeDelivery: "Free delivery",
      noFee: "No delivery fee",
      pickupMode: "Pickup",
      deliveryMode: "Delivery",
      modeLabel: "Order type",
      categoriesTitle: "Choose categories",
      done: "Done",
      reset: "Reset",
      popular: "Popular categories",
      others: "All other categories (A–Z)",
      showPartners: (count) => `Show ${count} partners`,
      filters: "Filters",
      allCuisines: "All",
    },
    location: {
      near: "Near: ",
      reset: "Reset",
      myLocation: "My location",
      useGps: "Use my location",
      locating: "Finding your location...",
      enterAddress: "Enter address",
      noGeolocation: "Your browser doesn't support location lookup. Please enter your address.",
      denied: "Location not allowed. Please enter your address instead.",
      addressLabel: "Your address or postcode",
      addressPlaceholder: "Street, postcode or place",
      noAddress: "No address found.",
    },
  },
  ar: {
    order: "اطلب",
    ownerQuestion: "هل تدير مطعمًا أو مقهى؟",
    ownerCta: "جرّب مجانًا الآن",
    restaurants: {
      h1: "اطلب مباشرة في مدينتك",
      intro:
        "مطاعم ومقاهٍ يمكنك الطلب منها بدون تطبيق وبدون انتظار. لا منصة وسيطة ولا عمولة – طلبك يصل مباشرة إلى المطعم.",
      stepsTitle: "كيف تطلب مباشرة",
      steps: [
        {
          title: "امسح رمز QR أو افتح الرابط",
          text: "تُفتح قائمة الطعام مباشرة في المتصفح – بدون تطبيق وبدون حساب.",
        },
        {
          title: "اطلب وادفع",
          text: "بالصوت أو بالكتابة إن أردت. استلام أو طاولة أو توصيل – أنت تختار.",
        },
        {
          title: "مباشرة من المطعم",
          text: "يصل الطلب إلى المطعم بدون منصة وسيطة. بدون عمولة.",
        },
      ],
      soonBefore: "تتم إضافة أولى المطاعم والمقاهي الآن. في هذه الأثناء، تفضّل بزيارة ",
      soonLink: "Zelloo Eat",
      soonAfter: ".",
      cities: "المدن",
      all: "كل المطاعم",
    },
    city: {
      allCities: "كل المدن",
      h1: (city) => `اطلب أونلاين من مطاعم ${city}`,
      intro: (city) =>
        `مطاعم ومقاهٍ في ${city} يمكنك الطلب منها مباشرة – للاستلام أو مع التوصيل، بدون تطبيق وبدون انتظار. يصل طلبك مباشرة إلى المطعم بدون منصة وسيطة.`,
      findNearby: "ابحث عن مطاعم قريبة مني",
      byCuisine: (city) => `حسب نوع المطبخ في ${city}`,
    },
    category: {
      back: (city) => `كل المطاعم في ${city}`,
      h1: (cuisine, city) => `اطلب ${cuisine} أونلاين في ${city}`,
      intro: (cuisine, city) =>
        `اطلب ${cuisine} في ${city} مباشرة من المطعم – للاستلام أو مع التوصيل، بدون تطبيق وبدون عمولة منصة.`,
    },
    list: { delivery: (minutes) => `التوصيل حوالي ${minutes} دقيقة` },
    rating: (average, count) => `${average} من 5 نجوم، ${count} تقييمات`,
    eat: {
      tagline: "اطلب مباشرة من المطعم. عمولة 0%. الدفع عند الاستلام أو التوصيل.",
      citiesLabel: "المدن",
      byCity: "المطاعم حسب المدينة",
    },
    search: {
      label: "المكان أو الرمز البريدي أو المطعم",
      placeholder: "المكان أو الرمز البريدي أو المطعم",
      openNow: "مفتوح الآن",
      delivery: "توصيل",
      bestRated: "الأعلى تقييمًا",
      nothingTitle: "لم يتم العثور على أي مطعم.",
      nothingText: "جرّب مكانًا آخر أو أزل أحد المرشّحات.",
      membersTitle: "اطلب مباشرة أونلاين",
      listingsTitle: "مطاعم أخرى",
      listingsNote: "ليس على Zelloo بعد. تجد هنا بيانات الاتصال فقط وتطلب عبر الهاتف.",
      open: "مفتوح",
      closed: "مغلق",
      isNew: "جديد",
      minutes: (minutes) => `حوالي ${minutes} دقيقة`,
      pickup: "استلام",
      from: (price) => `من ${price}`,
      upTo: (km) => `حتى ${km} كم`,
      orderNow: "اطلب الآن",
      call: "اتصل",
      website: "الموقع",
      discover: "اكتشف ما يعجبك",
      showAll: "عرض الكل",
      partners: (count) => `اطلب من ${count} شريكًا`,
      freeDelivery: "توصيل مجاني",
      noFee: "بدون رسوم توصيل",
      pickupMode: "استلام",
      deliveryMode: "توصيل",
      modeLabel: "نوع الطلب",
      categoriesTitle: "اختر الفئات",
      done: "تم",
      reset: "إعادة ضبط",
      popular: "الفئات الشائعة",
      others: "كل الفئات الأخرى (أ–ي)",
      showPartners: (count) => `عرض ${count} شريكًا`,
      filters: "تصفية",
      allCuisines: "الكل",
    },
    location: {
      near: "القرب: ",
      reset: "إعادة ضبط",
      myLocation: "موقعي",
      useGps: "استخدم موقعي",
      locating: "جارٍ تحديد موقعك...",
      enterAddress: "أدخل العنوان",
      noGeolocation: "متصفحك لا يدعم تحديد الموقع. يرجى إدخال عنوانك.",
      denied: "لم يتم السماح بالوصول إلى الموقع. يرجى إدخال عنوانك بدلاً من ذلك.",
      addressLabel: "عنوانك أو الرمز البريدي",
      addressPlaceholder: "الشارع أو الرمز البريدي أو المكان",
      noAddress: "لم يتم العثور على عنوان.",
    },
  },
  tr: {
    order: "Sipariş ver",
    ownerQuestion: "Bir restoran veya kafe mi işletiyorsunuz?",
    ownerCta: "Şimdi ücretsiz deneyin",
    restaurants: {
      h1: "Şehrinizde doğrudan sipariş verin",
      intro:
        "Uygulama olmadan ve beklemeden sipariş verebileceğiniz restoranlar ve kafeler. Aracı platform yok, komisyon yok – siparişiniz doğrudan işletmeye gider.",
      stepsTitle: "Doğrudan nasıl sipariş verilir",
      steps: [
        {
          title: "QR kodu tarayın veya bağlantıyı açın",
          text: "Menü doğrudan tarayıcıda açılır – uygulama ve hesap gerekmez.",
        },
        {
          title: "Sipariş verin ve ödeyin",
          text: "İsterseniz sesle veya yazıyla. Gel-al, masa veya teslimat – siz seçersiniz.",
        },
        {
          title: "Doğrudan işletmeden",
          text: "Sipariş, aracı platform olmadan restorana ulaşır. Komisyon yok.",
        },
      ],
      soonBefore: "İlk restoranlar ve kafeler şu anda ekleniyor. Bu arada ",
      soonLink: "Zelloo Eat",
      soonAfter: " sayfasına göz atın.",
      cities: "Şehirler",
      all: "Tüm restoranlar",
    },
    city: {
      allCities: "Tüm şehirler",
      h1: (city) => `${city} restoranlarından online sipariş verin`,
      intro: (city) =>
        `${city} şehrinde doğrudan sipariş verebileceğiniz restoranlar ve kafeler – gel-al veya teslimat, uygulama olmadan ve beklemeden. Siparişiniz aracı platform olmadan doğrudan işletmeye gider.`,
      findNearby: "Yakınımdaki restoranları bul",
      byCuisine: (city) => `${city} şehrinde mutfağa göre`,
    },
    category: {
      back: (city) => `${city} şehrindeki tüm restoranlar`,
      h1: (cuisine, city) => `${city} şehrinde ${cuisine} online sipariş`,
      intro: (cuisine, city) =>
        `${city} şehrinde ${cuisine} siparişini doğrudan restorandan verin – gel-al veya teslimat, uygulama olmadan ve platform komisyonu olmadan.`,
    },
    list: { delivery: (minutes) => `Teslimat yakl. ${minutes} dk` },
    rating: (average, count) => `5 yıldızdan ${average}, ${count} değerlendirme`,
    eat: {
      tagline: "Doğrudan restorandan sipariş verin. %0 komisyon. Ödeme teslim alırken veya teslimatta yapılır.",
      citiesLabel: "Şehirler",
      byCity: "Şehre göre restoranlar",
    },
    search: {
      label: "Yer, posta kodu veya restoran",
      placeholder: "Yer, posta kodu veya restoran",
      openNow: "Şu an açık",
      delivery: "Teslimat",
      bestRated: "En iyi puan",
      nothingTitle: "Restoran bulunamadı.",
      nothingText: "Başka bir yer deneyin veya bir filtreyi kaldırın.",
      membersTitle: "Doğrudan online sipariş",
      listingsTitle: "Diğer restoranlar",
      listingsNote:
        "Henüz Zelloo'da değil. Burada yalnızca iletişim bilgilerini bulur ve telefonla sipariş verirsiniz.",
      open: "Açık",
      closed: "Kapalı",
      isNew: "Yeni",
      minutes: (minutes) => `yakl. ${minutes} dk`,
      pickup: "Gel-al",
      from: (price) => `min. ${price}`,
      upTo: (km) => `${km} km'ye kadar`,
      orderNow: "Şimdi sipariş ver",
      call: "Ara",
      website: "Web sitesi",
      discover: "Sevdiğin lezzeti keşfet",
      showAll: "Tümünü göster",
      partners: (count) => `${count} partnerden sipariş ver`,
      freeDelivery: "Ücretsiz teslimat",
      noFee: "Teslimat ücreti yok",
      pickupMode: "Gel-al",
      deliveryMode: "Teslimat",
      modeLabel: "Sipariş türü",
      categoriesTitle: "Kategori seç",
      done: "Tamam",
      reset: "Sıfırla",
      popular: "Popüler kategoriler",
      others: "Diğer tüm kategoriler (A–Z)",
      showPartners: (count) => `${count} partneri göster`,
      filters: "Filtreler",
      allCuisines: "Tümü",
    },
    location: {
      near: "Yakın: ",
      reset: "Sıfırla",
      myLocation: "Konumum",
      useGps: "Konumumu kullan",
      locating: "Konum aranıyor...",
      enterAddress: "Adres girin",
      noGeolocation: "Tarayıcınız konum sorgulamayı desteklemiyor. Lütfen adresinizi girin.",
      denied: "Konum izni verilmedi. Lütfen bunun yerine adresinizi girin.",
      addressLabel: "Adresiniz veya posta kodunuz",
      addressPlaceholder: "Sokak, posta kodu veya yer",
      noAddress: "Adres bulunamadı.",
    },
  },
}

const CUISINE_LABELS: Record<string, Partial<Record<Lang, string>>> = {
  Burger: { ar: "برغر" },
  Sushi: { ar: "سوشي" },
  Asiatisch: { fr: "Asiatique", it: "Asiatico", en: "Asian", ar: "آسيوي", tr: "Asya mutfağı" },
  Italienisch: { fr: "Italien", it: "Italiano", en: "Italian", ar: "إيطالي", tr: "İtalyan" },
  "Türkisch / Kebab": {
    fr: "Turc / Kebab",
    it: "Turco / Kebab",
    en: "Turkish / Kebab",
    ar: "تركي / كباب",
    tr: "Türk / Kebap",
  },
  "Arabisch / Libanesisch": {
    fr: "Arabe / Libanais",
    it: "Arabo / Libanese",
    en: "Arabic / Lebanese",
    ar: "عربي / لبناني",
    tr: "Arap / Lübnan",
  },
  Indisch: { fr: "Indien", it: "Indiano", en: "Indian", ar: "هندي", tr: "Hint" },
  "Schweizer Küche": {
    fr: "Cuisine suisse",
    it: "Cucina svizzera",
    en: "Swiss cuisine",
    ar: "مطبخ سويسري",
    tr: "İsviçre mutfağı",
  },
  Griechisch: { fr: "Grec", it: "Greco", en: "Greek", ar: "يوناني", tr: "Yunan" },
  Mexikanisch: { fr: "Mexicain", it: "Messicano", en: "Mexican", ar: "مكسيكي", tr: "Meksika" },
  "Vegan / Vegetarisch": {
    fr: "Végan / Végétarien",
    it: "Vegano / Vegetariano",
    en: "Vegan / Vegetarian",
    ar: "نباتي / فيجان",
    tr: "Vegan / Vejetaryen",
  },
  "Café / Bäckerei": {
    fr: "Café / Boulangerie",
    it: "Caffè / Panetteria",
    en: "Café / Bakery",
    ar: "مقهى / مخبز",
    tr: "Kafe / Fırın",
  },
  "Dessert / Eis": {
    fr: "Dessert / Glaces",
    it: "Dolci / Gelato",
    en: "Dessert / Ice cream",
    ar: "حلويات / آيس كريم",
    tr: "Tatlı / Dondurma",
  },
  Andere: { fr: "Autre", it: "Altro", en: "Other", ar: "أخرى", tr: "Diğer" },
}

export function cuisineLabel(cuisine: string, lang: Lang): string {
  return CUISINE_LABELS[cuisine]?.[lang] ?? cuisine
}
