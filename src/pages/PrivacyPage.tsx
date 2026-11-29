import type { ReactNode } from 'react'
import { Helmet } from 'react-helmet-async'
import { siteInfo } from '../data/siteInfo'

const updated = '18 novembre 2026'

function Section({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28">
      <h2 className="mb-3 mt-10 font-serif text-2xl text-ink md:text-3xl">{title}</h2>
      <div className="space-y-3 leading-relaxed text-ink/80">{children}</div>
    </section>
  )
}

const ext = 'font-semibold text-red underline underline-offset-2 hover:text-red-deep'

export function PrivacyPage() {
  return (
    <>
      <Helmet>
        <title>Privacy e cookie | Le Rose 2 — Ristorante e Pizzeria</title>
        <meta name="description" content="Informativa privacy e cookie del sito di Le Rose 2, ristorante e pizzeria a Castel Maggiore (BO)." />
        <meta name="robots" content="noindex, follow" />
        <link rel="canonical" href={`${siteInfo.siteUrl}/privacy`} />
      </Helmet>

      <header className="bg-ink texture-wood px-4 pb-10 pt-28 text-center text-cream md:pb-14 md:pt-36">
        <span className="font-retro text-sm uppercase tracking-[0.3em] text-gold">Informativa</span>
        <h1 className="mt-2 font-serif text-4xl md:text-6xl">Privacy e cookie</h1>
        <p className="mt-3 text-sm font-light text-cream/70">Ultimo aggiornamento: {updated}</p>
      </header>
      <div className="gingham-strip" />

      <article className="mx-auto max-w-3xl px-5 pb-24 pt-10 md:px-8">
        <div className="rounded-3xl bg-white p-6 shadow-warm md:p-8">
          <p className="leading-relaxed text-ink/80">
            <strong className="text-ink">In breve:</strong> questo sito non usa cookie di profilazione né strumenti di
            statistica. I caratteri tipografici sono ospitati sul nostro sito. La mappa di Google si carica solo se la
            chiedi tu, con un clic. Se prenoti online, i tuoi dati servono solo a gestire la prenotazione.
          </p>
        </div>

        <Section title="Titolare del trattamento">
          <p>
            {siteInfo.legalName} — {siteInfo.name}, {siteInfo.address}, {siteInfo.cap} {siteInfo.city} ({siteInfo.province})
            <br />
            P.IVA {siteInfo.vatNumber}
            <br />
            Telefono: <a href={siteInfo.phoneHref} className={ext}>{siteInfo.phone}</a> · Email: {siteInfo.privacyEmail}
          </p>
        </Section>

        <Section title="Quali dati trattiamo e perché">
          <p>
            <strong className="text-ink">Dati di navigazione.</strong> Il server che ospita il sito registra
            automaticamente alcuni dati tecnici (indirizzo IP, data e ora, pagina richiesta, tipo di browser) per
            garantire sicurezza e funzionamento. Base giuridica: legittimo interesse (art. 6.1.f GDPR). Non li usiamo per
            identificarti.
          </p>
          <p>
            <strong className="text-ink">Prenotazioni online.</strong> Se prenoti un tavolo tramite il modulo sul sito
            trattiamo nome, telefono, email (se la indichi), data, orario, numero di persone ed eventuali note che scrivi
            tu. Li usiamo solo per gestire la prenotazione e inviarti conferma e promemoria. Base giuridica: esecuzione di
            misure richieste da te (art. 6.1.b GDPR). Ti chiediamo di non inserire nelle note informazioni sulla salute
            se non indispensabili (ad esempio allergie da segnalare in cucina); in quel caso le usiamo solo per servirti
            in sicurezza.
          </p>
          <p>
            <strong className="text-ink">Telefono ed email.</strong> Se ci chiami o ci scrivi usiamo i tuoi dati solo per
            risponderti e, se lo chiedi, per la prenotazione (art. 6.1.b GDPR).
          </p>
          <p>Non vendiamo né cediamo i tuoi dati a terzi per fini commerciali e non li usiamo per pubblicità.</p>
        </Section>

        <Section title="Chi tratta i dati per nostro conto">
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong className="text-ink">Netlify, Inc.</strong> (Stati Uniti) — ospita il sito e registra i dati di
              navigazione. Il trasferimento verso gli USA avviene sulla base di{' '}
              [[DA COMPLETARE: garanzia indicata nel DPA di Netlify — Data Privacy Framework UE-USA o clausole contrattuali standard]].{' '}
              <a href="https://www.netlify.com/privacy/" target="_blank" rel="noopener noreferrer" className={ext}>Privacy di Netlify</a>
            </li>
            <li>
              <strong className="text-ink">Accomodati</strong> — fornisce il sistema di prenotazione online e tratta i
              dati delle prenotazioni come responsabile del trattamento per nostro conto.{' '}
              <a href="https://accomodati.app/privacy" target="_blank" rel="noopener noreferrer" className={ext}>Informativa di Accomodati</a>
            </li>
          </ul>
        </Section>

        <Section title="Per quanto tempo conserviamo i dati">
          <ul className="list-disc space-y-2 pl-5">
            <li>Dati di navigazione: [[DA COMPLETARE: periodo di conservazione dei log del server]].</li>
            <li>Prenotazioni: [[DA COMPLETARE: per quanto tempo restano salvate le prenotazioni dopo la data della cena]].</li>
            <li>Telefonate ed email: il tempo necessario a rispondere e a gestire la richiesta.</li>
          </ul>
        </Section>

        <Section id="cookie" title="Cookie">
          <p>
            Il sito non installa cookie di profilazione né di statistica, quindi non serve un banner per il consenso.
          </p>
          <p>
            <strong className="text-ink">Mappa di Google.</strong> Nella sezione Contatti la mappa non viene caricata in
            automatico. Solo se premi «Mostra la mappa» il tuo browser si collega ai server di Google, che può raccogliere
            dati e impostare cookie secondo la{' '}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className={ext}>propria informativa privacy</a>.
          </p>
          <p>
            <strong className="text-ink">Modulo di prenotazione.</strong> Il modulo si apre solo quando premi «Prenota» ed
            è fornito da Accomodati, che può usare cookie tecnici necessari al suo funzionamento.
          </p>
          <p>
            <strong className="text-ink">Link esterni.</strong> I pulsanti verso Google Maps, Facebook e le recensioni
            Google portano su siti esterni con regole proprie: nessun dato parte finché non li apri.
          </p>
        </Section>

        <Section title="I tuoi diritti">
          <p>
            Puoi chiederci in qualsiasi momento di accedere ai tuoi dati, correggerli, cancellarli, limitarne l'uso,
            riceverli in formato portabile o opporti al trattamento (artt. 15–22 GDPR), scrivendo a {siteInfo.privacyEmail}{' '}
            o chiamando il {siteInfo.phone}. Se ritieni che i tuoi dati siano trattati in modo non corretto puoi presentare
            reclamo al{' '}
            <a href="https://www.garanteprivacy.it" target="_blank" rel="noopener noreferrer" className={ext}>Garante per la protezione dei dati personali</a>.
          </p>
        </Section>
      </article>
    </>
  )
}
