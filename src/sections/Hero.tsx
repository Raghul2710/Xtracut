import { useRef } from 'react'
import { motion, useTransform, type MotionValue } from 'motion/react'
import { ButtonLink } from '@/components/brand'
import { AntiMetalButton } from '@/components/ui/anti-metal-button'
import { HeroMedia, type HeroMediaSource } from '@/components/brand/HeroMedia'
import { usePrefersReducedMotion } from '@/components/brand/hooks'
import { useScrollScrub } from '@/components/brand/useScrollScrub'
import { LandWords, WORD_STEP } from '@/components/brand/text'
import { HERO_CARDS } from '@/components/brand/HeroCards'
import { hero } from '@/content/site'

const EASE = [0.2, 0.7, 0.2, 1] as const

// Phase 2 hero film (Higgsfield, 1 Dec 2026): locked camera, slices land on the loaf, one lifts away.
const DESKTOP: HeroMediaSource = {
  poster: '/media/hero2/wide/poster-start.webp',
  reducedPoster: '/media/hero2/wide/poster-end.webp',
  width: 1920,
  height: 1080,
  fit: 'cover',
  focusX: 0.5,
  focusY: 0.4,
  fieldColor: '#121fca',
  sequence: { base: '/media/hero2/wide/frames/f', count: 121, width: 1600, height: 900 },
}
// The vertical film came back framed ~1.5x closer than its keyframes (loaf base at 93% of the frame),
// so on phones it sits as a 'field' box: 63% of the hero tall, loaf base at ~62%, edges fading into the sampled cobalt.
const MOBILE: HeroMediaSource = {
  poster: '/media/hero2/tall/poster-start.webp',
  reducedPoster: '/media/hero2/tall/poster-end.webp',
  width: 1080,
  height: 1920,
  fit: 'field',
  fieldTop: 3.5,
  fieldHeight: 63,
  fieldColor: '#1630d9',
  sequence: { base: '/media/hero2/tall/frames/f', count: 80, width: 720, height: 1280 },
}

/*
 * Scroll choreography (p = 0..1 across the pinned range)
 *   0.00–0.14  headline + CTAs, scroll cue          video holds on the plain loaf
 *   0.16–0.36  beat 01 "Your base"                  still the plain loaf
 *   0.38–0.64  beat 02 "The extra"                  slices land one by one
 *   0.66–0.84  beat 03 "Our slice"                  one slice lifts away
 *   0.86–1.00  "Your loaf. Our slice." + CTA        camera settles back
 */
const BEATS: [number, number, number, number][] = [
  [0.15, 0.2, 0.32, 0.37],
  [0.37, 0.42, 0.6, 0.65],
  [0.65, 0.7, 0.81, 0.86],
]

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduced = usePrefersReducedMotion()
  const p = useScrollScrub(ref, { enabled: !reduced, start: 'top top', end: 'bottom bottom', scrub: 0.7 })

  const frames = useTransform(p, [0, 0.36, 0.66, 0.86, 1], [0, 0.1, 0.72, 1, 1])
  const camera = useTransform(p, [0, 0.86, 1], [1.1, 1.02, 1])
  const copyO = useTransform(p, [0, 0.1, 0.16], [1, 1, 0])
  const copyY = useTransform(p, [0, 0.16], [0, -40])
  const cueO = useTransform(p, [0, 0.06], [1, 0])
  const chipsO = useTransform(p, [0, 0.1], [1, 0])
  const endO = useTransform(p, [0.86, 0.93], [0, 1])
  const endY = useTransform(p, [0.86, 0.93], [24, 0])
  const rail = useTransform(p, [0.15, 0.86], [0, 1])
  const railO = useTransform(p, [0.1, 0.16, 0.84, 0.88], [0, 1, 1, 0])

  return (
    <section
      id="top"
      ref={ref}
      data-theme="dark"
      aria-labelledby="hero-title"
      className={reduced ? 'relative bg-ink text-white' : 'relative h-[320vh] bg-ink text-white lg:h-[400vh]'}
    >
      <div className="sticky top-0 isolate h-[100svh] min-h-[600px] overflow-hidden">
        <HeroMedia
          mode="sequence"
          progress={frames}
          parallax={reduced ? undefined : { scale: camera }}
          label="An ordinary loaf of bread on a cobalt studio ground. As you scroll, orange slices of extra land on it one by one and one slice lifts away."
          desktop={DESKTOP}
          mobile={MOBILE}
        />

        {/* cinematic overlays */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.45),transparent)]" />
        {/* bottom shade for the copy. Phones get a shorter, lighter one so the lower screen stays cobalt, not a black block;
            it still ends in black so the strip uncovered when the address bar hides (100lvh − 100svh) blends in */}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,transparent_58%,rgba(0,0,0,0.35)_74%,rgba(0,0,0,0.8)_92%,#000_100%)] lg:bg-[linear-gradient(to_bottom,transparent_40%,rgba(0,0,0,0.5)_64%,rgba(0,0,0,0.9)_86%,#000_100%)]" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 hidden w-[42%] bg-[linear-gradient(to_right,rgba(0,0,0,0.45),transparent)] lg:block" />

        {/* floating tags + their UI cards (desktop, first beat only) */}
        {!reduced && (
          <motion.ul aria-hidden style={{ opacity: chipsO }} className="pointer-events-none absolute inset-0 hidden md:block">
            {hero.chips.slice(0, 4).map((c, i) => {
              const Card = HERO_CARDS[i]
              return (
              <motion.li
                key={c}
                className="absolute"
                // corners only: the centre column (loaf, headline, CTAs) stays clear. Right-side chips are pinned by `right`
                style={[{ left: '7%', top: '15%' }, { right: '7%', top: '14%' }, { left: '3.5%', top: '50%' }, { right: '3.5%', top: '49%' }][i]}
                initial={{ opacity: 0, y: 10, scale: 0.85 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 320, damping: 22, delay: 0.9 + i * 0.12 }}
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/35 py-1.5 pl-1.5 pr-3.5 text-[12px] font-medium text-white/90">
                  <span className="grid size-5 place-items-center rounded-full bg-white">
                    <span className="size-1.5 rounded-full bg-cobalt" />
                  </span>
                  {c}
                </span>
                {/* the card hangs under its chip; right-side cards align to the chip's right edge */}
                <div className={i % 2 === 1 ? 'absolute right-0 top-full mt-3 hidden lg:block' : 'absolute left-0 top-full mt-3 hidden lg:block'}>
                  <Card delay={1.15 + i * 0.18} side={i % 2 === 1 ? 'right' : 'left'} />
                </div>
              </motion.li>
              )
            })}
          </motion.ul>
        )}

        {/* opening copy */}
        <motion.div style={reduced ? undefined : { opacity: copyO, y: copyY }} className="shell absolute inset-x-0 bottom-[9svh] text-center">
          <h1 id="hero-title" className="t-hero mx-auto max-w-[15ch]">
            <span className="sr-only">We only earn on the extra.</span>
            <LandWords text="We only earn" delay={0.15} className="block" />
            <span aria-hidden className="block">
              <LandWords text="on" delay={0.15 + 3 * WORD_STEP} />{' '}
              <LandWords text="the extra." delay={0.15 + 4 * WORD_STEP} className="text-orange" />
            </span>
          </h1>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.75, ease: EASE }}>
            <p className="t-lead mx-auto mt-5 max-w-[30rem] text-white/80">{hero.sub}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ButtonLink href="#model" variant="secondary" arrow={false} className="h-11 w-full rounded-xl sm:w-auto">
                See how it works
              </ButtonLink>
              <AntiMetalButton href="#contact" tone="onDark" className="w-full justify-center sm:w-auto">
                Let’s talk revenue
              </AntiMetalButton>
            </div>
          </motion.div>
        </motion.div>

        {/* scroll cue */}
        {!reduced && (
          <motion.div aria-hidden style={{ opacity: cueO }} className="t-label absolute bottom-4 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-white/60 md:flex">
            <span className="h-px w-8 bg-white/40" /> Scroll to see the extra <span className="h-px w-8 bg-white/40" />
          </motion.div>
        )}

        {/* story beats */}
        {!reduced && (
          <div className="shell pointer-events-none absolute inset-x-0 bottom-[10svh] lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2">
            <div className="relative max-w-[22rem] max-lg:mx-auto max-lg:text-center lg:pl-6">
              {/* progress rail (desktop) */}
              <motion.div aria-hidden style={{ opacity: railO }} className="absolute left-0 top-1 hidden h-[calc(100%-4px)] w-px bg-white/20 lg:block">
                <motion.div style={{ scaleY: rail }} className="h-full w-px origin-top bg-white" />
              </motion.div>
              <div className="relative min-h-[150px]">
                {hero.beats.map((b, i) => (
                  <Beat key={b.n} p={p} range={BEATS[i]} beat={b} />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* closing line */}
        {!reduced && (
          <motion.div style={{ opacity: endO, y: endY }} className="shell absolute inset-x-0 bottom-[10svh] text-center">
            <p className="t-hero">
              Your loaf. <span className="text-orange">Our slice.</span>
            </p>
            <div className="mt-7 flex justify-center">
              <AntiMetalButton href="#contact" tone="onDark">
                Let’s talk revenue
              </AntiMetalButton>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  )
}

function Beat({ p, range, beat }: { p: MotionValue<number>; range: [number, number, number, number]; beat: { n: string; title: string; body: string } }) {
  const opacity = useTransform(p, range, [0, 1, 1, 0])
  const y = useTransform(p, range, [20, 0, 0, -20])
  // same "landing" feel as the headings: blurred in, sharp, blurred out
  const blur = useTransform(p, range, ['blur(6px)', 'blur(0px)', 'blur(0px)', 'blur(6px)'])
  return (
    <motion.div style={{ opacity, y, filter: blur }} className="absolute inset-x-0 top-0">
      <p className="t-label text-white/70">{beat.n} / 03</p>
      <p className="t-display mt-3">{beat.title}</p>
      <p className="t-lead mt-3 text-white/80">{beat.body}</p>
    </motion.div>
  )
}
