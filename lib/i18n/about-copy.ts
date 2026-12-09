import type { Lang } from "@/components/landing/lang-context"

export type AboutCopy = {
  dashboard: string
  badge: string
  title: string
  p1: string
  p2: string
  p3: string
  quote: string
  p4: string
  cardSwissTitle: string
  cardSwissText: string
  cardCommissionLabel: string
  cardCommissionTitle: string
  cardCommissionText: string
  cardAutoLabel: string
  cardAutoTitle: string
  cardAutoText: string
  ctaRegister: string
  ctaPricing: string
}

export const aboutCopy: Record<Lang, AboutCopy> = {
  de: {
    dashboard: "Zum Dashboard",
    badge: "Über uns",
    title: "Warum es Zelloo gibt.",
    p1: "Zelloo ist kein Produkt eines grossen Konzerns. Es ist aus einer einfachen Beobachtung entstanden: Kleine Restaurants und Cafés in der Schweiz verlieren jeden Tag Bestellungen – weil das Telefon besetzt ist, weil niemand Zeit hat, Nachrichten auf Instagram oder WhatsApp zu beantworten, oder weil ein Gast einfach nicht warten will und woanders bestellt.",
    p2: "Gleichzeitig verlangen grosse Lieferplattformen eine Kommission auf jede einzelne Bestellung – Geld, das direkt vom Gewinn eines Restaurants abgezogen wird, egal wie knapp die Margen schon sind.",
    p3: "Zelloo wurde gebaut, um genau dieses Problem zu lösen: ein System, das Bestellungen automatisch entgegennimmt. Sie erhalten einen Bestell-Link und einen QR-Code, die Sie bei Google, Instagram, Facebook oder am Tisch platzieren. Ihre Gäste bestellen per Text oder Sprache, ohne dass jemand im Restaurant ständig am Handy hängen muss. Und ohne Kommission pro Bestellung: Nur ein fixer monatlicher Preis, egal wie viele Bestellungen eingehen.",
    quote: "Unser Ziel ist einfach: jedes Restaurant soll online genauso gut verkaufen können wie an der Theke.",
    p4: "Wir entwickeln Zelloo laufend weiter, gemeinsam mit den Restaurants, die es nutzen. Jede Rückmeldung fliesst direkt in die nächste Verbesserung. Wenn etwas nicht funktioniert, melden Sie es uns, und wir kümmern uns persönlich darum.",
    cardSwissTitle: "Aus der Schweiz, für die Schweiz",
    cardSwissText: "Gebaut für CHF, Schweizerdeutsch, Französisch, Italienisch – und das nDSG.",
    cardCommissionLabel: "0%",
    cardCommissionTitle: "Keine Kommission",
    cardCommissionText: "Ein fixer Monatspreis, keine Kommission pro Bestellung. Ihre Einnahmen bleiben bei Ihnen.",
    cardAutoLabel: "Auto",
    cardAutoTitle: "Automatisch angenommen",
    cardAutoText: "Bestellungen werden automatisch angenommen, gemäss den Öffnungszeiten, die Ihr Restaurant festlegt.",
    ctaRegister: "Jetzt registrieren - 15 Tage gratis",
    ctaPricing: "Preise ansehen",
  },
  fr: {
    dashboard: "Vers le tableau de bord",
    badge: "À propos",
    title: "Pourquoi Zelloo existe.",
    p1: "Zelloo n'est pas le produit d'un grand groupe. Il est né d'un constat simple : les petits restaurants et cafés en Suisse perdent des commandes chaque jour – parce que le téléphone est occupé, parce que personne n'a le temps de répondre aux messages sur Instagram ou WhatsApp, ou parce qu'un client ne veut tout simplement pas attendre et commande ailleurs.",
    p2: "En même temps, les grandes plateformes de livraison prélèvent une commission sur chaque commande – de l'argent retiré directement du bénéfice d'un restaurant, aussi serrées que soient déjà les marges.",
    p3: "Zelloo a été conçu pour résoudre exactement ce problème : un système qui prend les commandes automatiquement. Vous recevez un lien de commande et un code QR à placer sur Google, Instagram, Facebook ou sur la table. Vos clients commandent par texte ou par voix, sans que quelqu'un au restaurant doive rester sans cesse sur son téléphone. Et sans commission par commande : un simple prix mensuel fixe, quel que soit le nombre de commandes.",
    quote: "Notre objectif est simple : chaque restaurant doit pouvoir vendre en ligne aussi bien qu'au comptoir.",
    p4: "Nous faisons évoluer Zelloo en continu, avec les restaurants qui l'utilisent. Chaque retour alimente directement la prochaine amélioration. Si quelque chose ne fonctionne pas, signalez-le-nous et nous nous en occupons personnellement.",
    cardSwissTitle: "De Suisse, pour la Suisse",
    cardSwissText: "Conçu pour le CHF, le suisse allemand, le français, l'italien – et la nLPD.",
    cardCommissionLabel: "0 %",
    cardCommissionTitle: "Aucune commission",
    cardCommissionText: "Un prix mensuel fixe, aucune commission par commande. Vos revenus restent chez vous.",
    cardAutoLabel: "Auto",
    cardAutoTitle: "Acceptées automatiquement",
    cardAutoText: "Les commandes sont acceptées automatiquement, selon les horaires d'ouverture définis par votre restaurant.",
    ctaRegister: "S'inscrire maintenant - 15 jours gratuits",
    ctaPricing: "Voir les tarifs",
  },
  it: {
    dashboard: "Vai alla dashboard",
    badge: "Chi siamo",
    title: "Perché esiste Zelloo.",
    p1: "Zelloo non è il prodotto di una grande azienda. Nasce da un'osservazione semplice: i piccoli ristoranti e caffè in Svizzera perdono ordini ogni giorno – perché il telefono è occupato, perché nessuno ha tempo di rispondere ai messaggi su Instagram o WhatsApp, o perché un cliente semplicemente non vuole aspettare e ordina altrove.",
    p2: "Allo stesso tempo, le grandi piattaforme di consegna chiedono una commissione su ogni singolo ordine – denaro che viene sottratto direttamente all'utile di un ristorante, per quanto già ridotti siano i margini.",
    p3: "Zelloo è stato creato per risolvere esattamente questo problema: un sistema che accetta gli ordini automaticamente. Ricevete un link per gli ordini e un codice QR da collocare su Google, Instagram, Facebook o sul tavolo. I vostri clienti ordinano per testo o a voce, senza che qualcuno nel ristorante debba restare sempre al telefono. E senza commissione per ordine: solo un prezzo mensile fisso, indipendentemente dal numero di ordini.",
    quote: "Il nostro obiettivo è semplice: ogni ristorante deve poter vendere online tanto bene quanto al banco.",
    p4: "Sviluppiamo Zelloo di continuo, insieme ai ristoranti che lo usano. Ogni feedback confluisce direttamente nel miglioramento successivo. Se qualcosa non funziona, segnalatecelo e ce ne occuperemo personalmente.",
    cardSwissTitle: "Dalla Svizzera, per la Svizzera",
    cardSwissText: "Pensato per il CHF, il tedesco svizzero, il francese, l'italiano – e la nLPD.",
    cardCommissionLabel: "0%",
    cardCommissionTitle: "Nessuna commissione",
    cardCommissionText: "Un prezzo mensile fisso, nessuna commissione per ordine. I vostri ricavi restano a voi.",
    cardAutoLabel: "Auto",
    cardAutoTitle: "Accettati automaticamente",
    cardAutoText: "Gli ordini vengono accettati automaticamente, secondo gli orari di apertura stabiliti dal vostro ristorante.",
    ctaRegister: "Registrati ora - 15 giorni gratis",
    ctaPricing: "Vedi i prezzi",
  },
  en: {
    dashboard: "Go to dashboard",
    badge: "About us",
    title: "Why Zelloo exists.",
    p1: "Zelloo is not a product of a large corporation. It grew out of a simple observation: small restaurants and cafés in Switzerland lose orders every day – because the phone is busy, because nobody has time to answer messages on Instagram or WhatsApp, or because a guest simply doesn't want to wait and orders somewhere else.",
    p2: "At the same time, large delivery platforms charge a commission on every single order – money taken straight out of a restaurant's profit, no matter how thin the margins already are.",
    p3: "Zelloo was built to solve exactly this problem: a system that takes orders automatically. You get an order link and a QR code to place on Google, Instagram, Facebook or at the table. Your guests order by text or voice, without anyone in the restaurant having to be glued to their phone. And with no commission per order: just a fixed monthly price, no matter how many orders come in.",
    quote: "Our goal is simple: every restaurant should be able to sell online just as well as at the counter.",
    p4: "We keep developing Zelloo together with the restaurants that use it. Every piece of feedback goes straight into the next improvement. If something doesn't work, let us know and we'll take care of it personally.",
    cardSwissTitle: "From Switzerland, for Switzerland",
    cardSwissText: "Built for CHF, Swiss German, French, Italian – and the Swiss data protection act (nDSG).",
    cardCommissionLabel: "0%",
    cardCommissionTitle: "No commission",
    cardCommissionText: "One fixed monthly price, no commission per order. Your earnings stay with you.",
    cardAutoLabel: "Auto",
    cardAutoTitle: "Accepted automatically",
    cardAutoText: "Orders are accepted automatically, according to the opening hours your restaurant sets.",
    ctaRegister: "Sign up now - 15 days free",
    ctaPricing: "View pricing",
  },
  ar: {
    dashboard: "إلى لوحة التحكم",
    badge: "من نحن",
    title: "لماذا وُجد Zelloo.",
    p1: "Zelloo ليس منتجاً لشركة كبيرة. لقد وُلد من ملاحظة بسيطة: المطاعم والمقاهي الصغيرة في سويسرا تخسر طلبات كل يوم – لأن الهاتف مشغول، أو لأن لا أحد لديه وقت للرد على رسائل إنستغرام أو واتساب، أو لأن الزبون ببساطة لا يريد الانتظار فيطلب من مكان آخر.",
    p2: "وفي الوقت نفسه، تفرض منصات التوصيل الكبيرة عمولة على كل طلب – مالاً يُخصم مباشرة من ربح المطعم، مهما كانت الهوامش ضيقة أصلاً.",
    p3: "تم بناء Zelloo لحل هذه المشكلة تحديداً: نظام يستقبل الطلبات تلقائياً. تحصلون على رابط طلب ورمز QR تضعونه على Google أو إنستغرام أو فيسبوك أو على الطاولة. يطلب زبائنكم بالكتابة أو بالصوت، دون أن يضطر أحد في المطعم إلى البقاء ملتصقاً بهاتفه. وبدون عمولة على كل طلب: سعر شهري ثابت فقط، مهما بلغ عدد الطلبات.",
    quote: "هدفنا بسيط: أن يتمكن كل مطعم من البيع عبر الإنترنت بنفس كفاءة البيع عند الكاونتر.",
    p4: "نواصل تطوير Zelloo باستمرار مع المطاعم التي تستخدمه. كل ملاحظة تدخل مباشرة في التحسين التالي. إذا لم يعمل شيء ما، أخبرونا وسنهتم به شخصياً.",
    cardSwissTitle: "من سويسرا، إلى سويسرا",
    cardSwissText: "مصمم للفرنك السويسري والألمانية السويسرية والفرنسية والإيطالية – ولقانون حماية البيانات السويسري (nDSG).",
    cardCommissionLabel: "0%",
    cardCommissionTitle: "بدون عمولة",
    cardCommissionText: "سعر شهري ثابت، بدون عمولة على كل طلب. أرباحكم تبقى لكم.",
    cardAutoLabel: "تلقائي",
    cardAutoTitle: "قبول تلقائي",
    cardAutoText: "تُقبل الطلبات تلقائياً وفق ساعات العمل التي يحددها مطعمكم.",
    ctaRegister: "سجّلوا الآن - 15 يوماً مجاناً",
    ctaPricing: "عرض الأسعار",
  },
  tr: {
    dashboard: "Panele git",
    badge: "Hakkımızda",
    title: "Zelloo neden var.",
    p1: "Zelloo büyük bir şirketin ürünü değil. Basit bir gözlemden doğdu: İsviçre'deki küçük restoranlar ve kafeler her gün sipariş kaybediyor – çünkü telefon meşgul, kimsenin Instagram veya WhatsApp mesajlarına bakacak vakti yok ya da bir müşteri sadece beklemek istemiyor ve başka yerden sipariş veriyor.",
    p2: "Aynı zamanda büyük teslimat platformları her siparişten komisyon alıyor – marjlar ne kadar dar olursa olsun, doğrudan restoranın kazancından kesilen para.",
    p3: "Zelloo tam olarak bu sorunu çözmek için geliştirildi: siparişleri otomatik alan bir sistem. Google, Instagram, Facebook'a veya masaya koyabileceğiniz bir sipariş bağlantısı ve QR kodu alırsınız. Misafirleriniz yazarak veya sesle sipariş verir, restoranda kimsenin sürekli telefona bakması gerekmez. Üstelik sipariş başına komisyon yok: sipariş sayısı ne olursa olsun yalnızca sabit bir aylık ücret.",
    quote: "Hedefimiz basit: her restoran çevrimiçi de tezgâhtaki kadar iyi satış yapabilmeli.",
    p4: "Zelloo'yu onu kullanan restoranlarla birlikte sürekli geliştiriyoruz. Her geri bildirim doğrudan bir sonraki iyileştirmeye yansır. Bir şey çalışmıyorsa bize bildirin, bizzat ilgileniriz.",
    cardSwissTitle: "İsviçre'den, İsviçre için",
    cardSwissText: "CHF, İsviçre Almancası, Fransızca, İtalyanca – ve İsviçre veri koruma yasası (nDSG) için tasarlandı.",
    cardCommissionLabel: "%0",
    cardCommissionTitle: "Komisyon yok",
    cardCommissionText: "Sabit aylık ücret, sipariş başına komisyon yok. Kazancınız size kalır.",
    cardAutoLabel: "Oto",
    cardAutoTitle: "Otomatik kabul",
    cardAutoText: "Siparişler, restoranınızın belirlediği çalışma saatlerine göre otomatik kabul edilir.",
    ctaRegister: "Hemen kaydol - 15 gün ücretsiz",
    ctaPricing: "Fiyatları gör",
  },
}
