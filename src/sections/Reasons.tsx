import { StepStack, type Step } from '@/components/ui/step-stack'
import { why } from '@/content/site'

/*
 * "Why Xtracut" — the five reasons to believe (Brand Book p5) dealt as a deck.
 * Uses the client-supplied StepStack (components/ui/step-stack.tsx) in Xtracut colours: paper cards with a cobalt
 * numeral and progress track, filling with cobalt as they rise, on a black band under the marquee
 * "Opinions welcome. Baselines required."
 */

const ITEMS = why.cards

const STEPS: Step[] = ITEMS.map((s, i) => ({
  label: `Reason ${i + 1} of ${ITEMS.length}: ${s.title}. ${s.line}`,
  content: (
    <div className="h-full w-full bg-[var(--step-bg,#F6F5F1)] text-[var(--step-ink,#000000)] [container-type:size]">
      <div className="flex h-full flex-col px-[8cqw] pb-[8cqw] pt-[11cqw]">
        <span className="font-mono text-[max(10.5px,3.6cqw)] uppercase tracking-[0.08em] text-[var(--step-mute,#5C5C5C)]">Why Xtracut</span>
        <span className="mt-[3cqw] text-[30cqw] font-light leading-[0.78] tracking-[-0.07em] text-[var(--step-accent,#1E40FF)]">
          {String(i + 1).padStart(2, '0')}
        </span>
        <span className="mt-auto text-[9cqw] font-semibold leading-[1.02] tracking-[-0.035em]">{s.title}</span>
        <span className="mt-[2.5cqw] text-[4.6cqw] leading-[1.35] text-[var(--step-mute,#3A3A3A)]">{s.line}</span>
        {/* where you are: one segment per reason, filled up to this one */}
        <span className="mt-[7cqw] flex gap-[1.6cqw]">
          {ITEMS.map((_, j) => (
            <span
              key={j}
              className="h-[1.1cqw] flex-1 rounded-full"
              style={{ background: j <= i ? 'var(--step-accent, #1E40FF)' : 'var(--step-track, rgba(0,0,0,0.1))' }}
            />
          ))}
        </span>
      </div>
    </div>
  ),
}))

export function Reasons() {
  return (
    <StepStack
      id="why"
      aria-labelledby="why-title"
      steps={STEPS}
      marquee="Opinions welcome. Baselines required."
      tint="#1E40FF"
      tintInk="#FFFFFF"
      curl={110}
      bounce={0.5}
      length={3.6}
      radius={20}
      marqueeClassName="text-[clamp(4.5rem,11vw,11rem)] font-light leading-none tracking-[-0.045em] text-white/90"
    >
      {/* black band with a low cobalt light under the deck. The contact section below is ink, so near the end the
          light sinks into a foot of ink and the two sections meet without a seam */}
      <div className="absolute inset-0 bg-ink" />
      <div className="absolute inset-x-[-20%] bottom-0 h-[70svh] bg-[radial-gradient(50%_60%_at_50%_100%,rgba(30,64,255,0.45),rgba(30,64,255,0.12)_50%,transparent_80%)]" />
      <div
        className="absolute inset-x-0 bottom-0 h-[24svh] bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.6)_55%,#000_100%)]"
        style={{ opacity: 'clamp(0, (var(--p) - 0.85) * 8, 1)' }}
      />
      {/* section heading for the outline; the label is also shown small in the top corner */}
      <h2 id="why-title" className="sr-only">
        Why Xtracut: five reasons to believe
      </h2>
      <p aria-hidden className="shell t-label absolute inset-x-0 top-[calc(var(--header-h)+24px)] flex items-center gap-2 text-white/70">
        <span className="size-1.5 bg-current" />
        Why Xtracut · five reasons
      </p>
    </StepStack>
  )
}
