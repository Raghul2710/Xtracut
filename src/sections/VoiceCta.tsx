import { useState } from 'react'
import { motion } from 'motion/react'
import GlyphMoundVoiceInput from '@/components/ui/glyph-mound-voice-input'
import { AntiMetalButton } from '@/components/ui/anti-metal-button'
import { ButtonLink, SectionLabel, SourceLine } from '@/components/brand'
import { Heading, Lead, usePrefersReducedMotion } from '@/components/brand/motion'
import { results, voiceCta } from '@/content/site'
import { cn } from '@/lib/utils'

/*
 * Voice AI CTA band: the Truliv voice demo given its own stage.
 * Cobalt ground, a black "phone line" panel holding the GlyphMoundVoiceInput, the three steps lighting up
 * as the enquiry is booked, the Truliv proof, then the call to action.
 */
export function VoiceCta() {
  const t = results.truliv
  const c = voiceCta
  const reduced = usePrefersReducedMotion()
  const [booked, setBooked] = useState(false)
  const done = booked || reduced
  // step 1 is live from the start, step 2 once the mic is tapped (approximated by the panel being used), step 3 on booking
  const [heard, setHeard] = useState(false)
  const lit = [true, heard || done, done]

  return (
    <section id="voice-ai" data-theme="dark" aria-labelledby="voice-title" className="section-y relative isolate overflow-hidden bg-cobalt text-white">
      {/* depth: light from the top, shadow pooling under the panel, a faint line grid */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(70%_55%_at_50%_0%,rgba(255,255,255,0.16),transparent_70%)]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-[70%] bg-[radial-gradient(55%_60%_at_50%_75%,rgba(0,0,20,0.45),transparent_75%)]" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(60%_60%_at_50%_45%,black,transparent)]"
      />

      <div className="shell">
        <div className="mx-auto flex max-w-[860px] flex-col items-center text-center">
          <SectionLabel className="text-white/85">{c.label}</SectionLabel>
          <Heading id="voice-title" className="t-display mt-5 max-w-[16ch]">
            {c.headline}
          </Heading>
          <Lead className="t-lead mt-5 max-w-[52ch] text-white/85">{c.lead}</Lead>
        </div>

        {/* the three steps, lighting up as the call is handled */}
        <ol aria-label="How the Voice AI handles an enquiry" className="mx-auto mt-10 flex max-w-[760px] flex-wrap items-center justify-center gap-2 md:mt-12 md:flex-nowrap md:gap-0">
          {t.demo.steps.map((s, i) => (
            <li key={s} className="flex items-center">
              {i > 0 && (
                <span aria-hidden className="relative mx-3 hidden h-px w-10 overflow-hidden bg-white/25 md:block lg:w-16">
                  <motion.span
                    className="absolute inset-0 origin-left bg-white"
                    initial={false}
                    animate={{ scaleX: lit[i] ? 1 : 0 }}
                    transition={{ duration: reduced ? 0 : 0.5, ease: [0.2, 0.7, 0.2, 1] }}
                  />
                </span>
              )}
              <span
                className={cn(
                  't-label inline-flex items-center gap-2 rounded-full border px-3.5 py-2 transition-colors duration-500',
                  lit[i] ? 'border-white bg-white text-cobalt' : 'border-white/35 text-white/85',
                )}
              >
                <span className="tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                {s}
              </span>
            </li>
          ))}
        </ol>

        {/* the stage */}
        <div className="relative mx-auto mt-8 max-w-[820px]">
          <div aria-hidden className="absolute -inset-x-10 -bottom-10 top-10 -z-10 rounded-[48px] bg-[radial-gradient(50%_50%_at_50%_50%,rgba(0,0,0,0.55),transparent_70%)] blur-2xl" />
          <div className="rounded-[28px] bg-ink p-2.5 shadow-[0_40px_120px_-30px_rgba(0,0,30,0.8)] ring-1 ring-white/10 md:p-3">
            <div className="flex items-center justify-between px-3 pb-2.5 pt-1.5 md:px-4">
              <span className="t-label flex items-center gap-2 text-white/60">
                <span aria-hidden className={cn('size-1.5 rounded-full', done ? 'bg-white' : 'animate-pulse bg-orange')} />
                {done ? 'Call handled' : 'Incoming enquiry'}
              </span>
              <span className="t-label hidden text-white/60 md:inline">{t.demo.label}</span>
            </div>
            <div onPointerDownCapture={() => setHeard(true)} onKeyDownCapture={() => setHeard(true)}>
              <GlyphMoundVoiceInput
                variant="glyph"
                phrase={t.demo.voice}
                placeholder="Tap the mic and ask about a room"
                listeningLabel="Listening…"
                height={220}
                className="overflow-hidden rounded-[20px]"
                onTranscript={() => {
                  setHeard(true)
                  setBooked(true)
                }}
              />
            </div>
          </div>

          {/* outcome */}
          <p className="mt-5 flex min-h-[44px] justify-center">
            <motion.span
              className="t-label inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 ring-1 ring-white/20"
              initial={false}
              animate={{ opacity: done ? 1 : 0.85, scale: done ? 1 : 0.97 }}
              transition={{ duration: 0.4 }}
            >
              <span aria-hidden className="size-1.5 rounded-full bg-white" />
              {done ? t.demo.outcome : 'Waiting for the enquiry…'}
            </motion.span>
            <span className="sr-only" aria-live="polite">
              {booked ? `Transcribed: ${t.demo.voice} ${t.demo.outcome}` : ''}
            </span>
          </p>
          <p className="t-label mt-2 text-center text-white/80 md:hidden">{t.demo.label}</p>
        </div>

        {/* proof + action */}
        <div className="mx-auto mt-10 flex max-w-[820px] flex-col items-center gap-8 border-t border-white/20 pt-10 md:mt-12 md:flex-row md:justify-between md:text-left">
          <div className="text-center md:text-left">
            <p className="flex flex-wrap items-baseline justify-center gap-x-3 md:justify-start">
              <span className="text-[clamp(40px,4.4vw,60px)] font-semibold leading-none tracking-[-0.045em]">{t.number}</span>
              <span className="max-w-[24ch] text-[17px] leading-snug text-white/90">{t.line}</span>
            </p>
            <SourceLine className="text-white/80">{t.source}</SourceLine>
          </div>
          <div className="flex shrink-0 flex-wrap items-center justify-center gap-3">
            <AntiMetalButton href="#contact" tone="onDark" accentFrom="#1A1A1A" accentTo="#000000">
              {c.cta}
            </AntiMetalButton>
            <ButtonLink href="#results" variant="secondary" className="h-11 rounded-xl">
              {c.secondary}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}
