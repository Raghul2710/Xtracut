import { motion } from 'motion/react'
import { Quote } from 'lucide-react'
import ScrollStack, { ScrollStackItem } from '@/components/ScrollStack'
import { ScrollVelocityContainer, ScrollVelocityRow } from '@/components/ui/scroll-based-velocity'
import { SectionLabel } from '@/components/brand'
import { Heading, usePrefersReducedMotion } from '@/components/brand/motion'
import { useMediaQuery } from '@/components/brand/hooks'
import { stories, type Story } from '@/content/site'

/*
 * Client stories: testimonial cards that pin and stack as you scroll (React Bits Scroll Stack), over a giant line that
 * drifts with your scroll speed (Magic UI Scroll Based Velocity). Every card has the same shape: a panel with the quote
 * mark and the person's initials, then the client, the quote, two stat chips and who said it.
 *
 * Sample content (see stories in content/site.ts) shows only in dev builds. Production drops sample quotes (and with
 * them the whole card) and sample stats, so only real quotes and reported figures can go live.
 * Reduced motion: the same cards as a plain list, no pinning, no drifting line.
 */

const EASE = [0.2, 0.7, 0.2, 1] as const
const SHOW_SAMPLES = import.meta.env.DEV

// the panel behind the quote mark steps through the brand's light grounds, so the stacked edges read apart
const PANELS = [
  { bg: '#EEF3FF', mark: '#1E40FF' },
  { bg: '#F6F5F1', mark: '#FF5A1F' },
  { bg: '#FFF1EA', mark: '#FF5A1F' },
  { bg: '#F6F5F1', mark: '#1E40FF' },
  { bg: '#EEF3FF', mark: '#FF5A1F' },
]

const ITEMS: Story[] = (stories.items as readonly Story[])
  .filter((s) => SHOW_SAMPLES || !s.sampleQuote)
  .map((s) => ({ ...s, stats: s.stats.filter((st) => SHOW_SAMPLES || !st.sample) }))

const isSample = (s: Story) => !!s.sampleQuote || s.stats.some((st) => st.sample)
const initials = (name: string) =>
  name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
const labelOf = (s: Story) =>
  `${s.pill}. “${s.quote}” ${s.name}, ${s.role}.${s.stats.map((st) => ` ${st.value} ${st.label}.`).join('')}`

export function Stories() {
  const reduced = usePrefersReducedMotion()
  // phones: the stack pins higher and the cards step down less, so all the cards still fit one screen
  const wide = useMediaQuery('(min-width: 768px)')
  if (!ITEMS.length) return null
  return (
    <section id="stories" data-theme="light" aria-labelledby="stories-title" className="relative overflow-x-clip bg-paper pb-[calc(var(--section-y)*0.5)] pt-[var(--section-y)] text-ink">
      {/* the giant line: pinned behind the deck for the whole section, drifting faster as you scroll */}
      {!reduced && (
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="sticky top-0 flex h-[100svh] items-center">
            <ScrollVelocityContainer>
              <ScrollVelocityRow baseVelocity={2} className="text-[clamp(120px,22vw,340px)] font-semibold leading-none tracking-[-0.05em] text-black/[0.045]">
                <span className="px-[0.25em]">{stories.marquee}</span>
                <span className="px-[0.25em] text-cobalt/[0.08]">×</span>
              </ScrollVelocityRow>
            </ScrollVelocityContainer>
          </div>
        </div>
      )}

      <div className="shell relative text-center">
        <SectionLabel className="justify-center text-label">{stories.label}</SectionLabel>
        <Heading id="stories-title" className="t-display mx-auto mt-5 max-w-[18ch] md:max-w-none md:whitespace-nowrap">
          {stories.headline}
        </Heading>
      </div>

      {reduced ? (
        <ul className="shell relative mx-auto mt-12 grid max-w-[1180px] gap-6">
          {ITEMS.map((s, i) => (
            <li key={s.id} className="rounded-[28px] bg-white shadow-[0_24px_48px_-30px_rgba(0,0,0,0.35)]">
              <Card story={s} i={i} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="relative mx-auto mt-10 max-w-[1180px] md:mt-14">
          <ScrollStack useWindowScroll smoothScroll={false} itemDistance={140} itemStackDistance={wide ? 26 : 12} stackPosition={wide ? '16%' : '9%'} itemScale={0.035} baseScale={0.86} dimAmount={0.12} holdDistance={80}>
            {ITEMS.map((s, i) => (
              <ScrollStackItem key={s.id} itemClassName="h-auto rounded-[28px] p-0" style={{ background: '#FFFFFF', color: '#000000' }}>
                <Card story={s} i={i} />
              </ScrollStackItem>
            ))}
          </ScrollStack>
        </div>
      )}
    </section>
  )
}

function Card({ story: s, i }: { story: Story; i: number }) {
  const panel = PANELS[i % PANELS.length]
  const sample = isSample(s)
  return (
    <article aria-label={labelOf(s)} className="grid gap-5 p-4 md:grid-cols-[0.8fr_1.2fr] md:gap-10 md:p-6 lg:min-h-[440px]">
      {/* the panel: quote mark up top, the person's initials at the foot */}
      <div className="flex items-end justify-between rounded-[20px] p-5 md:flex-col md:items-start md:p-8" style={{ background: panel.bg }}>
        <motion.span
          aria-hidden
          className="block"
          style={{ color: panel.mark }}
          initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.1 }}
        >
          <Quote className="size-12 -scale-x-100 md:size-24" strokeWidth={1.4} fill="currentColor" />
        </motion.span>
        <span aria-hidden className="grid size-14 place-items-center rounded-full bg-ink text-[18px] font-semibold text-white md:size-20 md:text-[24px]">
          {initials(s.name)}
        </span>
      </div>

      <figure className="flex flex-col md:py-3 md:pr-4">
        <span className="inline-flex w-fit items-center gap-2 rounded-full bg-paper px-3.5 py-1.5 text-[13px] font-medium">
          <span aria-hidden className="size-1.5 rounded-full" style={{ background: panel.mark }} />
          {s.pill}
        </span>
        <blockquote className="mt-5 max-w-[24ch] text-[clamp(24px,2.7vw,40px)] font-medium leading-[1.12] tracking-[-0.025em] md:mt-7">“{s.quote}”</blockquote>

        {/* the stat chips */}
        {s.stats.length > 0 && (
          <ul className="mt-6 grid grid-cols-2 gap-3 md:mt-8 md:max-w-[440px]">
            {s.stats.map((st, k) => (
              <motion.li
                key={st.label}
                className="rounded-xl border border-white/10 bg-[#05070D] px-4 py-4 text-center text-white md:py-5"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.55, delay: 0.2 + k * 0.1, ease: EASE }}
              >
                <span className="block text-[clamp(26px,2.6vw,36px)] font-light leading-none tracking-[-0.03em] tabular-nums">{st.value}</span>
                <span className="mt-2 block text-[12px] leading-snug text-white/70 md:text-[13px]">{st.label}</span>
              </motion.li>
            ))}
          </ul>
        )}

        <figcaption className="mt-6 flex items-end justify-between gap-4 border-t border-rule pt-4 md:mt-auto md:pt-5">
          <span>
            <span className="block text-[17px] font-semibold">{s.name}</span>
            <span className="block text-[14px] text-body">{s.role}</span>
          </span>
          <span className="t-label hidden max-w-[26ch] text-right text-[10px] text-label sm:block">
            {sample ? 'Sample content · dev only' : (s.source ?? 'Published on xtracut.com')}
          </span>
        </figcaption>
      </figure>
    </article>
  )
}
