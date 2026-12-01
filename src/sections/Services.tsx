import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { BrandIcon, SectionLabel, SourceLine } from '@/components/brand'
import { Heading } from '@/components/brand/motion'
import { services } from '@/content/site'
import { cn } from '@/lib/utils'

const EASE = [0.2, 0.7, 0.2, 1] as const

export function Services() {
  const [active, setActive] = useState(0)
  const s = services[active]

  return (
    <section id="capabilities" data-theme="light" aria-labelledby="cap-title" className="section-y bg-paper text-ink">
      <div className="shell">
        <div className="grid grid-cols-4 items-end gap-x-5 gap-y-6 md:grid-cols-8 lg:grid-cols-12 lg:gap-x-10">
          <div className="col-span-4 md:col-span-8 lg:col-span-6">
            <SectionLabel className="text-label">The entire funnel</SectionLabel>
            <Heading id="cap-title" className="t-display mt-5 max-w-[18ch]">
              One team. One dashboard. One number.
            </Heading>
          </div>
          <p className="t-lead col-span-4 text-body md:col-span-6 lg:col-span-5 lg:col-start-8">
            From first click to collected revenue: performance media, web and CRO, CRM, Chat and Voice AI, automation, MIS and reporting, owned by one accountable team.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-4 gap-x-5 gap-y-8 md:grid-cols-8 lg:mt-16 lg:grid-cols-12 lg:gap-x-10">
          {/* visual panel */}
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <div className="lg:sticky lg:top-[88px]">
              <figure className="card relative aspect-[4/3] overflow-hidden bg-ink lg:aspect-[5/4]" aria-live="polite">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.img
                    key={s.id}
                    src={s.media.src}
                    alt={s.media.alt}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                    style={{ objectPosition: s.media.position ?? '50% 50%' }}
                    initial={{ clipPath: 'inset(0% 0% 0% 100%)', scale: 1.06 }}
                    animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
                    exit={{ opacity: 0.4 }}
                    transition={{ duration: 0.7, ease: EASE }}
                  />
                </AnimatePresence>
                <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.78),rgba(0,0,0,0.15)_45%,transparent_70%)]" />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white md:p-7">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div key={s.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35, ease: EASE }}>
                      <span className="t-label inline-flex rounded-full border border-white/25 bg-black/40 px-3 py-1.5 text-white/85">Stage · {s.stage}</span>
                      {s.proof ? (
                        <div className="mt-4">
                          <p className="flex flex-wrap items-baseline gap-x-3">
                            <span className="text-[clamp(40px,4.4vw,64px)] font-semibold leading-none tracking-[-0.05em] text-orange">{s.proof.number}</span>
                            <span className="t-h3 max-w-[20ch] text-white/90">{s.proof.text}</span>
                          </p>
                          <SourceLine className="mt-2 text-white/60">{s.proof.source}</SourceLine>
                        </div>
                      ) : (
                        <p className="t-h2 mt-4 max-w-[22ch]">{s.name}</p>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </figcaption>
              </figure>
            </div>
          </div>

          {/* service list */}
          <ul className="col-span-4 border-t border-ink/15 md:col-span-8 lg:col-span-5">
            {services.map((svc, i) => {
              const on = i === active
              return (
                <li key={svc.id} className="border-b border-ink/15">
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={`svc-${svc.id}`}
                    onClick={() => setActive(i)}
                    className="group flex min-h-[60px] w-full items-center gap-4 py-4 text-left"
                  >
                    <span
                      className={cn(
                        'grid size-10 shrink-0 place-items-center rounded-full border transition-colors duration-200',
                        on ? 'border-cobalt bg-cobalt text-white' : 'border-ink/15 text-ink/70 group-hover:border-ink/40',
                      )}
                    >
                      <BrandIcon name={svc.icon} className="size-[18px]" />
                    </span>
                    <span className={cn('t-h3 flex-1 transition-colors', on ? 'text-ink' : 'text-ink/60 group-hover:text-ink')}>{svc.name}</span>
                    <span className="t-label hidden text-label sm:inline">{svc.stage}</span>
                  </button>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.div
                        id={`svc-${svc.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="pb-5 pl-14">
                          <p className="text-[15px] leading-relaxed text-body">{svc.body}</p>
                          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
                            {svc.project && (
                              <a href={svc.project.href} className="t-label inline-flex min-h-[36px] items-center gap-1 text-ink underline-offset-4 hover:underline">
                                Project · {svc.project.name} <ArrowUpRight className="size-3.5" strokeWidth={1.75} aria-hidden />
                              </a>
                            )}
                            {svc.href && (
                              <a href={svc.href} className="t-label inline-flex min-h-[36px] items-center gap-1 text-cobalt underline-offset-4 hover:underline">
                                Service details <ArrowUpRight className="size-3.5" strokeWidth={1.75} aria-hidden />
                              </a>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
