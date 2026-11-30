import { contact, hosting } from '../content.js'
import { href } from '../router.js'

// HINWEIS: Entwurf, keine Rechtsberatung. Vor dem Livegang prüfen
// (z. B. mit einem Generator wie e-recht24 oder einer Anwältin/einem Anwalt).

function LegalPage({ title, children }) {
  return (
    <main className="legal">
      <div className="container legal-inner">
        <a href={href('/')} className="legal-back">← Zur Startseite</a>
        <h1>{title}</h1>
        {children}
      </div>
    </main>
  )
}

export function Impressum() {
  return (
    <LegalPage title="Impressum">
      <h2>Angaben gemäß § 5 DDG</h2>
      <p>
        {contact.name}
        <br />
        {contact.company}
        <br />
        {contact.street}
        <br />
        {contact.city}
      </p>

      <h2>Kontakt</h2>
      <p>
        E-Mail: <a href={`mailto:${contact.email}`}>{contact.email}</a>
        {/* Optional, aber empfohlen: zweiter schneller Kontaktweg, z. B. Telefon */}
      </p>

      {/* Falls vorhanden: Umsatzsteuer-ID nach § 27a UStG ergänzen.
          Bei Kleinunternehmerregelung entfällt die USt-ID-Angabe. */}

      <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
      <p>
        {contact.name}
        <br />
        {contact.street}
        <br />
        {contact.city}
      </p>

      <h2>Verbraucherstreitbeilegung</h2>
      <p>
        Ich bin nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer
        Verbraucherschlichtungsstelle teilzunehmen.
      </p>

      <h2>Haftung für Inhalte und Links</h2>
      <p>
        Die Inhalte dieser Seite wurden mit Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität
        kann jedoch keine Gewähr übernommen werden. Diese Website enthält gegebenenfalls Links zu externen Websites,
        auf deren Inhalte ich keinen Einfluss habe. Für diese Inhalte ist der jeweilige Anbieter verantwortlich.
      </p>
    </LegalPage>
  )
}

export function Datenschutz() {
  return (
    <LegalPage title="Datenschutzerklärung">
      <h2>1. Verantwortlicher</h2>
      <p>
        {contact.name}, {contact.company}
        <br />
        {contact.street}, {contact.city}
        <br />
        E-Mail: <a href={`mailto:${contact.email}`}>{contact.email}</a>
      </p>

      <h2>2. Grundsätzliches</h2>
      <p>
        Diese Website verwendet keine Cookies, keine Analyse- oder Tracking-Werkzeuge und lädt keine Inhalte
        (z. B. Schriftarten oder Karten) von Drittanbietern nach. Ihre Wahl zwischen hellem und dunklem Design wird
        nur lokal in Ihrem Browser gespeichert (Local Storage) und nicht an mich übertragen.
      </p>

      <h2>3. Hosting und Server-Logfiles</h2>
      <p>
        Diese Website wird bei{' '}
        <strong>
          {hosting.name ? `${hosting.name}, ${hosting.address}` : '[Hosting-Anbieter und Anschrift in src/content.js eintragen]'}
        </strong>{' '}
        gehostet. Beim Aufruf der Seite
        verarbeitet der Hoster technisch notwendige Daten (z. B. IP-Adresse, Datum und Uhrzeit, aufgerufene Seite,
        Browsertyp) in Server-Logfiles. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; das berechtigte Interesse
        liegt im sicheren und stabilen Betrieb der Website. Mit dem Hoster besteht ein Vertrag zur
        Auftragsverarbeitung nach Art. 28 DSGVO.
      </p>

      <h2>4. Kontaktformular und E-Mail</h2>
      <p>
        Wenn Sie das Kontaktformular nutzen oder mir eine E-Mail schreiben, verarbeite ich Ihre Angaben (Name, ggf.
        Betrieb und Telefonnummer, E-Mail-Adresse, Inhalt der Nachricht), um Ihre Anfrage zu beantworten. Die Angaben
        aus dem Formular werden vom Webserver nicht gespeichert, sondern ausschließlich per E-Mail an mich
        weitergeleitet. Der Preisrechner läuft vollständig in Ihrem Browser; Ihre Auswahl wird nur übertragen, wenn Sie
        sie selbst als Anfrage absenden. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, soweit es um
        einen Vertrag oder vorvertragliche Maßnahmen geht, ansonsten Art. 6 Abs. 1 lit. f DSGVO. Die Daten werden
        gelöscht, sobald sie nicht mehr erforderlich sind und keine gesetzlichen Aufbewahrungspflichten bestehen.
      </p>

      <h2>5. Ihre Rechte</h2>
      <p>
        Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung
        der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) sowie Widerspruch gegen Verarbeitungen auf
        Grundlage von Art. 6 Abs. 1 lit. f DSGVO (Art. 21). Zudem können Sie sich bei einer
        Datenschutz-Aufsichtsbehörde beschweren, z. B. beim Bayerischen Landesamt für Datenschutzaufsicht (BayLDA),
        Promenade 18, 91522 Ansbach.
      </p>

      <p className="legal-date">Stand: November 2026</p>
    </LegalPage>
  )
}
