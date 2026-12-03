import { CardDeal, type DealCard } from '@/components/ui/card-deal'
import { capabilities } from '@/content/site'

/*
 * "How we plug it" — the four funnel stages dealt onto the page after the leak.
 * Uses the client-supplied CardDeal (components/ui/card-deal.tsx) in Xtracut colours:
 * paper cards with ink type that fill with cobalt in flight, on a black band with a cobalt bloom,
 * fading at the foot into the paper Services section.
 */

const CARDS: DealCard[] = capabilities.map((c) => ({
  label: `Stage ${c.stageNo}, ${c.stage}: ${c.services.map((s) => s.name).join(', ')}. ${c.body}`,
  content: (
    // the card is the size container, so cqw measures the whole card
    <div className="h-full w-full bg-[var(--deal-bg,#F6F5F1)] text-[var(--deal-ink,#000000)] [container-type:size]">
      <div className="flex h-full flex-col justify-between p-[6cqw]">
        <div className="flex items-start justify-between gap-[4cqw]">
          <span className="shrink-0 whitespace-nowrap font-mono text-[max(10px,2.6cqw)] font-medium uppercase tracking-[0.08em] text-[var(--deal-mute,#5C5C5C)]">
            Stage {c.stageNo} / 04
          </span>
          <span className="text-right font-mono text-[max(9.5px,2.4cqw)] uppercase tracking-[0.06em] text-[var(--deal-mute,#5C5C5C)]">
            {c.services.map((s) => s.name).join(' · ')}
          </span>
        </div>
        <div>
          <span className="block text-[8.5cqw] font-semibold leading-none tracking-[-0.04em]">{c.stage}</span>
          <span className="mt-[2.5cqw] block max-w-[86%] text-[max(12.5px,3.4cqw)] sm:max-w-[78%] leading-[1.35] text-[var(--deal-mute,#3A3A3A)]">{c.body}</span>
        </div>
      </div>
    </div>
  ),
}))

export function Stages() {
  return (
    <CardDeal id="stages" aria-labelledby="stages-title" cards={CARDS} tint="#1E40FF" tintInk="#FFFFFF" curl={100} length={3} radius={20}>
      {/* black band, a cobalt bloom rising from below as the cards land, and a foot fading to paper */}
      <div className="absolute inset-0 bg-ink" />
      <div
        className="absolute inset-x-[-20%] bottom-0 h-[110svh]"
        style={{ opacity: 'calc(0.08 + var(--form) * 0.92)', translate: '0 calc((1 - var(--form)) * 18svh)' }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(55%_62%_at_50%_100%,#dfe6ff_0%,#6e8dff_16%,#3d5bff_32%,#1e40ff_46%,#142c99_64%,#0b1640_82%,transparent_96%)]" />
      </div>
      <div
        className="absolute inset-x-0 bottom-0 h-[24svh] bg-[linear-gradient(180deg,rgba(246,245,241,0)_0%,rgba(246,245,241,0.1)_25%,rgba(246,245,241,0.4)_55%,rgba(246,245,241,0.85)_82%,#F6F5F1_100%)]"
        style={{ opacity: 'clamp(0, (var(--form) - 0.6) * 2.5, 1)' }}
      />

      {/* the line: lifts, blurs and fades as the first card comes up */}
      <div className="pointer-events-none absolute inset-0 flex items-start justify-center px-5 pt-[calc(var(--header-h)+5svh)] text-center text-white">
        <div
          style={{
            opacity: 'clamp(0, 1 - (var(--p) - 0.01) * 11, 1)',
            translate: '0 calc(clamp(0, var(--p) - 0.01, 0.1) * -60svh)',
            filter: 'blur(calc(clamp(0, var(--p) - 0.01, 0.1) * 60px))',
          }}
        >
          <p className="t-label inline-flex items-center gap-2 text-white/70">
            <span aria-hidden className="size-1.5 bg-current" />
            How we plug it
          </p>
          <h2 id="stages-title" className="t-hero mt-5 text-balance">
            <span className="block">Four stages. One team.</span>
            <span className="block text-white/55">From first click to collected revenue.</span>
          </h2>
        </div>
      </div>
    </CardDeal>
  )
}
