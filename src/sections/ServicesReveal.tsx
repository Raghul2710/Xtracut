import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { ArrowUpRight, X } from 'lucide-react'
import { SectionLabel } from '@/components/brand'
import { useMediaQuery } from '@/components/brand/hooks'
import { TextAnimate } from '@/components/ui/text-animate'
import { GlitchSwap } from '@/components/ui/glitch-swap'
import { newServices as services } from '@/content/site'
import { cn } from '@/lib/utils'

/*
 * Capabilities, option 2 (/newhome-2): "the loaf, one slice at a time".
 * The section is one paper-white screen with nothing in it but the loaf. As it comes into view the loaf rises in slowly and
 * large, a knife line runs down each cut, then the slices come apart one by one, each a service, grouped by funnel
 * stage. Nothing else shows until the visitor picks a slice: then the loaf shrinks to the top, the slice turns orange,
 * and that service is revealed below it (picture with the glass-blur glitch, name, what it does, links). Another slice
 * swaps the service; the close button (or Esc) brings the big loaf back.
 *
 * Motion: Motion for React (springs, layout, presence), Magic UI TextAnimate for the service name, GlitchSwap for the
 * picture. Reduced motion: the loaf starts cut, no entrance, the reveal is a fade.
 */

const EASE = [0.2, 0.7, 0.2, 1] as const
const SLOW = [0.16, 1, 0.3, 1] as const
const LOAF = '/media/loaf/loaf-side-paper.jpg' // 1600 × 451, the loaf on the paper colour; each slice shows its own strip
const RATIO = 0.2819 // loaf height ÷ width
const N = services.length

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

type Phase = 'hidden' | 'enter' | 'cut' | 'split'

/** Loaf row widths: big (nothing picked, fills the screen) and small (a service is open below it). */
function useLoafWidths(ref: React.RefObject<HTMLDivElement | null>, gaps: number, wide: boolean) {
  const [w, setW] = useState({ big: 0, small: 0 })
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const measure = () => {
      const W = el.clientWidth
      const H = window.innerHeight
      if (!wide) return setW({ big: W, small: W })
      const bigH = Math.min(Math.max(H * 0.42, 170), 430)
      const smallH = Math.min(Math.max(H * 0.15, 86), 140)
      setW({ big: Math.min(W, bigH / RATIO + gaps), small: Math.min(W, smallH / RATIO + gaps) })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [ref, gaps, wide])
  return w
}

export function ServicesReveal() {
  const reduce = useReducedMotion()
  const wide = useMediaQuery('(min-width: 1024px)')
  const [active, setActive] = useState<number | null>(null)
  const open = active !== null
  const s = open ? services[active] : null

  const stageGap = wide ? 30 : 8
  const innerGap = wide ? 12 : 4
  const gaps = (STAGES.length - 1) * stageGap + (N - STAGES.length) * innerGap

  const stageRef = useRef<HTMLDivElement>(null)
  const widths = useLoafWidths(stageRef, gaps, wide)

  // the load sequence, slow: rise in large, knife lines, then the slices part one by one
  const loafRef = useRef<HTMLDivElement>(null)
  const seen = useInView(loafRef, { once: true, amount: 0.5 })
  const [phase, setPhase] = useState<Phase>('hidden')
  useEffect(() => {
    if (reduce) return setPhase('split')
    if (!seen) return
    setPhase('enter')
    const t1 = setTimeout(() => setPhase('cut'), 1500)
    const t2 = setTimeout(() => setPhase('split'), 2500)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [seen, reduce])
  const split = phase === 'split'

  useEffect(() => {
    services.forEach((svc) => {
      const img = new Image()
      img.src = svc.media.src
    })
  }, [])

  // Esc closes the open service
  useEffect(() => {
    if (!open) return
    const onKey = (e: globalThis.KeyboardEvent) => e.key === 'Escape' && setActive(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const onSliceKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = N - 1
    const to = { ArrowRight: i === last ? 0 : i + 1, ArrowLeft: i === 0 ? last : i - 1, Home: 0, End: last }[e.key]
    if (to === undefined) return
    e.preventDefault()
    e.currentTarget.closest('[data-loaf]')?.querySelector<HTMLElement>(`[data-i="${to}"]`)?.focus()
  }

  const spring = { type: 'spring', stiffness: 90, damping: 18, mass: 1 } as const
  const rowW = open ? widths.small : widths.big

  return (
    <section id="capabilities" data-theme="light" aria-labelledby="cap-title" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-paper text-ink">
      <div className="shell flex flex-1 flex-col pb-10 pt-20 md:pt-24 lg:pb-12">
        {/* a quiet header, so the loaf owns the screen */}
        <motion.div
          className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <div>
            <SectionLabel className="text-label">The entire funnel</SectionLabel>
            <h2 id="cap-title" className="mt-3 text-[clamp(26px,3vw,44px)] font-semibold leading-[1.05] tracking-[-0.035em]">
              One team. One dashboard. One number.
            </h2>
          </div>
          <p className="t-label max-w-[46ch] text-[11px] text-ink/55">Eight services, six stages, one loaf. Pick a slice.</p>
        </motion.div>

        <div ref={stageRef} className="flex flex-1 flex-col">
          {/* the loaf: centred in the screen until a slice is picked, then up top with the service below */}
          <motion.div
            layout="position"
            transition={{ duration: reduce ? 0 : 0.9, ease: SLOW }}
            className={cn('flex w-full flex-col items-center', open ? 'flex-none pt-10 lg:pt-14' : 'flex-1 justify-center pb-10 pt-14 lg:pt-20')}
          >
            <motion.div
              ref={loafRef}
              data-loaf
              role="group"
              aria-label="Services, one per slice"
              className="@container flex items-start justify-center"
              style={{ '--gaps': `${gaps}px`, width: rowW || '100%' } as CSSProperties}
              initial={false}
              animate={
                phase === 'hidden'
                  ? { opacity: 0, y: 80, scale: 0.9, filter: 'blur(18px)' }
                  : { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', width: rowW || undefined }
              }
              transition={{
                default: { duration: reduce ? 0 : 1.4, ease: SLOW },
                width: { duration: reduce ? 0 : 0.9, ease: SLOW },
              }}
            >
              {STAGES.map((st, si) => {
                const stageOn = open && st.items.includes(active)
                return (
                  <motion.div
                    key={st.name}
                    className="flex flex-none flex-col items-center"
                    initial={false}
                    animate={{ marginLeft: si > 0 && split ? stageGap : 0 }}
                    transition={{ ...spring, delay: split && !reduce ? st.items[0] * 0.22 : 0 }}
                  >
                    <div className="flex">
                      {st.items.map((i, k) => {
                        const on = active === i
                        const svc = services[i]
                        return (
                          <motion.button
                            key={svc.id}
                            type="button"
                            data-i={i}
                            aria-pressed={on}
                            aria-controls="svc-reveal"
                            aria-label={`${svc.name}, stage ${si + 1}: ${st.name}`}
                            onClick={() => setActive(on ? null : i)}
                            onKeyDown={(e) => onSliceKey(e, i)}
                            disabled={!split}
                            className="group relative w-[calc((100cqw_-_var(--gaps))/8)] flex-none cursor-pointer outline-none disabled:cursor-default focus-visible:[&>span:nth-child(2)]:ring-2 focus-visible:[&>span:nth-child(2)]:ring-ink"
                            initial={false}
                            animate={{
                              marginLeft: k > 0 && split ? innerGap : 0,
                              y: on ? (wide ? -12 : -6) : 0,
                              opacity: open && !on ? 0.55 : 1,
                            }}
                            whileHover={split && !on ? { y: wide ? -10 : -4, opacity: 1 } : undefined}
                            transition={{ ...spring, delay: split && !reduce && k > 0 && !open ? i * 0.22 : 0 }}
                          >
                            {/* service name above its slice: all of them on the big loaf, only the open one on the small loaf */}
                            <span
                              aria-hidden
                              className={cn(
                                't-label pointer-events-none absolute bottom-full left-1/2 mb-3 hidden -translate-x-1/2 whitespace-nowrap transition-[color,opacity] duration-500 lg:block',
                                open ? 'text-[10px]' : 'text-[12px]',
                                on ? 'text-orange' : 'text-ink/55 group-hover:text-ink',
                                split && (!open || on) ? 'opacity-100' : 'opacity-0',
                              )}
                              style={{ transitionDelay: split && !open ? `${0.4 + i * 0.22}s` : '0s' }}
                            >
                              {SHORT[svc.id]}
                            </span>
                            <span
                              className="relative block h-[calc((100cqw_-_var(--gaps))/8*2.255)] w-full overflow-hidden rounded-[4px] bg-no-repeat shadow-[0_28px_50px_-24px_rgba(0,0,0,0.35)]"
                              style={{ backgroundImage: `url(${LOAF})`, backgroundSize: `${N * 100}% 100%`, backgroundPosition: `${(i / (N - 1)) * 100}% 0` }}
                            >
                              <motion.span
                                aria-hidden
                                className="absolute inset-0 bg-orange mix-blend-color"
                                initial={false}
                                animate={{ opacity: on ? 0.92 : 0 }}
                                transition={{ duration: 0.5 }}
                              />
                              <span aria-hidden className="absolute inset-0 transition-colors duration-300 group-hover:bg-white/[0.1]" />
                              {/* the knife: a bright line runs slowly down each cut before the loaf comes apart */}
                              {i > 0 && !reduce && (
                                <motion.span
                                  aria-hidden
                                  className="absolute inset-y-0 left-0 w-[2px] origin-top bg-white shadow-[0_0_14px_3px_rgba(255,255,255,0.75)]"
                                  initial={{ scaleY: 0, opacity: 0 }}
                                  animate={phase === 'cut' ? { scaleY: 1, opacity: 1 } : phase === 'split' ? { scaleY: 1, opacity: 0 } : { scaleY: 0, opacity: 0 }}
                                  transition={phase === 'cut' ? { duration: 0.5, delay: (i - 1) * 0.07, ease: EASE } : { duration: 0.4 }}
                                />
                              )}
                            </span>
                          </motion.button>
                        )
                      })}
                    </div>
                    {/* stage name under its chunk, on the big loaf (desktop) */}
                    <span
                      aria-hidden
                      className={cn(
                        't-label mt-5 hidden whitespace-nowrap text-center text-[11px] transition-[opacity,color] duration-500 lg:block',
                        stageOn ? 'text-ink' : 'text-ink/45',
                        open ? 'lg:hidden' : split ? 'opacity-100' : 'opacity-0',
                      )}
                      style={{ transitionDelay: split && !open ? `${0.6 + st.items[0] * 0.22}s` : '0s' }}
                    >
                      {st.name}
                    </span>
                  </motion.div>
                )
              })}
            </motion.div>

            {/* what to do, once the loaf has come apart */}
            <AnimatePresence initial={false}>
              {split && !open && (
                <motion.p
                  key="hint"
                  className="t-label mt-8 text-center text-[11px] text-ink/55 lg:mt-6"
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0, transition: { duration: 0.6, delay: reduce ? 0 : 2.2 } }}
                  exit={{ opacity: 0, transition: { duration: 0.2 } }}
                >
                  <span className="text-orange">●</span> Tap a slice to open it
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>

          {/* the service, revealed only once a slice is picked */}
          <AnimatePresence mode="popLayout" initial={false}>
            {s && (
              <motion.div
                key="reveal"
                id="svc-reveal"
                role="region"
                aria-label={s.name}
                aria-live="polite"
                className="mt-8 grid flex-1 gap-7 lg:mt-10 lg:grid-cols-12 lg:gap-10"
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 48, filter: 'blur(12px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: 24, filter: 'blur(8px)', transition: { duration: 0.3 } }}
                transition={{ duration: reduce ? 0.2 : 0.8, delay: reduce ? 0 : 0.25, ease: SLOW }}
              >
                <GlitchSwap
                  id={s.id}
                  media={s.media}
                  reduce={reduce}
                  className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-cobalt md:aspect-[16/9] lg:order-2 lg:col-span-7 lg:aspect-auto lg:h-full lg:min-h-[260px]"
                />
                <div className="flex min-w-0 flex-col lg:order-1 lg:col-span-5 lg:py-2">
                  <div className="t-label flex items-center justify-between gap-3 text-[10px] md:text-[11px]">
                    <span className="rounded-full border border-ink/15 px-3 py-1.5">
                      Stage {String(STAGES.findIndex((st) => st.items.includes(active!)) + 1).padStart(2, '0')} · {s.stage}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActive(null)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-2 text-ink/60 transition-colors hover:text-ink"
                    >
                      Close <X className="size-3.5" strokeWidth={1.75} aria-hidden />
                    </button>
                  </div>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div key={s.id} exit={{ opacity: 0, y: -8, transition: { duration: 0.2 } }}>
                      <h3 className="mt-5 text-[clamp(32px,3.4vw,56px)] font-semibold leading-[1.02] tracking-[-0.035em]">
                        <TextAnimate as="span" by="word" animation="blurInUp" duration={0.55} startOnView={false} once accessible={false}>
                          {s.name}
                        </TextAnimate>
                      </h3>
                      <motion.p
                        className="mt-4 max-w-[46ch] text-[17px] leading-relaxed text-pretty text-body"
                        initial={reduce ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3, ease: EASE }}
                      >
                        {s.body}
                      </motion.p>
                      <motion.div initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 0.45 }}>
                        <ServiceLinks svc={s} />
                      </motion.div>
                    </motion.div>
                  </AnimatePresence>
                  <p className="t-label mt-auto hidden pt-8 text-[10px] text-ink/45 lg:block">
                    {String(active! + 1).padStart(2, '0')} / {String(N).padStart(2, '0')} · Pick another slice, or Esc to close
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

function ServiceLinks({ svc }: { svc: (typeof services)[number] }) {
  if (!svc.project && !svc.href) return null
  return (
    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-1">
      {svc.project && (
        <a href={svc.project.href} className="t-label inline-flex min-h-[40px] items-center gap-1 text-ink underline-offset-4 hover:underline">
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
