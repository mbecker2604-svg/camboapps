// Titel, Beschreibung und strukturierte Daten pro Seite – für Google und geteilte Links.
import { contact, about, faq } from './content.js'
import { articles } from './articles.js'

export const SITE = 'https://camboapps.de'
export const OG_IMAGE = `${SITE}/og-image.png`

const business = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE}/#business`,
  name: contact.company,
  url: `${SITE}/`,
  email: contact.email,
  image: OG_IMAGE,
  logo: `${SITE}/icon-512.png`,
  description: 'Webseiten, Web-Apps, Apps und KI-Beratung für Handwerk und kleine Unternehmen aus Kempten im Allgäu.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: contact.street,
    postalCode: '87437',
    addressLocality: 'Kempten (Allgäu)',
    addressRegion: 'Bayern',
    addressCountry: 'DE',
  },
  areaServed: ['Kempten (Allgäu)', 'Allgäu', 'Bayern'],
  founder: { '@type': 'Person', name: about.title },
  priceRange: '€€',
}

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: about.title,
  jobTitle: 'Professor für Informatik',
  worksFor: { '@type': 'CollegeOrUniversity', name: 'Hochschule Kempten' },
  url: `${SITE}/ueber-mich/`,
  image: `${SITE}/portrait.jpg`,
}

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
}

export const pages = [
  {
    path: '/',
    title: 'Cambo Apps Allgäu – Webseiten, Apps & KI für Handwerk aus Kempten',
    description:
      'Webseiten, Web-Apps, Apps und KI-Beratung für Handwerksbetriebe und kleine Unternehmen im Allgäu. Faire Festpreise, Startangebot für die ersten 5 Kunden.',
    jsonld: [business, faqLd],
    priority: '1.0',
  },
  {
    path: '/preisrechner/',
    title: 'Preisrechner: Was kostet eine Website oder App? – Cambo Apps Allgäu',
    description:
      'In einer Minute zum Richtpreis für Ihre Website, Web-App, App oder KI-Lösung. Unverbindlich und ohne Anmeldung.',
    jsonld: [business],
    priority: '0.8',
  },
  {
    path: '/digital-check/',
    title: 'Digital-Check für Handwerksbetriebe: Wie digital ist Ihr Betrieb? – Cambo Apps Allgäu',
    description:
      'Kostenloser Selbsttest in drei Minuten: Wo steht Ihr Betrieb digital, was brauchen Sie wirklich – Website, App, Online-Termine, KI? Mit Branchenideen und Empfehlungen.',
    jsonld: [business],
    priority: '0.9',
  },
  {
    path: '/beispiele/',
    title: 'Beispiele: Website, Auftrags-App und KI-Assistent für Handwerker – Cambo Apps Allgäu',
    description:
      'Drei Beispielprojekte zum Ausprobieren: Handwerker-Website, digitaler Auftragszettel und lokaler KI-Assistent – so könnte Ihr Projekt aussehen.',
    jsonld: [business],
    priority: '0.8',
  },
  {
    path: '/ueber-mich/',
    title: 'Über mich – Prof. Dr. Matthias Becker – Cambo Apps Allgäu',
    description:
      'Professor für Informatik an der Hochschule Kempten, Forschung zu KI in der Lehre – und nebenbei Ansprechpartner für Webseiten, Apps und KI im Allgäu.',
    jsonld: [person],
    priority: '0.7',
  },
  {
    path: '/wissen/',
    title: 'Wissen: Fachartikel zu KI, Webseiten und Förderung – Cambo Apps Allgäu',
    description: 'Praxiswissen für Handwerk und kleine Unternehmen: KI im Betrieb, lokale KI, Handwerker-Websites, Digitalbonus.Bayern.',
    priority: '0.7',
  },
  ...articles.map((a) => ({
    path: `/wissen/${a.slug}/`,
    title: `${a.title} – Cambo Apps Allgäu`,
    description: a.description,
    type: 'article',
    priority: '0.6',
    jsonld: [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: a.title,
        description: a.description,
        datePublished: a.date,
        dateModified: a.date,
        author: { '@type': 'Person', name: about.title, url: `${SITE}/ueber-mich/` },
        publisher: { '@id': `${SITE}/#business` },
        image: OG_IMAGE,
        mainEntityOfPage: `${SITE}/wissen/${a.slug}/`,
        inLanguage: 'de-DE',
      },
    ],
  })),
  { path: '/impressum/', title: 'Impressum – Cambo Apps Allgäu', description: 'Impressum von Cambo Apps Allgäu, Kempten.', priority: '0.2' },
  {
    path: '/datenschutz/',
    title: 'Datenschutzerklärung – Cambo Apps Allgäu',
    description: 'Datenschutzerklärung von Cambo Apps Allgäu.',
    priority: '0.2',
  },
]

export const notFoundPage = {
  path: '/404/',
  title: 'Seite nicht gefunden – Cambo Apps Allgäu',
  description: 'Diese Seite gibt es nicht.',
  noindex: true,
}

export const findPage = (path) => pages.find((p) => p.path === path) || notFoundPage
