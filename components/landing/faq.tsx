"use client"

import { useLang, type Lang } from "./language-switcher"

type Entry = { q: string; a: string }

const faqCopy: Record<Lang, { title: string; items: Entry[] }> = {
  de: {
    title: "Häufige Fragen",
    items: [
      {
        q: "Was ist im Abo für CHF 39 pro Monat enthalten?",
        a: "Bestellseite mit QR-Code, Dashboard mit Bestell-Alarm, Menüverwaltung mit KI-Import, und Statistiken. Es gibt keine Kommission pro Bestellung.",
      },
      {
        q: "Wie bestellen Gäste über Google, Instagram und Facebook?",
        a: "Sie erhalten einen Bestell-Link und einen QR-Code. Den Link hinterlegen Sie in Ihrem Google-Profil, in der Instagram-Bio oder auf Ihrer Facebook-Seite, den QR-Code stellen Sie auf den Tisch. Gäste öffnen ihn und bestellen per Text oder Sprache direkt im Browser.",
      },
      {
        q: "Wie schnell kann ich mein Menü einrichten?",
        a: "In rund 10 Minuten. Sie können Ihr Menü per KI-Import erfassen, QR-Codes erstellen und sofort 15 Tage kostenlos testen – ohne Kreditkarte.",
      },
      {
        q: "Was passiert nach den 15 Gratis-Tagen?",
        a: "Sie entscheiden selbst, ob Sie das Abo starten. Das Abo ist jederzeit kündbar.",
      },
      {
        q: "Gibt es Gebühren pro Bestellung?",
        a: "Nein. Ein fixer Monatspreis von CHF 39, ohne MWST (nicht MWST-pflichtig), keine Kommission pro Bestellung. Gäste bezahlen bei Abholung oder Lieferung direkt bei Ihnen; Zelloo wickelt keine Gästezahlungen ab. TWINT und Karte gelten nur für die Zahlung des Abos.",
      },
      {
        q: "Brauche ich spezielle Geräte?",
        a: "Nein. Zelloo läuft im Browser auf dem Tablet oder Handy, das Sie bereits haben. Spezialhardware oder Drucker sind nicht nötig.",
      },
      {
        q: "Wie funktioniert die MWST?",
        a: "Zelloo trennt jede Bestellung nach Steuersatz (8.1% im Lokal, 2.6% bei Take-away und Lieferung). Sie sehen den Tagesabschluss und laden am Monatsende alles als CSV herunter. Das sind Richtwerte, bitte mit Ihrer Treuhandstelle abstimmen.",
      },
      {
        q: "Wie funktioniert die Lieferung?",
        a: "Gäste wählen Abholung oder Lieferung und geben ihre Adresse an. Sie liefern selbst. Eine Fahrerverfolgung oder Liefergebiete gibt es nicht.",
      },
      {
        q: "Wie kündige ich das Abo?",
        a: "Im Dashboard unter «Abonnement verwalten». Die Kündigung ist jederzeit möglich, das Abo läuft bis zum Ende des bezahlten Zeitraums weiter.",
      },
    ],
  },
  fr: {
    title: "Questions fréquentes",
    items: [
      {
        q: "Que comprend l'abonnement à CHF 39 par mois ?",
        a: "Page de commande avec QR code, tableau de bord avec alarme de commande, gestion du menu avec import IA, et statistiques. Aucune commission par commande.",
      },
      {
        q: "Comment les clients commandent-ils via Google, Instagram et Facebook ?",
        a: "Vous recevez un lien de commande et un QR code. Le lien se place dans votre profil Google, la bio Instagram ou votre page Facebook, et le QR code sur la table. Les clients l'ouvrent et commandent par texte ou à la voix, directement dans le navigateur.",
      },
      {
        q: "En combien de temps puis-je configurer mon menu ?",
        a: "En environ 10 minutes. Vous pouvez saisir votre menu par import IA, créer vos QR codes et tester gratuitement pendant 15 jours dès maintenant – sans carte de crédit.",
      },
      {
        q: "Que se passe-t-il après les 15 jours gratuits ?",
        a: "Vous décidez vous-même de démarrer l'abonnement. Il est résiliable à tout moment.",
      },
      {
        q: "Y a-t-il des frais par commande ?",
        a: "Non. Un prix mensuel fixe de CHF 39, sans TVA (non assujetti à la TVA), sans commission par commande. Les clients paient directement chez vous au retrait ou à la livraison ; Zelloo ne traite aucun paiement de clients. TWINT et carte ne servent qu'au paiement de l'abonnement.",
      },
      {
        q: "Ai-je besoin d'appareils spéciaux ?",
        a: "Non. Zelloo fonctionne dans le navigateur de la tablette ou du téléphone que vous avez déjà. Aucun matériel spécial ni imprimante n'est nécessaire.",
      },
      {
        q: "Comment fonctionne la TVA ?",
        a: "Zelloo sépare chaque commande par taux (8.1% sur place, 2.6% à emporter et en livraison). Vous voyez la clôture du jour et téléchargez tout en CSV en fin de mois. Ce sont des valeurs indicatives, à valider avec votre fiduciaire.",
      },
      {
        q: "Comment fonctionne la livraison ?",
        a: "Les clients choisissent retrait ou livraison et indiquent leur adresse. Vous livrez vous-même. Il n'y a ni suivi de livreur ni zones de livraison.",
      },
      {
        q: "Comment résilier l'abonnement ?",
        a: "Dans le tableau de bord sous « Gérer l'abonnement ». La résiliation est possible à tout moment, l'abonnement reste actif jusqu'à la fin de la période payée.",
      },
    ],
  },
  it: {
    title: "Domande frequenti",
    items: [
      {
        q: "Cosa include l'abbonamento da CHF 39 al mese?",
        a: "Pagina d'ordine con QR code, dashboard con allarme ordini, gestione del menu con import IA, e statistiche. Nessuna commissione per ordine.",
      },
      {
        q: "Come ordinano i clienti da Google, Instagram e Facebook?",
        a: "Ricevete un link d'ordine e un QR code. Il link va nel profilo Google, nella bio di Instagram o sulla pagina Facebook, il QR code sul tavolo. I clienti lo aprono e ordinano a testo o a voce direttamente nel browser.",
      },
      {
        q: "Quanto velocemente posso configurare il mio menu?",
        a: "In circa 10 minuti. Puoi inserire il menu con l'importazione IA, creare i codici QR e provare subito gratis per 15 giorni – senza carta di credito.",
      },
      {
        q: "Cosa succede dopo i 15 giorni gratuiti?",
        a: "Decidete voi se attivare l'abbonamento. È disdicibile in qualsiasi momento.",
      },
      {
        q: "Ci sono costi per ogni ordine?",
        a: "No. Un prezzo mensile fisso di CHF 39, senza IVA (non soggetto a IVA), nessuna commissione per ordine. Gli ospiti pagano direttamente da te al ritiro o alla consegna; Zelloo non gestisce i pagamenti degli ospiti. TWINT e carta valgono solo per il pagamento dell'abbonamento.",
      },
      {
        q: "Servono dispositivi speciali?",
        a: "No. Zelloo funziona nel browser del tablet o dello smartphone che avete già. Non servono hardware speciale né stampanti.",
      },
      {
        q: "Come funziona l'IVA?",
        a: "Zelloo separa ogni ordine per aliquota (8.1% al tavolo, 2.6% per asporto e consegna). Vedete la chiusura giornaliera e a fine mese scaricate tutto in CSV. Sono valori indicativi, da verificare con il vostro fiduciario.",
      },
      {
        q: "Come funziona la consegna?",
        a: "I clienti scelgono ritiro o consegna e indicano il loro indirizzo. La consegna la fate voi. Non c'è tracciamento del fattorino né zone di consegna.",
      },
      {
        q: "Come disdico l'abbonamento?",
        a: "Nella dashboard sotto «Gestisci abbonamento». La disdetta è possibile in qualsiasi momento, l'abbonamento resta attivo fino alla fine del periodo pagato.",
      },
    ],
  },
  en: {
    title: "Frequently asked questions",
    items: [
      {
        q: "What does the CHF 39 per month plan include?",
        a: "An ordering page with QR code, a dashboard with order alarm, menu management with AI import, and statistics. There is no commission per order.",
      },
      {
        q: "How do guests order through Google, Instagram and Facebook?",
        a: "You get an order link and a QR code. Put the link in your Google profile, Instagram bio or Facebook page, and the QR code on the table. Guests open it and order by text or voice right in the browser.",
      },
      {
        q: "How quickly can I set up my menu?",
        a: "In about 10 minutes. You can capture your menu with AI import, create QR codes and start a free 15-day trial right away – no credit card needed.",
      },
      {
        q: "What happens after the 15 free days?",
        a: "You decide whether to start the subscription. You can cancel at any time.",
      },
      {
        q: "Are there fees per order?",
        a: "No. One fixed monthly price of CHF 39, without VAT (not VAT-registered), no commission per order. Guests pay you directly on pickup or delivery; Zelloo does not process guest payments. TWINT and card apply only to paying the subscription.",
      },
      {
        q: "Do I need special equipment?",
        a: "No. Zelloo runs in the browser on the tablet or phone you already have. No special hardware or printer is needed.",
      },
      {
        q: "How does VAT work?",
        a: "Zelloo splits every order by tax rate (8.1% dine-in, 2.6% takeaway and delivery). You see the daily closing and download everything as CSV at month end. These are indicative values, please confirm with your accountant.",
      },
      {
        q: "How does delivery work?",
        a: "Guests choose pickup or delivery and enter their address. You deliver yourself. There is no driver tracking or delivery zones.",
      },
      {
        q: "How do I cancel the subscription?",
        a: "In the dashboard under \"Manage subscription\". You can cancel at any time, and the subscription stays active until the end of the paid period.",
      },
    ],
  },
  ar: {
    title: "أسئلة شائعة",
    items: [
      {
        q: "شو بيشمل الاشتراك بـ 39 فرنك بالشهر؟",
        a: "صفحة طلب مع رمز QR، لوحة تحكم مع تنبيه للطلبات، إدارة المنيو باستيراد بالذكاء الاصطناعي، وإحصائيات. بدون أي عمولة على الطلبات.",
      },
      {
        q: "كيف بيطلب الزبائن عبر Google وInstagram وFacebook؟",
        a: "بتاخد رابط طلب وكود QR. الرابط بتحطه ببروفايل Google أو بايو Instagram أو صفحة Facebook، والكود على الطاولة. الزبون بيفتحه وبيطلب بالكتابة أو بالصوت مباشرة بالمتصفح.",
      },
      {
        q: "قديش بسرعة بقدر جهّز المنيو؟",
        a: "بحوالي 10 دقايق. بتقدر تضيف المنيو بالاستيراد بالذكاء الاصطناعي، تعمل رموز QR وتجرّب مجاناً 15 يوم فوراً – بدون بطاقة ائتمان.",
      },
      {
        q: "شو بيصير بعد الـ 15 يوم المجانية؟",
        a: "أنت بتقرر إذا بدك تبدأ الاشتراك. وبتقدر تلغيه بأي وقت.",
      },
      {
        q: "في رسوم على كل طلب؟",
        a: "لا. سعر شهري ثابت 39 فرنك، بدون MWST (غير خاضع للضريبة)، وبدون عمولة على كل طلب. الضيف يدفع عندك مباشرة عند الاستلام أو التوصيل، وZelloo لا تتعامل مع مدفوعات الضيوف. TWINT والبطاقة فقط لدفع الاشتراك.",
      },
      {
        q: "بحتاج أجهزة خاصة؟",
        a: "لا. Zelloo بيشتغل بالمتصفح على التابلت أو الجوال اللي عندك أصلاً. ما بتحتاج أجهزة خاصة ولا طابعة.",
      },
      {
        q: "كيف بتشتغل الضريبة (MWST)؟",
        a: "Zelloo بيفصل كل طلب حسب نسبة الضريبة (8.1% للأكل بالمطعم، و2.6% للاستلام والتوصيل). بتشوف إغلاق اليوم وبآخر الشهر بتنزّل كل شي بملف CSV. هي أرقام تقريبية، يرجى مراجعتها مع المحاسب.",
      },
      {
        q: "كيف بيشتغل التوصيل؟",
        a: "الزبون بيختار استلام أو توصيل وبيكتب عنوانه. التوصيل بتعمله أنت بنفسك. ما في تتبع للسائق ولا مناطق توصيل.",
      },
      {
        q: "كيف بلغي الاشتراك؟",
        a: "من لوحة التحكم تحت «إدارة الاشتراك». بتقدر تلغي بأي وقت، ويضل الاشتراك شغال لحد نهاية الفترة المدفوعة.",
      },
    ],
  },
  tr: {
    title: "Sık sorulan sorular",
    items: [
      {
        q: "Aylık CHF 39 aboneliğe neler dahil?",
        a: "QR kodlu sipariş sayfası, sipariş alarmlı panel, yapay zeka ile menü aktarımı, ve istatistikler. Sipariş başına komisyon yoktur.",
      },
      {
        q: "Müşteriler Google, Instagram ve Facebook üzerinden nasıl sipariş verir?",
        a: "Bir sipariş bağlantısı ve QR kodu alırsınız. Bağlantıyı Google profilinize, Instagram biyografinize veya Facebook sayfanıza, QR kodunu masaya koyarsınız. Müşteriler açıp doğrudan tarayıcıda yazıyla veya sesle sipariş verir.",
      },
      {
        q: "Menümü ne kadar hızlı kurabilirim?",
        a: "Yaklaşık 10 dakikada. Menünüzü yapay zekâ ile içe aktarabilir, QR kodları oluşturabilir ve hemen 15 gün ücretsiz deneyebilirsiniz – kredi kartı gerekmez.",
      },
      {
        q: "15 ücretsiz günden sonra ne olur?",
        a: "Aboneliği başlatıp başlatmayacağınıza siz karar verirsiniz. İstediğiniz zaman iptal edebilirsiniz.",
      },
      {
        q: "Sipariş başına ücret var mı?",
        a: "Hayır. Aylık sabit CHF 39, KDV hariç (KDV mükellefi değil), sipariş başına komisyon yok. Misafirler teslim alırken veya teslimatta doğrudan size öder; Zelloo misafir ödemelerini işlemez. TWINT ve kart yalnızca abonelik ödemesi içindir.",
      },
      {
        q: "Özel cihaz gerekir mi?",
        a: "Hayır. Zelloo, zaten sahip olduğunuz tablet veya telefonun tarayıcısında çalışır. Özel donanım veya yazıcı gerekmez.",
      },
      {
        q: "KDV nasıl çalışır?",
        a: "Zelloo her siparişi vergi oranına göre ayırır (salonda %8.1, paket ve teslimatta %2.6). Gün sonu raporunu görür, ay sonunda her şeyi CSV olarak indirirsiniz. Bunlar yaklaşık değerlerdir, lütfen mali müşavirinizle doğrulayın.",
      },
      {
        q: "Teslimat nasıl çalışır?",
        a: "Müşteriler gel-al veya teslimatı seçer ve adreslerini girer. Teslimatı kendiniz yaparsınız. Sürücü takibi veya teslimat bölgesi yoktur.",
      },
      {
        q: "Aboneliği nasıl iptal ederim?",
        a: "Panelde «Aboneliği yönet» bölümünden. İstediğiniz zaman iptal edebilirsiniz, abonelik ödenen dönemin sonuna kadar devam eder.",
      },
    ],
  },
}

export function Faq() {
  const { lang } = useLang()
  const copy = faqCopy[lang]

  return (
    <section id="faq" className="py-10 md:py-16 scroll-mt-4" dir={lang === "ar" ? "rtl" : "ltr"} aria-labelledby="faq-title">
      <div className="max-w-[800px] mx-auto px-6">
        <h2 id="faq-title" className="text-3xl md:text-4xl font-black text-center text-balance">
          {copy.title}
        </h2>
        <div className="mt-8 flex flex-col gap-3">
          {copy.items.map((item) => (
            <details key={item.q} className="group border rounded-2xl px-5">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 py-4 font-bold">
                <span className="text-pretty">{item.q}</span>
                <span
                  aria-hidden="true"
                  className="shrink-0 text-xl transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="pb-4 text-sm leading-relaxed text-gray-600">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
