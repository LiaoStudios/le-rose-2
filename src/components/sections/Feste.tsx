import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Beef, Fish, Gift, PartyPopper, Phone, Sparkles, Ticket, TreePine, Wine } from 'lucide-react'
import { festeDays, festeYear, lotteryText, type FestaDay } from '../../data/feste'
import { siteInfo } from '../../data/siteInfo'

const dayIcon: Record<FestaDay['id'], typeof Gift> = {
  vigilia: TreePine,
  natale: Gift,
  capodanno: PartyPopper,
}

/** rametto di agrifoglio per gli angoli del menu */
function Holly({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path d="M30 34c-6-2-12-1-17 3 1-4 0-8-3-11 5 0 9-2 12-6 1 5 4 9 8 11z" fill="#1F5E3B" />
      <path d="M34 34c2-6 1-12-3-17 4 1 8 0 11-3 0 5 2 9 6 12-5 1-9 4-11 8z" fill="#2E7A4E" />
      <circle cx="33" cy="38" r="5" fill="#B3202E" />
      <circle cx="40" cy="42" r="4.2" fill="#C8303C" />
      <circle cx="29" cy="44" r="4" fill="#9E1B28" />
      <circle cx="31.5" cy="36.5" r="1.4" fill="#fff" opacity=".6" />
    </svg>
  )
}

/** stellina dorata per il capodanno */
function Star({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z" fill="currentColor" />
    </svg>
  )
}

function Divider({ ny }: { ny: boolean }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${ny ? 'text-[#B8913F]' : 'text-[#B3202E]'}`} aria-hidden="true">
      <span className="h-px w-10 bg-current opacity-40" />
      {ny ? <Star className="h-3 w-3" /> : <span className="text-xs">❄</span>}
      <span className="h-px w-10 bg-current opacity-40" />
    </div>
  )
}

export function Feste() {
  const [dayId, setDayId] = useState<FestaDay['id']>('vigilia')
  const [kind, setKind] = useState<'carne' | 'pesce'>('pesce')
  const day = festeDays.find((d) => d.id === dayId) ?? festeDays[0]
  const menu = day.menus.find((m) => m.kind === kind) ?? day.menus[0]
  const ny = day.id === 'capodanno'

  return (
    <section
      id="feste"
      className={`relative overflow-hidden py-12 transition-colors duration-700 md:py-24 ${
        ny ? 'bg-[#121834]' : 'bg-[#0E3424]'
      }`}
    >
      {/* sfondo: neve per Natale, scintille dorate per Capodanno */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${
            ny
              ? 'bg-[radial-gradient(ellipse_at_top,rgba(201,162,75,0.22),transparent_60%)]'
              : 'bg-[radial-gradient(ellipse_at_top,rgba(179,32,46,0.28),transparent_60%)]'
          }`}
        />
        {ny ? (
          <div className="feste-sparkle absolute inset-0" />
        ) : (
          <>
            <div className="feste-snow absolute inset-0" />
            <div className="feste-snow slow absolute inset-0" />
          </>
        )}
      </div>

      <div className="relative mx-auto max-w-3xl px-4 md:px-8">
        <div className="text-center text-cream">
          <span className="font-retro inline-flex items-center gap-2 text-sm uppercase tracking-[0.3em] text-[#E9C978]">
            <Sparkles size={16} /> Natale e Capodanno {festeYear}
          </span>
          <h2 className="mt-2 font-script text-5xl text-cream md:text-7xl">Menù delle Feste</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-cream/70">
            Cinque menù completi per la Vigilia, Natale e l’ultimo dell’anno. Bevande in caraffa sempre incluse.
          </p>
        </div>

        {/* scelta del giorno */}
        <div className="mt-8 grid grid-cols-3 gap-2 md:gap-4">
          {festeDays.map((d) => {
            const Icon = dayIcon[d.id]
            const on = d.id === dayId
            const gold = d.id === 'capodanno'
            return (
              <button
                key={d.id}
                onClick={() => {
                  setDayId(d.id)
                  if (!d.menus.some((m) => m.kind === kind)) setKind(d.menus[0].kind)
                }}
                aria-pressed={on}
                className={`group flex flex-col items-center gap-1 rounded-2xl px-2 py-3 transition md:py-4 ${
                  on
                    ? gold
                      ? 'bg-[#E9C978] text-[#121834] shadow-[0_12px_30px_rgba(233,201,120,0.35)]'
                      : 'bg-[#B3202E] text-cream shadow-[0_12px_30px_rgba(179,32,46,0.45)]'
                    : 'bg-white/10 text-cream/80 ring-1 ring-white/15 hover:bg-white/15'
                }`}
              >
                <Icon size={22} />
                <span className="font-retro text-lg uppercase leading-none tracking-wider md:text-xl">{d.short}</span>
                <span className={`text-[11px] uppercase tracking-widest ${on ? 'opacity-80' : 'opacity-60'}`}>{d.date}</span>
              </button>
            )
          })}
        </div>

        {/* carne o pesce */}
        <div className="mt-4 flex justify-center">
          <div className="inline-flex rounded-full bg-white/10 p-1 ring-1 ring-white/15">
            {(['carne', 'pesce'] as const).map((k) => {
              const available = day.menus.some((m) => m.kind === k)
              const on = menu.kind === k
              const Icon = k === 'carne' ? Beef : Fish
              return (
                <button
                  key={k}
                  disabled={!available}
                  onClick={() => setKind(k)}
                  aria-pressed={on}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition ${
                    on
                      ? 'bg-cream text-ink shadow'
                      : available
                        ? 'text-cream/80 hover:text-cream'
                        : 'cursor-not-allowed text-cream/30 line-through'
                  }`}
                >
                  <Icon size={16} /> Menù di {k}
                </button>
              )
            })}
          </div>
        </div>
        {day.menus.length === 1 && (
          <p className="mt-2 text-center text-xs text-cream/55">Il 25 dicembre c’è solo il menù di carne.</p>
        )}

        {/* il menu stampato */}
        <AnimatePresence mode="wait">
          <motion.article
            key={`${day.id}-${menu.kind}`}
            initial={{ opacity: 0, y: 16, rotate: -0.6 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="relative mt-6 rounded-[1.75rem] bg-cream p-2 shadow-2xl"
          >
            <div
              className={`relative rounded-[1.4rem] border-2 px-5 pb-8 pt-10 text-center md:px-12 ${
                ny ? 'border-[#C9A24B]' : 'border-[#B3202E]/70'
              }`}
            >
              <div className={`pointer-events-none absolute inset-1.5 rounded-[1.15rem] border ${ny ? 'border-[#C9A24B]/50' : 'border-[#1F5E3B]/40'}`} />

              {ny ? (
                <>
                  <Star className="absolute left-4 top-4 h-6 w-6 text-[#C9A24B]" />
                  <Star className="absolute left-11 top-9 h-3 w-3 text-[#C9A24B]/70" />
                  <Star className="absolute right-4 top-4 h-6 w-6 text-[#C9A24B]" />
                  <Star className="absolute right-11 top-9 h-3 w-3 text-[#C9A24B]/70" />
                </>
              ) : (
                <>
                  <Holly className="absolute -left-1 -top-1 h-16 w-16 -rotate-12" />
                  <Holly className="absolute -right-1 -top-1 h-16 w-16 rotate-[80deg]" />
                </>
              )}

              <span className={`font-retro text-xs uppercase tracking-[0.35em] ${ny ? 'text-[#A8823A]' : 'text-[#1F5E3B]'}`}>
                {day.date} {festeYear}
              </span>
              <h3 className="mt-1 font-script text-4xl text-red-deep md:text-6xl">{day.title}</h3>
              <p className="mt-1 inline-flex items-center gap-2 font-serif text-lg italic text-ink/70">
                {menu.kind === 'carne' ? <Beef size={16} /> : <Fish size={16} />} Menù di {menu.kind}
              </p>

              <div className="mt-6 space-y-5">
                {menu.courses.map((c, i) => (
                  <div key={c.label}>
                    {i > 0 && <Divider ny={ny} />}
                    <h4 className={`mt-4 font-retro text-sm uppercase tracking-[0.3em] ${ny ? 'text-[#A8823A]' : 'text-[#B3202E]'}`}>
                      {c.label}
                    </h4>
                    <ul className="mt-2 space-y-1 font-serif text-[17px] italic leading-snug text-ink/85 md:text-lg">
                      {c.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* prezzo */}
              <div className="mt-8 flex flex-col items-center">
                <div
                  className={`relative inline-flex flex-col items-center rounded-2xl px-10 py-4 text-cream shadow-lg ${
                    ny ? 'bg-[#121834]' : 'bg-[#B3202E]'
                  }`}
                >
                  <span className={`font-retro text-5xl leading-none ${ny ? 'text-[#E9C978]' : ''}`}>{menu.price}</span>
                  <span className="mt-1 text-[11px] uppercase tracking-widest opacity-80">a persona</span>
                </div>
                <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-ink/70">
                  <Wine size={15} className={ny ? 'text-[#A8823A]' : 'text-[#1F5E3B]'} /> Bevande in caraffa incluse
                </span>
              </div>

              {/* lotteria */}
              {menu.lottery && (
                <div className="relative mx-auto mt-7 max-w-md overflow-hidden rounded-2xl bg-gradient-to-br from-[#F3DC9A] via-[#E9C978] to-[#C9A24B] p-[2px]">
                  <div className="rounded-[0.9rem] border-2 border-dashed border-[#121834]/25 bg-[#FFF7DF] px-5 py-4">
                    <span className="font-retro inline-flex items-center gap-2 text-sm uppercase tracking-[0.25em] text-[#121834]">
                      <Ticket size={18} /> Lotteria della Vigilia
                    </span>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink/75">{lotteryText}</p>
                  </div>
                </div>
              )}
            </div>
          </motion.article>
        </AnimatePresence>

        <div className="mt-8 flex flex-col items-center gap-2 text-center">
          <a
            href={siteInfo.phoneHref}
            className={`inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold uppercase tracking-wider transition ${
              ny ? 'bg-[#E9C978] text-[#121834] hover:bg-cream' : 'bg-cream text-[#0E3424] hover:bg-[#E9C978]'
            }`}
          >
            <Phone size={16} /> Prenota le feste: {siteInfo.phone}
          </a>
          <span className="text-xs text-cream/55">I posti sono limitati: prenota per tempo.</span>
        </div>
      </div>
    </section>
  )
}
