import { useEffect, useId, useState, type ReactNode } from 'react'
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from 'motion/react'
import { Lock, MessageSquareText, PhoneCall } from 'lucide-react'
import { about, results } from '@/content/site'
import { cn } from '@/lib/utils'

/*
 * The three Overview steps, one per promise in the overview line (about.overviewSteps).
 * Light cards for the paper ground: white, a hairline border, ink type, cobalt and orange as the only accents.
 * Each card's small live loop starts when it mounts (the Overview mounts a card only when the visitor reaches it):
 *   01 the baseline draws and the lock snaps shut · 02 the funnel bars keep moving and a visit gets booked ·
 *   03 the extra counts up and fills the bar.
 * No invented figures: the only number is the SRM IST +42%, with its source, as in Results.
 */
const EASE = [0.2, 0.7, 0.2, 1] as const

function Frame({ i, children }: { i: number; children: ReactNode }) {
  const s = about.overviewSteps[i]
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="flex h-full flex-col rounded-2xl border border-rule bg-white p-5 text-ink shadow-[0_24px_48px_-30px_rgba(0,0,0,0.35)] md:p-6"
    >
      <h3 className="text-[19px] font-semibold leading-tight tracking-[-0.02em] md:text-[21px]">{s.title}</h3>
      <div className="mt-5 min-h-[104px]">{children}</div>
      <p className="mt-auto pt-5 text-[14px] leading-snug text-body">{s.body}</p>
    </motion.article>
  )
}

/* 01 · Lock your baseline: your numbers wobble, the signed baseline draws through them, the lock snaps shut */
function BaselineStep() {
  const clip = useId()
  const lockAt = 1.5
  return (
    <Frame i={0}>
      <div className="flex items-center justify-between">
        <span className="text-[12px] text-label">Your numbers</span>
        <span className="flex items-center gap-2">
          <motion.span
            className="grid size-7 place-items-center rounded-full bg-ink text-white"
            animate={{ scale: [1, 1.25, 0.92, 1], rotate: [0, -12, 6, 0] }}
            transition={{ duration: 0.6, delay: lockAt, ease: 'easeOut' }}
          >
            <Lock className="size-3.5" strokeWidth={2.2} />
          </motion.span>
          <motion.span
            className="rounded-full bg-cobalt px-2.5 py-1 text-[11px] font-semibold text-white"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 520, damping: 18, delay: lockAt + 0.1 }}
          >
            Locked
          </motion.span>
        </span>
      </div>
      <svg viewBox="0 0 240 60" className="mt-3 h-[60px] w-full" aria-hidden>
        <defs>
          <clipPath id={clip}>
            <motion.rect x="0" y="0" height="60" initial={{ width: 0 }} animate={{ width: 240 }} transition={{ duration: 1.2, delay: 0.3, ease: EASE }} />
          </clipPath>
        </defs>
        <motion.path
          fill="none"
          stroke="#B9B7B0"
          strokeWidth="2"
          strokeLinecap="round"
          animate={{
            d: [
              'M0 34 C 30 22, 50 44, 80 32 S 130 24, 160 36 S 210 26, 240 33',
              'M0 30 C 30 42, 50 22, 80 36 S 130 40, 160 28 S 210 38, 240 30',
              'M0 34 C 30 22, 50 44, 80 32 S 130 24, 160 36 S 210 26, 240 33',
            ],
          }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        />
        <g clipPath={`url(#${clip})`}>
          <motion.line
            x1="0" y1="33" x2="240" y2="33"
            stroke="#000" strokeWidth="2" strokeDasharray="6 5"
            animate={{ strokeDashoffset: [0, -22] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
          />
        </g>
      </svg>
      <p className="mt-1 text-[12px] text-label">Baseline · signed before day 1</p>
    </Frame>
  )
}

/* 02 · Own the whole funnel: one view of media, CRM and revenue, live; enquiries answered on chat and phone */
const FUNNEL_PHASES = [1.4, 1.2, 2.6] // seconds: enquiry in · answered · visit booked
function FunnelStep() {
  const rows = [
    { label: 'Media', w: [58, 66, 52, 58] },
    { label: 'CRM', w: [74, 66, 82, 74] },
    { label: 'Revenue', w: [86, 93, 82, 86], hot: true },
  ]
  const [phase, setPhase] = useState(0)
  useEffect(() => {
    let p = 0
    let t: ReturnType<typeof setTimeout>
    const step = () => {
      p = (p + 1) % 3
      setPhase(p)
      t = setTimeout(step, FUNNEL_PHASES[p] * 1000)
    }
    t = setTimeout(step, 1600)
    return () => clearTimeout(t)
  }, [])
  return (
    <Frame i={1}>
      <ul className="space-y-2.5">
        {rows.map((r, i) => (
          <li key={r.label} className="grid grid-cols-[64px_1fr] items-center gap-3 text-[12px] text-body">
            {r.label}
            <span className="h-2 overflow-hidden rounded-full bg-[#ECEAE4]">
              <motion.span className="block h-full origin-left" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.9, delay: 0.2 + i * 0.12, ease: EASE }}>
                <motion.span
                  className={cn('block h-full rounded-full', r.hot ? 'bg-orange' : 'bg-ink')}
                  initial={{ width: `${r.w[0]}%` }}
                  animate={{ width: r.w.map((w) => `${w}%`) }}
                  transition={{ duration: 6, delay: 1.2 + i * 0.3, ease: 'easeInOut', repeat: Infinity }}
                />
              </motion.span>
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center gap-2">
        <span className={cn('grid size-7 place-items-center rounded-full transition-colors duration-300', phase === 1 ? 'bg-cobalt text-white' : 'bg-[#ECEAE4] text-ink')}>
          <MessageSquareText className="size-3.5" strokeWidth={2} />
        </span>
        <span className={cn('grid size-7 place-items-center rounded-full transition-colors duration-300', phase === 2 ? 'bg-cobalt text-white' : 'bg-[#ECEAE4] text-ink')}>
          <PhoneCall className="size-3.5" strokeWidth={2} />
        </span>
        <span className="relative ml-1 h-6 flex-1">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={phase}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: EASE }}
              className={cn(
                'absolute left-0 top-0 inline-flex h-6 items-center gap-1.5 rounded-full px-2.5 text-[11px] font-semibold',
                phase === 2 ? 'bg-ink text-white' : 'bg-[#ECEAE4] text-ink',
              )}
            >
              {phase === 2 && <span className="size-1.5 rounded-full bg-orange" />}
              {['Enquiry in', 'Answered', 'Visit booked'][phase]}
            </motion.span>
          </AnimatePresence>
        </span>
      </div>
    </Frame>
  )
}

/* 03 · Earn only on the extra: the base is yours, the extra counts up and fills the bar */
function ExtraStep() {
  const s = results.srm
  const [, pre = '', num = '0', post = ''] = /^([^\d]*)(\d+(?:\.\d+)?)(.*)$/.exec(s.number) ?? []
  const target = Number(num)
  const count = useMotionValue(0)
  const shown = useTransform(count, (v) => `${pre}${Math.round(v)}${post}`)
  useEffect(() => {
    const c = animate(count, target, { duration: 1.4, delay: 0.4, ease: EASE })
    return () => c.stop()
  }, [count, target])
  return (
    <Frame i={2}>
      <p className="flex items-baseline gap-2">
        <motion.span className="min-w-[3.2ch] text-[34px] font-semibold leading-none tracking-[-0.04em] tabular-nums text-orange">{shown}</motion.span>
        <span className="text-[12px] leading-tight text-body">paid applications</span>
      </p>
      <div className="mt-4 flex h-2.5 overflow-hidden rounded-full bg-[#ECEAE4]">
        <motion.span className="h-full bg-ink/25" initial={{ width: 0 }} animate={{ width: '70%' }} transition={{ duration: 0.8, delay: 0.3, ease: EASE }} />
        <motion.span className="relative h-full overflow-hidden bg-orange" initial={{ width: 0 }} animate={{ width: '30%' }} transition={{ duration: 1, delay: 1, ease: EASE }}>
          <motion.span
            className="absolute inset-y-0 left-0 w-1/2 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.75),transparent)]"
            initial={{ x: '-100%' }}
            animate={{ x: '220%' }}
            transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 1.6, ease: 'easeInOut', delay: 2 }}
          />
        </motion.span>
      </div>
      <div className="mt-2 flex justify-between text-[12px]">
        <span className="text-label">Base · yours</span>
        <span className="font-medium text-orange">Extra · shared</span>
      </div>
      <p className="t-label mt-2 text-[10px] text-label">SRM IST · 2026 closure reports</p>
    </Frame>
  )
}

export const STEP_CARDS = [BaselineStep, FunnelStep, ExtraStep]
