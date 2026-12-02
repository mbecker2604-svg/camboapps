// Zentrale Inhalte der Seite – hier lassen sich Texte, Preise und Kontaktdaten anpassen.

export const contact = {
  name: 'Matthias Becker',
  company: 'Cambo Apps Allgäu',
  street: 'Elisabeth-Selbert-Straße 49',
  city: '87437 Kempten (Allgäu)',
  email: 'camboapps@gmx.de', // später z. B. hallo@camboapps.de
  domain: 'camboapps.de',
}

// Über-mich-Seite (#/ueber-mich)
// Foto: als public/portrait.jpg ablegen (quadratisch oder hochkant, Gesicht mittig).
export const about = {
  name: 'Matthias Becker',
  title: 'Prof. Dr. Matthias Becker',
  photo: 'portrait.jpg',
  lead:
    'Ursprünglich aus Nordrhein-Westfalen, seit fünf Jahren im Allgäu zu Hause. Hauptberuflich bin ich Professor für Informatik an der Hochschule Kempten, nebenbei helfe ich Selbstständigen und kleinen Unternehmen aus der Region, digital besser zu werden.',
  tags: ['Professor für Informatik', 'Mathematik & Web Engineering', 'Forschung: KI in der Lehre', 'Kempten im Allgäu'],
  story: [
    'An der Hochschule Kempten unterrichte ich vor allem Mathematik, außerdem Web Engineering. Mein Alltag besteht also darin, komplizierte Dinge so zu erklären, dass sie verständlich werden. Genau das ist auch mein Anspruch an jedes Projekt.',
    'Außerdem habe ich ein großes Forschungsprojekt zum Einsatz von künstlicher Intelligenz in der Lehre. Ich weiß daher aus erster Hand, was KI heute wirklich kann, wo ihre Grenzen liegen und worauf man bei Datenschutz und Sicherheit achten muss.',
    'Mit Cambo Apps bringe ich dieses Wissen in die Praxis: zu Selbstständigen und kleinen Unternehmen, die eine gute Webseite, eine passende App oder einen ehrlichen Rat zum Thema KI brauchen. Ohne Fachchinesisch, mit einem Ansprechpartner direkt vor Ort.',
  ],
  path: [
    { when: 'Herkunft', title: 'Nordrhein-Westfalen', text: 'Dort liegen meine Wurzeln.' },
    { when: 'seit 5 Jahren', title: 'Allgäu', text: 'Angekommen zwischen Bergen, Iller und Kässpatzen.' },
    { when: 'Hauptberuf', title: 'Hochschule Kempten', text: 'Professor für Informatik, Lehre in Mathematik und Web Engineering.' },
    { when: 'Forschung', title: 'KI in der Lehre', text: 'Ein großes Forschungsprojekt an der Hochschule.' },
    { when: 'nebenbei', title: 'Cambo Apps', text: 'Webseiten, Apps und KI-Beratung für Selbstständige und kleine Unternehmen.' },
  ],
  values: [
    { icon: 'brain', title: 'Wissen aus der Forschung', text: 'Aktuelles Know-how zu KI und Web-Technologien, nicht aus dem Werbeprospekt, sondern aus Lehre und Forschung.' },
    { icon: 'compass', title: 'Verständlich erklärt', text: 'Als Professor erkläre ich jeden Tag komplexe Themen. Sie wissen bei mir immer, was passiert und warum.' },
    { icon: 'pin', title: 'Persönlich & regional', text: 'Ein fester Ansprechpartner aus Kempten, der auch nach dem Projekt erreichbar bleibt.' },
  ],
}

// Wechselnde Wörter in der Überschrift: „Digitale Lösungen aus dem Allgäu, die …“
export const rotatingWords = ['Zeit sparen', 'Kunden bringen', 'einfach laufen', 'sicher sind']

export const services = [
  {
    icon: 'globe',
    title: 'Webseiten',
    text: 'Schnelle, moderne Webseiten, die auf dem Handy gut aussehen und bei Google gefunden werden. Als fertige Website mit eigener Domain und E-Mail schon ab 299 €.',
  },
  {
    icon: 'tools',
    title: 'Apps & Web-Apps',
    text: 'Online-Terminbuchung, Kundenportal, Zeiterfassung oder eine App für iOS und Android: Software, die genau zu Ihren Abläufen passt, statt umgekehrt.',
  },
  {
    icon: 'brain',
    title: 'KI-Beratung & lokale KI',
    text: 'Was kann KI in Ihrem Arbeitsalltag wirklich leisten? Auf Wunsch mit lokalen Modellen, bei denen Ihre Daten im Haus bleiben.',
  },
  {
    icon: 'receipt',
    title: 'E-Rechnung',
    text: 'XRechnung und ZUGFeRD empfangen und schreiben, passend zu Ihrer Software. Ab 2027 Pflicht für größere Unternehmen, ab 2028 für alle.',
  },
  {
    icon: 'compass',
    title: 'Prototypen & Beratung',
    text: 'Erst ausprobieren, dann entscheiden: günstige klickbare Prototypen ab 149 €, ehrliche Einschätzung, Fördermöglichkeiten und ein klarer Plan.',
  },
  {
    icon: 'shield',
    title: 'Betreuung & Hosting',
    text: 'Updates, Backups, Sicherheit und kleine Änderungen zum festen Monatspreis, damit Sie sich um Ihr Geschäft kümmern können.',
  },
]

// Typische Anwendungsfälle für Selbstständige und kleine Unternehmen (Abschnitt „Branchen“, Reiter „Alle Branchen“)
export const tradeUseCases = [
  { icon: 'globe', title: 'In 3 Tagen online', text: 'Fertige Website mit Ihren Texten und Fotos, eigener Domain und E-Mail-Adresse. Ohne lange Abstimmung, ab 299 €.' },
  { icon: 'calendar', title: 'Online-Termine', text: 'Kunden buchen Termine selbst, rund um die Uhr. Weniger Telefonate, während Sie arbeiten.' },
  { icon: 'mail', title: 'Professionelle E-Mail', text: 'info@ihr-name.de statt Gratis-Adresse: wirkt seriöser und bleibt Ihnen, auch wenn Sie den Anbieter wechseln.' },
  { icon: 'receipt', title: 'Rechnungen digital', text: 'Angebote und Rechnungen sauber erstellen, E-Rechnungen empfangen und an das Steuerbüro weitergeben.' },
  { icon: 'users', title: 'Kundenbereich', text: 'Kunden sehen Termine, Unterlagen oder Fotos online. Weniger Rückfragen, mehr Vertrauen.' },
  { icon: 'brain', title: 'KI als Assistent', text: 'Hilft bei Texten, E-Mails und Social-Media-Beiträgen. Auf Wunsch lokal, damit Kundendaten bei Ihnen bleiben.' },
]

// Hosting – für die Datenschutzerklärung eintragen, sobald feststeht, wo die Seite liegt.
export const hosting = {
  name: 'netcup GmbH',
  address: 'Emmy-Noether-Straße 10, 76131 Karlsruhe',
}

// Startangebot für die ersten Kunden.
// Wenn ein Platz vergeben ist: taken hochzählen. Wenn alle weg sind oder das Angebot endet: active: false.
export const launchOffer = {
  active: true,
  total: 5,
  taken: 0,
  discount: 25, // Prozent auf das erste Projekt
  title: 'Startangebot für die ersten 5 Kunden',
  text: 'Cambo Apps ist neu im Allgäu. Damit Sie mich kennenlernen und ich zeigen kann, was ich kann, bekommen die ersten fünf Kunden ein besonderes Paket.',
  perks: [
    '25 % Rabatt auf Ihr erstes Projekt',
    '3 Monate Betreuung geschenkt',
    'Kostenloses Erstgespräch mit ehrlicher Einschätzung (60 Min.)',
  ],
  deal: 'Im Gegenzug darf ich Ihr Projekt als Referenz zeigen und Sie geben mir ein kurzes, ehrliches Feedback.',
  until: 'Gültig für Aufträge bis 30.06.2027.',
}

// Preise – Einführungspreise. Ausführliche Liste: PREISE.md
// vatMode je nach Steuerstatus (mit Steuerberatung klären):
//   'regel' → „Alle Preise netto zzgl. gesetzlicher Umsatzsteuer.“
//   'klein' → „Gemäß § 19 UStG wird keine Umsatzsteuer berechnet.“ (Kleinunternehmerregelung)
export const pricing = {
  badge: 'Einführungspreise',
  vatMode: 'regel',
  audience: 'Angebote richten sich an Unternehmen.',
  hourly: 'Weitere Arbeiten: 65 € pro Stunde',
  groups: [
    {
      id: 'web',
      label: 'Webseiten',
      plans: [
        {
          name: 'Website Start',
          price: '299 €',
          unit: 'einmalig + 29 € / Monat',
          highlight: true,
          tag: 'Fertig-Website',
          features: ['fertige Vorlage, 3 Farbstile zur Wahl', 'Ihre Domain gesichert', 'E-Mail-Adresse eingerichtet', 'Impressum & Datenschutz-Grundgerüst', 'in 3 Werktagen online'],
        },
        {
          name: 'Visitenkarte',
          price: '690 €',
          unit: 'einmalig',
          features: ['Onepager im eigenen Design', 'Kontakt & Anfahrt', 'Grundgerüst Impressum & Datenschutz', 'Google-Grundeinrichtung'],
        },
        {
          name: 'Standard',
          price: '1.490 €',
          unit: 'einmalig',
          features: ['bis 6 Seiten', 'Leistungen & Referenz-Galerie', 'Anfrageformular', 'Google-Unternehmensprofil einrichten', 'Basis-SEO'],
        },
        {
          name: 'Plus',
          price: '2.490 €',
          unit: 'einmalig',
          features: ['bis 12 Seiten', 'Inhalte selbst pflegbar', 'Neuigkeiten oder Blog', 'Online-Terminbuchung eingebunden'],
        },
      ],
      note: 'Barrierefrei nach WCAG 2.1 (BFSG): Check 390 €, Umsetzung ab + 490 €. Website Start: 29 €/Monat für Hosting, Domain, E-Mail-Postfach und Updates, monatlich kündbar nach 12 Monaten. Lieber ohne Anfangsinvestition? Website im Abo: Standard inkl. Betreuung für 99 €/Monat (24 Monate).',
    },
    {
      id: 'apps',
      label: 'Apps & Web-Apps',
      plans: [
        {
          name: 'Kleines Werkzeug',
          price: 'ab 1.900 €',
          unit: 'einmalig',
          features: ['Preis- oder Angebotsrechner', 'Anfrage-Konfigurator', 'digitales Formular mit PDF'],
        },
        {
          name: 'Web-App Start',
          price: 'ab 6.900 €',
          unit: 'einmalig',
          highlight: true,
          features: ['ein Kernprozess mit Login', 'z. B. Auftragszettel, Zeiterfassung, Kundenportal', 'Adminbereich', 'läuft auf Handy, Tablet & PC'],
        },
        {
          name: 'App Start',
          price: 'ab 7.900 €',
          unit: 'einmalig',
          features: ['App für iOS und Android', 'Veröffentlichung in den Stores', 'klickbarer Prototyp vorab (auch einzeln ab 490 €)'],
        },
        {
          name: 'Website + App',
          price: 'ab 4.900 €',
          unit: 'einmalig',
          features: ['Website und App für iOS & Android', 'Neuigkeiten per Push-Nachricht', 'Termine & Vorbestellungen', 'Inhalte selbst pflegbar'],
        },
      ],
      note: 'Größere Projekte mit mehreren Rollen und Schnittstellen ab 14.000 € oder nach Aufwand.',
    },
    {
      id: 'proto',
      label: 'Prototypen',
      plans: [
        {
          name: 'Website-Entwurf',
          price: '149 €',
          unit: 'einmalig',
          features: ['Ihre Startseite als klickbarer Entwurf', 'mit Ihrem Logo, Ihren Farben und Fotos', 'eine Korrekturrunde', 'in 3–5 Werktagen fertig'],
        },
        {
          name: 'Klick-Prototyp App',
          price: '490 €',
          unit: 'einmalig',
          highlight: true,
          features: ['App oder Web-App mit 5–8 Screens', 'auf dem eigenen Handy testen', 'ideal, um Team und Kunden zu fragen', 'Grundlage für Angebot & Förderantrag'],
        },
        {
          name: 'Funktions-Prototyp',
          price: 'ab 1.490 €',
          unit: 'einmalig',
          features: ['ein echter Ablauf mit echten Daten', 'z. B. Auftragszettel oder Zeiterfassung', '4 Wochen im Alltag testen', 'danach ausbauen oder lassen'],
        },
        {
          name: 'KI-Prototyp',
          price: '690 €',
          unit: 'einmalig',
          features: ['KI-Assistent mit Ihren Dokumenten', 'läuft 4 Wochen zum Ausprobieren', 'auf Wunsch lokal, Daten bleiben im Haus', 'ehrliche Auswertung danach'],
        },
      ],
      note: 'Wird aus dem Prototyp ein Projekt, rechne ich den Preis voll an. Sie gehen also kein Risiko ein.',
    },
    {
      id: 'erechnung',
      label: 'E-Rechnung',
      plans: [
        {
          name: 'E-Rechnung-Check',
          price: '190 €',
          unit: 'einmalig',
          features: ['Ab wann gilt die Pflicht für Sie?', 'Prüfung Ihrer Rechnungssoftware', 'klarer Fahrplan zur Umstellung', 'vor Ort oder online, ca. 1,5 Std.'],
        },
        {
          name: 'E-Rechnung einrichten',
          price: 'ab 490 €',
          unit: 'einmalig',
          highlight: true,
          features: ['Empfang: Postfach, Prüfung, Ablage', 'Versand als XRechnung oder ZUGFeRD', 'Anbindung an Steuerbüro (z. B. DATEV)', 'Testrechnung & Einweisung fürs Team'],
        },
        {
          name: 'E-Rechnung in Ihre Software',
          price: 'ab 1.200 €',
          unit: 'einmalig',
          features: ['E-Rechnung direkt aus Ihrer Web-App', 'z. B. aus dem digitalen Auftragszettel', 'automatisch prüfen und weiterleiten', 'auf Wunsch mit lokaler KI für Altbelege'],
        },
      ],
      note: 'Seit 2025 müssen alle Betriebe E-Rechnungen empfangen können. Ab 1.1.2027 müssen Betriebe mit mehr als 800.000 € Vorjahresumsatz E-Rechnungen schreiben, ab 1.1.2028 alle. Keine Steuerberatung, die steuerliche Seite klären Sie mit Ihrem Steuerbüro.',
    },
    {
      id: 'ki',
      label: 'KI',
      plans: [
        {
          name: 'KI-Workshop',
          price: '590 €',
          unit: 'halber Tag',
          features: ['vor Ort oder online, bis 8 Personen', 'Was kann KI für mich tun?', 'Datenschutz & Sicherheit', 'praktische Übungen'],
        },
        {
          name: 'Lokale KI einrichten',
          price: 'ab 1.490 €',
          unit: 'zzgl. Hardware',
          highlight: true,
          features: ['Beratung zur passenden Hardware', 'lokales Sprachmodell mit Chat-Oberfläche', 'Daten verlassen das Haus nicht', 'Einweisung fürs Team'],
        },
        {
          name: 'KI-Assistent mit Ihren Dokumenten',
          price: 'ab 3.900 €',
          unit: 'einmalig',
          features: ['beantwortet Fragen zu Preislisten & Handbüchern', 'hilft bei Angeboten und E-Mails', 'lokal betrieben'],
        },
      ],
      note: 'KI-Potenzialcheck mit drei konkreten Anwendungsfällen: 890 €. KI-Projekte können über den Digitalbonus.Bayern förderfähig sein.',
    },
    {
      id: 'care',
      label: 'Betreuung',
      plans: [
        {
          name: 'Website Basis',
          price: '29 €',
          unit: 'pro Monat',
          features: ['Hosting, Domain & SSL', 'Updates & Backups', 'Ausfall-Überwachung', 'Hilfe per E-Mail'],
        },
        {
          name: 'Website Plus',
          price: '59 €',
          unit: 'pro Monat',
          highlight: true,
          features: ['alles aus Basis', '1 Std. Änderungen pro Monat', 'schnellere Reaktion', 'jährlicher Website-Check'],
        },
        {
          name: 'App & KI',
          price: 'ab 79 €',
          unit: 'pro Monat',
          features: ['Server & Sicherheits-Updates', 'Fehlerbehebung & Store-Updates', 'Updates für lokale KI', 'Stunden inklusive'],
        },
      ],
      note: 'Monatlich kündbar, bei jährlicher Zahlung zwei Monate geschenkt. Digital-Partner mit 5 Std./Monat für 290 €.',
    },
  ],
}

// Arbeitstitel – Namen, Texte und Screenshots bitte ergänzen.
// Screenshot: Datei nach public/screenshots/ legen und z. B. screenshot: '/screenshots/sicher-im-netz.png' setzen.
// Derzeit nicht auf der Website (Abschnitt „Eigene Apps“ ausgeblendet).
export const apps = [
  {
    id: 'sicher-im-netz',
    name: 'Sicher im Netz',
    tag: 'Lernen · Sicherheit',
    icon: 'shield',
    color: '#4FD1C5',
    text: 'Phishing-Mails, Fake-Shops, unsichere Passwörter: Diese Lern-App zeigt spielerisch, worauf man beim Surfen achten sollte.',
    screenshot: null,
  },
  {
    id: 'wassersport',
    name: 'Wassersport-Lernapp',
    tag: 'Lernen · Wassersport',
    icon: 'wave',
    color: '#3B82F6',
    text: 'Theorie, Regeln und Wissen rund um den Wassersport üben, wann und wo man will. Vom ersten Knoten bis zur Prüfung.',
    screenshot: null,
  },
  {
    id: 'kneipenquiz',
    name: 'Kneipenquiz',
    tag: 'Quiz · Unterhaltung',
    icon: 'quiz',
    color: '#FFB547',
    text: 'Die Quiz-App für den Abend mit Freunden: Fragen, Runden, Punkte. Und am Ende weiß jeder, wer die Runde zahlt.',
    screenshot: null,
  },
  {
    id: 'spiel',
    name: 'Das kleine Spiel',
    tag: 'Spiel · Casual',
    icon: 'game',
    color: '#FF6B4A',
    text: 'Ein kleines Spiel für zwischendurch: schnell verstanden, schwer wieder wegzulegen.',
    screenshot: null,
  },
]

export const steps = [
  { title: 'Kostenloses Erstgespräch', text: '30 Minuten am Telefon oder per Video: Wo drückt der Schuh, was ist möglich?' },
  { title: 'Konzept & Festpreis', text: 'Ein klarer Plan mit Festpreis. Bei Bedarf ein klickbarer Entwurf zum Ausprobieren.' },
  { title: 'Umsetzung', text: 'Schrittweise Entwicklung mit regelmäßigen Zwischenständen, ohne Fachchinesisch.' },
  { title: 'Start & Betreuung', text: 'Online gehen, Team einweisen und auf Wunsch Betreuung zum festen Monatspreis.' },
]

// Häufige Fragen (erscheinen auf der Startseite und als Google-FAQ)
export const faq = [
  {
    q: 'Was ist im Paket „Website Start“ enthalten?',
    a: 'Eine fertige, moderne Website auf einer Seite, aufgebaut aus einer bewährten Vorlage in einem von drei Farbstilen. Dazu sichere ich Ihre Wunsch-Domain, richte Ihre E-Mail-Adresse ein (z. B. info@ihr-name.de) und lege das Grundgerüst für Impressum und Datenschutz an. Sie schicken mir Texte, Fotos und Logo, ich setze alles in etwa drei Werktagen um. Einmalig 299 €, danach 29 € im Monat für Hosting, Domain, E-Mail und Updates. Ideal für Selbstständige und kleine Unternehmen, die schnell und günstig online sein wollen. Wer ein eigenes Design oder mehrere Seiten braucht, ist mit der Visitenkarte oder dem Paket Standard besser bedient.',
  },
  {
    q: 'Wem gehört die Website oder App am Ende?',
    a: 'Ihnen. Nach vollständiger Bezahlung erhalten Sie alle Nutzungsrechte und auf Wunsch den kompletten Quellcode. Sie sind nicht an mich gebunden.',
  },
  {
    q: 'Was passiert, wenn ich die Betreuung kündige?',
    a: 'Die Betreuung ist monatlich kündbar. Ihre Website bleibt Ihre Website: Ich übergebe Ihnen alle Dateien und Zugänge oder ziehe sie zu einem Anbieter Ihrer Wahl um.',
  },
  {
    q: 'Wie lange dauert ein Projekt?',
    a: 'Eine Website ist meist in zwei bis vier Wochen online, je nachdem, wie schnell Texte und Fotos vorliegen. Web-Apps und Apps dauern je nach Umfang etwa zwei bis vier Monate. Den genauen Zeitplan bekommen Sie mit dem Angebot.',
  },
  {
    q: 'Muss ich mich um Texte und Fotos selbst kümmern?',
    a: 'Nein, wenn Sie nicht möchten. Ich schreibe die Texte auf Wunsch für Sie (90 € pro Seite). Gute eigene Fotos echter Arbeiten wirken allerdings fast immer besser als Bilder aus dem Netz.',
  },
  {
    q: 'Bekomme ich eine Förderung?',
    a: 'Für Digitalisierungsprojekte ab 4.000 € kann der Digitalbonus.Bayern bis zu 50 % Zuschuss bringen, auch für KI-Projekte. Standard-Webseiten sind davon ausgeschlossen. Den Antrag stellen Sie vor der Beauftragung, ich helfe bei der Einschätzung.',
  },
  {
    q: 'Ist eine lokale KI wirklich datenschutzfreundlich?',
    a: 'Ja, das ist ihr großer Vorteil: Das Sprachmodell läuft auf einem Rechner bei Ihnen, Ihre Daten verlassen das Haus nicht. Wichtig bleiben trotzdem klare Regeln, wer worauf zugreifen darf.',
  },
  {
    q: 'Muss meine Website barrierefrei sein?',
    a: 'Seit dem 28. Juni 2025 gilt das Barrierefreiheitsstärkungsgesetz. Betroffen sind vor allem Angebote, über die Verbraucher online etwas abschließen, z. B. Online-Shops, Vorbestellungen oder Online-Terminbuchungen. Reine Informationsseiten sind meist nicht betroffen, Kleinstunternehmen mit Dienstleistungen sind ausgenommen. Ich prüfe gern, ob Ihre Seite betroffen ist (Check 390 €).',
  },
  {
    q: 'Was bringt mir ein Prototyp?',
    a: 'Sie sehen und testen Ihre Idee, bevor Sie viel Geld ausgeben: als klickbaren Entwurf auf dem Handy oder sogar mit echten Daten im Alltag. Ein Website-Entwurf kostet 149 €, ein App-Prototyp 490 €. Wird daraus ein Projekt, rechne ich den Preis voll an.',
  },
  {
    q: 'Muss ich E-Rechnungen schreiben?',
    a: 'Empfangen können müssen alle Betriebe E-Rechnungen schon seit dem 1. Januar 2025. Schreiben müssen sie ab dem 1. Januar 2027 alle Betriebe mit mehr als 800.000 € Umsatz im Vorjahr, ab dem 1. Januar 2028 alle übrigen. Eine PDF per E-Mail ist keine E-Rechnung, gefragt sind Formate wie XRechnung oder ZUGFeRD. Ich prüfe Ihre Software, richte Empfang und Versand ein und binde Ihr Steuerbüro an. Die steuerliche Beratung bleibt bei Ihrem Steuerbüro.',
  },
  {
    q: 'Arbeiten Sie nur im Allgäu?',
    a: 'Am liebsten persönlich in Kempten und im Allgäu. Vieles lässt sich aber genauso gut per Video und Telefon erledigen, deshalb arbeite ich auch mit Kunden außerhalb der Region.',
  },
  {
    q: 'Wie läuft die Bezahlung?',
    a: 'Bei Projekten in der Regel 50 % bei Auftrag und 50 % bei Abnahme. Betreuungspakete werden monatlich oder jährlich abgerechnet, bei jährlicher Zahlung schenke ich Ihnen zwei Monate.',
  },
]

// Preisrechner – alle Beträge in Euro, unverbindliche Richtwerte
export const calculator = {
  types: [
    { id: 'web', label: 'Webseite', icon: 'globe' },
    { id: 'tool', label: 'Web-App / Werkzeug', icon: 'tools' },
    { id: 'app', label: 'Mobile App', icon: 'phone' },
    { id: 'ki', label: 'KI-Lösung', icon: 'brain' },
  ],
  // Webseite: Grundpreis nach Seitenzahl
  webBase(pages) {
    if (pages <= 1) return { name: 'Visitenkarte', price: 690 }
    if (pages <= 6) return { name: 'Standard', price: 1490 }
    if (pages <= 12) return { name: 'Plus', price: 2490 }
    return { name: 'Plus + Zusatzseiten', price: 2490 + (pages - 12) * 120 }
  },
  webExtras: [
    { id: 'texts', label: 'Texte schreiben lassen', perPage: 90 },
    { id: 'cms', label: 'Inhalte selbst pflegen', price: 400, includedFrom: 7 },
    { id: 'booking', label: 'Online-Terminbuchung', price: 290, includedFrom: 7 },
    { id: 'lang', label: 'Zweite Sprache', price: 390 },
    { id: 'a11y', label: 'Barrierefrei nach WCAG 2.1 (BFSG)', price: 490 },
    { id: 'storeapp', label: 'Zusätzlich als App im App Store', price: 3400 },
    { id: 'move', label: 'Umzug einer bestehenden Website', price: 290 },
  ],
  toolLevels: [
    { id: 's', label: 'Kleines Werkzeug', hint: 'z. B. Preisrechner, Formular mit PDF', price: 1900 },
    { id: 'm', label: 'Web-App mit Login', hint: 'z. B. Auftragszettel, Zeiterfassung', price: 6900 },
    { id: 'l', label: 'Business-Web-App', hint: 'mehrere Rollen, Auswertungen', price: 14000 },
  ],
  toolExtras: [
    { id: 'roles', label: 'Mehrere Nutzerrollen', price: 1200 },
    { id: 'api', label: 'Anbindung an bestehende Software', price: 1800 },
    { id: 'offline', label: 'Funktioniert auch offline', price: 1200 },
    { id: 'pdf', label: 'PDF-Export / Unterschrift', price: 600 },
    { id: 'erechnung', label: 'E-Rechnung (XRechnung / ZUGFeRD)', price: 900 },
  ],
  appLevels: [
    { id: 'proto', label: 'Klickbarer Prototyp', hint: 'Idee testen, 5–8 Screens', price: 490 },
    { id: 'start', label: 'App Start', hint: 'iOS & Android, ohne Server', price: 7900 },
    { id: 'backend', label: 'App mit Backend', hint: 'Konten, Server, Admin', price: 14900 },
  ],
  appExtras: [
    { id: 'push', label: 'Push-Nachrichten', price: 900 },
    { id: 'login', label: 'Nutzerkonten', price: 1200, includedIn: 'backend' },
    { id: 'offline', label: 'Offline-Modus', price: 1200 },
  ],
  kiOptions: [
    { id: 'workshop', label: 'KI-Workshop fürs Team', price: 590 },
    { id: 'check', label: 'KI-Potenzialcheck', price: 890 },
    { id: 'local', label: 'Lokale KI einrichten', price: 1490, note: 'zzgl. Hardware (ca. 1.500–5.000 €)' },
    { id: 'docs', label: 'KI-Assistent mit eigenen Dokumenten', price: 3900 },
  ],
  care: [
    { id: 'none', label: 'Keine Betreuung', price: 0 },
    { id: 'basis', label: 'Website Basis', price: 29, for: ['web'] },
    { id: 'plus', label: 'Website Plus', price: 59, for: ['web'] },
    { id: 'app', label: 'App & Web-App', price: 99, for: ['tool', 'app'] },
    { id: 'ki', label: 'Lokale KI', price: 79, for: ['ki'] },
  ],
  fundingThreshold: 4000,
}

// ===== Branchen-Ideen (Abschnitt „Für Selbstständige & kleine Unternehmen“) =====
export const industries = [
  {
    id: 'coaching',
    label: 'Coaching & Beratung',
    ideas: [
      { icon: 'globe', title: 'Fertige Website mit Profil', text: 'Wer Sie sind, was Sie anbieten, was es kostet: klar auf einer Seite, mit Foto und Kontakt. In drei Tagen online.', option: 'starter' },
      { icon: 'calendar', title: 'Erstgespräch online buchen', text: 'Interessenten wählen selbst einen freien Termin für das Kennenlerngespräch, inklusive Erinnerung per E-Mail.', option: 'booking' },
      { icon: 'brain', title: 'KI für Texte & Nachbereitung', text: 'Entwürfe für Angebote, Newsletter und Protokolle in Minuten. Auf Wunsch lokal, damit vertrauliche Inhalte bei Ihnen bleiben.', option: 'ai' },
    ],
  },
  {
    id: 'praxis',
    label: 'Praxis & Therapie',
    ideas: [
      { icon: 'calendar', title: 'Termine online vergeben', text: 'Patientinnen und Patienten buchen freie Termine selbst. Das Telefon klingelt seltener, während Sie behandeln.', option: 'booking' },
      { icon: 'globe', title: 'Website mit Leistungen & Anfahrt', text: 'Behandlungen, Preise für Selbstzahler, Team und Anfahrt auf einen Blick, auch auf dem Handy gut lesbar.', option: 'site' },
      { icon: 'users', title: 'Barrierefrei für alle', text: 'Große Schrift, gute Kontraste, Bedienung ohne Maus: wichtig für ältere Menschen und alle mit Einschränkungen.', option: 'a11y' },
    ],
  },
  {
    id: 'kreativ',
    label: 'Fotografie & Design',
    ideas: [
      { icon: 'globe', title: 'Portfolio, das wirkt', text: 'Ihre besten Arbeiten groß und schnell geladen, sortiert nach Themen. Nichts überzeugt mehr als echte Projekte.', option: 'starter' },
      { icon: 'users', title: 'Online-Galerie für Kunden', text: 'Kunden sehen ihre Fotos in einem geschützten Bereich, wählen Favoriten aus und laden sie herunter.', option: 'portal' },
      { icon: 'tools', title: 'Paket-Rechner mit Richtpreis', text: 'Hochzeit, Business-Porträt oder Produktfotos: Paket wählen, Richtpreis sehen, Anfrage mit allen Details senden.', option: 'shop' },
    ],
  },
  {
    id: 'beauty',
    label: 'Friseur & Kosmetik',
    ideas: [
      { icon: 'calendar', title: 'Online-Terminbuchung', text: 'Freie Termine rund um die Uhr buchbar, mit Erinnerung, damit niemand den Termin vergisst.', option: 'booking' },
      { icon: 'globe', title: 'Website mit Preisliste', text: 'Leistungen, Preise und Öffnungszeiten klar und schnell, auch auf dem Handy. Fertig in drei Tagen.', option: 'starter' },
      { icon: 'phone', title: 'App mit News & Treuepunkten', text: 'Stammkunden sammeln Punkte und erfahren als Erste von Aktionen.', option: 'siteapp' },
    ],
  },
  {
    id: 'gastgeber',
    label: 'Ferienwohnung & Gastro',
    ideas: [
      { icon: 'globe', title: 'Eigene Website statt nur Portale', text: 'Fotos, Ausstattung, Lage und Preise auf Ihrer eigenen Seite. Direktanfragen sparen Provision.', option: 'starter' },
      { icon: 'calendar', title: 'Belegungskalender & Anfrage', text: 'Gäste sehen freie Zeiträume und schicken direkt eine Anfrage mit Reisedaten.', option: 'booking' },
      { icon: 'spark', title: 'Tageskarte & Neuigkeiten', text: 'Mittagstisch, Saisonkarte oder Veranstaltungen selbst aktualisieren, ohne Technikkenntnisse.', option: 'site' },
    ],
  },
  {
    id: 'handwerk',
    label: 'Handwerk',
    ideas: [
      { icon: 'globe', title: 'Website mit Referenzen', text: 'Ihre schönsten Arbeiten in Szene gesetzt, mit Einzugsgebiet und Telefonnummer zum Antippen.', option: 'site' },
      { icon: 'clipboard', title: 'Digitale Auftragszettel', text: 'Aufträge, Fotos und Unterschrift auf dem Handy statt auf Papier. Abends nichts mehr abtippen.', option: 'jobs' },
      { icon: 'receipt', title: 'E-Rechnung einrichten', text: 'Rechnungen an Firmenkunden als XRechnung oder ZUGFeRD, passend zu Ihrer Software und Ihrem Steuerbüro.', option: 'erechnung' },
    ],
  },
  {
    id: 'laden',
    label: 'Laden & Hofladen',
    ideas: [
      { icon: 'globe', title: 'Öffnungszeiten & Sortiment', text: 'Was es gibt, wann Sie offen haben und wo man parkt: die wichtigsten Infos in einer schnellen Seite.', option: 'starter' },
      { icon: 'phone', title: 'Vorbestellen per App', text: 'Kunden bestellen vor und holen ohne Warten ab, mit Neuigkeiten zu Saisonware aufs Handy.', option: 'siteapp' },
      { icon: 'tools', title: 'Bestellformular statt Online-Shop', text: 'Geschenkkörbe oder Saisonware online zusammenstellen, ohne den Aufwand eines kompletten Shops.', option: 'shop' },
    ],
  },
  {
    id: 'kurse',
    label: 'Kurse & Unterricht',
    ideas: [
      { icon: 'calendar', title: 'Kursplan mit Anmeldung', text: 'Yoga, Nachhilfe oder Musikunterricht: Kurse ansehen und direkt anmelden, mit Teilnehmerliste für Sie.', option: 'booking' },
      { icon: 'globe', title: 'Fertige Website mit Angebot', text: 'Über Sie, Ihre Kurse, Preise und Kontakt auf einer Seite. Schnell online, günstig im Unterhalt.', option: 'starter' },
      { icon: 'users', title: 'Bereich für Teilnehmende', text: 'Unterlagen, Videos und Termine geschützt an einem Ort, statt sie per E-Mail zu verteilen.', option: 'portal' },
    ],
  },
  {
    id: 'sonst',
    label: 'Andere Branche',
    ideas: [
      { icon: 'globe', title: 'Schnell online', text: 'Gefunden werden, Vertrauen aufbauen, Anfragen bekommen: die fertige Website ist der günstigste Start.', option: 'starter' },
      { icon: 'clipboard', title: 'Papier digitalisieren', text: 'Formulare, Aufträge und Zeiterfassung digital statt auf Zetteln, genau passend zu Ihren Abläufen.', option: 'jobs' },
      { icon: 'brain', title: 'KI sinnvoll einsetzen', text: 'Ein Workshop zeigt Ihnen, wo KI wirklich Zeit spart und worauf man achten muss.', option: 'ai' },
    ],
  },
]

// ===== Angebots-Optionen (Hinweis „Passt zu“ bei den Branchen-Ideen; auch im ausgeblendeten Digital-Check) =====
export const offerOptions = {
  starter: { icon: 'globe', title: 'Website Start', text: 'Fertige Website aus einer bewährten Vorlage, mit Ihrer Domain und E-Mail-Adresse. In drei Werktagen online.', price: '299 € + 29 €/Monat' },
  site: { icon: 'globe', title: 'Website Standard', text: 'Bis 6 Seiten, mobil optimiert, mit Google-Unternehmensprofil und Anfrageformular. Für alle, die mehr als eine Seite brauchen.', price: '1.490 €' },
  siteapp: { icon: 'phone', title: 'Website + App im App Store', text: 'Ihre Website zusätzlich als App für iOS und Android: Kunden sehen aktuelle News per Push-Nachricht, vereinbaren Termine oder bestellen vor.', price: 'ab 4.900 €' },
  booking: { icon: 'calendar', title: 'Online-Terminbuchung', text: 'Kunden buchen selbst einen passenden Termin. Wird in Ihre Website eingebunden.', price: '+ 290 €' },
  shop: { icon: 'tools', title: 'Online-Bestellen & Konfigurator', text: 'Vorbestellung, Partyservice oder Konfigurator mit Richtpreis, ohne kompletten Online-Shop.', price: 'ab 1.900 €' },
  jobs: { icon: 'clipboard', title: 'Digitale Auftragszettel & Zeiterfassung', text: 'Aufträge, Fotos, Unterschriften und Arbeitszeiten auf dem Handy, alles sofort im Büro.', price: 'ab 6.900 €' },
  portal: { icon: 'users', title: 'Kundenportal', text: 'Kunden sehen Status, Termine und Dokumente online. Weniger Rückfragen, mehr Vertrauen.', price: 'ab 6.900 €' },
  ai: { icon: 'brain', title: 'KI im Alltag', text: 'Vom Workshop bis zur lokalen KI, bei der Ihre Daten im Haus bleiben.', price: 'ab 590 €' },
  a11y: { icon: 'users', title: 'Barrierefreie Website', text: 'Prüfung und Umsetzung nach WCAG 2.1, damit alle Menschen Ihre Seite nutzen können und Sie rechtlich auf der sicheren Seite sind.', price: 'Check 390 € · Umsetzung ab + 490 €' },
  erechnung: { icon: 'receipt', title: 'E-Rechnung', text: 'E-Rechnungen sicher empfangen und als XRechnung oder ZUGFeRD schreiben, passend zu Ihrer Software und Ihrem Steuerbüro.', price: 'Check 190 € · Einrichtung ab 490 €' },
  proto: { icon: 'compass', title: 'Erst testen: Prototyp', text: 'Ihre Idee als klickbarer Prototyp, bevor Sie viel Geld ausgeben. Wird daraus ein Projekt, wird der Preis voll angerechnet.', price: 'ab 149 €' },
  care: { icon: 'shield', title: 'Betreuung & Sicherheit', text: 'Updates, Backups, Überwachung und kleine Änderungen zum festen Monatspreis.', price: 'ab 29 € / Monat' },
}

// ===== Digital-Check =====
export const digitalCheck = {
  sizes: [
    { id: 'micro', label: '1–9 Beschäftigte' },
    { id: 'small', label: '10–49 Beschäftigte' },
    { id: 'mid', label: '50 und mehr' },
  ],
  questions: [
    { id: 'web', q: 'Haben Sie eine Website, die auch auf dem Handy gut funktioniert?', gap: 'site' },
    { id: 'google', q: 'Findet man Sie bei Google mit Öffnungszeiten, Fotos und Bewertungen?', gap: 'site' },
    { id: 'booking', q: 'Können Kunden online einen Termin anfragen oder buchen?', gap: 'booking', optional: true },
    { id: 'news', q: 'Erfahren Ihre Kunden Neuigkeiten und Aktionen direkt auf dem Handy?', gap: 'siteapp', optional: true },
    { id: 'orders', q: 'Können Kunden online bestellen oder vorbestellen?', gap: 'shop', optional: true },
    { id: 'jobs', q: 'Laufen Aufträge, Fotos und Unterschriften digital statt auf Papier?', gap: 'jobs' },
    { id: 'time', q: 'Werden Arbeitszeiten digital erfasst?', gap: 'jobs' },
    { id: 'erechnung', q: 'Können Sie E-Rechnungen (XRechnung, ZUGFeRD) empfangen und selbst schreiben?', gap: 'erechnung' },
    { id: 'ai', q: 'Nutzt Ihr Betrieb KI, mit klaren Regeln zum Datenschutz?', gap: 'ai' },
    { id: 'care', q: 'Werden Website und Daten regelmäßig gesichert und aktualisiert?', gap: 'care' },
    { id: 'a11y', q: 'Ist Ihre Website barrierefrei, z. B. für Menschen mit Sehbehinderung?', gap: 'a11y' },
  ],
  wishes: [
    { id: 'site', label: 'Eine einfache, gute Website' },
    { id: 'siteapp', label: 'Website + App im App Store (News, Termine, Bestellungen)' },
    { id: 'booking', label: 'Online-Termine' },
    { id: 'shop', label: 'Online-Bestellen / Konfigurator' },
    { id: 'jobs', label: 'Digitale Auftragszettel & Zeiterfassung' },
    { id: 'portal', label: 'Kundenportal' },
    { id: 'ai', label: 'KI im Betrieb' },
    { id: 'erechnung', label: 'E-Rechnung einführen' },
    { id: 'proto', label: 'Erst einmal einen günstigen Prototyp' },
    { id: 'a11y', label: 'Barrierefreie Website' },
    { id: 'unsure', label: 'Weiß ich noch nicht' },
  ],
}

// ===== Barrierefreiheit (BFSG) – Kurzinfo =====
export const bfsgInfo = {
  title: 'Barrierefreiheit: seit Juni 2025 für viele Online-Angebote Pflicht',
  text: 'Seit dem 28. Juni 2025 gilt das Barrierefreiheitsstärkungsgesetz (BFSG). Wer Verbrauchern online etwas anbietet, etwa einen Online-Shop, eine Vorbestellung oder eine Online-Terminbuchung, muss diese Angebote barrierefrei gestalten. Reine Informationsseiten sind meist nicht betroffen, Kleinstunternehmen (unter 10 Beschäftigte und höchstens 2 Mio. € Jahresumsatz) sind bei Dienstleistungen ausgenommen. Eine barrierefreie Seite lohnt sich trotzdem: Sie ist für alle leichter zu bedienen und wird von Google besser verstanden.',
  note: 'Keine Rechtsberatung. Ob Ihr Angebot betroffen ist, hängt vom Einzelfall ab.',
}

// ===== E-Rechnung – Kurzinfo =====
export const eInvoiceInfo = {
  title: 'E-Rechnung: ab 2027 Pflicht für größere, ab 2028 für alle Unternehmen',
  text: 'Empfangen müssen alle Betriebe E-Rechnungen schon seit 2025. Ab dem 1. Januar 2027 müssen Betriebe mit mehr als 800.000 € Vorjahresumsatz Rechnungen an andere Unternehmen als E-Rechnung schreiben (XRechnung oder ZUGFeRD), ab dem 1. Januar 2028 alle. Eine PDF per E-Mail reicht dann nicht mehr. Ich prüfe Ihre Software und richte alles ein, Check ab 190 €.',
  note: 'Keine Steuerberatung.',
}
