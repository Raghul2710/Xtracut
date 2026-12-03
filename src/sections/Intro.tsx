import { lazy, Suspense, useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { useMediaQuery } from '@/components/brand/hooks'
import { SectionLabel } from '@/components/brand'
import { Heading, Lead } from '@/components/brand/text'
import { Marquee } from '@/components/ui/marquee'
import { about } from '@/content/site'

// capability orbit: its own chunk, desktop only, mounted after hydration
const AboutOrbit = lazy(() => import('./AboutOrbit'))

const STATS = about.stats.slice(0, 3)
const STAT_LABELS = ['Founded in Chennai', 'One accountable team', 'Multi-cycle proof']

/* The client logos, straight after the hero: proof of who already works with us comes first.
   Pulled up over the hero's last strip: below its closing CTA the hero is plain black, so without this the band
   opened on an empty strip. Phones have less black under the CTA, so a smaller pull; ~40px stays clear on both. */
export function Clients() {
  return (
    <section data-theme="dark" aria-label="Clients" className="relative -mt-[3svh] bg-ink pt-3 text-white lg:-mt-[7svh]">
      <ClientRail />
    </section>
  )
}

// "Who we are": straight after the client logos, before the Overview: "who's behind this?" is the visitor's second question (UX deck)
export function Intro() {
  return (
    <section id="about" data-theme="dark" aria-labelledby="about-title" className="relative bg-ink pb-16 pt-16 text-white md:pb-20 md:pt-20">
      <div className="shell grid grid-cols-4 gap-x-5 md:grid-cols-8 lg:grid-cols-12 lg:gap-x-8">
        <div className="col-span-4 md:col-span-8 lg:col-span-4">
          <SectionLabel className="text-white/60">Who we are</SectionLabel>
          <OrbitSlot />
        </div>

        <div className="col-span-4 mt-6 md:col-span-8 lg:col-span-7 lg:col-start-6 lg:mt-0">
          <Heading id="about-title" className="t-display text-white">
            A revenue partner, paid on growth.
          </Heading>
          <Lead className="t-lead mt-6 max-w-[38rem] text-white/65" delay={0.15} duration={0.8}>
            {about.body}
          </Lead>

          <motion.div
            className="mt-12 grid grid-cols-3 gap-4 border-t border-white/12 pt-8 md:gap-8"
            initial="hidden"
            whileInView="shown"
            viewport={{ once: true, amount: 0.5 }}
            transition={{ staggerChildren: 0.08 }}
          >
            {STATS.map((s, i) => (
              <motion.div
                key={s.value}
                variants={{ hidden: { opacity: 0, y: 14 }, shown: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
              >
                <p className={`text-[clamp(32px,3.6vw,52px)] font-semibold leading-none tracking-[-0.04em] ${i === 2 ? 'text-orange' : 'text-white'}`}>{s.value}</p>
                <p className="mt-3 text-[13px] leading-snug text-white/65">{STAT_LABELS[i]}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function ClientRail() {
  return (
    // client rail: white logos straight on the black, dimmed at rest, full white on hover
    <div>
      <p className="shell t-label text-white/60">Trusted by teams at</p>
      <div className="relative mt-5 [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
        <Marquee pauseOnHover repeat={3} className="[--duration:60s] [--gap:3.5rem]">
          {about.clients.map((c) => {
            const { w, h } = logoSize(c.w, c.h)
            return (
              <span key={c.name} title={c.name} className="inline-flex h-16 shrink-0 items-center justify-center">
                <img
                  src={c.src}
                  alt={c.name}
                  width={w}
                  height={h}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  style={{ width: w, height: h }}
                  className="opacity-65 transition-opacity duration-300 hover:opacity-100"
                />
              </span>
            )
          })}
        </Marquee>
      </div>
      <p className="shell t-label mt-4 text-white/60">{about.credentials}</p>
    </div>
  )
}

// optical sizing: crests and stacked marks get more height, long wordmarks less, so every logo reads at a similar weight
function logoSize(w: number, h: number) {
  const ratio = w / h
  const target = ratio < 1.4 ? 44 : ratio < 3 ? 34 : 26
  const width = Math.min(Math.round(target * ratio), 150)
  return { w: width, h: Math.round(width / ratio) }
}

function OrbitSlot() {
  const desktop = useMediaQuery('(min-width: 1024px)')
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  if (!ready || !desktop) return null
  return (
    <div className="mt-4 pr-6 xl:pr-10">
      <Suspense fallback={<div className="aspect-square w-full max-w-[420px]" />}>
        <AboutOrbit />
      </Suspense>
    </div>
  )
}
