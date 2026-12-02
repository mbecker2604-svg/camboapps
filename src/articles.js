// Fachartikel unter /wissen/<slug>/
// Neuer Artikel: Eintrag hinzufügen – Seite, Sitemap und Google-Daten entstehen beim Build automatisch.
// Blöcke: { h2 }, { p }, { ul: [...] }, { tip }

export const articles = [
  {
    slug: 'barrierefreiheit-bfsg',
    title: 'Barrierefreie Website: Was das BFSG für kleine Unternehmen bedeutet',
    description:
      'Seit Juni 2025 gilt das Barrierefreiheitsstärkungsgesetz. Wer betroffen ist, welche Ausnahmen es gibt und was eine barrierefreie Website ausmacht.',
    date: '2026-11-30',
    readingTime: 5,
    tag: 'Webseiten',
    blocks: [
      {
        p: 'Am 28. Juni 2025 ist das Barrierefreiheitsstärkungsgesetz (BFSG) in Kraft getreten. Es setzt eine EU-Richtlinie um und verpflichtet erstmals auch private Unternehmen, bestimmte digitale Angebote barrierefrei zu gestalten. Viele Betriebe fragen sich: Gilt das auch für meine Website? Ein Überblick (Stand: November 2026).',
      },
      { h2: 'Wer ist betroffen?' },
      {
        p: 'Das Gesetz gilt nicht pauschal für jede Website. Entscheidend sind sogenannte Dienstleistungen im elektronischen Geschäftsverkehr mit Verbrauchern. Darunter fallen vor allem:',
      },
      {
        ul: [
          'Online-Shops, in denen Privatkunden etwas kaufen können',
          'Online-Bestellungen und Vorbestellungen',
          'Online-Terminbuchungen, über die ein Vertrag angebahnt wird. Nach Einschätzung des Handwerksverbands ZDH spricht einiges dafür, dass auch eine reine Terminbuchung mit Zahlung vor Ort darunter fällt',
          'Apps mit solchen Funktionen',
        ],
      },
      {
        p: 'Reine „digitale Visitenkarten“, die den Betrieb vorstellen, Referenzen zeigen und eine Kontaktmöglichkeit bieten, sind in der Regel nicht betroffen. Angebote, die sich ausschließlich an Unternehmen richten (B2B), ebenfalls nicht.',
      },
      { h2: 'Ausnahme für Kleinstunternehmen' },
      {
        p: 'Kleinstunternehmen, die Dienstleistungen anbieten, sind vom BFSG ausgenommen. Als Kleinstunternehmen gilt, wer weniger als 10 Personen beschäftigt und höchstens 2 Mio. Euro Jahresumsatz oder Bilanzsumme hat. Viele Selbstständige und kleine Unternehmen fallen darunter. Wer wächst oder ohnehin neu baut, sollte Barrierefreiheit aber gleich mitdenken.',
      },
      { h2: 'Was macht eine Website barrierefrei?' },
      {
        p: 'Maßstab sind die internationalen Richtlinien WCAG 2.1. Vereinfacht gesagt muss eine Seite wahrnehmbar, bedienbar, verständlich und robust sein. In der Praxis heißt das zum Beispiel:',
      },
      {
        ul: [
          'ausreichende Kontraste und gut lesbare, vergrößerbare Schrift',
          'Bilder mit Beschreibungen (Alternativtexte) für Screenreader',
          'alles auch ohne Maus bedienbar, per Tastatur',
          'klare Überschriften, verständliche Sprache und eindeutig beschriftete Formulare',
          'eine Erklärung zur Barrierefreiheit auf der Website',
        ],
      },
      { h2: 'Warum es sich auch ohne Pflicht lohnt' },
      {
        p: 'Barrierefreiheit hilft nicht nur Menschen mit Behinderung. Auch ältere Kunden, Menschen mit kleinem Handy-Display oder bei Sonnenlicht profitieren von klaren Kontrasten und einfacher Bedienung. Und Suchmaschinen verstehen gut strukturierte Seiten besser.',
      },
      {
        tip: 'Bei Cambo Apps gibt es einen Barrierefreiheits-Check für 390 € mit klarer Maßnahmenliste. Neue Websites können direkt barrierefrei umgesetzt werden (ab + 490 €). Keine Rechtsberatung: Ob Ihr Angebot unter das BFSG fällt, hängt vom Einzelfall ab.',
      },
    ],
  },
  {
    slug: 'ki-fuer-kleine-unternehmen',
    title: 'KI für Selbstständige und kleine Unternehmen: Was heute schon sinnvoll ist',
    description:
      'Wo künstliche Intelligenz Selbstständigen und kleinen Teams heute wirklich Arbeit abnimmt, wo die Grenzen liegen und wie man klein und sicher anfängt.',
    date: '2026-11-30',
    readingTime: 5,
    tag: 'KI',
    blocks: [
      {
        p: 'Künstliche Intelligenz ist in aller Munde. Für viele Selbstständige und kleine Unternehmen bleibt die Frage aber offen: Was bringt mir das konkret, zwischen Kundenterminen, Büro und Telefon? Die ehrliche Antwort: Nicht alles, was möglich ist, lohnt sich. Aber einiges spart schon heute spürbar Zeit.',
      },
      { h2: 'Wo KI heute wirklich hilft' },
      {
        ul: [
          'Texte im Büro: Angebotstexte, Antworten auf Kundenanfragen, Newsletter oder Beiträge für Website und Social Media. Die KI liefert einen Entwurf, Sie prüfen und passen an.',
          'Wissen schnell finden: Was steht in meinen Unterlagen zu diesem Kunden? Was stand noch mal in der Preisliste des Lieferanten? Ein KI-Assistent, der Ihre eigenen Dokumente kennt, beantwortet solche Fragen in Sekunden.',
          'Protokolle und Berichte: Aus Stichpunkten oder einer Sprachnotiz nach dem Termin wird ein sauberes Gesprächs- oder Abnahmeprotokoll.',
          'Zusammenfassen: Lange E-Mails, Ausschreibungen oder Verträge in kurzen Punkten. Ideal, um schnell zu entscheiden, ob sich ein Auftrag lohnt.',
        ],
      },
      { h2: 'Wo Vorsicht geboten ist' },
      {
        p: 'Sprachmodelle klingen immer überzeugend, auch wenn sie falsch liegen. Für Preise, Mengen, Fachfragen oder rechtliche Themen gilt deshalb: Die KI darf einen Entwurf machen, die Verantwortung bleibt beim Menschen. Zahlen sollten immer aus Ihrer Kalkulation kommen, nie aus der KI.',
      },
      {
        p: 'Der zweite Punkt ist der Datenschutz. Wer Kundendaten, Adressen oder Angebote in einen kostenlosen Online-Chatbot kopiert, gibt diese Daten an einen Dienst weiter, oft außerhalb der EU. Das ist für viele Unternehmen ein No-Go.',
      },
      { h2: 'Klein anfangen: drei Schritte' },
      {
        ul: [
          'Einen konkreten Ablauf wählen, der regelmäßig Zeit frisst, zum Beispiel das Beantworten von Anfragen oder das Schreiben von Angebotstexten.',
          'Ein Werkzeug wählen, das zu Ihren Daten passt: für unkritische Texte ein Cloud-Dienst mit Geschäftsvertrag, für Kunden- und Firmendaten eine lokale KI im eigenen Haus.',
          'Mit echten Beispielen üben: Eine kurze Schulung mit Fällen aus Ihrem Alltag nimmt die Scheu und zeigt die Grenzen, allein oder mit dem Team.',
        ],
      },
      {
        tip: 'Tipp: KI-Projekte kleiner Unternehmen in Bayern können über den Digitalbonus.Bayern gefördert werden. Ob Ihr Vorhaben passt, lässt sich im Erstgespräch schnell einschätzen.',
      },
    ],
  },
  {
    slug: 'lokale-ki',
    title: 'Lokale KI: Wie sie funktioniert und was sie kostet',
    description:
      'Eine KI, bei der die Daten im eigenen Haus bleiben: Was eine lokale KI ist, welche Hardware man braucht, was sie kostet und für wen sie sich lohnt.',
    date: '2026-11-30',
    readingTime: 6,
    tag: 'KI',
    blocks: [
      {
        p: 'Bei ChatGPT und ähnlichen Diensten laufen alle Eingaben über die Server des Anbieters. Bei einer lokalen KI ist das anders: Das Sprachmodell läuft auf einem Rechner in Ihrem Betrieb. Ihre Daten verlassen das Haus nicht.',
      },
      { h2: 'Wie funktioniert das?' },
      {
        p: 'Es gibt inzwischen leistungsfähige, frei verfügbare Sprachmodelle, die man ohne Cloud betreiben kann. Ein Rechner mit passender Grafikkarte oder ein aktueller Mac mit viel Arbeitsspeicher führt das Modell aus. Über eine Chat-Oberfläche im Browser greifen Ihre Mitarbeitenden darauf zu, so wie bei bekannten Online-Diensten, nur eben im eigenen Netzwerk.',
      },
      {
        p: 'Spannend wird es, wenn die KI Ihre eigenen Unterlagen kennt: Preislisten, Montageanleitungen, Vorlagen, Qualitätshandbuch. Dann beantwortet sie Fragen direkt aus diesen Dokumenten und nennt die Quelle, damit man nachprüfen kann.',
      },
      { h2: 'Was braucht man?' },
      {
        ul: [
          'Hardware: einen leistungsstarken PC oder Mac. Je nach Modellgröße und Anzahl der Nutzer liegen die Kosten grob zwischen 1.500 und 5.000 Euro.',
          'Software: frei verfügbare Werkzeuge für Modell und Chat-Oberfläche, es fallen keine Lizenzgebühren pro Nutzer an.',
          'Einrichtung und Pflege: Installation, Anbindung Ihrer Dokumente, Zugriffsrechte und regelmäßige Updates.',
        ],
      },
      { h2: 'Für wen lohnt sich das?' },
      {
        p: 'Lokale KI lohnt sich vor allem dann, wenn sensible Daten im Spiel sind, mehrere Personen die KI täglich nutzen sollen oder laufende Abo-Kosten pro Nutzer vermieden werden sollen. Für gelegentliche, unkritische Texte reicht oft ein Cloud-Dienst mit ordentlichem Geschäftsvertrag.',
      },
      {
        p: 'Ehrlich gesagt: Die größten Online-Modelle sind lokalen Modellen bei sehr komplexen Aufgaben noch voraus. Für typische Büroaufgaben wie Texte, Zusammenfassungen und Fragen zu eigenen Dokumenten sind lokale Modelle aber inzwischen sehr gut geeignet.',
      },
      {
        tip: 'Bei Cambo Apps beginnt die Einrichtung einer lokalen KI ab 1.490 € zzgl. Hardware, inklusive Beratung zur passenden Hardware und Einweisung fürs Team.',
      },
    ],
  },
  {
    slug: 'website-checkliste',
    title: 'Was die Website eines kleinen Unternehmens heute können muss: die Checkliste',
    description:
      'Gefunden werden, Vertrauen aufbauen, Anfragen bekommen: zehn Punkte, die jede Website von Selbstständigen und kleinen Unternehmen erfüllen sollte.',
    date: '2026-11-30',
    readingTime: 4,
    tag: 'Webseiten',
    blocks: [
      {
        p: 'Die meisten Kunden suchen heute zuerst im Internet, ob nach Coachin, Physiotherapeut oder Handwerker, und meistens auf dem Handy. Eine gute Website muss deshalb nicht groß oder teuer sein. Sie muss aber ein paar Dinge zuverlässig können.',
      },
      { h2: 'Die zehn wichtigsten Punkte' },
      {
        ul: [
          'Auf dem Handy perfekt lesbar: große Schrift, klare Knöpfe, schnelle Ladezeit.',
          'Sofort erkennbar, was Sie machen und wo: „Physiotherapie in Kempten“ gehört in die erste Zeile, nicht nur ins Logo.',
          'Telefonnummer mit einem Tipp anrufbar, dazu E-Mail oder Kontaktformular.',
          'Leistungen und Preise in einfachen Worten, gern mit Fotos echter Arbeiten.',
          'Referenzen und Bewertungen: nichts schafft mehr Vertrauen als zufriedene Kunden aus der Region.',
          'Einzugsgebiet nennen: Welche Orte bedienen Sie? Das hilft auch bei Google.',
          'Google-Unternehmensprofil mit Öffnungszeiten, Fotos und Link zur Website.',
          'Ein Foto von Ihnen: Gerade bei Selbstständigen entscheiden Kunden auch nach Sympathie.',
          'Vollständiges Impressum und Datenschutzerklärung, ohne unnötige Cookies und Tracker.',
          'Jemand, der sich kümmert: Updates, Backups und kleine Änderungen, damit die Seite aktuell bleibt.',
        ],
      },
      { h2: 'Was Sie sich sparen können' },
      {
        p: 'Aufwändige Animationen, Bildergalerien mit hunderten Fotos oder ein Blog, der nach drei Beiträgen einschläft, bringen meist wenig. Wichtiger ist eine klare, schnelle Seite, die regelmäßig gepflegt wird.',
      },
      {
        tip: 'Mit dem Preisrechner auf dieser Seite sehen Sie in einer Minute, was eine passende Website ungefähr kostet. Wer schnell und günstig starten will: Das Paket „Website Start“ gibt es ab 299 €, fertig in drei Werktagen.',
      },
    ],
  },
  {
    slug: 'digitalbonus-bayern',
    title: 'Digitalbonus.Bayern: So nutzen kleine Unternehmen die Förderung',
    description:
      'Bis zu 50 % Zuschuss für Digitalisierungsprojekte: Wer den Digitalbonus.Bayern bekommt, was gefördert wird und worauf man beim Antrag achten muss.',
    date: '2026-11-30',
    readingTime: 4,
    tag: 'Förderung',
    blocks: [
      {
        p: 'Mit dem Digitalbonus unterstützt der Freistaat Bayern kleine Unternehmen dabei, ihre Abläufe, Produkte und Dienstleistungen zu digitalisieren oder ihre IT-Sicherheit zu verbessern. Das Programm läuft bis zum 31.12.2027. Hier die wichtigsten Punkte im Überblick (Stand: November 2026).',
      },
      { h2: 'Wer kann die Förderung bekommen?' },
      {
        p: 'Antragsberechtigt sind kleine Unternehmen der gewerblichen Wirtschaft mit weniger als 50 Mitarbeitenden und höchstens 10 Mio. Euro Jahresumsatz oder Bilanzsumme, mit einer Betriebsstätte in Bayern. Das schließt viele kleine Unternehmen ein. Freie Berufe sind dagegen ausgeschlossen.',
      },
      { h2: 'Wie viel gibt es?' },
      {
        ul: [
          'Digitalbonus Standard: Zuschuss bis zu 7.500 Euro, höchstens 50 % der förderfähigen Ausgaben.',
          'Digitalbonus Plus: bis zu 30.000 Euro für Projekte mit besonderem Innovationsgehalt. KI-Projekte kommen dafür häufig in Frage.',
          'Projekte mit förderfähigen Ausgaben unter 4.000 Euro werden nicht gefördert.',
        ],
      },
      { h2: 'Was wird gefördert und was nicht?' },
      {
        p: 'Gefördert wird zum Beispiel Software, die betriebliche Abläufe digitalisiert, etwa digitale Auftragsabwicklung, Zeiterfassung oder ein KI-Assistent. Standard-Webseiten ohne tiefe Einbindung in die Abläufe, Standard-Webshops sowie reines Online-Marketing sind dagegen ausgeschlossen.',
      },
      { h2: 'Worauf man achten muss' },
      {
        ul: [
          'Der Antrag muss vor der Auftragsvergabe gestellt werden.',
          'Der Antrag läuft online, dafür braucht der Betrieb ein ELSTER-Unternehmenskonto.',
          'Es gibt monatliche Kontingente. Ist das Kontingent ausgeschöpft, geht es im Folgemonat weiter.',
          'Ob ein Vorhaben förderfähig ist, entscheidet die zuständige Bezirksregierung.',
        ],
      },
      {
        tip: 'Gern helfe ich bei der Einschätzung, ob Ihr Projekt passt, und erstelle ein Angebot, das Sie dem Antrag beilegen können. Alle Angaben ohne Gewähr, maßgeblich sind die Informationen auf digitalbonus.bayern.',
      },
    ],
  },
]
