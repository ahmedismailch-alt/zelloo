"use client"

import { useLang, type Lang } from "./language-switcher"

type Copy = {
  title: string
  subtitle: string
  steps: { title: string; text: string }[]
  devices: string
}

const copy: Record<Lang, Copy> = {
  de: {
    title: "In einem Tag startklar",
    subtitle: "Keine Installation, keine Technikkenntnisse nötig.",
    steps: [
      { title: "Speisekarte hochladen", text: "Foto oder PDF genügt, die KI liest Gerichte und Preise für Sie ein." },
      { title: "Logo und Öffnungszeiten", text: "Farbe, Logo und Zeiten einstellen, damit Gäste Ihr Lokal erkennen." },
      { title: "QR-Codes ausdrucken", text: "Pro Tisch ein Code, dazu ein Link für Google und Instagram." },
      { title: "Testbestellung aufgeben", text: "Bestellen Sie einmal selbst und sehen Sie, wie sie im Dashboard ankommt." },
    ],
    devices: "Läuft im Browser auf dem Tablet oder Handy, das Sie schon haben. Keine Spezialhardware nötig.",
  },
  fr: {
    title: "Prêt en une journée",
    subtitle: "Aucune installation, aucune connaissance technique requise.",
    steps: [
      { title: "Importer la carte", text: "Une photo ou un PDF suffit, l'IA lit les plats et les prix pour vous." },
      { title: "Logo et horaires", text: "Réglez couleur, logo et horaires pour que les clients reconnaissent votre établissement." },
      { title: "Imprimer les QR codes", text: "Un code par table, plus un lien pour Google et Instagram." },
      { title: "Passer une commande test", text: "Commandez vous-même une fois et voyez-la arriver dans le tableau de bord." },
    ],
    devices: "Fonctionne dans le navigateur de la tablette ou du téléphone que vous avez déjà. Aucun matériel spécial.",
  },
  it: {
    title: "Pronti in un giorno",
    subtitle: "Nessuna installazione, nessuna competenza tecnica richiesta.",
    steps: [
      { title: "Carica il menu", text: "Basta una foto o un PDF, l'IA legge piatti e prezzi per voi." },
      { title: "Logo e orari", text: "Impostate colore, logo e orari così i clienti riconoscono il locale." },
      { title: "Stampa i codici QR", text: "Un codice per tavolo, più un link per Google e Instagram." },
      { title: "Fai un ordine di prova", text: "Ordinate voi stessi una volta e vedete come arriva nella dashboard." },
    ],
    devices: "Funziona nel browser del tablet o dello smartphone che avete già. Nessun hardware speciale.",
  },
  en: {
    title: "Ready in one day",
    subtitle: "No installation and no technical skills needed.",
    steps: [
      { title: "Upload your menu", text: "A photo or PDF is enough, the AI reads dishes and prices for you." },
      { title: "Logo and opening hours", text: "Set your colour, logo and hours so guests recognise your place." },
      { title: "Print your QR codes", text: "One code per table, plus a link for Google and Instagram." },
      { title: "Place a test order", text: "Order once yourself and watch it arrive in the dashboard." },
    ],
    devices: "Runs in the browser on the tablet or phone you already have. No special hardware needed.",
  },
  ar: {
    title: "جاهز خلال يوم واحد",
    subtitle: "بدون تثبيت وبدون خبرة تقنية.",
    steps: [
      { title: "ارفع قائمة الطعام", text: "صورة أو ملف PDF يكفي، والذكاء الاصطناعي يقرأ الأطباق والأسعار عنك." },
      { title: "الشعار وأوقات الدوام", text: "اضبط اللون والشعار والأوقات ليتعرّف الضيوف على مطعمك." },
      { title: "اطبع رموز QR", text: "رمز لكل طاولة، مع رابط لـ Google وInstagram." },
      { title: "جرّب طلباً تجريبياً", text: "اطلب بنفسك مرة واحدة وشاهده يصل إلى لوحة التحكم." },
    ],
    devices: "يعمل في متصفح التابلت أو الهاتف الذي تملكه أصلاً. لا حاجة لأجهزة خاصة.",
  },
  tr: {
    title: "Bir günde hazır",
    subtitle: "Kurulum yok, teknik bilgi gerekmez.",
    steps: [
      { title: "Menüyü yükleyin", text: "Bir fotoğraf veya PDF yeterli, yapay zekâ yemekleri ve fiyatları sizin için okur." },
      { title: "Logo ve çalışma saatleri", text: "Renk, logo ve saatleri ayarlayın, misafirler mekânınızı tanısın." },
      { title: "QR kodlarını yazdırın", text: "Masa başına bir kod, ayrıca Google ve Instagram için bir bağlantı." },
      { title: "Test siparişi verin", text: "Kendiniz bir kez sipariş verin ve panoya nasıl düştüğünü görün." },
    ],
    devices: "Zaten sahip olduğunuz tablet veya telefonun tarayıcısında çalışır. Özel donanım gerekmez.",
  },
}

export function SetupChecklist() {
  const { lang } = useLang()
  const c = copy[lang]

  return (
    <div className="py-10 md:py-16 landing-defer">
      <div className="max-w-[1200px] mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-black text-center text-balance">{c.title}</h2>
        <p className="text-gray-500 text-center mt-2 text-pretty">{c.subtitle}</p>

        <ul className="mt-8 grid gap-4 md:grid-cols-2 max-w-3xl mx-auto">
          {c.steps.map((step) => (
            <li key={step.title} className="flex items-start gap-3 rounded-2xl border p-5">
              <svg
                className="w-5 h-5 text-[#c41e24] shrink-0 mt-0.5"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 9.7a1 1 0 111.4-1.4l3.8 3.8 6.8-6.8a1 1 0 011.4 0z" />
              </svg>
              <div>
                <p className="font-bold leading-snug">{step.title}</p>
                <p className="mt-1 text-sm text-gray-500 leading-relaxed text-pretty">{step.text}</p>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-center text-sm font-semibold text-gray-700 text-pretty">{c.devices}</p>
      </div>
    </div>
  )
}
