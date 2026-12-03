import { useLayoutEffect, useRef, useState, type FocusEvent, type RefObject } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { SectionLabel } from '@/components/brand'
import { Heading } from '@/components/brand/motion'
import { useMediaQuery, usePrefersReducedMotion } from '@/components/brand/hooks'
import { LEGACY, projects, type Project } from '@/content/site'

/*
 * Selected work — scroll-driven horizontal slider.
 * Base pattern: Motion "Scroll Horizontal Gallery" (motion.dev/examples/react-scroll-horizontal, picked via motion-studio):
 * tall outer block → sticky 100svh stage → track whose x follows scroll progress (useScroll + useTransform).
 * Choreography (ui-ux-pro-max: 1–2 meaningful motions per view, spring easing, parallax on media only):
 *  - focus: the card at the reading edge is full size and bright; cards waiting on the right sit slightly smaller and
 *    dimmer, cards leaving on the left fade out
 *  - the counter rolls to the current project and a 5-segment rail fills project by project
 * Layout: the card size is measured from the space left under the header, so heading, cards and captions never collide
 * on short or very wide screens. Phones, short windows and reduced motion get a native swipe row instead.
 */

const EASE = [0.2, 0.7, 0.2, 1] as const
const SPRING = { stiffness: 260, damping: 42, mass: 0.35 }
const ALL = `${LEGACY}/portfolio/`
/** caption block height under each image, in px (meta + name + 2 lines) */
const CAPTION = 150
const GAP = 32

const short = (p: Project) => `${p.category.split(' · ')[0]} · ${p.year}`

export function Work() {
  const reduced = usePrefersReducedMotion()
  const roomy = useMediaQuery('(min-width: 768px) and (min-height: 560px)')
  return (
    <section id="work" data-theme="dark" aria-labelledby="work-title" className="bg-ink text-white">
      {roomy && !reduced ? <PinnedGallery /> : <SwipeGallery />}
    </section>
  )
}

/* ---------- shared pieces ---------- */

function WorkHeading() {
  return (
    <div className="min-w-0">
      <SectionLabel className="text-white/60">Selected work</SectionLabel>
      <Heading id="work-title" className="mt-3 max-w-[24ch] text-[clamp(28px,2.6vw,44px)] font-semibold leading-[1.05] tracking-[-0.035em] [@media(min-width:768px)_and_(max-height:700px)]:text-[28px]">
        Built by the same team that runs your funnel.
      </Heading>
    </div>
  )
}

function AllProjects() {
  return (
    <a
      href={ALL}
      className="group t-label inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border border-white/20 px-5 text-white/85 transition-colors duration-200 hover:bg-white hover:text-ink"
    >
      All projects
      <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.75} aria-hidden />
    </a>
  )
}

function ProjectCard({ p, i, imageX, focus }: { p: Project; i: number; imageX?: MotionValue<string>; focus?: { scale: MotionValue<number>; opacity: MotionValue<number> } }) {
  return (
    <motion.article className="group" aria-label={`${p.client}: ${p.title}`} initial="hidden" whileInView="shown" whileHover="hover" viewport={{ once: true, amount: 0.3 }}>
      <motion.a href={p.href} className="block origin-left" tabIndex={-1} aria-hidden="true" style={focus}>
        <div className="card relative aspect-[3/2] overflow-hidden bg-[#e9e9e9]">
          <motion.div
            className="absolute inset-0 overflow-hidden"
            variants={{ hidden: { clipPath: 'inset(10% 6% 10% 6% round 20px)' }, shown: { clipPath: 'inset(0% 0% 0% 0% round 20px)' } }}
            transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
          >
            <motion.div className="absolute inset-[-2%_-8%]" style={imageX ? { x: imageX } : undefined}>
              <motion.img
                src={p.image}
                alt={`${p.client} website shown on desktop, laptop, tablet and phone`}
                width={p.width}
                height={p.height}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="h-full w-full object-cover"
                variants={{ hidden: { scale: 1.1 }, shown: { scale: 1 }, hover: { scale: 1.04 } }}
                transition={{ duration: 0.8, ease: EASE }}
              />
            </motion.div>
          </motion.div>
          {i === 0 && <span className="t-label absolute left-4 top-4 rounded-full bg-ink/85 px-3 py-1.5 text-white">Featured</span>}
        </div>
      </motion.a>

      <div className="mt-5 grid grid-cols-[1fr_auto] items-start gap-x-6">
        <p className="t-label truncate text-white/60">
          <span className="tabular-nums text-white">{String(i + 1).padStart(2, '0')}</span> · {short(p)}
        </p>
        {p.site ? (
          <a href={p.site} target="_blank" rel="noopener noreferrer" className="t-label -my-3 py-3 text-right text-white/60 underline-offset-4 hover:text-white hover:underline">
            Visit site<span className="sr-only"> of {p.client} (opens in a new tab)</span>
          </a>
        ) : (
          <span />
        )}
        <h3 className="mt-2 truncate text-[clamp(22px,1.7vw,30px)] font-semibold leading-[1.15] tracking-[-0.03em]" title={p.client}>
          {p.client}
        </h3>
        <a
          href={p.href}
          aria-label={`${p.client} project page`}
          className="row-span-2 mt-2 grid size-11 place-items-center self-start rounded-full border border-white/20 transition-colors duration-200 hover:bg-white hover:text-ink"
        >
          <motion.span variants={{ hidden: { x: 0, y: 0 }, shown: { x: 0, y: 0 }, hover: { x: 2, y: -2 } }} className="inline-flex">
            <ArrowUpRight className="size-4" strokeWidth={1.75} aria-hidden />
          </motion.span>
        </a>
        <p className="mt-2 line-clamp-2 max-w-[56ch] text-[15px] leading-relaxed text-white/60 [@media(min-width:768px)_and_(max-height:700px)]:hidden" title={p.description}>
          {p.description}
        </p>
      </div>
    </motion.article>
  )
}

/** Closing card of the row: the way out to the full portfolio. */
function EndCard() {
  return (
    <a
      href={ALL}
      className="group card flex aspect-[3/4] flex-col justify-between border border-white/15 bg-white/[0.03] p-6 transition-colors duration-300 hover:border-white/40 hover:bg-white/[0.06] md:p-7"
    >
      <span className="t-label text-white/60">More work</span>
      <span>
        <span className="block max-w-[12ch] text-[clamp(24px,2vw,34px)] font-semibold leading-[1.08] tracking-[-0.03em]">See every project on xtracut.com</span>
        <span className="t-label mt-6 inline-flex items-center gap-2 text-white/85">
          All projects
          <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.75} aria-hidden />
        </span>
      </span>
    </a>
  )
}

/* ---------- tablet + desktop: pinned, scroll-linked ---------- */

/** Rolls the current project number in from below. */
function Counter({ active, total }: { active: number; total: number }) {
  return (
    <p className="t-label flex items-center gap-2 tabular-nums text-white/60" aria-hidden>
      <span className="relative inline-block h-[1.2em] w-[2ch] overflow-hidden text-white">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span
            key={active}
            className="absolute inset-0"
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            exit={{ y: '-100%', opacity: 0 }}
            transition={{ type: 'spring', stiffness: 420, damping: 36 }}
          >
            {String(active + 1).padStart(2, '0')}
          </motion.span>
        </AnimatePresence>
      </span>
      / {String(total).padStart(2, '0')}
    </p>
  )
}

/** One rail segment per project, each filling while its project is in front. */
function Segment({ p, i, n }: { p: MotionValue<number>; i: number; n: number }) {
  const fill = useTransform(p, (v) => Math.min(1, Math.max(0, v * n - i)))
  return (
    <span className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-white/15">
      <motion.span className="absolute inset-0 origin-left rounded-full bg-white" style={{ scaleX: fill }} />
    </span>
  )
}

/** A card's focus state from where it sits on the track: 0 = at the reading edge, + waiting, − leaving. */
function useFocus(x: MotionValue<number>, offsets: RefObject<number[]>, i: number, unit: number) {
  const rel = useTransform(() => {
    const o = offsets.current
    if (!o || o[i] === undefined || !unit) return 0
    return (o[i] - o[0] + x.get()) / unit
  })
  const scale = useTransform(rel, (r) => (r >= 0 ? 1 - Math.min(r, 2) * 0.035 : 1 - Math.min(-r, 1) * 0.04))
  const opacity = useTransform(rel, (r) => (r >= 0 ? 1 - Math.min(r, 2) * 0.16 : Math.max(0.25, 1 + r * 0.75)))
  return { scale, opacity }
}

function PinnedItem({ p, i, x, offsets, unit, imageX, width, onFocus }: {
  p: Project
  i: number
  x: MotionValue<number>
  offsets: RefObject<number[]>
  unit: number
  imageX: MotionValue<string>
  width: number
  onFocus: (e: FocusEvent<HTMLLIElement>) => void
}) {
  const focus = useFocus(x, offsets, i, unit)
  return (
    <li onFocus={onFocus} className="shrink-0" style={{ width }}>
      <ProjectCard p={p} i={i} imageX={imageX} focus={focus} />
    </li>
  )
}

function PinnedGallery() {
  const outer = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const area = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLOListElement>(null)
  const offsets = useRef<number[]>([])
  const [distance, setDistance] = useState(0)
  const [cardW, setCardW] = useState(0)
  const dist = useMotionValue(0)
  const n = projects.length

  // size the cards from the room left under the heading, then measure how far the track travels
  useLayoutEffect(() => {
    const a = area.current
    const s = stage.current
    const t = track.current
    if (!a || !s || !t) return
    const measure = () => {
      // real caption height (meta + one-line name + description), falling back to the estimate before first paint
      const caps = Array.from(t.querySelectorAll('article'), (el) => el.offsetHeight - (el.firstElementChild as HTMLElement).offsetHeight)
      const cap = caps.length ? Math.max(...caps) + 8 : CAPTION
      const imgH = Math.max(160, a.clientHeight - cap)
      const w = Math.round(Math.min(imgH * 1.5, s.clientWidth * 0.6, 980))
      setCardW(w)
      offsets.current = Array.from(t.children, (c) => (c as HTMLElement).offsetLeft)
      const d = Math.max(0, Math.round(t.scrollWidth - s.clientWidth))
      dist.set(d)
      setDistance(d)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(a)
    ro.observe(t)
    return () => ro.disconnect()
  }, [dist])

  const { scrollYProgress } = useScroll({ target: outer, offset: ['start start', 'end end'] })
  const x = useSpring(
    useTransform(() => -scrollYProgress.get() * dist.get()),
    SPRING,
  )
  const imageX = useTransform(scrollYProgress, [0, 1], ['4%', '-4%'])

  const [active, setActive] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', (p) => setActive(Math.min(n - 1, Math.floor(p * n))))

  // keyboard: bring a focused card onto the stage by scrolling the page to its place on the track
  const onFocus = (e: FocusEvent<HTMLLIElement>) => {
    const o = outer.current
    const t = track.current
    if (!o || !t || !distance) return
    const first = t.firstElementChild as HTMLElement | null
    const p = Math.min(1, Math.max(0, (e.currentTarget.offsetLeft - (first?.offsetLeft ?? 0)) / distance))
    window.scrollTo({ top: o.getBoundingClientRect().top + window.scrollY + p * distance, behavior: 'instant' as ScrollBehavior })
  }

  const endW = Math.round(cardW * 0.5)

  return (
    <div ref={outer} className="relative" style={{ height: `calc(100svh + ${distance}px)` }}>
      <div
        ref={stage}
        className="sticky top-0 flex h-[100svh] flex-col overflow-hidden pb-[clamp(16px,3svh,40px)] pt-[calc(var(--header-h)+clamp(20px,4svh,48px))]"
      >
        {/* heading row */}
        <div className="shell flex items-end justify-between gap-8">
          <WorkHeading />
          <div className="flex shrink-0 items-center gap-6 pb-1">
            <Counter active={active} total={n} />
            <AllProjects />
          </div>
        </div>
        {/* project rail */}
        <div className="shell mt-[clamp(16px,3svh,32px)]">
          <div aria-hidden className="flex gap-1.5">
            {projects.map((pr, i) => (
              <Segment key={pr.slug} p={scrollYProgress} i={i} n={n} />
            ))}
          </div>
        </div>

        {/* the track fills whatever height is left */}
        <div ref={area} className="mt-[clamp(20px,4svh,44px)] flex min-h-0 flex-1 items-start">
          <motion.ol
            ref={track}
            style={{ x, gap: GAP }}
            className="flex w-max items-start pl-[max(var(--gutter),calc((100vw-1480px)/2+var(--gutter)))] pr-[var(--gutter)] will-change-transform"
          >
            {projects.map((p, i) => (
              <PinnedItem key={p.slug} p={p} i={i} x={x} offsets={offsets} unit={cardW + GAP} imageX={imageX} width={cardW} onFocus={onFocus} />
            ))}
            <li onFocus={onFocus} className="shrink-0" style={{ width: Math.max(220, endW) }}>
              <EndCard />
            </li>
          </motion.ol>
        </div>
      </div>
    </div>
  )
}

/* ---------- phones, short windows + reduced motion: native swipe row ---------- */

function SwipeGallery() {
  return (
    <div className="section-y">
      <div className="shell flex flex-wrap items-end justify-between gap-6">
        <WorkHeading />
        <AllProjects />
      </div>
      <ol
        // `relative` makes the row the containing block for absolutely positioned bits inside the cards (sr-only labels):
        // without it they escape the row's clipping and widen the page to ~1660px, so phones could pan and zoom sideways
        className="relative mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-[var(--gutter)] px-[var(--gutter)] pb-4 [scrollbar-width:thin]"
        aria-label="Projects, swipe sideways"
      >
        {projects.map((p, i) => (
          <li key={p.slug} className="w-[84vw] max-w-[520px] shrink-0 snap-start">
            <ProjectCard p={p} i={i} />
          </li>
        ))}
        <li className="w-[56vw] max-w-[320px] shrink-0 snap-start">
          <EndCard />
        </li>
      </ol>
      <p aria-hidden className="shell t-label mt-4 text-white/50">
        Swipe for more →
      </p>
    </div>
  )
}
