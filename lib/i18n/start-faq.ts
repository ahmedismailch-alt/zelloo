import type { Lang } from "@/components/landing/lang-context"

export type FaqItem = { q: string; a: string }

// Answers mirror the live behaviour: lib/subscription.ts (15 days trial, 2 days grace),
// app/api/stripe/checkout (card + TWINT, no automatic charge after the trial),
// app/api/stripe/portal (cancel via "Abonnement verwalten"), and /terms sections 3 to 5.
export const startFaqTitle: Record<Lang, string> = {
  de: "Häufige Fragen",
  fr: "Questions fréquentes",
  it: "Domande frequenti",
  en: "Frequently asked questions",
  ar: "أسئلة شائعة",
  tr: "Sık sorulan sorular",
}

export const startFaq: Record<Lang, FaqItem[]> = {
  de: [
    {
      q: "Wie bezahlen meine Gäste?",
      a: "Direkt bei Ihnen, so wie bisher: am Tisch, bei Abholung oder bei Lieferung. Zelloo wickelt keine Gästezahlungen ab und erhebt keine Provision auf Bestellungen.",
    },
    {
      q: "Liefert Zelloo auch aus?",
      a: "Nein. Zelloo nimmt die Bestellung Ihrer Gäste entgegen. Die Lieferung machen Sie selbst, Zelloo stellt keine Fahrer.",
    },
    {
      q: "Wofür gelten TWINT und Karte?",
      a: "Nur für Ihr Zelloo-Abo (CHF 39 pro Monat oder CHF 390 pro Jahr, ohne MWST). Die Zahlung läuft über Stripe. Für Bestellungen Ihrer Gäste gelten sie nicht.",
    },
    {
      q: "Wie lange dauert die Einrichtung?",
      a: "Rund 10 Minuten: Konto erstellen, E-Mail bestätigen, Speisekarte als Foto oder PDF hochladen und die erkannten Gerichte und Preise prüfen. Danach QR-Codes ausdrucken.",
    },
    {
      q: "Was passiert nach den 15 Tagen Test?",
      a: "Die Testphase ist gratis und braucht keine Kreditkarte. Es wird nichts automatisch abgebucht. Danach gelten 2 Tage Kulanzfrist. Ohne Abo können dann keine neuen Bestellungen mehr entgegengenommen werden. Speisekarte und Daten bleiben erhalten und sind nach Abschluss eines Abos sofort wieder da.",
    },
    {
      q: "Wie kann ich kündigen?",
      a: "Jederzeit im Dashboard unter «Abonnement verwalten». Die Kündigung gilt zum Ende der laufenden Abrechnungsperiode, bis dahin nutzen Sie alles weiter. Eine anteilige Rückerstattung gibt es nicht.",
    },
  ],
  fr: [
    {
      q: "Comment mes clients paient-ils ?",
      a: "Directement chez vous, comme avant : à table, au retrait ou à la livraison. Zelloo ne traite aucun paiement de clients et ne prélève aucune commission sur les commandes.",
    },
    {
      q: "Zelloo livre-t-il aussi ?",
      a: "Non. Zelloo reçoit la commande de vos clients. Vous assurez la livraison vous-même, Zelloo ne fournit pas de livreurs.",
    },
    {
      q: "À quoi servent TWINT et la carte ?",
      a: "Uniquement à votre abonnement Zelloo (CHF 39 par mois ou CHF 390 par an, sans TVA). Le paiement passe par Stripe. Ils ne servent pas aux commandes de vos clients.",
    },
    {
      q: "Combien de temps dure la mise en place ?",
      a: "Environ 10 minutes : créer le compte, confirmer l'e-mail, téléverser la carte en photo ou PDF et vérifier les plats et prix reconnus. Ensuite, imprimer les codes QR.",
    },
    {
      q: "Que se passe-t-il après les 15 jours d'essai ?",
      a: "L'essai est gratuit et sans carte de crédit. Rien n'est prélevé automatiquement. Ensuite, 2 jours de délai de grâce s'appliquent. Sans abonnement, vous ne pouvez plus recevoir de nouvelles commandes. La carte et vos données sont conservées et immédiatement de retour dès la souscription d'un abonnement.",
    },
    {
      q: "Comment résilier ?",
      a: "À tout moment dans le tableau de bord sous « Abonnement verwalten ». La résiliation prend effet à la fin de la période de facturation en cours, vous utilisez tout jusque-là. Aucun remboursement au prorata n'est effectué.",
    },
  ],
  it: [
    {
      q: "Come pagano i miei ospiti?",
      a: "Direttamente da te, come prima: al tavolo, al ritiro o alla consegna. Zelloo non gestisce pagamenti degli ospiti e non applica commissioni sugli ordini.",
    },
    {
      q: "Zelloo consegna anche?",
      a: "No. Zelloo riceve l'ordine dei tuoi ospiti. La consegna la fai tu, Zelloo non fornisce fattorini.",
    },
    {
      q: "A cosa servono TWINT e carta?",
      a: "Solo per il tuo abbonamento Zelloo (CHF 39 al mese o CHF 390 all'anno, senza IVA). Il pagamento passa da Stripe. Non valgono per gli ordini dei tuoi ospiti.",
    },
    {
      q: "Quanto dura la configurazione?",
      a: "Circa 10 minuti: creare l'account, confermare l'e-mail, caricare il menu come foto o PDF e controllare piatti e prezzi riconosciuti. Poi stampare i codici QR.",
    },
    {
      q: "Cosa succede dopo i 15 giorni di prova?",
      a: "La prova è gratuita e senza carta di credito. Non viene addebitato nulla automaticamente. Poi valgono 2 giorni di tolleranza. Senza abbonamento non si possono più ricevere nuovi ordini. Menu e dati restano e tornano subito disponibili dopo l'attivazione di un abbonamento.",
    },
    {
      q: "Come posso disdire?",
      a: "In qualsiasi momento nella dashboard sotto «Abonnement verwalten». La disdetta vale alla fine del periodo di fatturazione in corso, fino ad allora usi tutto. Non è previsto un rimborso proporzionale.",
    },
  ],
  en: [
    {
      q: "How do my guests pay?",
      a: "Directly with you, as before: at the table, at pickup or on delivery. Zelloo does not process guest payments and takes no commission on orders.",
    },
    {
      q: "Does Zelloo deliver?",
      a: "No. Zelloo receives your guests' orders. You handle delivery yourself, Zelloo does not provide drivers.",
    },
    {
      q: "What are TWINT and card used for?",
      a: "Only for your Zelloo subscription (CHF 39 per month or CHF 390 per year, excl. VAT). Payment runs through Stripe. They do not apply to your guests' orders.",
    },
    {
      q: "How long does setup take?",
      a: "About 10 minutes: create your account, confirm your email, upload your menu as a photo or PDF and check the dishes and prices that were recognised. Then print the QR codes.",
    },
    {
      q: "What happens after the 15-day trial?",
      a: "The trial is free and needs no credit card. Nothing is charged automatically. After it, a 2-day grace period applies. Without a subscription, new orders can no longer be accepted. Your menu and data are kept and are available again right after you subscribe.",
    },
    {
      q: "How can I cancel?",
      a: "Any time in the dashboard under «Abonnement verwalten». Cancellation takes effect at the end of the current billing period, and you keep using everything until then. There is no pro-rata refund.",
    },
  ],
  ar: [
    {
      q: "كيف يدفع ضيوفي؟",
      a: "مباشرة عندكم كما في السابق: على الطاولة أو عند الاستلام أو عند التوصيل. Zelloo لا تعالج مدفوعات الضيوف ولا تأخذ أي عمولة على الطلبات.",
    },
    {
      q: "هل توصّل Zelloo الطلبات؟",
      a: "لا. Zelloo تستقبل طلبات ضيوفكم. التوصيل تتولونه بأنفسكم، وZelloo لا توفّر سائقين.",
    },
    {
      q: "لماذا تُستخدم TWINT والبطاقة؟",
      a: "فقط لاشتراككم في Zelloo (CHF 39 شهرياً أو CHF 390 سنوياً، بدون MWST). الدفع يتم عبر Stripe. ولا تنطبقان على طلبات ضيوفكم.",
    },
    {
      q: "كم يستغرق الإعداد؟",
      a: "حوالي 10 دقائق: إنشاء الحساب، تأكيد البريد الإلكتروني، رفع قائمة الطعام كصورة أو PDF ومراجعة الأطباق والأسعار التي تم التعرف عليها. بعدها اطبعوا أكواد QR.",
    },
    {
      q: "ماذا يحدث بعد 15 يوماً من التجربة؟",
      a: "التجربة مجانية وبدون بطاقة ائتمان. لا يُخصم أي مبلغ تلقائياً. بعدها تُطبَّق مهلة سماح مدتها يومان. بدون اشتراك لا يمكن استقبال طلبات جديدة. قائمة الطعام وبياناتكم تبقى محفوظة وتعود فور الاشتراك.",
    },
    {
      q: "كيف يمكنني الإلغاء؟",
      a: "في أي وقت من لوحة التحكم تحت «Abonnement verwalten». يسري الإلغاء في نهاية فترة الفوترة الحالية وتستمرون في استخدام كل شيء حتى ذلك الحين. لا يوجد استرداد جزئي.",
    },
  ],
  tr: [
    {
      q: "Misafirlerim nasıl öder?",
      a: "Eskisi gibi doğrudan size: masada, gel-al'da veya teslimatta. Zelloo misafir ödemelerini işlemez ve siparişlerden komisyon almaz.",
    },
    {
      q: "Zelloo teslimat yapıyor mu?",
      a: "Hayır. Zelloo misafirlerinizin siparişini alır. Teslimatı siz yaparsınız, Zelloo kurye sağlamaz.",
    },
    {
      q: "TWINT ve kart ne için geçerli?",
      a: "Yalnızca Zelloo aboneliğiniz için (aylık CHF 39 veya yıllık CHF 390, KDV hariç). Ödeme Stripe üzerinden yapılır. Misafirlerinizin siparişleri için geçerli değildir.",
    },
    {
      q: "Kurulum ne kadar sürer?",
      a: "Yaklaşık 10 dakika: hesap oluşturma, e-postayı onaylama, menüyü fotoğraf veya PDF olarak yükleme ve tanınan yemekleri ile fiyatları kontrol etme. Ardından QR kodlarını yazdırın.",
    },
    {
      q: "15 günlük denemeden sonra ne olur?",
      a: "Deneme ücretsizdir ve kredi kartı gerektirmez. Otomatik olarak hiçbir ücret alınmaz. Ardından 2 günlük ek süre tanınır. Abonelik olmadan yeni sipariş alınamaz. Menünüz ve verileriniz korunur, abone olduğunuzda hemen tekrar kullanılabilir.",
    },
    {
      q: "Nasıl iptal edebilirim?",
      a: "İstediğiniz zaman panelde «Abonnement verwalten» altından. İptal, mevcut faturalama döneminin sonunda geçerli olur, o zamana kadar her şeyi kullanmaya devam edersiniz. Orantılı iade yapılmaz.",
    },
  ],
}
