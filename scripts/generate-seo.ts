// Genera in public/ sitemap.xml, robots.txt, llms.txt e llms-full.txt dai dati del sito.
// Uso: npm run seo  (richiede Node 22.18+ per eseguire TypeScript; rilanciarlo dopo aver cambiato menu o contatti)
import { writeFileSync } from 'node:fs'
import { siteInfo } from '../src/data/siteInfo.ts'
import { menu, coperto } from '../src/data/menu.ts'
import { gruppiMenus } from '../src/data/gruppi.ts'
import { festeMenus } from '../src/data/feste.ts'
import { faqs } from '../src/data/faq.ts'

const base = siteInfo.siteUrl
const today = new Date().toISOString().slice(0, 10)
const out = (file: string, text: string) => writeFileSync(new URL(`../public/${file}`, import.meta.url), text)

out(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${base}/</loc><lastmod>${today}</lastmod><priority>1.0</priority></url>
  <url><loc>${base}/menu</loc><lastmod>${today}</lastmod><priority>0.9</priority></url>
</urlset>
`,
)

out('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`)

const address = `${siteInfo.address}, ${siteInfo.cap} ${siteInfo.city} (${siteInfo.province})`
const facts = `- Indirizzo: ${address}. Parcheggio pubblico adiacente, veranda coperta.
- Telefono: ${siteInfo.phone}
- Orari: tutti i giorni, pranzo 12:00–14:30, cena 19:00–23:30
- Prenotazione online: ${siteInfo.onlineBookingUrl}
- Facebook: ${siteInfo.social.facebook}`

out(
  'llms.txt',
  `# ${siteInfo.name} — Ristorante e Pizzeria a ${siteInfo.city}

> Ristorante e pizzeria a ${siteInfo.city} (${siteInfo.province}, Bologna): pesce secondo il mercato, carne alla griglia, primi della tradizione e pizza (47 pizze in carta). Menu fissi per gruppi e menù delle feste.

${facts}

## Pagine

- [Home](${base}/): il locale, le specialità, la cantina, le recensioni, le domande frequenti e i contatti
- [Menu con i prezzi](${base}/menu): carta completa, menu per gruppi e menù delle feste
- [Menu completo in testo](${base}/llms-full.txt): tutti i piatti e i prezzi in formato leggibile

## Domande frequenti

${faqs.map((f) => `- **${f.q}** ${f.a}`).join('\n')}
`,
)

const menuText = menu
  .map((cat) => {
    const groups = cat.groups
      .map((g) => {
        const head = g.label ? `\n### ${g.label}\n` : ''
        const items = g.items.map((i) => `- ${i.name}${i.description ? ` — ${i.description}` : ''}${i.price ? `: ${i.price}` : ''}`).join('\n')
        return `${head}${g.note ? `_${g.note}_\n` : ''}${items}`
      })
      .join('\n')
    return `## ${cat.title}\n${cat.blurb ? `${cat.blurb}\n` : ''}${groups}${cat.note ? `\n\n_${cat.note}_` : ''}`
  })
  .join('\n\n')

const gruppiText = gruppiMenus
  .map((g) => `### ${g.title} — ${g.price}\n${g.courses.map((c) => `- ${c.label}: ${c.items.join('; ')}`).join('\n')}`)
  .join('\n\n')

const festeText = festeMenus
  .map((f) => `### ${f.title} (${f.date}) — ${f.price}\n${f.courses.map((c) => `- ${c.label}: ${c.items.join('; ')}`).join('\n')}${f.note ? `\n_${f.note}_` : ''}`)
  .join('\n\n')

out(
  'llms-full.txt',
  `# ${siteInfo.name} — Menu completo con i prezzi

${facts}

Prezzi in euro, come da carta del locale. Coperto: ${coperto}.

${menuText}

## Menu per gruppi

${gruppiText}

## Menù delle feste

${festeText}
`,
)

console.log('Generati: sitemap.xml, robots.txt, llms.txt, llms-full.txt')
