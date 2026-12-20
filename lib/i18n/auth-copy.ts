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
  quick: string
  nextTitle: string
  next: string[]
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
  existsText: string
  existsLogin: string
  existsForgot: string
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
    trial: "15 Tage gratis · Ohne Kreditkarte · Danach CHF 39/Monat (ohne MWST) · Jederzeit kündbar",
    quick: "In ca. 10 Minuten startklar",
    nextTitle: "Nach der Registrierung",
    next: [
      "E-Mail bestätigen und anmelden",
      "Speisekarte als Foto oder PDF hochladen, die KI liest sie aus",
      "QR-Codes ausdrucken und die ersten Bestellungen erhalten",
    ],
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
    passwordHint: "Mindestens 8 Zeichen.",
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
    existsText: "Diese E-Mail-Adresse ist bereits registriert. Bitte melden Sie sich an oder setzen Sie Ihr Passwort zurück.",
    existsLogin: "Anmelden",
    existsForgot: "Passwort vergessen",
  },
  fr: {
    title: "Inscrire un établissement",
    intro: "Créez votre compte Zelloo.",
    trial: "15 jours gratuits · Sans carte de crédit · Ensuite CHF 39/mois (sans TVA) · Annulable à tout moment",
    quick: "Prêt en environ 10 minutes",
    nextTitle: "Après l'inscription",
    next: [
      "Confirmer l'e-mail et se connecter",
      "Téléverser la carte en photo ou PDF, l'IA la lit",
      "Imprimer les codes QR et recevoir les premières commandes",
    ],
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
    passwordHint: "Au moins 8 caractères.",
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
    existsText: "Cette adresse e-mail est déjà enregistrée. Connectez-vous ou réinitialisez votre mot de passe.",
    existsLogin: "Se connecter",
    existsForgot: "Mot de passe oublié",
  },
  it: {
    title: "Registra la tua attività",
    intro: "Crea il tuo account Zelloo.",
    trial: "15 giorni gratis · Senza carta di credito · Poi CHF 39/mese (senza IVA) · Disdici quando vuoi",
    quick: "Pronto in circa 10 minuti",
    nextTitle: "Dopo la registrazione",
    next: [
      "Conferma l'e-mail e accedi",
      "Carica il menu come foto o PDF, l'IA lo legge",
      "Stampa i codici QR e ricevi i primi ordini",
    ],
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
    passwordHint: "Almeno 8 caratteri.",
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
    existsText: "Questo indirizzo e-mail è già registrato. Accedi oppure reimposta la password.",
    existsLogin: "Accedi",
    existsForgot: "Password dimenticata",
  },
  en: {
    title: "Register your business",
    intro: "Create your Zelloo account.",
    trial: "15 days free · No credit card · Then CHF 39/month (excl. VAT) · Cancel anytime",
    quick: "Ready in about 10 minutes",
    nextTitle: "After you register",
    next: [
      "Confirm your email and sign in",
      "Upload your menu as a photo or PDF, the AI reads it",
      "Print the QR codes and receive your first orders",
    ],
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
    passwordHint: "At least 8 characters.",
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
    existsText: "This email address is already registered. Please log in or reset your password.",
    existsLogin: "Log in",
    existsForgot: "Forgot password",
  },
  ar: {
    title: "تسجيل المنشأة",
    intro: "أنشئوا حسابكم في Zelloo.",
    trial: "15 يوماً مجاناً · بدون بطاقة ائتمان · بعدها CHF 39 شهرياً (بدون MWST) · إلغاء في أي وقت",
    quick: "جاهز خلال حوالي 10 دقائق",
    nextTitle: "بعد التسجيل",
    next: [
      "أكّدوا البريد الإلكتروني وسجّلوا الدخول",
      "ارفعوا قائمة الطعام كصورة أو PDF والذكاء الاصطناعي يقرأها",
      "اطبعوا أكواد QR واستقبلوا أول الطلبات",
    ],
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
    passwordHint: "8 أحرف على الأقل.",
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
    existsText: "هذا البريد الإلكتروني مسجّل مسبقاً. يرجى تسجيل الدخول أو إعادة تعيين كلمة المرور.",
    existsLogin: "تسجيل الدخول",
    existsForgot: "نسيت كلمة المرور",
  },
  tr: {
    title: "İşletmeyi kaydet",
    intro: "Zelloo hesabınızı oluşturun.",
    trial: "15 gün ücretsiz · Kredi kartı yok · Sonra aylık CHF 39 (KDV hariç) · İstediğiniz zaman iptal",
    quick: "Yaklaşık 10 dakikada hazır",
    nextTitle: "Kayıttan sonra",
    next: [
      "E-postayı onaylayın ve giriş yapın",
      "Menüyü fotoğraf veya PDF olarak yükleyin, yapay zeka okur",
      "QR kodlarını yazdırın ve ilk siparişlerinizi alın",
    ],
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
    passwordHint: "En az 8 karakter.",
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
    existsText: "Bu e-posta adresi zaten kayıtlı. Lütfen giriş yapın veya şifrenizi sıfırlayın.",
    existsLogin: "Giriş yap",
    existsForgot: "Şifremi unuttum",
  },
}

export type ForgotCopy = {
  title: string
  intro: string
  email: string
  submit: string
  submitting: string
  sent: string
  error: string
  back: string
}

export type ResetCopy = {
  title: string
  checkingBefore: string
  checkingLink: string
  checkingAfter: string
  intro: string
  newPassword: string
  confirmPassword: string
  submit: string
  submitting: string
  tooShort: string
  mismatch: string
  error: string
  success: string
}

export const forgotCopy: Record<Lang, ForgotCopy> = {
  de: {
    title: "Passwort vergessen?",
    intro: "Geben Sie Ihre E-Mail-Adresse ein. Wir senden Ihnen einen Link zum Zurücksetzen Ihres Passworts.",
    email: "E-Mail",
    submit: "Link senden",
    submitting: "Wird gesendet...",
    sent: "Falls ein Konto mit dieser E-Mail existiert, wurde ein Link zum Zurücksetzen des Passworts gesendet.",
    error: "Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.",
    back: "Zurück zur Anmeldung",
  },
  fr: {
    title: "Mot de passe oublié ?",
    intro: "Saisissez votre adresse e-mail. Nous vous enverrons un lien pour réinitialiser votre mot de passe.",
    email: "E-mail",
    submit: "Envoyer le lien",
    submitting: "Envoi en cours...",
    sent: "Si un compte existe avec cette adresse e-mail, un lien de réinitialisation du mot de passe a été envoyé.",
    error: "Une erreur s'est produite. Veuillez réessayer.",
    back: "Retour à la connexion",
  },
  it: {
    title: "Password dimenticata?",
    intro: "Inserisci il tuo indirizzo e-mail. Ti invieremo un link per reimpostare la password.",
    email: "E-mail",
    submit: "Invia link",
    submitting: "Invio in corso...",
    sent: "Se esiste un account con questo indirizzo e-mail, è stato inviato un link per reimpostare la password.",
    error: "Qualcosa è andato storto. Riprova.",
    back: "Torna all'accesso",
  },
  en: {
    title: "Forgot your password?",
    intro: "Enter your email address. We will send you a link to reset your password.",
    email: "Email",
    submit: "Send link",
    submitting: "Sending...",
    sent: "If an account exists for this email, a link to reset the password has been sent.",
    error: "Something went wrong. Please try again.",
    back: "Back to sign in",
  },
  ar: {
    title: "نسيت كلمة المرور؟",
    intro: "أدخل عنوان بريدك الإلكتروني. سنرسل لك رابطًا لإعادة تعيين كلمة المرور.",
    email: "البريد الإلكتروني",
    submit: "إرسال الرابط",
    submitting: "جارٍ الإرسال...",
    sent: "إذا كان هناك حساب بهذا البريد الإلكتروني، فقد تم إرسال رابط لإعادة تعيين كلمة المرور.",
    error: "حدث خطأ ما. يرجى المحاولة مرة أخرى.",
    back: "العودة إلى تسجيل الدخول",
  },
  tr: {
    title: "Şifrenizi mi unuttunuz?",
    intro: "E-posta adresinizi girin. Şifrenizi sıfırlamanız için size bir bağlantı göndereceğiz.",
    email: "E-posta",
    submit: "Bağlantı gönder",
    submitting: "Gönderiliyor...",
    sent: "Bu e-posta ile bir hesap varsa, şifre sıfırlama bağlantısı gönderildi.",
    error: "Bir şeyler ters gitti. Lütfen tekrar deneyin.",
    back: "Girişe dön",
  },
}

export const resetCopy: Record<Lang, ResetCopy> = {
  de: {
    title: "Neues Passwort festlegen",
    checkingBefore: "Link wird überprüft. Falls nichts passiert, fordern Sie bitte einen neuen Link über ",
    checkingLink: "Passwort vergessen",
    checkingAfter: " an.",
    intro: "Legen Sie ein neues Passwort für Ihr Konto fest.",
    newPassword: "Neues Passwort",
    confirmPassword: "Passwort bestätigen",
    submit: "Passwort speichern",
    submitting: "Wird gespeichert...",
    tooShort: "Das Passwort muss mindestens 8 Zeichen lang sein.",
    mismatch: "Die Passwörter stimmen nicht überein.",
    error: "Etwas ist schiefgelaufen. Bitte fordern Sie einen neuen Link an.",
    success: "Passwort erfolgreich geändert. Sie werden weitergeleitet...",
  },
  fr: {
    title: "Définir un nouveau mot de passe",
    checkingBefore: "Vérification du lien en cours. Si rien ne se passe, demandez un nouveau lien via ",
    checkingLink: "Mot de passe oublié",
    checkingAfter: ".",
    intro: "Définissez un nouveau mot de passe pour votre compte.",
    newPassword: "Nouveau mot de passe",
    confirmPassword: "Confirmer le mot de passe",
    submit: "Enregistrer le mot de passe",
    submitting: "Enregistrement...",
    tooShort: "Le mot de passe doit contenir au moins 8 caractères.",
    mismatch: "Les mots de passe ne correspondent pas.",
    error: "Une erreur s'est produite. Veuillez demander un nouveau lien.",
    success: "Mot de passe modifié avec succès. Redirection en cours...",
  },
  it: {
    title: "Imposta una nuova password",
    checkingBefore: "Verifica del link in corso. Se non succede nulla, richiedi un nuovo link tramite ",
    checkingLink: "Password dimenticata",
    checkingAfter: ".",
    intro: "Imposta una nuova password per il tuo account.",
    newPassword: "Nuova password",
    confirmPassword: "Conferma la password",
    submit: "Salva password",
    submitting: "Salvataggio...",
    tooShort: "La password deve contenere almeno 8 caratteri.",
    mismatch: "Le password non coincidono.",
    error: "Qualcosa è andato storto. Richiedi un nuovo link.",
    success: "Password modificata con successo. Reindirizzamento in corso...",
  },
  en: {
    title: "Set a new password",
    checkingBefore: "Checking your link. If nothing happens, please request a new link via ",
    checkingLink: "Forgot password",
    checkingAfter: ".",
    intro: "Set a new password for your account.",
    newPassword: "New password",
    confirmPassword: "Confirm password",
    submit: "Save password",
    submitting: "Saving...",
    tooShort: "The password must be at least 8 characters long.",
    mismatch: "The passwords do not match.",
    error: "Something went wrong. Please request a new link.",
    success: "Password changed successfully. Redirecting...",
  },
  ar: {
    title: "تعيين كلمة مرور جديدة",
    checkingBefore: "جارٍ التحقق من الرابط. إذا لم يحدث شيء، يرجى طلب رابط جديد عبر ",
    checkingLink: "نسيت كلمة المرور",
    checkingAfter: ".",
    intro: "عيّن كلمة مرور جديدة لحسابك.",
    newPassword: "كلمة المرور الجديدة",
    confirmPassword: "تأكيد كلمة المرور",
    submit: "حفظ كلمة المرور",
    submitting: "جارٍ الحفظ...",
    tooShort: "يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.",
    mismatch: "كلمتا المرور غير متطابقتين.",
    error: "حدث خطأ ما. يرجى طلب رابط جديد.",
    success: "تم تغيير كلمة المرور بنجاح. جارٍ التحويل...",
  },
  tr: {
    title: "Yeni şifre belirleyin",
    checkingBefore: "Bağlantı kontrol ediliyor. Hiçbir şey olmazsa lütfen ",
    checkingLink: "Şifremi unuttum",
    checkingAfter: " üzerinden yeni bir bağlantı isteyin.",
    intro: "Hesabınız için yeni bir şifre belirleyin.",
    newPassword: "Yeni şifre",
    confirmPassword: "Şifreyi onaylayın",
    submit: "Şifreyi kaydet",
    submitting: "Kaydediliyor...",
    tooShort: "Şifre en az 8 karakter uzunluğunda olmalıdır.",
    mismatch: "Şifreler eşleşmiyor.",
    error: "Bir şeyler ters gitti. Lütfen yeni bir bağlantı isteyin.",
    success: "Şifre başarıyla değiştirildi. Yönlendiriliyorsunuz...",
  },
}

export const legalNote: Record<Lang, string> = {
  de: "",
  fr: "Seule la version allemande de ce document fait foi juridiquement. Le texte ci-dessous est en allemand.",
  it: "Giuridicamente fa fede solo la versione tedesca di questo documento. Il testo seguente è in tedesco.",
  en: "Only the German version of this document is legally binding. The text below is in German.",
  ar: "النسخة الألمانية فقط من هذه الوثيقة هي الملزمة قانونيًا. النص أدناه باللغة الألمانية.",
  tr: "Bu belgenin yalnızca Almanca sürümü hukuken bağlayıcıdır. Aşağıdaki metin Almancadır.",
}
