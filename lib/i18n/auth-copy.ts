import type { Lang } from "@/components/landing/lang-context"

export type LoginCopy = {
  title: string
  intro: string
  email: string
  password: string
  forgot: string
  submit: string
  submitting: string
  wrongCredentials: string
  noAccount: string
  register: string
}

export type SignupCopy = {
  title: string
  intro: string
  trial: string
  name: string
  typeLabel: string
  restaurant: string
  cafe: string
  shisha: string
  cityPlaceholder: string
  cityLabel: string
  cityHint: string
  urlLabel: string
  urlHint: string
  email: string
  password: string
  passwordHint: string
  legalBefore: string
  terms: string
  legalMiddle: string
  privacy: string
  submit: string
  submitting: string
  doneTitle: string
  doneBefore: string
  doneAfter: string
  spam: string
}

export const loginCopy: Record<Lang, LoginCopy> = {
  de: {
    title: "Anmelden",
    intro: "Melden Sie sich bei Ihrem Zelloo-Konto an.",
    email: "E-Mail",
    password: "Passwort",
    forgot: "Passwort vergessen?",
    submit: "Anmelden",
    submitting: "Anmeldung...",
    wrongCredentials: "E-Mail oder Passwort ist falsch.",
    noAccount: "Noch kein Zelloo-Konto?",
    register: "Restaurant registrieren",
  },
  fr: {
    title: "Connexion",
    intro: "Connectez-vous à votre compte Zelloo.",
    email: "E-mail",
    password: "Mot de passe",
    forgot: "Mot de passe oublié ?",
    submit: "Se connecter",
    submitting: "Connexion...",
    wrongCredentials: "E-mail ou mot de passe incorrect.",
    noAccount: "Pas encore de compte Zelloo ?",
    register: "Inscrire mon restaurant",
  },
  it: {
    title: "Accedi",
    intro: "Accedi al tuo account Zelloo.",
    email: "E-mail",
    password: "Password",
    forgot: "Password dimenticata?",
    submit: "Accedi",
    submitting: "Accesso in corso...",
    wrongCredentials: "E-mail o password errata.",
    noAccount: "Non hai ancora un account Zelloo?",
    register: "Registra il ristorante",
  },
  en: {
    title: "Sign in",
    intro: "Sign in to your Zelloo account.",
    email: "Email",
    password: "Password",
    forgot: "Forgot password?",
    submit: "Sign in",
    submitting: "Signing in...",
    wrongCredentials: "Email or password is incorrect.",
    noAccount: "Don't have a Zelloo account yet?",
    register: "Register your restaurant",
  },
  ar: {
    title: "تسجيل الدخول",
    intro: "سجّلوا الدخول إلى حسابكم في Zelloo.",
    email: "البريد الإلكتروني",
    password: "كلمة المرور",
    forgot: "نسيتم كلمة المرور؟",
    submit: "تسجيل الدخول",
    submitting: "جارٍ تسجيل الدخول...",
    wrongCredentials: "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
    noAccount: "ليس لديكم حساب في Zelloo بعد؟",
    register: "سجّلوا مطعمكم",
  },
  tr: {
    title: "Giriş yap",
    intro: "Zelloo hesabınıza giriş yapın.",
    email: "E-posta",
    password: "Şifre",
    forgot: "Şifremi unuttum",
    submit: "Giriş yap",
    submitting: "Giriş yapılıyor...",
    wrongCredentials: "E-posta veya şifre hatalı.",
    noAccount: "Henüz Zelloo hesabınız yok mu?",
    register: "Restoranı kaydet",
  },
}

export const signupCopy: Record<Lang, SignupCopy> = {
  de: {
    title: "Betrieb registrieren",
    intro: "Erstellen Sie Ihr Zelloo-Konto.",
    trial: "15 Tage gratis · Ohne Kreditkarte · Jederzeit kündbar",
    name: "Name des Betriebs",
    typeLabel: "Art des Betriebs",
    restaurant: "Restaurant",
    cafe: "Café",
    shisha: "Shisha Bar",
    cityPlaceholder: "Stadt (z. B. Zürich)",
    cityLabel: "Stadt",
    cityHint: "Damit Gäste Ihren Betrieb in Ihrer Stadt finden.",
    urlLabel: "Google Maps oder Instagram Link (optional)",
    urlHint: "Optional: Link zu Ihrem Betrieb auf Google Maps oder Instagram. Sie können ihn auch später hinzufügen.",
    email: "E-Mail",
    password: "Passwort",
    passwordHint: "Mindestens 6 Zeichen.",
    legalBefore: "Mit der Registrierung akzeptieren Sie die",
    terms: "AGB",
    legalMiddle: "und die",
    privacy: "Datenschutzerklärung",
    submit: "Konto erstellen",
    submitting: "Wird erstellt...",
    doneTitle: "Fast geschafft!",
    doneBefore: "Wir haben Ihnen eine E-Mail an",
    doneAfter: "geschickt. Klicken Sie auf den Link in der E-Mail, um zu starten.",
    spam: "Keine E-Mail erhalten? Bitte prüfen Sie auch den Spam-Ordner.",
  },
  fr: {
    title: "Inscrire un établissement",
    intro: "Créez votre compte Zelloo.",
    trial: "15 jours gratuits · Sans carte de crédit · Annulable à tout moment",
    name: "Nom de l'établissement",
    typeLabel: "Type d'établissement",
    restaurant: "Restaurant",
    cafe: "Café",
    shisha: "Bar à chicha",
    cityPlaceholder: "Ville (p. ex. Genève)",
    cityLabel: "Ville",
    cityHint: "Pour que les clients trouvent votre établissement dans votre ville.",
    urlLabel: "Lien Google Maps ou Instagram (facultatif)",
    urlHint: "Facultatif : lien vers votre établissement sur Google Maps ou Instagram. Vous pouvez aussi l'ajouter plus tard.",
    email: "E-mail",
    password: "Mot de passe",
    passwordHint: "Au moins 6 caractères.",
    legalBefore: "En vous inscrivant, vous acceptez les",
    terms: "CGV",
    legalMiddle: "et la",
    privacy: "déclaration de confidentialité",
    submit: "Créer le compte",
    submitting: "Création en cours...",
    doneTitle: "Presque terminé !",
    doneBefore: "Nous vous avons envoyé un e-mail à",
    doneAfter: ". Cliquez sur le lien dans l'e-mail pour commencer.",
    spam: "Pas reçu d'e-mail ? Vérifiez aussi votre dossier spam.",
  },
  it: {
    title: "Registra la tua attività",
    intro: "Crea il tuo account Zelloo.",
    trial: "15 giorni gratis · Senza carta di credito · Disdici quando vuoi",
    name: "Nome dell'attività",
    typeLabel: "Tipo di attività",
    restaurant: "Ristorante",
    cafe: "Caffè",
    shisha: "Shisha bar",
    cityPlaceholder: "Città (es. Lugano)",
    cityLabel: "Città",
    cityHint: "Così i clienti trovano la tua attività nella tua città.",
    urlLabel: "Link Google Maps o Instagram (facoltativo)",
    urlHint: "Facoltativo: link alla tua attività su Google Maps o Instagram. Puoi aggiungerlo anche in seguito.",
    email: "E-mail",
    password: "Password",
    passwordHint: "Almeno 6 caratteri.",
    legalBefore: "Registrandoti accetti le",
    terms: "CGC",
    legalMiddle: "e l'",
    privacy: "informativa sulla privacy",
    submit: "Crea account",
    submitting: "Creazione in corso...",
    doneTitle: "Quasi fatto!",
    doneBefore: "Ti abbiamo inviato un'e-mail a",
    doneAfter: ". Clicca sul link nell'e-mail per iniziare.",
    spam: "Non hai ricevuto l'e-mail? Controlla anche la cartella spam.",
  },
  en: {
    title: "Register your business",
    intro: "Create your Zelloo account.",
    trial: "15 days free · No credit card · Cancel anytime",
    name: "Business name",
    typeLabel: "Type of business",
    restaurant: "Restaurant",
    cafe: "Café",
    shisha: "Shisha bar",
    cityPlaceholder: "City (e.g. Zurich)",
    cityLabel: "City",
    cityHint: "So guests can find your business in your city.",
    urlLabel: "Google Maps or Instagram link (optional)",
    urlHint: "Optional: link to your business on Google Maps or Instagram. You can also add it later.",
    email: "Email",
    password: "Password",
    passwordHint: "At least 6 characters.",
    legalBefore: "By registering you accept the",
    terms: "terms and conditions",
    legalMiddle: "and the",
    privacy: "privacy policy",
    submit: "Create account",
    submitting: "Creating...",
    doneTitle: "Almost there!",
    doneBefore: "We've sent an email to",
    doneAfter: ". Click the link in the email to get started.",
    spam: "No email received? Please also check your spam folder.",
  },
  ar: {
    title: "تسجيل المنشأة",
    intro: "أنشئوا حسابكم في Zelloo.",
    trial: "15 يوماً مجاناً · بدون بطاقة ائتمان · إلغاء في أي وقت",
    name: "اسم المنشأة",
    typeLabel: "نوع المنشأة",
    restaurant: "مطعم",
    cafe: "مقهى",
    shisha: "بار شيشة",
    cityPlaceholder: "المدينة (مثلاً زيورخ)",
    cityLabel: "المدينة",
    cityHint: "لكي يجد الزبائن منشأتكم في مدينتكم.",
    urlLabel: "رابط Google Maps أو إنستغرام (اختياري)",
    urlHint: "اختياري: رابط منشأتكم على Google Maps أو إنستغرام. يمكنكم إضافته لاحقاً.",
    email: "البريد الإلكتروني",
    password: "كلمة المرور",
    passwordHint: "6 أحرف على الأقل.",
    legalBefore: "بالتسجيل فإنكم توافقون على",
    terms: "الشروط والأحكام",
    legalMiddle: "و",
    privacy: "سياسة الخصوصية",
    submit: "إنشاء الحساب",
    submitting: "جارٍ الإنشاء...",
    doneTitle: "أوشكنا على الانتهاء!",
    doneBefore: "أرسلنا رسالة إلى",
    doneAfter: ". اضغطوا على الرابط في الرسالة للبدء.",
    spam: "لم تصلكم رسالة؟ يرجى التحقق من مجلد البريد المزعج أيضاً.",
  },
  tr: {
    title: "İşletmeyi kaydet",
    intro: "Zelloo hesabınızı oluşturun.",
    trial: "15 gün ücretsiz · Kredi kartı yok · İstediğiniz zaman iptal",
    name: "İşletme adı",
    typeLabel: "İşletme türü",
    restaurant: "Restoran",
    cafe: "Kafe",
    shisha: "Nargile barı",
    cityPlaceholder: "Şehir (ör. Zürih)",
    cityLabel: "Şehir",
    cityHint: "Misafirler işletmenizi şehrinizde bulabilsin diye.",
    urlLabel: "Google Maps veya Instagram bağlantısı (isteğe bağlı)",
    urlHint: "İsteğe bağlı: işletmenizin Google Maps veya Instagram bağlantısı. Daha sonra da ekleyebilirsiniz.",
    email: "E-posta",
    password: "Şifre",
    passwordHint: "En az 6 karakter.",
    legalBefore: "Kayıt olarak",
    terms: "kullanım koşullarını",
    legalMiddle: "ve",
    privacy: "gizlilik politikasını",
    submit: "Hesap oluştur",
    submitting: "Oluşturuluyor...",
    doneTitle: "Neredeyse bitti!",
    doneBefore: "Şu adrese bir e-posta gönderdik:",
    doneAfter: ". Başlamak için e-postadaki bağlantıya tıklayın.",
    spam: "E-posta gelmedi mi? Lütfen spam klasörünü de kontrol edin.",
  },
}
