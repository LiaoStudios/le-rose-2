// Unica fonte per contatti / orari / social.
// Dati reali di "Le Rose 2" (Ristorante Pizzeria, Castel Maggiore — BO),
// verificati da scheda Google, volantini del locale (051/712502) e Facebook.
export const siteInfo = {
  name: 'Le Rose 2',
  tagline: 'Ristorante & Pizzeria',
  // Indirizzo pubblico del sito: usato per canonical, Open Graph, sitemap e dati strutturati.
  siteUrl: 'https://le-rose-2.netlify.app',

  // Dati legali per footer e informativa privacy: da farsi confermare dal cliente.
  legalName: '[[DA COMPLETARE: ragione sociale del Titolare]]',
  vatNumber: '[[DA COMPLETARE: Partita IVA]]',
  privacyEmail: '[[DA COMPLETARE: email per richieste privacy]]',

  phone: '+39 051 712502',
  phoneHref: 'tel:+39051712502',
  email: '',
  address: 'Via della Costituzione, 1',
  city: 'Castel Maggiore',
  province: 'BO',
  cap: '40013',
  country: 'Italia',

  mapsEmbed:
    'https://www.google.com/maps?q=Le+Rose+2+Via+della+Costituzione+1+Castel+Maggiore&output=embed',
  mapsDirections:
    'https://www.google.com/maps/dir/?api=1&destination=Le+Rose+2+Via+della+Costituzione+1+Castel+Maggiore+BO',

  // Orari: tutti i giorni 12:00–14:30 e 19:00–23:30 (Sluurpy/Google).
  // TODO(cliente): confermare eventuale giorno di chiusura.
  hours: [
    { days: 'Lunedì', value: '12:00 – 14:30 · 19:00 – 23:30' },
    { days: 'Martedì', value: '12:00 – 14:30 · 19:00 – 23:30' },
    { days: 'Mercoledì', value: '12:00 – 14:30 · 19:00 – 23:30' },
    { days: 'Giovedì', value: '12:00 – 14:30 · 19:00 – 23:30' },
    { days: 'Venerdì', value: '12:00 – 14:30 · 19:00 – 23:30' },
    { days: 'Sabato', value: '12:00 – 14:30 · 19:00 – 23:30' },
    { days: 'Domenica', value: '12:00 – 14:30 · 19:00 – 23:30' },
  ],

  // Prenotazione online: Accomodati (accomodati.app, senza commissioni).
  // La pagina pubblica e il modulo incorporabile si gestiscono da accomodati.app/gestione
  // (Il tuo sito > Widget). Se onlineBookingUrl è vuoto il sito usa solo il telefono.
  onlineBookingUrl: 'https://accomodati.app/milano/pizzeria-rose-due',
  bookingWidgetUrl: 'https://accomodati.app/widget/milano/pizzeria-rose-due?modo=prenota&fonte=sito',

  social: {
    instagram: '',
    facebook: 'https://www.facebook.com/p/Le-Rose-Due-Officialpage-100067163235512/',
    google:
      'https://www.google.com/search?q=Ristorante+Pizzeria+Le+Rose+2+Castel+Maggiore+Recensioni',
  },
} as const

/** True se è configurata la prenotazione online (altrimenti i pulsanti chiamano il locale). */
export const hasOnlineBooking = Boolean(siteInfo.onlineBookingUrl)
