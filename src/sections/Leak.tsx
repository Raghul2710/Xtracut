import { useRef } from 'react'
import { useInView, useScroll, useTransform } from 'motion/react'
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
      <div className="shell grid grid-cols-4 items-end gap-x-5 gap-y-10 pb-[var(--section-y)] pt-10 md:grid-cols-8 lg:grid-cols-12 lg:gap-x-10 lg:pt-6">
        <Heading as="p" className="col-span-4 text-[clamp(44px,6vw,88px)] font-semibold leading-[0.95] tracking-[-0.045em] md:col-span-8 lg:col-span-6">
          {leak.line}
        </Heading>
        <Reveal className="col-span-4 md:col-span-8 lg:col-span-5 lg:col-start-8" delay={0.1}>
          <div className="card bg-ink-3 p-6 md:p-8">
            <SectionLabel className="text-white/60">The fix, with a number</SectionLabel>
            <p className="mt-4 flex flex-wrap items-baseline gap-x-4">
              <span className="text-[clamp(56px,6vw,88px)] font-semibold leading-none tracking-[-0.05em] text-orange">{leak.fix.number}</span>
              <span className="t-h3 max-w-[16ch] text-white/85">{leak.fix.text}</span>
            </p>
            <SourceLine className="text-white/55">{leak.fix.source}</SourceLine>
            <ButtonLink href="#capabilities" variant="secondary" className="mt-6">
              How we plug it
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
