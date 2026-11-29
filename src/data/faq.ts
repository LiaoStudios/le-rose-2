// Domande frequenti: solo fatti già presenti nel sito (siteInfo, menu, gruppi).
// Alimentano la sezione FAQ visibile, i dati strutturati FAQPage e llms.txt.
import { siteInfo } from './siteInfo.ts'
import { gruppiMenus } from './gruppi.ts'

export interface Faq {
  q: string
  a: string
}

const gruppiPrice = [...new Set(gruppiMenus.map((g) => g.price))].join(' / ')

export const faqs: Faq[] = [
  {
    q: 'Quali sono gli orari di Le Rose 2?',
    a: 'Siamo aperti tutti i giorni: a pranzo dalle 12:00 alle 14:30 e a cena dalle 19:00 alle 23:30.',
  },
  {
    q: 'Come si prenota un tavolo?',
    a: `Puoi prenotare online dal sito, scegliendo giorno, orario e numero di persone, oppure chiamare lo ${siteInfo.phone}.`,
  },
  {
    q: 'Dove si trova il ristorante e c’è parcheggio?',
    a: `Siamo in ${siteInfo.address}, ${siteInfo.cap} ${siteInfo.city} (${siteInfo.province}). Accanto al locale c’è un parcheggio pubblico e abbiamo una veranda coperta.`,
  },
  {
    q: 'Che cosa si mangia da Le Rose 2?',
    a: 'Pesce, carne alla griglia, primi della tradizione e pizza: in carta ci sono 47 pizze, oltre ad antipasti, insalatone e dolci. Il pesce varia ogni giorno secondo il mercato.',
  },
  {
    q: 'Organizzate pranzi e cene per gruppi o aziende?',
    a: `Sì, abbiamo menu fissi per gruppi, di carne o di pesce, a ${gruppiPrice} con bevande incluse. Il dettaglio è nella pagina del menu.`,
  },
]
