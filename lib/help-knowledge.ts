export const HELP_LINKS = {
  none: "",
  "/dashboard": "Bestellungen",
  "/menu": "Speisekarte",
  "/dashboard/tables": "QR-Codes",
  "/dashboard/reservations": "Reservierungen",
  "/dashboard/stats": "Statistiken",
  "/dashboard/marketing": "Marketing",
  "/dashboard/settings": "Einstellungen",
  "/pricing": "Abonnement",
} as const;

export type HelpLink = keyof typeof HELP_LINKS;

export const HELP_LINK_PATHS = Object.keys(HELP_LINKS) as HelpLink[];

export const HELP_KNOWLEDGE = `
ÜBER ZELLOO
- Zelloo ist ein Bestellsystem für Restaurants und Cafés in der Schweiz. Gäste bestellen per QR-Code am Tisch, per Link oder per Sprache/Text auf ihrem Handy.
- Zelloo nimmt keine Kommission pro Bestellung. Es gibt ein Abonnement (CHF 39 pro Monat, auch jährlich möglich). Neue Betriebe haben 15 Tage gratis, ohne Kreditkarte.
- Das Abonnement wird unter "Abonnement" (Seite /pricing) abgeschlossen und bezahlt (Karte oder TWINT). Kündigen oder Zahlungsdaten ändern: dort auf "Abonnement verwalten" tippen.
- Kundenseite gibt es auf Deutsch, Französisch, Italienisch, Englisch und Arabisch.

NAVIGATION
- Am Handy unten: Bestellungen, Menü, QR. Unter "Mehr": Reservierungen, Statistiken, Marketing, Einstellungen, Abmelden. Am Computer gibt es links eine Seitenleiste.

BESTELLUNGEN (Seite /dashboard)
- Neue Bestellungen stehen zuoberst. Ein lauter, sich wiederholender Klingelton meldet neue Bestellungen. Damit der Ton funktioniert, muss man einmal auf "Ton aktiv" bzw. den Ton-Knopf tippen und die Seite offen lassen.
- Jede Bestellung hat Status-Knöpfe (zum Beispiel bestätigen, in Zubereitung, bereit, abgeschlossen oder ablehnen). Der Gast sieht den Status live auf seinem Handy. Wenn eine Bestellung auf "bereit" gesetzt wird, bekommt der Gast einen Hinweis (Ton/Vibration, bei aktivierter Benachrichtigung auch eine Push-Nachricht).
- Filter oben: Alle, Tische, Abholung, Lieferung. Die Zahl zeigt offene Bestellungen.
- Jede Bestellung hat eine Tagesnummer. Es gibt eine Barista-Ansicht für die Theke.
- Wenn keine Bestellungen ankommen: Prüfen, ob die Seite offen und der Ton aktiv ist, ob Bestellungen pausiert sind, ob der Betrieb gerade geschlossen ist (Öffnungszeiten) und ob das Abonnement aktiv ist. Danach prüfen, ob die QR-Codes bzw. der Restaurant-Link richtig verteilt wurden.

SPEISEKARTE (Seite /menu)
- Speisekarte hochladen: Foto oder PDF der Karte hochladen, die KI liest Gerichte und Preise aus. Danach alles kontrollieren und korrigieren. Gerichte können auch von Hand hinzugefügt, bearbeitet und gelöscht werden.
- Preise ändern: Preis beim Artikel antippen und ändern (Schnell-Preis).
- "Ausverkauft": Artikel als ausverkauft markieren, dann können Gäste ihn nicht mehr bestellen.
- Kategorien: Artikel lassen sich in andere Kategorien verschieben (auch mehrere gleichzeitig). Es gibt auch die Möglichkeit, die ganze Speisekarte zu löschen (mit Bestätigung).
- Allergene und Ernährungsformen (zum Beispiel vegetarisch, vegan) können pro Artikel gesetzt werden. Gäste können danach filtern.
- Wochentage: Ein Artikel kann nur an bestimmten Wochentagen verfügbar sein (zum Beispiel Mittagsmenü).
- Optionen/Extras pro Artikel (zum Beispiel Grösse, Zusätze) sind möglich.
- Arabische Namen: Für Gäste, die Arabisch wählen, werden Namen automatisch in arabischer Schrift dargestellt und können korrigiert werden.
- Wichtig: Die KI berechnet nie Preise. Die Preise kommen immer aus der bestätigten Speisekarte.

QR-CODES / TISCHE (Seite /dashboard/tables)
- Hier werden QR-Codes für jeden Tisch erstellt. Der Gast scannt den Code und bestellt direkt, die Bestellung ist dem Tisch zugeordnet. Die Codes können gedruckt werden.
- Der allgemeine Restaurant-Link (zum Beispiel für Abholung/Lieferung, Instagram, Google) steht in den Einstellungen bzw. Marketing und kann kopiert und geteilt werden.

RESERVIERUNGEN (Seite /dashboard/reservations)
- Gäste können Tische reservieren. Neue Reservierungen erscheinen mit roter Zahl im Menü. In den Einstellungen kann die maximale Personenzahl pro Reservierung festgelegt werden.

STATISTIKEN (Seite /dashboard/stats)
- Umsatz, Anzahl Bestellungen, Spitzenzeiten ("Stosszeiten", z. B. 22–23 Uhr), meistverkaufte Artikel. Stornierte Bestellungen werden nicht mitgezählt. Zeitzone Europe/Zurich.
- Tagesabschluss: Zusammenfassung des Tages, kann gedruckt oder als PDF gespeichert werden (Drucken im Browser).
- Export für die Buchhaltung (CSV) und MWST-Auswertung sind auf der Statistik-Seite verfügbar.

MARKETING (Seite /dashboard/marketing)
- Vorlagen-Texte zum Kopieren (zum Beispiel für Instagram oder WhatsApp) und Möglichkeiten, den Restaurant-Link zu teilen.

EINSTELLUNGEN (Seite /dashboard/settings)
- Telefonnummer: Wird dem Gast auf der Bestellseite gezeigt, aber nur wenn sie ausgefüllt ist.
- Betriebsart: Restaurant oder Café (Café zeigt eine kompaktere Ansicht für schnelle Bestellungen).
- Logo und Farbe: Eigenes Logo und Markenfarbe für die Gästeseite.
- Google-Bewertungslink: Wenn ausgefüllt, sehen alle Gäste nach der Bestellung einen Knopf "Auch auf Google bewerten".
- Öffnungszeiten, Bestellungen pausieren / Betrieb ausgelastet, Wartezeit in Minuten: Gäste sehen diese Hinweise.
- Lieferung: Liefergebiete, Liefergebühr (CHF) und Mindestbestellwert (CHF) einstellen.
- Treueprogramm: Gäste sammeln Punkte, Belohnung kann festgelegt werden.
- Restaurant empfehlen: Eigener Empfehlungslink. Wenn ein anderer Betrieb darüber startet, gibt es Gratismonate.
- Auf Google gefunden werden: Checkliste mit Schritten, damit der Betrieb in Google besser sichtbar ist (zum Beispiel Google-Profil, Link, Fotos).
- WhatsApp-Bestellungen: Bestellungen per WhatsApp-Link sind in Vorbereitung. Ein vollautomatischer WhatsApp-Bot ist noch NICHT verfügbar.
- Passwort ändern: Unter Einstellungen "Passwort ändern". Wenn man das Passwort vergessen hat: auf der Login-Seite "Passwort vergessen" und die E-Mail eingeben, dann kommt ein Link zum Zurücksetzen.
- Problem melden: Formular, das direkt an das Zelloo-Team geht. Antworten erscheinen oben im Dashboard als orange Hinweis.

TAGESANGEBOTE
- Nur der Betrieb sieht auf seiner Bestellseite den Knopf "+ Angebot hinzufügen". Gäste sehen den Knopf nicht. Ein Foto ist optional. Das Angebot bleibt sichtbar, bis der Betrieb es manuell mit "Angebot beenden" beendet.

SPRACHBESTELLUNG
- Gäste können ihre Bestellung auch per Sprache oder Text sagen. Die KI erkennt die Artikel aus der Speisekarte, der Gast bestätigt, und der Preis wird vom Server aus der Speisekarte berechnet.

BENACHRICHTIGUNG "BESTELLUNG BEREIT"
- Auf dem iPhone funktionieren Push-Nachrichten nur, wenn die Seite zum Home-Bildschirm hinzugefügt wurde. Auf Android funktioniert es im Chrome-Browser, wenn Benachrichtigungen erlaubt sind.
`.trim();
