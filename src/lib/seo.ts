import { siteInfo } from '../data/siteInfo'
import { menu } from '../data/menu'
import { faqs } from '../data/faq'

const base = siteInfo.siteUrl
export const restaurantId = `${base}/#restaurant`

export function absUrl(path: string) {
  return `${base}${path}`
}

/** '€8,50' → '8.50'; prezzi non numerici (es. 's.q.') → undefined */
export function priceValue(price?: string) {
  const m = price?.match(/(\d+(?:,\d{1,2})?)/)
  return m ? Number(m[1].replace(',', '.')).toFixed(2) : undefined
}

export const restaurantJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  '@id': restaurantId,
  name: siteInfo.name,
  description:
    'Ristorante e pizzeria a Castel Maggiore (BO): pesce secondo il mercato, carne alla griglia, primi della tradizione e pizza.',
  url: `${base}/`,
  image: [absUrl('/og-image.jpg'), absUrl('/logo.png')],
  logo: absUrl('/logo.png'),
  telephone: siteInfo.phone,
  priceRange: '€€',
  servesCuisine: ['Italiana', 'Pesce', 'Pizza', 'Napoletana', 'Carne alla griglia'],
  acceptsReservations: true,
  hasMenu: absUrl('/menu'),
  address: {
    '@type': 'PostalAddress',
    streetAddress: siteInfo.address,
    postalCode: siteInfo.cap,
    addressLocality: siteInfo.city,
    addressRegion: siteInfo.province,
    addressCountry: 'IT',
  },
  hasMap: siteInfo.mapsDirections,
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '12:00', closes: '14:30' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '19:00', closes: '23:30' },
  ],
  potentialAction: siteInfo.onlineBookingUrl
    ? { '@type': 'ReserveAction', target: siteInfo.onlineBookingUrl, result: { '@type': 'FoodEstablishmentReservation', name: 'Prenota un tavolo' } }
    : undefined,
  sameAs: [siteInfo.social.facebook, siteInfo.social.instagram].filter(Boolean),
}

export const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
}

export const menuJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Menu',
  '@id': `${absUrl('/menu')}#menu`,
  name: `Menu di ${siteInfo.name}`,
  url: absUrl('/menu'),
  inLanguage: 'it',
  isPartOf: { '@id': restaurantId },
  hasMenuSection: menu.map((cat) => ({
    '@type': 'MenuSection',
    name: cat.title,
    description: cat.blurb,
    hasMenuItem: cat.groups.flatMap((g) =>
      g.items.map((item) => {
        const value = priceValue(item.price)
        return {
          '@type': 'MenuItem',
          name: item.name,
          description: item.description,
          offers: value ? { '@type': 'Offer', price: value, priceCurrency: 'EUR' } : undefined,
        }
      }),
    ),
  })),
}
