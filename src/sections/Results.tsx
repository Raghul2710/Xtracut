import { useLayoutEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { PeakChart } from '@/components/ui/peak-chart'
import { ButtonLink, SectionLabel, SourceLine } from '@/components/brand'
import { AnimatedHeading, Heading, Reveal } from '@/components/brand/motion'
import { results } from '@/content/site'

const EASE = [0.2, 0.7, 0.2, 1] as const

export function Results() {
  return (
    <section id="results" data-theme="light" aria-labelledby="results-title" className="section-y overflow-x-clip bg-paper text-ink">
      <div className="shell">
        <div className="grid grid-cols-4 items-end gap-x-5 gap-y-6 md:grid-cols-8 lg:grid-cols-12 lg:gap-x-10">
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <SectionLabel className="text-label">Results</SectionLabel>
            <Heading id="results-title" className="t-display mt-5">
              Fewer adjectives. More ×.
            </Heading>
          </div>
          <p className="t-lead col-span-4 text-body md:col-span-6 lg:col-span-4 lg:col-start-9">
            Every number carries who, what and when. We report against the baseline we locked with you, from your own systems.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-12 lg:gap-6">
          <SRM />
          <Snehalayaa />
          <Truliv />
        </div>
      </div>
    </section>
  )
}

/* SRM IST — Move 03 slot: when an approved campus photo is supplied (results.srm.photo) it fills the number.
   Left: the claim and the campus bars. Right: the PeakChart drawing the two reported totals (2024 → 2026). */
function SRM() {
  const s = results.srm
  return (
    <Reveal className="lg:col-span-12">
      <article aria-labelledby="srm-line" className="card grid gap-12 bg-ink p-6 text-white md:p-10 lg:grid-cols-12 lg:gap-8 lg:p-12">
        <div className="flex flex-col lg:col-span-7">
          <SectionLabel className="text-cobalt-200">{s.kicker}</SectionLabel>
          <div className="srm-number mt-5 max-w-[640px]">
            {s.photo ? (
              <AnimatedHeading tag="p" text={s.number} image={s.photo} scale={[0.42, 0.33, 0.3]} lineHeight={0.92} tracking={-0.05} weight={700} />
            ) : (
              <p className="t-number text-orange">{s.number}</p>
            )}
          </div>
          <Heading as="h3" id="srm-line" className="t-h1 mt-4 max-w-[18ch]">
            {s.line}
          </Heading>
          <SourceLine className="text-white/55">{s.data}</SourceLine>
          <p className="t-label mt-2 text-white/55">{s.note}</p>

          <div className="mt-12 max-w-[560px] lg:mt-auto lg:pt-12">
            <p className="t-label text-white/55">Growth in paid applications</p>
            <motion.ul className="mt-5 space-y-4" initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.6 }}>
              {s.bars.map((b, i) => (
                <li key={b.label} className="grid grid-cols-[8.5rem_1fr] items-center gap-4">
                  <span className="text-[14px] text-white/80">{b.label}</span>
                  <span className="flex items-center gap-3">
                    <motion.span
                      className="block h-6 origin-left rounded-full"
                      style={{ width: `${(b.value / 53) * 78}%`, background: 'extra' in b && b.extra ? '#FFFFFF' : '#4F6BFF' }}
                      variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1 } }}
                      transition={{ duration: 0.9, delay: 0.1 + i * 0.1, ease: EASE }}
                    />
                    <span className="text-[16px] font-semibold">+{b.value}%</span>
                  </span>
                </li>
              ))}
            </motion.ul>
            <SourceLine className="text-white/55">{s.barsSource}</SourceLine>
          </div>
        </div>

        <SrmPeak />
      </article>
    </Reveal>
  )
}

/* The glowing peak card, sized to its column (max 400px) and re-measured on resize */
function SrmPeak() {
  const p = results.srm.peak
  const ref = useRef<HTMLElement>(null)
  const [width, setWidth] = useState(0)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const fit = () => setWidth(Math.max(240, Math.min(400, Math.floor(el.clientWidth / 8) * 8)))
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <figure ref={ref} className="flex flex-col items-center justify-center lg:col-span-5">
      <span className="sr-only">
        Chart: paid applications at SRM IST rose from {p.data[0].toLocaleString('en-IN')} in {p.labels[0]} to {p.value.toLocaleString('en-IN')} in {p.labels[1]}.
      </span>
      <div aria-hidden style={{ minHeight: width ? undefined : 360 }}>
        {width > 0 && (
          <PeakChart
            width={width}
            accent="#1E40FF"
            data={[...p.data]}
            labels={[...p.labels]}
            value={p.value}
            valueSuffix=""
            title={p.title}
            caption={p.caption}
            updatedText={p.status}
            trend="up"
            trendColor="#FF5A1F"
            snap
            periods={[]}
            formatValue={(v) => `${Math.round(v).toLocaleString('en-IN')} paid`}
            font="var(--font-sans)"
          />
        )}
      </div>
      <figcaption className="w-full max-w-[400px]">
        <SourceLine className="text-center text-white/55">{p.source}</SourceLine>
      </figcaption>
    </figure>
  )
}

/* Snehalayaa Silks — Move 04: the strike */
function Snehalayaa() {
  const s = results.snehalayaa
  return (
    <Reveal className="lg:col-span-6" delay={0.05}>
      <article aria-labelledby="sneha-line" className="card flex h-full flex-col border border-rule bg-white p-6 md:p-10">
        <SectionLabel className="text-label">{s.kicker}</SectionLabel>
        <p className="sr-only">
          Online revenue a month went from {s.before} to {s.after}.
        </p>
        <motion.div aria-hidden className="relative mt-8 inline-block self-start" initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.8 }}>
          <span className="block text-[clamp(44px,5vw,72px)] font-semibold leading-none tracking-[-0.045em] text-[#8E8E8E]">{s.before}</span>
          <motion.span
            className="absolute left-[-4%] top-[44%] block h-[0.13em] w-[108%] origin-left rounded-full bg-orange text-[clamp(44px,5vw,72px)]"
            style={{ rotate: -7 }}
            variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1 } }}
            transition={{ duration: 0.55, delay: 0.2, ease: [0.65, 0, 0.35, 1] }}
          />
        </motion.div>
        <div aria-hidden className="strike mt-3">
          <p className="t-number">{s.after}</p>
        </div>
        <Heading as="h3" id="sneha-line" className="t-h2 mt-5">
          {s.line}
        </Heading>
        <div className="mt-auto pt-6">
          <SourceLine className="text-label">{s.source}</SourceLine>
        </div>
      </article>
    </Reveal>
  )
}

/* Truliv — the result; the live Voice AI demo now has its own band right below (sections/VoiceCta.tsx) */
function Truliv() {
  const t = results.truliv
  return (
    <Reveal className="lg:col-span-6" delay={0.1}>
      <article aria-labelledby="truliv-line" className="card flex h-full flex-col bg-cobalt p-6 text-white md:p-10">
        <SectionLabel className="text-white/85">{t.kicker}</SectionLabel>
        <p className="t-number mt-8">{t.number}</p>
        <Heading as="h3" id="truliv-line" className="t-h2 mt-5 max-w-[18ch]">
          {t.line}
        </Heading>
        <ul aria-label="On one funnel" className="mt-6 flex flex-wrap gap-2">
          {t.channels.map((ch) => (
            <li key={ch} className="t-label rounded-full border border-white/35 px-3 py-1.5 text-white/90">
              {ch}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-8">
          <ButtonLink href="#voice-ai" variant="inverse" className="h-11 rounded-xl text-cobalt">
            Try the Voice AI demo
          </ButtonLink>
          <SourceLine className="text-white/85">{t.source}</SourceLine>
        </div>
      </article>
    </Reveal>
  )
}
