import type { Lang } from "@/components/landing/lang-context"

export type StartCopy = {
  headline: string
  sub: string
  priceLine: string
  priceNote: string
  ctaPrimary: string
  ctaDemo: string
  ctaNote: string
  stepsTitle: string
  steps: string[]
  featuresTitle: string
  features: { title: string; text: string }[]
  paymentNote: string
  deliveryNote: string
  finalTitle: string
  contact: string
}

export const startCopy: Record<Lang, StartCopy> = {
  de: {
    headline: "Bestellungen Ihrer Gäste. Direkt bei Ihnen. 0% Kommission.",
    sub: "Gäste scannen den QR-Code, bestellen in ihrer Sprache, rufen den Service oder reservieren einen Tisch. Alles läuft direkt bei Ihnen ein.",
    priceLine: "CHF 39/Monat fix · 15 Tage gratis · ohne Kreditkarte",
    priceNote: "CHF 39/Monat, ohne MWST (nicht MWST-pflichtig). Jederzeit kündbar.",
    ctaPrimary: "15 Tage gratis testen",
    ctaDemo: "Live-Demo ansehen",
    ctaNote: "Registrierung in unter 2 Minuten",
    stepsTitle: "In ca. 10 Minuten startklar",
    steps: [
      "Konto erstellen und E-Mail bestätigen",
      "Speisekarte als Foto oder PDF hochladen, die KI liest sie aus",
      "QR-Codes ausdrucken und die ersten Bestellungen erhalten",
    ],
    featuresTitle: "Was Sie bekommen",
    features: [
      { title: "QR-Bestellung am Tisch", text: "Für Tisch, Abholung und Lieferung durch Ihren Betrieb." },
      { title: "6 Sprachen für Ihre Gäste", text: "Deutsch, Französisch, Italienisch, Englisch, Arabisch und Türkisch." },
      { title: "Speisekarte per KI", text: "Foto oder PDF hochladen, Preise und Gerichte werden erkannt." },
      { title: "Laute Bestellglocke", text: "Neue Bestellungen im Dashboard, auch bei stummgeschaltetem Gerät." },
      { title: "Service rufen & Rechnung anfordern", text: "Ihre Gäste rufen den Service oder fordern die Rechnung direkt vom Tisch an, ohne zu warten oder zu winken. Bezahlt wird wie gewohnt direkt bei Ihnen." },
      { title: "Tischreservierung", text: "Gäste reservieren online, Sie bestätigen mit einem Tipp im Dashboard. Kein Telefon nötig." },
      { title: "Gäste-Feedback", text: "Zufriedenheit mit 1 bis 5 Sternen direkt vom Tisch, nur für Sie sichtbar im Dashboard." },
      { title: "MWST-Export", text: "Umsätze und Tagesabschluss für Ihre Buchhaltung." },
    ],
    paymentNote: "Ihre Gäste zahlen wie gewohnt direkt bei Ihnen, bei Abholung oder Lieferung. Zelloo erhebt keine Provision auf Bestellungen. TWINT und Karte gelten nur für Ihr Zelloo-Abo.",
    deliveryNote: "Zelloo ist für direkte Bestellungen Ihrer eigenen Gäste. Die Lieferung machen Sie selbst, Zelloo stellt keine Fahrer.",
    finalTitle: "Bereit für Ihre ersten Bestellungen?",
    contact: "Fragen? info@zelloo.ch",
  },
  fr: {
    headline: "Les commandes de vos clients. Directement chez vous. 0% de commission.",
    sub: "Vos clients scannent le code QR, commandent dans leur langue, appellent le service ou réservent une table. Tout arrive directement chez vous.",
    priceLine: "CHF 39/mois fixe · 15 jours gratuits · sans carte de crédit",
    priceNote: "CHF 39/mois, sans TVA (non assujetti à la TVA). Résiliable à tout moment.",
    ctaPrimary: "Essayer 15 jours gratuitement",
    ctaDemo: "Voir la démo en direct",
    ctaNote: "Inscription en moins de 2 minutes",
    stepsTitle: "Prêt en environ 10 minutes",
    steps: [
      "Créer le compte et confirmer l'e-mail",
      "Téléverser la carte en photo ou PDF, l'IA la lit",
      "Imprimer les codes QR et recevoir les premières commandes",
    ],
    featuresTitle: "Ce que vous obtenez",
    features: [
      { title: "Commande par QR à table", text: "Sur place, à emporter et livraison assurée par votre établissement." },
      { title: "6 langues pour vos clients", text: "Allemand, français, italien, anglais, arabe et turc." },
      { title: "Carte créée par l'IA", text: "Photo ou PDF, les plats et les prix sont reconnus." },
      { title: "Sonnerie de commande", text: "Nouvelles commandes dans le tableau de bord, même en mode silencieux." },
      { title: "Appeler le service & demander l'addition", text: "Vos clients appellent le service ou demandent l'addition directement depuis la table, sans attendre ni faire signe. Le paiement se fait comme d'habitude directement chez vous." },
      { title: "Réservation de table", text: "Les clients réservent en ligne, vous confirmez d'un geste dans le tableau de bord. Pas besoin de téléphone." },
      { title: "Avis des clients", text: "Satisfaction de 1 à 5 étoiles directement depuis la table, visible uniquement pour vous dans le tableau de bord." },
      { title: "Export TVA", text: "Chiffre d'affaires et clôture journalière pour votre comptabilité." },
    ],
    paymentNote: "Vos clients paient comme d'habitude directement chez vous, au retrait ou à la livraison. Zelloo ne prélève aucune commission sur les commandes. TWINT et carte ne valent que pour votre abonnement Zelloo.",
    deliveryNote: "Zelloo sert aux commandes directes de vos propres clients. Vous assurez la livraison vous-même, Zelloo ne fournit pas de livreurs.",
    finalTitle: "Prêt pour vos premières commandes ?",
    contact: "Des questions ? info@zelloo.ch",
  },
  it: {
    headline: "Gli ordini dei tuoi ospiti. Direttamente da te. 0% di commissione.",
    sub: "Gli ospiti scansionano il codice QR, ordinano nella loro lingua, chiamano il servizio o prenotano un tavolo. Tutto arriva direttamente da te.",
    priceLine: "CHF 39/mese fisso · 15 giorni gratis · senza carta di credito",
    priceNote: "CHF 39/mese, senza IVA (non soggetto a IVA). Disdici quando vuoi.",
    ctaPrimary: "Prova 15 giorni gratis",
    ctaDemo: "Guarda la demo live",
    ctaNote: "Registrazione in meno di 2 minuti",
    stepsTitle: "Pronto in circa 10 minuti",
    steps: [
      "Crea l'account e conferma l'e-mail",
      "Carica il menu come foto o PDF, l'IA lo legge",
      "Stampa i codici QR e ricevi i primi ordini",
    ],
    featuresTitle: "Cosa ottieni",
    features: [
      { title: "Ordine al tavolo con QR", text: "Per tavolo, ritiro e consegna gestita dal tuo locale." },
      { title: "6 lingue per i tuoi ospiti", text: "Tedesco, francese, italiano, inglese, arabo e turco." },
      { title: "Menu creato dall'IA", text: "Foto o PDF, piatti e prezzi vengono riconosciuti." },
      { title: "Campanello ordini", text: "Nuovi ordini nella dashboard, anche con il dispositivo in silenzioso." },
      { title: "Chiama il servizio & richiedi il conto", text: "I tuoi ospiti chiamano il servizio o chiedono il conto direttamente dal tavolo, senza aspettare o fare cenni. Si paga come sempre direttamente da te." },
      { title: "Prenotazione del tavolo", text: "Gli ospiti prenotano online, tu confermi con un tocco nella dashboard. Nessun telefono necessario." },
      { title: "Feedback degli ospiti", text: "Soddisfazione da 1 a 5 stelle direttamente dal tavolo, visibile solo a te nella dashboard." },
      { title: "Export IVA", text: "Incassi e chiusura giornaliera per la tua contabilità." },
    ],
    paymentNote: "I tuoi ospiti pagano come sempre direttamente da te, al ritiro o alla consegna. Zelloo non applica commissioni sugli ordini. TWINT e carta valgono solo per il tuo abbonamento Zelloo.",
    deliveryNote: "Zelloo è per gli ordini diretti dei tuoi ospiti. La consegna la fai tu, Zelloo non fornisce fattorini.",
    finalTitle: "Pronto per i tuoi primi ordini?",
    contact: "Domande? info@zelloo.ch",
  },
  en: {
    headline: "Your guests' orders. Straight to you. 0% commission.",
    sub: "Guests scan the QR code, order in their own language, call service or book a table. Everything arrives directly with you.",
    priceLine: "CHF 39/month flat · 15 days free · no credit card",
    priceNote: "CHF 39/month, excl. VAT (not VAT-registered). Cancel anytime.",
    ctaPrimary: "Try free for 15 days",
    ctaDemo: "See the live demo",
    ctaNote: "Sign up in under 2 minutes",
    stepsTitle: "Ready in about 10 minutes",
    steps: [
      "Create your account and confirm your email",
      "Upload your menu as a photo or PDF, the AI reads it",
      "Print the QR codes and receive your first orders",
    ],
    featuresTitle: "What you get",
    features: [
      { title: "QR ordering at the table", text: "For dine-in, pickup and delivery handled by your venue." },
      { title: "6 languages for your guests", text: "German, French, Italian, English, Arabic and Turkish." },
      { title: "AI-built menu", text: "Upload a photo or PDF, dishes and prices are recognised." },
      { title: "Loud order bell", text: "New orders in your dashboard, even when the device is on silent." },
      { title: "Call service & request the bill", text: "Your guests call for service or ask for the bill right from the table, without waiting or waving. They pay you directly as usual." },
      { title: "Table reservations", text: "Guests book online, you confirm with one tap in the dashboard. No phone needed." },
      { title: "Guest feedback", text: "Satisfaction rated 1 to 5 stars right from the table, visible only to you in the dashboard." },
      { title: "VAT export", text: "Sales and daily closing for your bookkeeping." },
    ],
    paymentNote: "Your guests pay you directly as usual, at pickup or delivery. Zelloo takes no commission on orders. TWINT and card apply only to your Zelloo subscription.",
    deliveryNote: "Zelloo is for direct orders from your own guests. You handle delivery yourself, Zelloo does not provide drivers.",
    finalTitle: "Ready for your first orders?",
    contact: "Questions? info@zelloo.ch",
  },
  ar: {
    headline: "طلبات ضيوفكم. تصل مباشرة إليكم. 0% عمولة.",
    sub: "الضيف يمسح رمز QR ويطلب بلغته أو ينادي الخدمة أو يحجز طاولة، وكل شيء يوصلكم مباشرة.",
    priceLine: "CHF 39 شهرياً ثابتة · 15 يوماً مجاناً · بدون بطاقة ائتمان",
    priceNote: "CHF 39 شهرياً، بدون MWST (غير خاضع لضريبة MWST). إلغاء في أي وقت.",
    ctaPrimary: "جرّبوا 15 يوماً مجاناً",
    ctaDemo: "شاهدوا الديمو المباشر",
    ctaNote: "التسجيل في أقل من دقيقتين",
    stepsTitle: "جاهز خلال حوالي 10 دقائق",
    steps: [
      "أنشئوا الحساب وأكّدوا البريد الإلكتروني",
      "ارفعوا قائمة الطعام كصورة أو PDF والذكاء الاصطناعي يقرأها",
      "اطبعوا أكواد QR واستقبلوا أول الطلبات",
    ],
    featuresTitle: "شو بتحصلون عليه",
    features: [
      { title: "الطلب عبر QR على الطاولة", text: "للطاولة والاستلام والتوصيل الذي تتولاه منشأتكم." },
      { title: "6 لغات لضيوفكم", text: "الألمانية والفرنسية والإيطالية والإنجليزية والعربية والتركية." },
      { title: "قائمة طعام بالذكاء الاصطناعي", text: "صورة أو PDF ويتم التعرف على الأطباق والأسعار." },
      { title: "جرس طلبات عالٍ", text: "الطلبات الجديدة في لوحة التحكم حتى لو كان الجهاز على الصامت." },
      { title: "نداء الخدمة وطلب الفاتورة", text: "ضيوفكم ينادون الخدمة أو يطلبون الفاتورة مباشرة من الطاولة، بدون انتظار أو إشارة بالأيدي. الدفع يتم كالعادة مباشرة عندكم." },
      { title: "حجز الطاولات", text: "الضيوف يحجزون أونلاين وأنتم تؤكدون بلمسة واحدة من لوحة التحكم. بدون الحاجة للهاتف." },
      { title: "تقييم الضيوف", text: "رضا الضيف من 1 إلى 5 نجوم مباشرة من الطاولة، ويظهر لكم فقط في لوحة التحكم." },
      { title: "تصدير MWST", text: "المبيعات والإغلاق اليومي لمحاسبتكم." },
    ],
    paymentNote: "ضيوفكم يدفعون لكم مباشرة كالعادة، عند الاستلام أو التوصيل. Zelloo لا تأخذ أي عمولة على الطلبات. TWINT والبطاقة تخصّ اشتراككم في Zelloo فقط.",
    deliveryNote: "Zelloo مخصّصة للطلبات المباشرة من ضيوفكم. التوصيل تتولونه بأنفسكم، وZelloo لا توفّر سائقين.",
    finalTitle: "جاهزون لأول الطلبات؟",
    contact: "أسئلة؟ info@zelloo.ch",
  },
  tr: {
    headline: "Misafirlerinizin siparişleri. Doğrudan size. %0 komisyon.",
    sub: "Misafirler QR kodu tarar, kendi dillerinde sipariş verir, servis çağırır veya masa rezerve eder. Her şey doğrudan size ulaşır.",
    priceLine: "Aylık sabit CHF 39 · 15 gün ücretsiz · kredi kartı yok",
    priceNote: "Aylık CHF 39, KDV hariç (KDV mükellefi değil). İstediğiniz zaman iptal.",
    ctaPrimary: "15 gün ücretsiz deneyin",
    ctaDemo: "Canlı demoyu görün",
    ctaNote: "2 dakikadan kısa sürede kayıt",
    stepsTitle: "Yaklaşık 10 dakikada hazır",
    steps: [
      "Hesabınızı oluşturun ve e-postayı onaylayın",
      "Menüyü fotoğraf veya PDF olarak yükleyin, yapay zeka okur",
      "QR kodlarını yazdırın ve ilk siparişlerinizi alın",
    ],
    featuresTitle: "Neler elde edersiniz",
    features: [
      { title: "Masada QR ile sipariş", text: "Masa, gel-al ve işletmenizin yaptığı teslimat için." },
      { title: "Misafirleriniz için 6 dil", text: "Almanca, Fransızca, İtalyanca, İngilizce, Arapça ve Türkçe." },
      { title: "Yapay zekayla menü", text: "Fotoğraf veya PDF yükleyin, yemekler ve fiyatlar tanınır." },
      { title: "Yüksek sesli sipariş zili", text: "Yeni siparişler panelde, cihaz sessizde olsa bile." },
      { title: "Servis çağır ve hesap iste", text: "Misafirleriniz beklemeden veya el sallamadan, doğrudan masadan servis çağırır veya hesap ister. Ödeme her zamanki gibi doğrudan size yapılır." },
      { title: "Masa rezervasyonu", text: "Misafirler çevrimiçi rezervasyon yapar, siz panelde tek dokunuşla onaylarsınız. Telefona gerek yok." },
      { title: "Misafir geri bildirimi", text: "Memnuniyet masadan 1 ila 5 yıldızla verilir, yalnızca sizin panelinizde görünür." },
      { title: "KDV dışa aktarımı", text: "Muhasebeniz için satışlar ve gün sonu." },
    ],
    paymentNote: "Misafirleriniz her zamanki gibi doğrudan size öder, teslim alırken veya teslimatta. Zelloo siparişlerden komisyon almaz. TWINT ve kart yalnızca Zelloo aboneliğiniz için geçerlidir.",
    deliveryNote: "Zelloo, kendi misafirlerinizin doğrudan siparişleri içindir. Teslimatı siz yaparsınız, Zelloo kurye sağlamaz.",
    finalTitle: "İlk siparişleriniz için hazır mısınız?",
    contact: "Sorunuz mu var? info@zelloo.ch",
  },
}
