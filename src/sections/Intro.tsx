import { motion } from 'motion/react'
import { SectionLabel } from '@/components/brand'
import { Heading, Lead } from '@/components/brand/text'
import { Marquee } from '@/components/ui/marquee'
import { about } from '@/content/site'

const STATS = about.stats.slice(0, 3)
const STAT_LABELS = ['Founded in Chennai', 'One accountable team', 'Multi-cycle proof']

export function Intro() {
  return (
    <section id="about" data-theme="dark" aria-labelledby="about-title" className="relative bg-ink pb-16 pt-6 text-white md:pb-20">
      <div className="shell grid grid-cols-4 gap-x-5 md:grid-cols-8 lg:grid-cols-12 lg:gap-x-8">
        <div className="col-span-4 md:col-span-8 lg:col-span-4">
          <SectionLabel className="text-white/60">Who we are</SectionLabel>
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
                <p className="text-[clamp(32px,3.6vw,52px)] font-semibold leading-none tracking-[-0.04em]">{s.value}</p>
                <p className="mt-3 text-[13px] leading-snug text-white/65">{STAT_LABELS[i]}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* client rail — names as published on xtracut.com (logo files pending clearance) */}
      <div className="mt-16 md:mt-20">
        <p className="shell t-label text-white/60">Trusted by teams at</p>
        <div className="relative mt-5 [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
          <Marquee pauseOnHover repeat={4} className="[--duration:48s] [--gap:0.75rem]">
            {about.clients.map((c) => (
              <span
                key={c}
                className="inline-flex h-12 shrink-0 items-center rounded-xl bg-paper px-6 text-[15px] font-semibold tracking-[-0.01em] text-ink"
              >
                {c}
              </span>
            ))}
          </Marquee>
        </div>
        <p className="shell t-label mt-4 text-white/60">{about.credentials}</p>
      </div>
    </section>
  )
}
