// Menù delle feste 2026, trascritti dai fogli scritti a mano dal titolare (dicembre 2026).
// TODO(cliente): aggiornare piatti e prezzi a ogni nuova stagione delle feste.

export interface FestaCourse {
  label: string
  items: string[]
}

export interface FestaMenu {
  /** carne o pesce */
  kind: 'carne' | 'pesce'
  price: string
  courses: FestaCourse[]
  /** lotteria con estrazione di un buono sconto */
  lottery?: boolean
}

export interface FestaDay {
  id: 'vigilia' | 'natale' | 'capodanno'
  title: string
  short: string
  date: string
  menus: FestaMenu[]
}

const perFinire = (spumante: boolean, caffeLimoncello: boolean): FestaCourse => ({
  label: 'Per finire',
  items: [
    spumante ? 'Panettone e spumante' : 'Panettone',
    'Sorbetto',
    ...(caffeLimoncello ? ['Caffè e limoncello'] : ['Caffè', 'Limoncello']),
    'Frutta secca e mandarini',
  ],
})

export const festeYear = 2026

export const lotteryText =
  'Partecipa all’estrazione e prova a vincere un buono sconto per il tuo prossimo pranzo o cena nella nostra pizzeria.'

export const festeDays: FestaDay[] = [
  {
    id: 'vigilia',
    title: 'Vigilia di Natale',
    short: 'Vigilia',
    date: '24 dicembre',
    menus: [
      {
        kind: 'carne',
        price: '€50',
        courses: [
          { label: 'Antipasti', items: ['Affettato misto e Parmigiano'] },
          { label: 'Primi', items: ['Tortelloni speck e porcini', 'Garganelli al ragù'] },
          { label: 'Secondi', items: ['Nodino di vitello alla griglia', 'Scaloppine al limone'] },
          { label: 'Contorni', items: ['Patate al forno', 'Verdure alla griglia'] },
          perFinire(true, false),
        ],
      },
      {
        kind: 'pesce',
        price: '€50',
        courses: [
          { label: 'Antipasti', items: ['Antipasto di mare'] },
          { label: 'Primi', items: ['Strozzapreti gamberi e zucchine', 'Paccheri ai frutti di mare'] },
          { label: 'Secondi', items: ['Gamberoni e pesce spada alla griglia', 'Frittura mista di pesce'] },
          { label: 'Contorni', items: ['Pomodori gratinati', 'Patate al forno sabbiose'] },
          perFinire(true, false),
        ],
      },
    ],
  },
  {
    id: 'natale',
    title: 'Pranzo di Natale',
    short: 'Natale',
    date: '25 dicembre',
    menus: [
      {
        kind: 'carne',
        price: '€50',
        courses: [
          { label: 'Antipasti', items: ['Mortadella IGP e Parmigiano con glassa balsamica e crescentine'] },
          { label: 'Primi', items: ['Tortellini in brodo di cappone', 'Lasagne bolognesi'] },
          { label: 'Secondi', items: ['Scaloppine ai porcini', 'Tagliata di manzo con rucola, pomodorini e glassa di aceto balsamico'] },
          { label: 'Contorni', items: ['Patate al forno o fritte', 'Verdure grigliate'] },
          perFinire(false, false),
        ],
      },
    ],
  },
  {
    id: 'capodanno',
    title: 'Cenone di Capodanno',
    short: 'Capodanno',
    date: '31 dicembre',
    menus: [
      {
        kind: 'carne',
        price: '€60',
        lottery: true,
        courses: [
          { label: 'Antipasti', items: ['Mortadella IGP Bologna con scaglie di Parmigiano, aceto balsamico e olive taggiasche'] },
          { label: 'Bis di primi', items: ['Pappardelle speck e porcini', 'Balanzoni noci e gorgonzola o al pasticcio bolognese'] },
          { label: 'Secondi', items: ['Tagliata di manzo al rosmarino con rucola e grana a scaglie', 'Cotoletta Vecchia Bologna delle Rose'] },
          { label: 'Contorni', items: ['Patate sabbiose al forno'] },
          perFinire(true, true),
        ],
      },
      {
        kind: 'pesce',
        price: '€70',
        lottery: true,
        courses: [
          { label: 'Antipasti', items: ['Antipasto di mare', 'Moscardini alla luciana'] },
          { label: 'Primi', items: ['Rigatoni gamberoni e cozze', 'Gnocchi terra e mare', 'Tagliolini al nero di seppia'] },
          { label: 'Secondi', items: ['Frittura mista di pesce', 'Grigliata di crostacei (gamberoni, scampi e salmone)'] },
          { label: 'Contorni', items: ['Patate al forno', 'Verdure grigliate gratinate'] },
          perFinire(true, true),
        ],
      },
    ],
  },
]
