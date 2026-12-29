import type { BaseDictionary } from "./types";

export const de: BaseDictionary = {
  meta: {
    title: "Kumbi – Ausgaben-Tracker und Budget für iPhone und Apple Watch",
    description:
      "„Kaffee 4,50“ tippen, Bank-SMS einfügen oder Kontoauszug importieren: Kumbi erfasst alles auf deinem iPhone. Budgets, Limits, Berichte und Abos. Kein Bank-Login, keine Werbung.",
  },
  nav: {
    features: "Funktionen",
    automation: "Automatik",
    privacy: "Datenschutz",
    pro: "Pro",
    faq: "FAQ",
    download: "Laden",
    language: "Sprache",
    menu: "Menü",
    skip: "Zum Inhalt springen",
  },
  appStore: { small: "Laden im", large: "App Store" },
  footer: {
    tagline: "Der einfache, private Budget-Tracker für iPhone und Apple Watch.",
    product: "Produkt",
    legal: "Rechtliches",
    privacy: "Datenschutz",
    terms: "Nutzungsbedingungen",
    support: "Support",
    rights: "Alle Rechte vorbehalten.",
  },
  legal: {
    updated: "Zuletzt aktualisiert: 29. Dezember 2026",
    back: "Zur Startseite",
    privacyTitle: "Datenschutzerklärung",
    privacyIntro:
      "Diese Erklärung beschreibt, wie die von Arda Sentürk entwickelte App Kumbi (früher Finly) für iPhone und Apple Watch („Kumbi“, „die App“) mit deinen Informationen umgeht. Kurz gesagt: Kumbi erhebt keine personenbezogenen Daten.",
    privacySections: [
      { title: "1. Welche Daten wir erheben", paragraphs: ["Wir erheben keine personenbezogenen Daten. Es gibt keine Benutzerkonten, keine Werbung und kein Tracking, und wir erhalten weder deine Einträge, Budgets, Ziele, Kategorien, Notizen, Banknachrichten und Kontoauszüge noch andere Inhalte, die du in der App erstellst.", "Um zu verstehen, welche Funktionen genutzt werden, sendet Kumbi anonyme Nutzungsstatistiken an Mixpanel (Speicherung in der EU): den Namen einer Aktion (z. B. „Kontoauszug importiert“ oder „Pro-Seite angezeigt“), grobe Angaben wie „Ausgabe“ oder „PDF“, Anzahlen, die App-Version und ob Pro aktiv ist. Sie sind mit einer zufälligen Kennung verknüpft, die bei der Installation entsteht; sie ist weder dein Apple Account noch eine Geräte- oder Werbe-ID und wird bei einer Neuinstallation zurückgesetzt. Beträge, Titel, Händler, Nachrichten, Dateien, Gerätemodell, Betriebssystem und Standort werden nicht gesendet, und Mixpanel wird angewiesen, aus deiner IP-Adresse keinen Standort abzuleiten. Die Statistiken werden nicht mit deiner Identität verknüpft und nicht für Werbung oder Tracking genutzt.", "Du kannst das jederzeit unter Einstellungen › Sicherheit › Anonyme Nutzung teilen ausschalten. Dabei werden auch die Kennung und noch nicht gesendete Statistiken gelöscht."] },
      { title: "2. Daten auf deinem Gerät", paragraphs: ["Alles, was du eingibst, wird lokal auf deinem iPhone gespeichert und – wenn du die Apple Watch-App nutzt – direkt zwischen iPhone und Apple Watch übertragen. Du kannst alle Daten jederzeit in der App oder durch Löschen der App entfernen."] },
      { title: "3. iCloud-Sync und Familienfreigabe (optional)", paragraphs: ["Wenn du die iCloud-Synchronisierung aktivierst, werden deine Daten in deiner privaten iCloud-Datenbank bei Apple gespeichert. Nur Geräte mit deinem Apple Account können sie lesen; der Entwickler hat keinen Zugriff.", "Bei der Familienfreigabe werden die Einträge und Ziele, die du teilst, in deiner iCloud gespeichert und sind für die eingeladenen Personen sichtbar. Du kannst die Freigabe jederzeit beenden. Für iCloud gilt die Datenschutzrichtlinie von Apple."] },
      { title: "4. Wechselkurse", paragraphs: ["Für Währungsumrechnungen lädt Kumbi eine öffentliche Tabelle mit Tageskursen vom Dienst Frankfurter (api.frankfurter.dev), der die Kurse der Europäischen Zentralbank veröffentlicht. Die Anfrage enthält keine Informationen über dich oder deine Einträge. Wie bei jeder Internetanfrage sieht der Anbieter deine IP-Adresse. Mit manuellen Kursen lässt sich das abschalten.", "Ab Version 3.1 lädt Kumbi, wenn du Investments nutzt, auch Preise für Gold, Silber, Platin und Coins von Gold-API (api.gold-api.com) und Frankfurter. Die aktuellen Preise werden immer gemeinsam abgefragt, egal was du besitzt. Für ein Preisdiagramm oder den Was-wäre-wenn-Rechner enthält die Anfrage an Frankfurter den gezeigten Wert oder den gewählten Tag und deine Hauptwährung. Beträge und Bestände werden nie gesendet. Diese Anbieter sehen deine IP-Adresse; manuelle Kurse schalten auch diese Anfragen ab."] },
      { title: "5. Banklogos (ab Version 3.1)", paragraphs: ["Um das Logo einer von dir hinzugefügten Bank anzuzeigen, lädt Kumbi das Bild vom Dienst Logo.dev (img.logo.dev). Die Anfrage enthält die öffentliche Webadresse der Bank, zum Beispiel „deutsche-bank.de“. Deine IBAN, Kontodaten, Beträge und von dir eingegebene Namen werden nie gesendet. Logo.dev erhält außerdem deine IP-Adresse und den Zeitpunkt der Anfrage und kann so sehen, dass von dieser IP-Adresse das Logo dieser Bank abgerufen wurde.", "Ab Version 3.2 lädt Kumbi auf dieselbe Weise die Logos bekannter Abos, etwa Netflix. Ein von dir eingegebener Name wird auf deinem Gerät mit einer Liste in der App verglichen; nur wenn der Dienst darauf steht, wird seine öffentliche Webadresse gesendet, zum Beispiel „netflix.com“. Logo.dev kann dann sehen, dass von dieser IP-Adresse das Logo dieses Dienstes abgerufen wurde. Dieselbe Einstellung schaltet beide Arten von Logos aus.", "Laut seiner Datenschutzerklärung löscht Logo.dev Anfrageprotokolle innerhalb von 120 Tagen, bewahrt Sicherheitsprotokolle bis zu 400 Tage auf, nutzt sie für Betrieb, Schutz und Verbesserung des Dienstes, verkauft keine personenbezogenen Daten und kann Daten in den USA verarbeiten: https://www.logo.dev/privacy. Du kannst die Logos jederzeit unter Einstellungen › Erscheinungsbild › Banklogos ausschalten; Kumbi zeigt dann Initialen und sendet keine solchen Anfragen."] },
      { title: "6. Kamera, Face ID und Mitteilungen", paragraphs: ["Die Kamera wird nur beim Scannen eines Belegs verwendet; das Bild wird auf dem Gerät verarbeitet und weder gespeichert noch hochgeladen. Face ID wird von iOS verwaltet – Kumbi erfährt nur, ob die Authentifizierung erfolgreich war. Erinnerungen sind lokale Mitteilungen auf deinem Gerät."] },
      { title: "7. Intelligenz auf dem Gerät", paragraphs: ["Belegerkennung, Assistent und Kategorievorschläge nutzen Apples Frameworks auf dem Gerät. Deine Daten werden weder an uns noch an KI-Dienste Dritter gesendet.", "Banknachrichten, die du einfügst, teilst oder per Kurzbefehl-Automation übergibst, und importierte Kontoauszüge (PDF, CSV, Screenshots) werden auf deinem Gerät gelesen. Ihr Inhalt wird nie hochgeladen."] },
      { title: "8. Käufe", paragraphs: ["Abos und Käufe werden von Apple abgewickelt. Wir erhalten weder deinen Namen noch Zahlungsdaten oder Informationen zu deinem Apple Account; wir erfahren nur, was unten beschrieben ist.", "Um Pro freizuschalten und Käufe wiederherzustellen, nutzt Kumbi RevenueCat. RevenueCat erhält deinen Kaufverlauf in Kumbi, eine zufällige Kennung und das aus deiner IP-Adresse abgeleitete Land sowie, wo zulässig, ein Token von Apple, das zeigt, ob die Installation aus einer Apple-Ads-Kampagne stammt. Namen, Zahlungsdaten oder Einträge erhält es nicht. Wir nutzen das, um Abos bereitzustellen und zu sehen, wie viele verkauft werden."] },
      { title: "9. Backups und Export", paragraphs: ["Backup- und Exportdateien werden auf deinem Gerät erstellt und nur dort gespeichert oder geteilt, wo du es wählst. Passwortgeschützte Backups sind mit AES-256-GCM verschlüsselt; ein vergessenes Passwort können wir nicht wiederherstellen."] },
      { title: "10. Kinder", paragraphs: ["Kumbi richtet sich nicht an Kinder unter 13 Jahren und erhebt wissentlich keine Daten von ihnen – oder von irgendjemand anderem.", "Ab Version 3.2: Wo ein Gesetz es verlangt, fragt Kumbi bei Apple deine Altersgruppe ab (unter 13, 13–15, 16–17 oder ab 18), nie dein Geburtsdatum. Sie wird nur auf deinem Gerät gespeichert, nicht in iCloud oder Backups, und an niemanden weitergegeben. Bis die Antwort da ist, bleiben Nutzungsstatistiken und die Zuordnung von Käufen zu Apple Ads aus; unter 18 bleiben sie dauerhaft aus, und unter 13 werden auch keine Banklogos abgerufen."] },
      { title: "11. Änderungen und Kontakt", paragraphs: ["Ändert sich diese Erklärung, aktualisieren wir diese Seite und das obige Datum. Fragen? Schreib an support@ardasnturk.com."] },
    ],
    termsTitle: "Nutzungsbedingungen",
    termsIntro:
      "Kumbi wird dir unter Apples Standard-Lizenzvertrag für Endbenutzer lizenzierter Apps (EULA) sowie den folgenden Bedingungen lizenziert.",
    termsSections: [
      { title: "1. Lizenz", paragraphs: ["Die Nutzung von Kumbi unterliegt Apples Standard-EULA: https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"] },
      { title: "2. Kumbi Pro-Abos", paragraphs: ["Kumbi Pro gibt es als sich automatisch verlängerndes Abo (monatlich, vierteljährlich oder jährlich) oder als einmaligen Lifetime-Kauf. Die Zahlung wird bei Bestätigung des Kaufs bzw. am Ende einer Gratis-Testphase über deinen Apple Account abgerechnet.", "Abos verlängern sich automatisch, wenn sie nicht mindestens 24 Stunden vor Ende des aktuellen Zeitraums gekündigt werden. Du verwaltest und kündigst Abos in den Einstellungen deines Apple Accounts. Ein ungenutzter Teil der Testphase verfällt beim Kauf eines Abos. Erstattungen wickelt Apple ab."] },
      { title: "3. Keine Finanzberatung", paragraphs: ["Kumbi hilft dir, deine eigenen Ausgaben zu erfassen und zu verstehen. Die App bietet keine Finanz-, Steuer- oder Anlageberatung. Wechselkurse dienen der Information und können von den Kursen deiner Bank abweichen."] },
      { title: "4. Deine Daten", paragraphs: ["Deine Daten gehören dir. Für Backups bist du selbst verantwortlich, zum Beispiel mit iCloud-Sync oder den Export- und Backup-Funktionen."] },
      { title: "5. Kontakt", paragraphs: ["Fragen zu diesen Bedingungen: support@ardasnturk.com."] },
    ],
  },
  support: {
    title: "Support",
    intro: "Funktioniert etwas nicht, oder hast du eine Idee, wie Kumbi besser wird? Wir freuen uns auf deine Nachricht.",
    emailLabel: "Schreib uns",
    emailHint: "Bei Problemen bitte iPhone-Modell und iOS-Version angeben. Sende niemals Passwörter oder Bankdaten.",
    topics: [
      { title: "Käufe wiederherstellen", text: "Öffne in der App Einstellungen › Kumbi Pro und tippe auf „Käufe wiederherstellen“. Nutze denselben Apple Account wie beim Kauf." },
      { title: "iCloud-Sync", text: "Stelle sicher, dass du auf jedem Gerät bei iCloud angemeldet bist. Aktiviere Kumbi › Einstellungen › iCloud-Sync auf jedem Gerät." },
      { title: "Apple Watch", text: "Öffne Kumbi nach der Installation einmal auf dem iPhone, damit die Watch Währung und Kategorien erhält." },
      { title: "Wechsel auf ein neues iPhone", text: "Nutze iCloud-Sync oder erstelle unter Einstellungen › Backup eine Sicherung und öffne die Datei auf dem neuen iPhone." },
    ],
  },
};
