import { useState } from 'react'
import { motion } from 'motion/react'
import GlyphMoundVoiceInput from '@/components/ui/glyph-mound-voice-input'
import { AntiMetalButton } from '@/components/ui/anti-metal-button'
import { ButtonLink, SectionLabel } from '@/components/brand'
import { Heading, Lead, usePrefersReducedMotion } from '@/components/brand/motion'
import { results, voiceCta } from '@/content/site'
import { cn } from '@/lib/utils'

/*
 * Voice AI CTA band: copy and actions on the left, the live voice demo on the right.
 * The three steps light up as the demo runs: enquiry live from the start, transcribing once the mic is used, booked on transcript.
 */
export function VoiceCta() {
  const c = voiceCta
  const d = results.truliv.demo
  const reduced = usePrefersReducedMotion()
  const [heard, setHeard] = useState(false)
  const [booked, setBooked] = useState(false)
  const done = booked || reduced
  const lit = [true, heard || done, done]

  return (
    <section id="voice-ai" data-theme="dark" aria-labelledby="voice-title" className="section-y relative isolate overflow-hidden bg-cobalt text-white">
      {/* depth: light from the top and a faint line grid */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_50%_0%,rgba(255,255,255,0.16),transparent_70%)]" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(70%_70%_at_50%_45%,black,transparent)]"
      />

      <div className="shell grid grid-cols-4 items-center gap-x-5 gap-y-12 md:grid-cols-8 lg:grid-cols-12 lg:gap-x-10">
        {/* left: the pitch */}
        <div className="col-span-4 md:col-span-8 lg:col-span-5">
          <SectionLabel className="text-white/85">{c.label}</SectionLabel>
          <Heading id="voice-title" className="t-display mt-5 max-w-[14ch]">
            {c.headline}
          </Heading>
          <Lead className="t-lead mt-5 max-w-[40ch] text-white/85">{c.lead}</Lead>

          <div className="mt-9 flex flex-col items-start gap-3 sm:flex-row sm:items-center lg:flex-col lg:items-start xl:flex-row xl:items-center">
            <AntiMetalButton href="#contact" tone="onDark" accentFrom="#FF7A45" accentTo="#FF5A1F">
              {c.cta}
            </AntiMetalButton>
            <ButtonLink href="#results" variant="secondary" className="h-11 whitespace-nowrap rounded-xl">
              {c.secondary}
            </ButtonLink>
          </div>
        </div>

        {/* right: the demo */}
        <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
          {/* the three steps, as a progress row above the demo; they light up as it runs */}
          <ol aria-label="How the Voice AI handles an enquiry" className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-3 sm:flex-nowrap">
            {d.steps.map((s, i) => (
              <li key={s} className="flex items-center gap-2 sm:gap-3 [&:not(:last-child)]:flex-auto">
                <span className="flex shrink-0 items-center gap-2">
                  <span
                    className={cn(
                      't-label grid size-7 shrink-0 place-items-center rounded-full border tabular-nums transition-colors duration-500',
                      lit[i] ? 'border-white bg-white text-cobalt' : 'border-white/35 text-white/80',
                    )}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className={cn('whitespace-nowrap text-[13px] transition-colors duration-500 sm:text-[14px]', lit[i] ? 'text-white' : 'text-white/65')}>{s}</span>
                </span>
                {i < d.steps.length - 1 && (
                  <span aria-hidden className="relative hidden h-px min-w-4 flex-1 overflow-hidden bg-white/20 sm:block">
                    <span className={cn('absolute inset-y-0 left-0 bg-white transition-[width] duration-700', lit[i + 1] ? 'w-full' : 'w-0')} />
                  </span>
                )}
              </li>
            ))}
          </ol>
          <div className="relative">
            <div aria-hidden className="absolute -inset-x-8 -bottom-10 top-10 -z-10 rounded-[48px] bg-[radial-gradient(50%_50%_at_50%_50%,rgba(0,0,0,0.55),transparent_70%)] blur-2xl" />
            <div className="rounded-[28px] bg-ink p-2.5 shadow-[0_40px_120px_-30px_rgba(0,0,30,0.8)] ring-1 ring-white/10 md:p-3">
              <div className="flex items-center justify-between gap-3 px-3 pb-2.5 pt-1.5 md:px-4">
                <span className="t-label flex items-center gap-2 whitespace-nowrap text-white/60">
                  <span aria-hidden className={cn('size-1.5 rounded-full', done ? 'bg-white' : 'animate-pulse bg-orange')} />
                  {done ? 'Call handled' : 'Incoming enquiry'}
                </span>
                <span className="t-label hidden truncate text-white/50 xl:inline">{d.label}</span>
              </div>
              <div onPointerDownCapture={() => setHeard(true)} onKeyDownCapture={() => setHeard(true)}>
                <GlyphMoundVoiceInput
                  variant="glyph"
                  phrase={d.voice}
                  placeholder="Tap the mic and ask about a room"
                  listeningLabel="Listening…"
                  height={172}
                  className="overflow-hidden rounded-[20px]"
                  onTranscript={() => {
                    setHeard(true)
                    setBooked(true)
                  }}
                />
              </div>
            </div>

            {/* outcome */}
            <p className="mt-3 flex min-h-[36px] flex-wrap items-center justify-center gap-3">
              <motion.span
                className="t-label inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 ring-1 ring-white/20"
                initial={false}
                animate={{ opacity: done ? 1 : 0.85, scale: done ? 1 : 0.97 }}
                transition={{ duration: 0.4 }}
              >
                <span aria-hidden className={cn('size-1.5 rounded-full', done ? 'bg-orange' : 'bg-white')} />
                {done ? d.outcome : 'Tap the mic to hear an enquiry get booked'}
              </motion.span>
              <span className="t-label w-full text-center text-white/70 xl:hidden">{d.label}</span>
              <span className="sr-only" aria-live="polite">
                {booked ? `Transcribed: ${d.voice} ${d.outcome}` : ''}
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
