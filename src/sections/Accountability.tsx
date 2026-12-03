import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { BrandIcon, SectionLabel } from '@/components/brand'
import { Heading, Reveal, usePrefersReducedMotion } from '@/components/brand/motion'
import { BorderBeam } from '@/components/ui/border-beam'
import { sectors, why } from '@/content/site'
import { cn } from '@/lib/utils'

const STEP = 4200 // ms each industry stays up before the list steps on

export function Accountability() {
  const reduced = usePrefersReducedMotion()
  const [sector, setSector] = useState(0)
  const [hold, setHold] = useState(false) // pointer or focus inside the card
  const [picked, setPicked] = useState(false) // a visitor chose one: stop stepping
  const [cycle, setCycle] = useState(0)
  const s = sectors[sector]

  useEffect(() => {
    if (reduced || hold || picked) return
    const id = setTimeout(() => {
      setSector((i) => (i + 1) % sectors.length)
      setCycle((c) => c + 1)
    }, STEP)
    return () => clearTimeout(id)
  }, [reduced, hold, picked, sector, cycle])

  const pick = (i: number) => {
    setSector(i)
    setPicked(true)
  }

  return (
    // follows Results, which is paper too, so a full top pad would double the gap between them
    <section id="industries" data-theme="light" aria-labelledby="ind-title" className="bg-paper pb-[var(--section-y)] pt-[calc(var(--section-y)*0.35)] text-ink">
      <div className="shell grid grid-cols-4 gap-x-5 gap-y-12 md:grid-cols-8 lg:grid-cols-12 lg:gap-x-10">
        {/* the five reasons live in the Reasons deck (sections/Reasons.tsx), further down the page */}

        {/* sectors: a dark, highlighted card on the paper page. A beam runs its edge (Magic UI Border Beam),
            the active industry is marked by a sliding highlight (Motion shared layout) and the list steps itself
            every few seconds until someone picks one. */}
        <div className="col-span-4 md:col-span-8 lg:col-span-12">
          <div
            className="card relative isolate overflow-hidden bg-ink p-6 text-white md:p-10"
            onPointerEnter={() => setHold(true)}
            onPointerLeave={() => setHold(false)}
            onFocusCapture={() => setHold(true)}
            onBlurCapture={() => setHold(false)}
          >
            {/* depth: a cobalt bloom behind the active detail and a faint grid */}
            <div aria-hidden className="pointer-events-none absolute -left-24 -top-24 -z-10 size-[460px] rounded-full bg-cobalt/35 blur-[110px]" />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(80%_80%_at_30%_20%,black,transparent)]"
            />
            {!reduced && (
              <>
                <BorderBeam size={220} duration={9} borderWidth={1.5} colorFrom="#FFFFFF" colorTo="#1E40FF" />
                <BorderBeam size={220} duration={9} delay={4.5} borderWidth={1.5} colorFrom="#FFFFFF" colorTo="#1E40FF" />
              </>
            )}

            <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
              {/* left: the line and the active industry, big */}
              <div className="flex flex-col lg:col-span-6">
                <SectionLabel className="text-white/60">Industries we highlight, not limit to</SectionLabel>
                <Heading as="h2" id="ind-title" className="t-h1 mt-4 max-w-[16ch]">
                  Every sale starts as an enquiry.
                </Heading>

                <div className="mt-8 min-h-[168px] lg:mt-auto lg:pt-10" aria-live={picked ? 'polite' : 'off'}>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={s.id}
                      initial={reduced ? false : { opacity: 0, y: 14, filter: 'blur(6px)' }}
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      exit={reduced ? undefined : { opacity: 0, y: -10, filter: 'blur(6px)' }}
                      transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
                    >
                      <span className="grid size-14 place-items-center rounded-2xl bg-cobalt text-white shadow-[0_12px_40px_-8px_rgba(30,64,255,0.8)]">
                        <BrandIcon name={s.icon} className="size-7" />
                      </span>
                      <p className="t-h3 mt-5 font-semibold">{s.name}</p>
                      <p className="t-lead mt-2 max-w-[38ch] text-white/75">{s.line}</p>
                      {s.proof && <p className="t-label mt-4 text-white/50">Proof · {s.proof}</p>}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* right: the industries, one row each */}
              <ul className="flex flex-col gap-1.5 lg:col-span-6" aria-label="Industries">
                {sectors.map((sec, i) => {
                  const on = i === sector
                  return (
                    <li key={sec.id}>
                      <button
                        type="button"
                        aria-pressed={on}
                        onClick={() => pick(i)}
                        className={cn(
                          'group relative flex w-full items-center gap-4 rounded-2xl px-3 py-3 text-left outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-white/60 md:py-3.5',
                          on ? 'text-white' : 'text-white/55 hover:text-white/85',
                        )}
                      >
                        {on && (
                          <motion.span
                            layoutId="sector-highlight"
                            aria-hidden
                            className="absolute inset-0 -z-0 overflow-hidden rounded-2xl bg-white/[0.07] ring-1 ring-white/15"
                            transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 34 }}
                          >
                            {/* time left on this industry before the list steps on */}
                            {!reduced && !hold && !picked && (
                              <motion.span
                                key={`${sec.id}-${cycle}`}
                                className="absolute inset-x-0 bottom-0 h-px origin-left bg-white/70"
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{ duration: STEP / 1000, ease: 'linear' }}
                              />
                            )}
                          </motion.span>
                        )}
                        <span
                          className={cn(
                            'relative grid size-10 shrink-0 place-items-center rounded-xl transition-colors duration-300',
                            on ? 'bg-cobalt text-white' : 'bg-white/[0.06] text-white/70 group-hover:text-white',
                          )}
                        >
                          <BrandIcon name={sec.icon} className="size-5" />
                        </span>
                        <span className="relative flex-1 text-[17px] font-medium md:text-[19px]">{sec.name}</span>
                        <span aria-hidden className="t-label relative tabular-nums text-white/35">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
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
