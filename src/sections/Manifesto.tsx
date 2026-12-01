import { useEffect, useRef } from 'react'
import { useInView } from 'motion/react'
import { SectionLabel } from '@/components/brand'
import { Heading, Reveal, useIsDesktop, usePrefersReducedMotion } from '@/components/brand/motion'
import { manifesto } from '@/content/site'

const ALT = 'A marble thumbs-up sculpture inside a glass vitrine on a white plinth in a cobalt gallery, watched by a visitor in a navy coat.'

export function Manifesto() {
  const desktop = useIsDesktop()
  const reduced = usePrefersReducedMotion()
  const frame = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const inView = useInView(frame, { amount: 0.5 })

  // plays once when in view (close-up → gallery), pauses off-screen; never autoplays for reduced motion
  useEffect(() => {
    const v = video.current
    if (!v || reduced) return
    if (inView && !v.ended) v.play().catch(() => {})
    else v.pause()
  }, [inView, reduced])

  return (
    <section id="manifesto" data-theme="dark" aria-labelledby="manifesto-title" className="bg-ink text-white">
      <div ref={frame} className="relative isolate h-[86svh] min-h-[560px] overflow-hidden max-md:h-auto max-md:min-h-0">
        <div className="absolute inset-0 max-md:relative max-md:aspect-[4/5]">
          {reduced ? (
            <img src={desktop ? '/media/museum/last.webp' : '/media/museum/poster-mobile.webp'} alt={ALT} loading="lazy" className="h-full w-full object-cover" />
          ) : (
            <video
              ref={video}
              className="h-full w-full object-cover object-[30%_50%]"
              muted
              playsInline
              preload="none"
              poster={desktop ? '/media/museum/first.webp' : '/media/museum/poster-mobile.webp'}
              aria-label={ALT}
            >
              <source src="/media/museum/museum.webm" type="video/webm" />
              <source src="/media/museum/museum.mp4" type="video/mp4" />
            </video>
          )}
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_left,rgba(0,0,0,0.7)_0%,rgba(0,0,0,0.3)_40%,transparent_65%)] max-md:hidden" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(to_bottom,transparent,#000)]" />
          <div aria-hidden className="absolute inset-x-0 top-0 h-24 bg-[linear-gradient(to_bottom,#000,transparent)]" />
        </div>

        <div className="shell relative grid h-full grid-cols-4 items-center md:grid-cols-8 lg:grid-cols-12 max-md:-mt-24 max-md:pb-6">
          <div className="col-span-4 md:col-span-6 md:col-start-3 lg:col-span-5 lg:col-start-8">
            <SectionLabel className="text-white/70">Museum of old marketing</SectionLabel>
            <Heading id="manifesto-title" className="t-display mt-5">
              {manifesto.headline}
            </Heading>
            <Reveal stagger={0.1} delay={0.2} className="mt-8 flex flex-col gap-2.5">
              {manifesto.plaques.map((p) => (
                <div key={p.title} className="max-w-[22rem] rounded-lg bg-white px-4 py-3 text-ink">
                  <p className="text-[15px] font-semibold">{p.title}</p>
                  <p className="t-label mt-0.5 text-label">{p.meta}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </div>

      <div className="shell flex flex-wrap items-end justify-between gap-6 pb-[var(--section-y)] pt-10 lg:pt-4">
        <Heading as="p" className="t-display max-w-[18ch]">
          Impressions are nice. Conversions are nicer.
        </Heading>
        <p className="t-label text-white/55">{manifesto.aside}</p>
      </div>
    </section>
  )
}
