import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { SectionLabel } from '@/components/brand'
import { Heading } from '@/components/brand/motion'
import { useMediaQuery } from '@/components/brand/hooks'
import { TextAnimate } from '@/components/ui/text-animate'
import { Marquee } from '@/components/ui/marquee'
import { GlitchSwap } from '@/components/ui/glitch-swap'
import { about, newServices as services, type ServiceClient } from '@/content/site'
import { cn } from '@/lib/utils'

/*
 * Capabilities: "the loaf, cut by stage". The brand's loaf (the hero's base) lies on its side and, as the section comes
 * into view, a knife line runs down each cut and the loaf comes apart into the six funnel stages, eight slices in all,
 * one per service. The slice you are on turns orange (the brand's "slice of the extra") and lifts; below it, the
 * service, its picture and the clients we run it for, on a scrolling logo rail.
 *
 * Motion: Motion for React springs for the cut and split, Magic UI TextAnimate for the service name, Magic UI Marquee
 * for the client rail. Autoplay walks the slices every 6s while on screen, holds on hover or focus, and stops once
 * the visitor picks a slice. Reduced motion: the loaf starts cut, nothing plays on its own.
 */

const EASE = [0.2, 0.7, 0.2, 1] as const
const TURN_MS = 6000
const LOAF = '/media/loaf/loaf-side.jpg' // 1600 × 451, the loaf on black, cut into N equal strips below
const N = services.length

// consecutive services that share a stage form one chunk of the loaf
const STAGES = services.reduce<{ name: string; items: number[] }[]>((acc, svc, i) => {
  const last = acc[acc.length - 1]
  if (last && last.name === svc.stage) last.items.push(i)
  else acc.push({ name: svc.stage, items: [i] })
  return acc
}, [])

const SHORT: Record<string, string> = {
  performance: 'Performance',
  seo: 'SEO',
  web: 'Website',
  crm: 'CRM',
  chat: 'Chat AI',
  voice: 'Voice AI',
  automation: 'Automation',
  analytics: 'Analytics',
}

// the client rail: for now every service shows the whole rail. Per-service lists are drafted in serviceClients
// (content/site.ts) and will replace this once Xtracut confirms who used what
const RAIL: ServiceClient[] = about.clients.map((c) => ({ name: c.name, logo: c.src }))
const CLIENTS = { list: RAIL }

type Phase = 'hidden' | 'whole' | 'cut' | 'split'

export function ServicesNew() {
  const [active, setActive] = useState(0)
  const s = services[active]
  const stageIndex = STAGES.findIndex((st) => st.items.includes(active))
  const clients = CLIENTS
  const wide = useMediaQuery('(min-width: 1024px)')
  const xl = useMediaQuery('(min-width: 1280px)') // two columns: the loaf shares the left column with the text

  // autoplay, as before: on screen, not held, not picked, motion allowed
  const reduce = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const [inView, setInView] = useState(false)
  const [held, setHeld] = useState(false)
  const [userPicked, setUserPicked] = useState(false)
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
        if (!entry.isIntersecting) setUserPicked(false)
      },
      { threshold: 0.3 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // the load sequence: the whole loaf settles in, knife lines run down each cut, then it comes apart by stage
  const loafRef = useRef<HTMLDivElement>(null)
  const seen = useInView(loafRef, { once: true, amount: 0.6 })
  const [phase, setPhase] = useState<Phase>('hidden')
  useEffect(() => {
    if (reduce) return setPhase('split')
    if (!seen) return
    setPhase('whole')
    const t1 = setTimeout(() => setPhase('cut'), 750)
    const t2 = setTimeout(() => setPhase('split'), 1500)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [seen, reduce])
  const split = phase === 'split'

  const autoplay = !reduce && !userPicked
  const playing = autoplay && inView && !held && split
  const next = () => setActive((a) => (a + 1) % N)
  const choose = (i: number) => {
    setActive(i)
    setUserPicked(true)
  }
  useEffect(() => {
    services.forEach((svc) => {
      const img = new Image()
      img.src = svc.media.src
    })
  }, [])

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = N - 1
    const to = { ArrowRight: active === last ? 0 : active + 1, ArrowLeft: active === 0 ? last : active - 1, Home: 0, End: last }[e.key]
    if (to === undefined) return
    e.preventDefault()
    choose(to)
    e.currentTarget.closest('[role=tablist]')?.querySelector<HTMLElement>(`[data-i="${to}"]`)?.focus()
  }

  const stageGap = xl ? 18 : wide ? 30 : 9
  const innerGap = xl ? 8 : wide ? 6 : 3
  const spring = { type: 'spring', stiffness: 170, damping: 22, mass: 0.9 } as const

  return (
    <section ref={sectionRef} id="capabilities" data-theme="light" aria-labelledby="cap-title" className="section-y bg-paper text-ink">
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

        <motion.div
          className="mt-12 overflow-hidden rounded-[28px] bg-ink px-5 pb-6 pt-6 text-white md:px-10 md:pb-10 md:pt-8 lg:mt-14 lg:px-12 lg:pb-8 lg:pt-7"
          initial={reduce ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: EASE }}
          onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)}
          onPointerLeave={(e) => e.pointerType === 'mouse' && setHeld(false)}
          onFocus={() => setHeld(true)}
          onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node | null) && setHeld(false)}
        >
          {/* the service first: picture, then what it does. The loaf that picks it sits below */}
          <div className="grid gap-7 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-7">
            <GlitchSwap
              id={s.id}
              media={s.media}
              reduce={reduce}
              className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-cobalt md:aspect-[16/10] lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:aspect-auto lg:h-[clamp(240px,calc(100svh_-_390px),430px)] xl:row-span-2 xl:h-auto xl:min-h-[440px]"
            />

            <div id="svc-panel" role="tabpanel" aria-label={s.name} aria-live={autoplay ? 'off' : 'polite'} className="flex min-w-0 flex-col lg:col-span-6 lg:col-start-1 lg:row-start-1">
              <div className="t-label flex items-center justify-between gap-3 text-[10px] md:text-[11px]">
                <span className="rounded-full border border-white/20 px-3 py-1.5">
                  Stage {String(stageIndex + 1).padStart(2, '0')} · {s.stage}
                </span>
                <span className="tabular-nums text-white/55">
                  <span className="text-white">{String(active + 1).padStart(2, '0')}</span> / {String(N).padStart(2, '0')}
                </span>
              </div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={s.id} className="md:min-h-[210px] lg:min-h-0" exit={{ opacity: 0, y: -8, transition: { duration: 0.2 } }}>
                  <h3 className="mt-4 text-[clamp(30px,2.9vw,46px)] font-semibold leading-[1.04] tracking-[-0.035em]">
                    <TextAnimate as="span" by="word" animation="blurInUp" duration={0.5} startOnView={false} once accessible={false}>
                      {s.name}
                    </TextAnimate>
                  </h3>
                  <motion.p
                    className="mt-3 max-w-[60ch] text-[16px] leading-relaxed text-pretty text-white/75"
                    initial={reduce ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.25, ease: EASE }}
                  >
                    {s.body}
                  </motion.p>
                  <motion.div initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 0.4 }}>
                    <ServiceLinks svc={s} />
                  </motion.div>
                </motion.div>
              </AnimatePresence>
              {/* who we work with: the whole client rail on every service for now */}
              <div className="hidden border-t border-white/10 md:mt-8 md:block md:pt-5 lg:mt-auto">
                <p className="t-label shrink-0 text-[10px] text-white/55 md:text-[11px]">
                  Brands we work with
                </p>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    className="mt-4 min-w-0"
                    initial={reduce ? false : { opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24, transition: { duration: 0.2 } }}
                    transition={{ duration: 0.5, ease: EASE }}
                  >
                    <ul className="sr-only">
                      {clients.list.map((c) => (
                        <li key={c.name}>{c.name}</li>
                      ))}
                    </ul>
                    <Marquee
                      aria-hidden
                      pauseOnHover
                      repeat={clients.list.length < 6 ? 6 : 3}
                      className="p-0 [--duration:28s] [--gap:3rem] [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]"
                    >
                      {clients.list.map((c) =>
                        c.logo ? (
                          <img key={c.name} src={c.logo} alt="" className="h-9 w-auto max-w-[140px] object-contain opacity-80" draggable={false} />
                        ) : (
                          <span key={c.name} className="flex h-9 items-center whitespace-nowrap text-[18px] font-semibold tracking-[-0.02em] text-white/80">
                            {c.name}
                          </span>
                        ),
                      )}
                    </Marquee>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* the loaf picks the service. Phones and small laptops: full width under the service. From 1280px: under the
                text in the left column, with the picture running the full height on the right */}
            <div className="mt-5 md:mt-6 lg:col-span-12 lg:col-start-1 lg:row-start-2 lg:mt-0 xl:col-span-6">
            <div aria-hidden className="mb-0 border-t border-white/10" />
            {/* the loaf, at the foot of the panel: one tab per slice. Each slice shows its own strip of the same picture, so together they read as one loaf.
                Fit to one screen: on desktop the row's width comes from the screen height (loaf height clamp(96px, 17svh, 200px),
                width = height ÷ 0.2819 plus the gaps it will open), so loaf, service and clients sit on one screen.
                Slices have a fixed width ((row − gaps) ÷ 8) and the loaf's true proportions; the row is centred, so the whole
                loaf starts in the middle and the gaps open outwards */}
            <motion.div
              ref={loafRef}
              role="tablist"
              aria-label="Capabilities"
              className="@container mx-auto flex w-full items-start justify-center pt-5 md:pt-7 lg:pt-8 xl:mx-0 xl:justify-start lg:max-w-[min(880px,calc(clamp(96px,17svh,200px)/0.2819_+_var(--gaps)))]"
              style={{ '--gaps': `${(STAGES.length - 1) * stageGap + (N - STAGES.length) * innerGap}px` } as CSSProperties}
              initial={false}
              animate={phase === 'hidden' ? { opacity: 0, y: 36, scale: 0.96 } : { opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, ease: EASE }}
            >
              {STAGES.map((st, si) => (
                <motion.div
                  key={st.name}
                  className="flex flex-none flex-col items-center"
                  initial={false}
                  animate={{ marginLeft: si > 0 && split ? stageGap : 0 }}
                  transition={{ ...spring, delay: split && !reduce ? si * 0.07 : 0 }}
                >
                  <div className="flex">
                    {st.items.map((i, k) => {
                      const on = i === active
                      const svc = services[i]
                      return (
                        <motion.button
                          key={svc.id}
                          type="button"
                          role="tab"
                          data-i={i}
                          aria-selected={on}
                          aria-controls="svc-panel"
                          aria-label={`${svc.name}, stage ${si + 1}: ${st.name}`}
                          tabIndex={on ? 0 : -1}
                          onClick={() => choose(i)}
                          onKeyDown={onTabKey}
                          className="group relative w-[calc((100cqw_-_var(--gaps))/8)] flex-none outline-none focus-visible:[&>span:nth-child(2)]:ring-2 focus-visible:[&>span:nth-child(2)]:ring-white"
                          initial={false}
                          animate={{ marginLeft: k > 0 && split ? innerGap : 0, y: on && split ? (wide ? -18 : -8) : 0 }}
                          whileHover={split && !on ? { y: wide ? -7 : -3 } : undefined}
                          transition={{ ...spring, delay: split && !reduce && k > 0 ? si * 0.07 + 0.12 : 0 }}
                        >
                          {/* the service name above its slice (desktop) */}
                          <span
                            aria-hidden
                            className={cn(
                              't-label pointer-events-none absolute bottom-full left-1/2 mb-2 hidden -translate-x-1/2 whitespace-nowrap text-[10px] transition-[color,opacity] duration-300 lg:block',
                              on ? 'text-orange' : 'text-white/45 group-hover:text-white',
                              split ? 'opacity-100' : 'opacity-0',
                            )}
                          >
                            {SHORT[svc.id]}
                          </span>
                          <span
                            className="relative block h-[calc((100cqw_-_var(--gaps))/8*2.255)] w-full overflow-hidden rounded-[3px] bg-no-repeat"
                            style={{ backgroundImage: `url(${LOAF})`, backgroundSize: `${N * 100}% 100%`, backgroundPosition: `${(i / (N - 1)) * 100}% 0` }}
                          >
                            {/* your slice of the extra: the active slice takes the brand orange */}
                            <motion.span
                              aria-hidden
                              className="absolute inset-0 bg-orange mix-blend-color"
                              initial={false}
                              animate={{ opacity: on && split ? 0.92 : 0 }}
                              transition={{ duration: 0.45 }}
                            />
                            <span aria-hidden className="absolute inset-0 transition-colors duration-300 group-hover:bg-white/[0.06]" />
                            {/* the knife: a bright line runs down each cut just before the loaf comes apart */}
                            {(k > 0 || si > 0) && !reduce && (
                              <motion.span
                                aria-hidden
                                className="absolute inset-y-0 left-0 w-[2px] origin-top bg-white shadow-[0_0_12px_2px_rgba(255,255,255,0.7)]"
                                initial={{ scaleY: 0, opacity: 0 }}
                                animate={phase === 'cut' ? { scaleY: 1, opacity: 1 } : phase === 'split' ? { scaleY: 1, opacity: 0 } : { scaleY: 0, opacity: 0 }}
                                transition={phase === 'cut' ? { duration: 0.35, delay: i * 0.05, ease: EASE } : { duration: 0.3 }}
                              />
                            )}
                          </span>
                          {/* autoplay: the bar under the active slice fills over its turn, then the next slice takes over */}
                          <span aria-hidden className={cn('absolute inset-x-[12%] -bottom-3 h-[2px] overflow-hidden rounded-full lg:-bottom-4', on && split ? 'bg-white/15' : 'bg-transparent')}>
                            {on &&
                              split &&
                              (autoplay ? (
                                <span
                                  key={svc.id}
                                  className="block h-full origin-left bg-orange"
                                  style={{ animation: `svc-progress ${TURN_MS}ms linear forwards`, animationPlayState: playing ? 'running' : 'paused' }}
                                  onAnimationEnd={next}
                                />
                              ) : (
                                <span className="block h-full bg-orange" />
                              ))}
                          </span>
                        </motion.button>
                      )
                    })}
                  </div>
                  {/* stage name under its chunk (desktop) */}
                  <motion.span
                    aria-hidden
                    className={cn('t-label mt-5 hidden whitespace-nowrap text-center text-[10px] lg:block', si === stageIndex ? 'text-white' : 'text-white/45')}
                    initial={false}
                    animate={{ opacity: split ? 1 : 0, y: split ? 0 : 8 }}
                    transition={{ duration: 0.5, delay: split && !reduce ? 0.35 + si * 0.06 : 0 }}
                  >
                    {st.name}
                  </motion.span>
                </motion.div>
              ))}
            </motion.div>
            {/* phones: the slices are too narrow for names, so say what to do and which slice is up */}
            <p className="t-label mt-4 text-center md:mt-5 text-[10px] text-white/55 lg:hidden">
              Tap a slice · <span className="text-orange">{SHORT[s.id]}</span>
            </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function ServiceLinks({ svc }: { svc: (typeof services)[number] }) {
  if (!svc.project && !svc.href) return null
  return (
    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1">
      {svc.project && (
        <a href={svc.project.href} className="t-label inline-flex min-h-[40px] items-center gap-1 text-white underline-offset-4 hover:underline">
          Project · {svc.project.name} <ArrowUpRight className="size-3.5" strokeWidth={1.75} aria-hidden />
        </a>
      )}
      {svc.href && (
        <a href={svc.href} className="t-label inline-flex min-h-[40px] items-center gap-1 text-orange underline-offset-4 hover:underline">
          Service details <ArrowUpRight className="size-3.5" strokeWidth={1.75} aria-hidden />
        </a>
      )}
    </div>
  )
}
