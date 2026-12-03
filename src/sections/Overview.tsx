import { useRef, useState, type CSSProperties } from 'react'
import { motion, useInView, useMotionValueEvent, useTransform, type MotionValue } from 'motion/react'
import { usePrefersReducedMotion } from '@/components/brand/hooks'
import { useScrollScrub } from '@/components/brand/useScrollScrub'
import { STEP_CARDS } from '@/components/brand/StepCards'
import { about } from '@/content/site'

/*
 * Overview: a pinned scroll scene between the client rail and "Who we are".
 *   0.00–0.10  the Xtracut mark, whole, in solid white
 *   0.10–0.28  it splits along its seam: the V lifts up and right, the Λ drops down and left
 *   0.28–0.58  the two pieces slide off the sides of the screen
 *   0.30–0.60  the overview line (about.overview) fills in letter by letter, grey to white
 *   0.62–0.70  the ground turns from black to paper white, and the line from white to ink
 *   0.72–0.92  three step cards, one per promise in the line, arrive one by one; as each lands,
 *              its phrase in the line turns cobalt. Each card mounts only when reached, so its live loop starts in view.
 * Desktop shows the steps inside the scene. Phones and tablets don't have the height for that, so the steps follow
 * the scene as a stacked list, each arriving as it scrolls into view.
 * Reduced motion: no pin, the line and the three steps, static.
 */

// the mark is two pieces meeting along a dark seam that runs from 33.4% down the left edge to 68.1% down the right
// (measured on public/brand/xtracut-mark.png, 291 × 311). Clipping one image along that line gives each piece.
const TOP_PIECE = 'polygon(0 0, 100% 0, 100% 68.1%, 0 33.4%)' // the V
const BOTTOM_PIECE = 'polygon(0 33.4%, 100% 68.1%, 100% 100%, 0 100%)' // the Λ

// solid white: the mark's own alpha as a mask over a white fill (was brushed silver until Dec 2026). The PNG's body is
// only ~65–75% opaque, so the mask is stacked four times (masks add up) to reach ~99% while keeping its soft edges.
const MARK_MASK = Array(4).fill('url(/brand/xtracut-mark.png)').join(', ')
const METAL: CSSProperties = {
  background: '#ffffff',
  WebkitMaskImage: MARK_MASK,
  maskImage: MARK_MASK,
  WebkitMaskSize: '100% 100%',
  maskSize: '100% 100%',
  WebkitMaskRepeat: 'no-repeat',
  maskRepeat: 'no-repeat',
}

const STEPS = about.overviewSteps
const TEXT = about.overview
const WORDS = TEXT.split(' ')
// each letter's index in the whole line, so the fill runs letter by letter across words
const STARTS = WORDS.reduce<number[]>((acc, _w, i) => [...acc, i ? acc[i - 1] + WORDS[i - 1].length : 0], [])
const LETTERS = TEXT.replace(/ /g, '').length
// which step (if any) each word belongs to, from the phrases in the content
const WORD_STEP: (number | null)[] = WORDS.map(() => null)
STEPS.forEach((s, si) => {
  const pw = s.phrase.split(' ')
  const at = WORDS.findIndex((_, k) => pw.every((w, j) => WORDS[k + j] === w))
  if (at >= 0) pw.forEach((_, j) => (WORD_STEP[at + j] = si))
})

const TEXT_FROM = 0.3
const TEXT_TO = 0.6
const BG_FROM = 0.62
const BG_TO = 0.7
// the text flips from white to ink in a short step at the fade's midpoint, so it never sits grey on grey
const FLIP_FROM = 0.655
const FLIP_TO = 0.668
const STEP_AT = [0.72, 0.8, 0.88] // one after another
const STEP_IN = 0.04
const PAPER = '#F6F5F1' // the site's white (Results, Industries)
const COBALT = [30, 64, 255]
const clamp01 = (v: number) => Math.min(1, Math.max(0, v))

export function Overview() {
  const ref = useRef<HTMLElement>(null)
  const reduced = usePrefersReducedMotion()
  const p = useScrollScrub(ref, { enabled: !reduced, start: 'top top', end: 'bottom bottom', scrub: 0.6 })

  // pieces: a small split first, then off the sides (vw so they clear the screen at any width)
  const topX = useTransform(p, [0, 0.1, 0.28, 0.58], ['0vw', '0vw', '6vw', '78vw'])
  const topY = useTransform(p, [0, 0.1, 0.28, 0.58], ['0svh', '0svh', '-7svh', '-14svh'])
  const topR = useTransform(p, [0.1, 0.58], [0, 14])
  const botX = useTransform(p, [0, 0.1, 0.28, 0.58], ['0vw', '0vw', '-6vw', '-78vw'])
  const botY = useTransform(p, [0, 0.1, 0.28, 0.58], ['0svh', '0svh', '7svh', '14svh'])
  const botR = useTransform(p, [0.1, 0.58], [0, -14])
  const markScale = useTransform(p, [0, 0.28], [1, 0.92])
  const textO = useTransform(p, [0.26, 0.34], [0, 1])
  const textY = useTransform(p, [0.26, 0.38], [24, 0])
  const ground = useTransform(p, [BG_FROM, BG_TO], ['#000000', PAPER])
  const labelColor = useTransform(p, [FLIP_FROM, FLIP_TO], ['rgba(255,255,255,0.6)', 'rgba(0,0,0,0.55)'])
  const rowO = useTransform(p, [BG_TO - 0.02, BG_TO], [0, 1])

  if (reduced) {
    return (
      <section data-theme="light" aria-labelledby="overview-title" className="bg-paper py-[var(--section-y)] text-ink">
        <div className="shell">
          <div className="mx-auto max-w-[30ch] text-[clamp(28px,3.2vw,46px)] font-light leading-[1.18] tracking-[-0.025em]">
            <h2 id="overview-title" className="t-label text-label">
              Overview
            </h2>
            <p className="mt-5">{TEXT}</p>
          </div>
          <ol className="mx-auto mt-12 grid max-w-[1040px] gap-6 lg:grid-cols-3">
            {STEP_CARDS.map((Card, i) => (
              <li key={i}>
                <Card />
              </li>
            ))}
          </ol>
        </div>
      </section>
    )
  }

  return (
    <>
      <section ref={ref} data-theme="dark" aria-labelledby="overview-title" className="relative h-[220vh] bg-ink text-white md:h-[240vh] lg:h-[340vh]">
        <motion.div style={{ backgroundColor: ground }} className="sticky top-0 h-[100svh] overflow-x-clip">
          {/* the mark, split into its two pieces */}
          {/* centred by flex, not translate: Motion owns these layers' transforms */}
          <div aria-hidden className="absolute inset-0 flex items-center justify-center">
            <motion.div style={{ scale: markScale }} className="relative aspect-[291/311] w-[min(52vw,240px)] lg:w-[min(24vw,300px)]">
              <motion.div className="absolute inset-0" style={{ x: topX, y: topY, rotate: topR }}>
                <div className="size-full" style={{ ...METAL, clipPath: TOP_PIECE }} />
              </motion.div>
              <motion.div className="absolute inset-0" style={{ x: botX, y: botY, rotate: botR }}>
                <div className="size-full" style={{ ...METAL, clipPath: BOTTOM_PIECE }} />
              </motion.div>
            </motion.div>
          </div>

          {/* the statement, centred, filling in as you scroll */}
          <div className="absolute inset-0 flex items-center pt-[var(--header-h)]">
            <motion.div style={{ opacity: textO, y: textY }} className="shell w-full">
              {/* left-aligned in a centred block, light weight: a sentence to read, not a headline */}
              <div className="mx-auto max-w-[30ch] text-[clamp(28px,min(3.2vw,5.6svh),46px)] leading-[1.18] tracking-[-0.025em]">
                <motion.h2 id="overview-title" style={{ color: labelColor }} className="t-label">
                  Overview
                </motion.h2>
                <p className="mt-5 font-light">
                  <span className="sr-only">{TEXT}</span>
                  <span aria-hidden>
                    {WORDS.map((w, i) => (
                      <Word key={i} p={p} start={STARTS[i]} word={w} step={WORD_STEP[i]} />
                    ))}
                  </span>
                </p>
              </div>

              {/* the three steps (desktop), arriving one by one. Screen readers get the
                  same steps as a plain list below, so this row is hidden from them */}
              <motion.div aria-hidden style={{ opacity: rowO }} className="relative mx-auto mt-[min(3rem,5svh)] hidden max-w-[1040px] lg:block">
                <ol className="relative grid grid-cols-3 gap-6">
                  {STEPS.map((s, i) => (
                    <StepSlot key={s.n} p={p} i={i} />
                  ))}
                </ol>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        <ol className="sr-only">
          {STEPS.map((s) => (
            <li key={s.n}>
              {s.title}. {s.body}
            </li>
          ))}
        </ol>
      </section>

      {/* phones and tablets: the steps follow the scene on the same paper ground; Model (also paper) brings the gap below */}
      <div aria-hidden className="bg-paper pb-4 pt-4 text-ink lg:hidden">
        <div className="shell">
          <ol className="relative mx-auto flex max-w-[560px] flex-col gap-6">
            {STEPS.map((s, i) => (
              <StackedStep key={s.n} i={i} />
            ))}
          </ol>
        </div>
      </div>
    </>
  )
}

// a word never breaks across lines; its letters light up one after another
function Word({ p, start, word, step }: { p: MotionValue<number>; start: number; word: string; step: number | null }) {
  return (
    <>
      <span className="inline-block whitespace-nowrap">
        {[...word].map((ch, j) => (
          <Letter key={j} p={p} n={start + j} ch={ch} step={step} />
        ))}
      </span>{' '}
    </>
  )
}

// lit = how far this letter has filled in; flip = white text → ink as the ground turns paper;
// then, if the letter is part of a step's phrase, ink → cobalt as that step arrives
function Letter({ p, n, ch, step }: { p: MotionValue<number>; n: number; ch: string; step: number | null }) {
  const span = (TEXT_TO - TEXT_FROM) / LETTERS
  const at = TEXT_FROM + n * span
  const color = useTransform(p, (v) => {
    const lit = clamp01((v - at) / (span * 4))
    const c = 255 * (1 - clamp01((v - FLIP_FROM) / (FLIP_TO - FLIP_FROM)))
    const k = step === null ? 0 : clamp01((v - STEP_AT[step]) / STEP_IN)
    const [r, g, b] = [c + (COBALT[0] - c) * k, c + (COBALT[1] - c) * k, c + (COBALT[2] - c) * k].map(Math.round)
    return `rgba(${r},${g},${b},${(0.22 + 0.78 * lit).toFixed(3)})`
  })
  return <motion.span style={{ color }}>{ch}</motion.span>
}

// desktop: one step in the scene. It mounts when reached (so its live loop starts in view), then fades and rises
// with the scroll, so scrolling back takes it away again
function StepSlot({ p, i }: { p: MotionValue<number>; i: number }) {
  const at = STEP_AT[i]
  const [on, setOn] = useState(false)
  useMotionValueEvent(p, 'change', (v) => {
    if (v >= at !== on) setOn(v >= at)
  })
  const opacity = useTransform(p, [at, at + STEP_IN], [0, 1])
  const y = useTransform(p, [at, at + STEP_IN], [28, 0])
  const Card = STEP_CARDS[i]
  return (
    <li className="flex flex-col">
      <motion.div style={{ opacity, y }} className="min-h-[300px] flex-1">
        {on && <Card />}
      </motion.div>
    </li>
  )
}

// phones and tablets: a stacked step that arrives as it scrolls into view
function StackedStep({ i }: { i: number }) {
  const ref = useRef<HTMLLIElement>(null)
  const seen = useInView(ref, { once: true, amount: 0.35 })
  const Card = STEP_CARDS[i]
  return (
    <li ref={ref} className="relative flex flex-col">
      <motion.div initial={{ opacity: 0, y: 28 }} animate={seen ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }} className="min-h-[280px]">
        {seen && <Card />}
      </motion.div>
    </li>
  )
}
