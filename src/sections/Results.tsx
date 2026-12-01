import { useState } from 'react'
import { motion } from 'motion/react'
import GlyphMoundVoiceInput from '@/components/ui/glyph-mound-voice-input'
import { SectionLabel, SourceLine } from '@/components/brand'
import { cn } from '@/lib/utils'
import { AnimatedHeading, Heading, Reveal, usePrefersReducedMotion } from '@/components/brand/motion'
import { results } from '@/content/site'

const EASE = [0.2, 0.7, 0.2, 1] as const

export function Results() {
  return (
    <section id="results" data-theme="light" aria-labelledby="results-title" className="section-y bg-paper text-ink">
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

/* SRM IST — Move 03 slot: when an approved campus photo is supplied (results.srm.photo) it fills the number */
function SRM() {
  const s = results.srm
  return (
    <Reveal className="lg:col-span-12">
      <article aria-labelledby="srm-line" className="card grid gap-10 bg-ink p-6 text-white md:p-10 lg:grid-cols-12 lg:gap-8 lg:p-12">
        <div className="lg:col-span-7">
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
        </div>

        <div className="flex flex-col justify-end lg:col-span-5">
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
      </article>
    </Reveal>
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

/* Truliv — enquiry → AI response → conversion */
function Truliv() {
  const t = results.truliv
  const reduced = usePrefersReducedMotion()
  const [booked, setBooked] = useState(false)
  return (
    <Reveal className="lg:col-span-6" delay={0.1}>
      <article aria-labelledby="truliv-line" className="card flex h-full flex-col bg-cobalt p-6 text-white md:p-10">
        <SectionLabel className="text-white/80">{t.kicker}</SectionLabel>
        <div className="mt-8 flex flex-wrap items-baseline gap-x-4">
          <p className="t-number">{t.number}</p>
          <Heading as="h3" id="truliv-line" className="t-h3 max-w-[18ch]">
            {t.line}
          </Heading>
        </div>

        {/* Voice AI demo: a spoken enquiry is captured, transcribed, then booked */}
        <div className="truliv-chat mt-8">
          <ol className="t-label flex flex-wrap gap-x-4 gap-y-1 text-white/80" aria-label="How the Voice AI handles an enquiry">
            {t.demo.steps.map((s, i) => (
              <li key={s} className={cn('transition-colors duration-300', i === 2 && booked ? 'text-white' : '')}>
                {String(i + 1).padStart(2, '0')} · {s}
              </li>
            ))}
          </ol>
          <GlyphMoundVoiceInput
            variant="glyph"
            phrase={t.demo.voice}
            placeholder="Tap the mic and ask about a room"
            listeningLabel="Listening…"
            height={196}
            className="mt-3 overflow-hidden rounded-2xl"
            onTranscript={() => setBooked(true)}
          />
          <p className="mt-3 flex min-h-[44px] flex-wrap items-center gap-3">
            <motion.span
              className="t-label inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5"
              initial={false}
              animate={{ opacity: booked || reduced ? 1 : 0.8 }}
              transition={{ duration: 0.4 }}
            >
              <span aria-hidden className="size-1.5 rounded-full bg-white" />
              {booked || reduced ? t.demo.outcome : 'Waiting for the enquiry…'}
            </motion.span>
            <span className="sr-only" aria-live="polite">
              {booked ? `Transcribed: ${t.demo.voice} ${t.demo.outcome}` : ''}
            </span>
          </p>
        </div>
        <p className="t-label mt-3 text-white/70">{t.demo.label}</p>
        <div className="mt-auto pt-6">
          <SourceLine className="text-white/80">{t.source}</SourceLine>
        </div>
      </article>
    </Reveal>
  )
}
