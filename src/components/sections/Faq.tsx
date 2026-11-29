import { Plus } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { faqs } from '../../data/faq'

export function Faq() {
  return (
    <section id="faq" className="bg-beige py-16 md:py-28">
      <div className="mx-auto max-w-3xl px-4 md:px-12">
        <SectionHeading eyebrow="Domande frequenti" title="Tutto quello che c’è da sapere" className="mb-10 md:mb-14" />
        <Reveal>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-2xl bg-white shadow-warm open:pb-1">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold text-ink md:p-6 md:text-lg [&::-webkit-details-marker]:hidden">
                  <h3>{f.q}</h3>
                  <Plus size={20} className="shrink-0 text-red transition-transform group-open:rotate-45" aria-hidden="true" />
                </summary>
                <p className="px-5 pb-5 leading-relaxed text-ink/75 md:px-6">{f.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
