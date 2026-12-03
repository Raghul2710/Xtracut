import { useRef, type PointerEvent } from 'react'
import { motion, useInView, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react'
import { ButtonLink, SectionLabel, SourceLine } from '@/components/brand'
import { FrameSequence } from '@/components/brand/FrameSequence'
import { Heading, Reveal, useIsDesktop, usePrefersReducedMotion } from '@/components/brand/motion'
import { leak } from '@/content/site'

const SCENE =
  'A calm receptionist sits at a white desk in a cobalt lobby while a crack opens in the wall and blank enquiry sheets pour out across the floor.'

export function Leak() {
  const band = useRef<HTMLDivElement>(null)
  const desktop = useIsDesktop()
  const reduced = usePrefersReducedMotion()
  const near = useInView(band, { margin: '80% 0px', once: true })
  // scrub the leak while the band travels through the viewport — no pinning
  const { scrollYProgress } = useScroll({ target: band, offset: ['start 0.9', 'end 0.35'] })
  const frames = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section id="leak" data-theme="dark" aria-labelledby="leak-title" className="bg-ink text-white">
      <div ref={band} className="relative isolate h-[88svh] min-h-[560px] overflow-hidden max-md:h-auto max-md:min-h-0">
        {/* media */}
        <div className="absolute inset-0 max-md:relative max-md:aspect-[4/5]">
          <img
            src={desktop ? '/media/leak/poster.webp' : '/media/leak/poster-mobile.webp'}
            alt={reduced ? SCENE : ''}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-[60%_50%]"
          />
          {!reduced && (
            <FrameSequence
              base="/media/leak/frames/f"
              count={91}
              width={1600}
              height={900}
              progress={frames}
              load={near}
              focusX={desktop ? 0.62 : 0.66}
              label={SCENE}
              className="absolute inset-0 h-full w-full"
            />
          )}
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.72)_0%,rgba(0,0,0,0.35)_38%,transparent_62%)] max-md:hidden" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(to_bottom,transparent,#000)]" />
          <div aria-hidden className="absolute inset-x-0 top-0 h-24 bg-[linear-gradient(to_bottom,#000,transparent)]" />
        </div>

        {/* copy */}
        <div className="shell relative flex h-full flex-col justify-center max-md:-mt-28 max-md:pb-4">
          <div className="max-w-[30rem]">
            <SectionLabel className="text-white/70">{leak.kicker.replace(/^\d+ · /, '')}</SectionLabel>
            <Heading id="leak-title" className="t-display mt-5">
              {leak.headline}
            </Heading>
            <p className="t-h2 mt-2 text-white/70">{leak.sub}</p>
            <Reveal stagger={0.07} delay={0.2} className="mt-8 flex flex-wrap gap-2">
              {leak.problems.map((p) => (
                <span key={p} className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-3.5 py-2 text-[13px] text-white/90">
                  <span aria-hidden className="size-1.5 rounded-full bg-white/70" />
                  {p.replace(/\.$/, '')}
                </span>
              ))}
            </Reveal>
          </div>
        </div>
      </div>

      {/* the line + the fix, paired with a number (BB p22) */}
      <div className="shell grid grid-cols-4 items-center gap-x-5 gap-y-8 pb-14 pt-8 md:pb-16 md:grid-cols-8 lg:grid-cols-12 lg:gap-x-10 lg:pt-4">
        <Heading as="p" className="col-span-4 text-[clamp(44px,6vw,88px)] font-semibold leading-[0.95] tracking-[-0.045em] md:col-span-8 lg:col-span-6">
          {leak.line}
        </Heading>
        <Reveal className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7 xl:col-span-5 xl:col-start-8" delay={0.1}>
          <FixCard reduced={reduced} />
        </Reveal>
      </div>
    </section>
  )
}

/*
 * The fix card: frosted glass over a soft cobalt + orange glow.
 * Hover: lifts and tilts toward the pointer, a light spot follows the cursor, the rim and the glow brighten.
 * Pointer position is written to motion values (no React re-renders); reduced motion keeps it still.
 */
function FixCard({ reduced }: { reduced: boolean }) {
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const hover = useMotionValue(0)
  const SPRING = { stiffness: 220, damping: 22, mass: 0.6 }
  const sx = useSpring(mx, SPRING)
  const sy = useSpring(my, SPRING)
  const h = useSpring(hover, { stiffness: 260, damping: 26 })
  const rotateX = useTransform(() => (0.5 - sy.get()) * 7 * h.get())
  const rotateY = useTransform(() => (sx.get() - 0.5) * 9 * h.get())
  const lift = useTransform(h, [0, 1], [0, -6])
  const spotX = useTransform(sx, (v) => `${v * 100}%`)
  const spotY = useTransform(sy, (v) => `${v * 100}%`)
  const spot = useMotionTemplate`radial-gradient(420px circle at ${spotX} ${spotY}, rgba(255,255,255,0.14), transparent 60%)`
  const rim = useMotionTemplate`radial-gradient(260px circle at ${spotX} ${spotY}, rgba(255,255,255,0.55), transparent 70%)`
  const spotO = useTransform(h, [0, 1], [0, 1])

  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType === 'touch') return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width)
    my.set((e.clientY - r.top) / r.height)
  }
  const enter = (e: PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType === 'touch') return
    hover.set(1)
  }
  const leave = () => {
    hover.set(0)
    mx.set(0.5)
    my.set(0.5)
  }

  return (
    <div className="relative [perspective:1100px]">
      <motion.div
        onPointerMove={move}
        onPointerEnter={enter}
        onPointerLeave={leave}
        style={reduced ? undefined : { rotateX, rotateY, y: lift, transformStyle: 'preserve-3d' }}
        className="group card relative overflow-hidden border border-white/12 bg-white/[0.045] p-6 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9),inset_0_1px_0_0_rgba(255,255,255,0.12)] backdrop-blur-2xl backdrop-saturate-150 md:p-8"
      >
        {/* glass sheen + cursor light */}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(140deg,rgba(255,255,255,0.10)_0%,rgba(255,255,255,0.02)_38%,transparent_60%)]" />
        {!reduced && <motion.div aria-hidden style={{ background: spot, opacity: spotO }} className="pointer-events-none absolute inset-0" />}
        {/* rim light: a 1px border lit where the cursor is */}
        {!reduced && (
          <motion.div
            aria-hidden
            style={{ background: rim, opacity: spotO }}
            className="pointer-events-none absolute inset-0 rounded-[inherit] p-px [mask:linear-gradient(#000_0_0)_content-box_exclude,linear-gradient(#000_0_0)]"
          />
        )}

        <div className="relative">
          <SectionLabel className="text-white/60">The fix, with a number</SectionLabel>
          <p className="mt-4 flex flex-wrap items-baseline gap-x-4">
            <span className="text-[clamp(56px,6vw,88px)] font-semibold leading-none tracking-[-0.05em] text-orange">
              {leak.fix.number}
            </span>
            <span className="t-h3 max-w-[16ch] text-white/85">{leak.fix.text}</span>
          </p>
          <SourceLine className="text-white/55">{leak.fix.source}</SourceLine>
          <ButtonLink href="#stages" variant="secondary" className="mt-6 backdrop-blur-md">
            How we plug it
          </ButtonLink>
        </div>
      </motion.div>
    </div>
  )
}
