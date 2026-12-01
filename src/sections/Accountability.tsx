import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { BrandIcon, SectionLabel } from '@/components/brand'
import { Heading, Reveal } from '@/components/brand/motion'
import { sectors, why } from '@/content/site'
import { cn } from '@/lib/utils'

export function Accountability() {
  const [sector, setSector] = useState(0)
  const s = sectors[sector]

  return (
    <section id="industries" data-theme="light" aria-labelledby="why-title" className="section-y bg-paper text-ink">
      <div className="shell grid grid-cols-4 gap-x-5 gap-y-12 md:grid-cols-8 lg:grid-cols-12 lg:gap-x-10">
        {/* reasons */}
        <div className="col-span-4 md:col-span-8 lg:col-span-5">
          <SectionLabel className="text-label">Why Xtracut</SectionLabel>
          <Heading id="why-title" className="t-display mt-5 max-w-[14ch]">
            Opinions welcome. Baselines required.
          </Heading>
          <p className="t-lead mt-5 max-w-[28rem] text-body">For owner-led businesses where every sale starts as an enquiry.</p>
        </div>
        <Reveal stagger={0.07} className="reasons col-span-4 border-t border-ink/15 md:col-span-8 lg:col-span-6 lg:col-start-7">
          {why.reasons.map((r, i) => (
            <div key={r} className="flex items-baseline gap-5 border-b border-ink/15 py-5">
              <span className="t-label w-6 shrink-0 text-label">{String(i + 1).padStart(2, '0')}</span>
              <p className="t-h2">{r}</p>
            </div>
          ))}
        </Reveal>

        {/* sectors */}
        <div className="col-span-4 mt-6 md:col-span-8 lg:col-span-12 lg:mt-10">
          <div className="card bg-white p-6 md:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-5">
                <SectionLabel className="text-label">Industries we highlight, not limit to</SectionLabel>
                <Heading as="h3" className="t-h1 mt-4 max-w-[16ch]">
                  Every sale starts as an enquiry.
                </Heading>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div key={s.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3 }} className="mt-6" aria-live="polite">
                    <p className="t-lead text-body">{s.line}</p>
                    {s.proof && <p className="t-label mt-3 text-label">Proof · {s.proof}</p>}
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="flex flex-wrap content-start gap-2.5 lg:col-span-7" role="group" aria-label="Industries">
                {sectors.map((sec, i) => (
                  <button
                    key={sec.id}
                    type="button"
                    aria-pressed={i === sector}
                    onClick={() => setSector(i)}
                    className={cn(
                      'inline-flex min-h-[48px] items-center gap-2.5 rounded-full border py-2 pl-2 pr-5 text-[15px] font-medium transition-colors duration-200',
                      i === sector ? 'border-ink bg-ink text-white' : 'border-ink/15 bg-paper text-ink hover:border-ink/40',
                    )}
                  >
                    <span className={cn('grid size-8 place-items-center rounded-full', i === sector ? 'bg-cobalt text-white' : 'bg-white text-cobalt')}>
                      <BrandIcon name={sec.icon} className="size-4" />
                    </span>
                    {sec.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* testimonials (published on xtracut.com) */}
        <Reveal stagger={0.1} className="col-span-4 grid gap-5 md:col-span-8 md:grid-cols-2 lg:col-span-12">
          {why.testimonials.map((t) => (
            <figure key={t.name} className="card flex flex-col justify-between gap-8 border border-rule p-6 md:p-8">
              <blockquote className="t-h3 font-medium text-ink">“{t.quote}”</blockquote>
              <figcaption className="flex items-center gap-3">
                <span aria-hidden className="grid size-10 place-items-center rounded-full bg-ink text-[13px] font-semibold text-white">
                  {t.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </span>
                <span>
                  <span className="block text-[15px] font-semibold">{t.name}</span>
                  <span className="t-label block text-label">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
