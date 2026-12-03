import { useEffect, useId, useState, type ReactNode } from 'react'
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from 'motion/react'
import { LayoutDashboard, Lock, MessageSquareText, PhoneCall, TrendingUp, type LucideIcon } from 'lucide-react'
import { results } from '@/content/site'
import { cn } from '@/lib/utils'

/*
 * Hero floating cards: a small UI glimpse under each hero chip (desktop only, decorative: the hero layer is aria-hidden,
 * and the whole layer is skipped under reduced motion).
 * Load: each card slides in from its own side out of a blur, then a light sweep crosses it.
 * Live: each card keeps one small loop of its own (lock snaps shut, the extra counts up, bars move, the chat replays).
 * No invented figures: the only number is the SRM IST +42%, with its source, as in Results.
 */
const EASE = [0.2, 0.7, 0.2, 1] as const
export type CardSide = 'left' | 'right'
type CardProps = { delay: number; side: CardSide }

function Shell({
  children,
  side,
  className,
  float = 6,
  period = 6,
  delay = 0,
}: {
  children: ReactNode
  side: CardSide
  className?: string
  float?: number
  period?: number
  delay?: number
}) {
  const dir = side === 'left' ? -1 : 1
  return (
    <motion.div
      initial={{ opacity: 0, x: 48 * dir, y: 18, scale: 0.9, rotate: 4 * dir, filter: 'blur(10px)' }}
      // filter is cleared at the end: any filter on an ancestor would stop the card's backdrop blur
      animate={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0, filter: 'blur(0px)', transitionEnd: { filter: 'none' } }}
      transition={{ duration: 1, delay, ease: EASE }}
      className={cn('pointer-events-auto', className)}
    >
      <motion.div
        animate={{ y: [0, -float, 0], rotate: [0, 0.6 * dir, 0] }}
        transition={{ duration: period, repeat: Infinity, ease: 'easeInOut', delay: delay + 1 }}
        whileHover={{ y: -4, scale: 1.03 }}
        className="relative w-[188px] overflow-hidden rounded-2xl border border-white/15 bg-[rgba(8,12,40,0.45)] p-3 text-white shadow-[0_24px_60px_-20px_rgba(0,0,20,0.8),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-md xl:w-[212px]"
      >
        {/* light sweep: once as the card lands, then every few seconds */}
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.16),transparent)]"
          initial={{ x: '-140%' }}
          animate={{ x: '320%' }}
          transition={{ duration: 1.3, delay: delay + 0.55, ease: 'easeInOut', repeat: Infinity, repeatDelay: period + 1.5 }}
        />
        <div className="relative">{children}</div>
      </motion.div>
    </motion.div>
  )
}

// the chip above each card already names it, so the card opens with an icon, not a repeat of that label
function Badge({ Icon, className }: { Icon: LucideIcon; className?: string }) {
  return (
    <span className={cn('grid size-6 place-items-center rounded-full bg-white/10 text-white/80', className)}>
      <Icon className="size-3" strokeWidth={2} />
    </span>
  )
}

/* 01 · Locked baselines: the baseline line draws, then the lock snaps shut */
function BaselineCard({ delay, side }: CardProps) {
  const clip = useId()
  const lockAt = delay + 1.7
  return (
    <Shell side={side} delay={delay} period={7}>
      <motion.span
        className="inline-block"
        initial={{ scale: 1 }}
        animate={{ scale: [1, 1.25, 0.92, 1], rotate: [0, -12, 6, 0] }}
        transition={{ duration: 0.6, delay: lockAt, ease: 'easeOut' }}
      >
        <Badge Icon={Lock} />
      </motion.span>
      <svg viewBox="0 0 160 46" className="mt-2 h-[46px] w-full" aria-hidden>
        <defs>
          <clipPath id={clip}>
            <motion.rect x="0" y="0" height="46" initial={{ width: 0 }} animate={{ width: 160 }} transition={{ duration: 1.2, delay: delay + 0.5, ease: EASE }} />
          </clipPath>
        </defs>
        <motion.path
          d="M0 30 C 20 26, 34 34, 52 29 S 86 27, 104 30 S 140 28, 160 29"
          fill="none"
          stroke="rgba(255,255,255,0.35)"
          strokeWidth="1.5"
          animate={{ d: ['M0 30 C 20 26, 34 34, 52 29 S 86 27, 104 30 S 140 28, 160 29', 'M0 28 C 20 33, 34 25, 52 31 S 86 32, 104 27 S 140 31, 160 28', 'M0 30 C 20 26, 34 34, 52 29 S 86 27, 104 30 S 140 28, 160 29'] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: delay + 1.2 }}
        />
        {/* the signed baseline: a dashed line that marches once it is drawn */}
        <g clipPath={`url(#${clip})`}>
          <motion.line
            x1="0" y1="29" x2="160" y2="29"
            stroke="#fff" strokeWidth="1.5" strokeDasharray="4 4"
            animate={{ strokeDashoffset: [0, -16] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
          />
        </g>
      </svg>
      <div className="mt-1 flex items-center justify-between text-[11px]">
        <span className="text-white/70">Signed before day 1</span>
        <motion.span
          className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-cobalt"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 520, damping: 18, delay: lockAt + 0.1 }}
        >
          Locked
        </motion.span>
      </div>
    </Shell>
  )
}

/* 02 · Paid on growth: the extra counts up and fills the bar */
function GrowthCard({ delay, side }: CardProps) {
  const s = results.srm
  const [, pre = '', num = '0', post = ''] = /^([^\d]*)(\d+(?:\.\d+)?)(.*)$/.exec(s.number) ?? []
  const target = Number(num)
  const count = useMotionValue(0)
  const shown = useTransform(count, (v) => `${pre}${Math.round(v)}${post}`)
  useEffect(() => {
    const c = animate(count, target, { duration: 1.4, delay: delay + 0.5, ease: EASE })
    return () => c.stop()
  }, [count, target, delay])

  return (
    <Shell side={side} delay={delay} period={6.5} float={7}>
      <Badge Icon={TrendingUp} />
      <p className="mt-2 flex items-baseline gap-1.5">
        <motion.span className="min-w-[3.2ch] text-[26px] font-semibold leading-none tracking-[-0.04em] tabular-nums text-orange">{shown}</motion.span>
        <span className="text-[11px] leading-tight text-white/75">paid applications</span>
      </p>
      <div className="mt-3 flex h-2 overflow-hidden rounded-full bg-white/10">
        <motion.span className="h-full bg-white/45" initial={{ width: 0 }} animate={{ width: '70%' }} transition={{ duration: 0.8, delay: delay + 0.4, ease: EASE }} />
        <motion.span className="relative h-full overflow-hidden bg-orange" initial={{ width: 0 }} animate={{ width: '30%' }} transition={{ duration: 1, delay: delay + 1.1, ease: EASE }}>
          {/* the shared extra keeps a soft pulse of light running through it */}
          <motion.span
            className="absolute inset-y-0 left-0 w-1/2 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.7),transparent)]"
            initial={{ x: '-100%' }}
            animate={{ x: '220%' }}
            transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 1.6, ease: 'easeInOut', delay: delay + 2.2 }}
          />
        </motion.span>
      </div>
      <div className="mt-1.5 flex justify-between text-[10px] text-white/60">
        <span>Base · yours</span>
        <span className="text-orange">Extra · shared</span>
      </div>
      <p className="t-label mt-2 text-[8.5px] text-white/40">SRM IST · 2026 closure reports</p>
    </Shell>
  )
}

/* 03 · One dashboard: bars fill, then keep moving like a live feed; the trend line draws to a pulsing point */
function DashboardCard({ delay, side }: CardProps) {
  const rows = [
    { label: 'Media', w: [58, 64, 52, 58] },
    { label: 'CRM', w: [74, 68, 80, 74] },
    { label: 'Revenue', w: [86, 92, 82, 86], hot: true },
  ]
  return (
    <Shell side={side} delay={delay} period={7.5} float={5}>
      <div className="flex items-center justify-between">
        <Badge Icon={LayoutDashboard} />
        <span className="flex items-center gap-1 text-[10px] text-white/70">
          <span className="size-1.5 animate-pulse rounded-full bg-[#3ddc84]" /> Live
        </span>
      </div>
      <ul className="mt-2.5 space-y-2">
        {rows.map((r, i) => (
          <li key={r.label} className="grid grid-cols-[52px_1fr] items-center gap-2 text-[10.5px] text-white/70">
            {r.label}
            <span className="h-1.5 overflow-hidden rounded-full bg-white/10">
              {/* fills in once, then the value keeps drifting like a live feed */}
              <motion.span
                className="block h-full origin-left"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, delay: delay + 0.5 + i * 0.12, ease: EASE }}
              >
                <motion.span
                  className={cn('block h-full rounded-full', r.hot ? 'bg-orange' : 'bg-white/70')}
                  initial={{ width: `${r.w[0]}%` }}
                  animate={{ width: r.w.map((w) => `${w}%`) }}
                  transition={{ duration: 6, delay: delay + 1.6 + i * 0.3, ease: 'easeInOut', repeat: Infinity }}
                />
              </motion.span>
            </span>
          </li>
        ))}
      </ul>
      <svg viewBox="0 0 160 28" className="mt-2.5 h-7 w-full overflow-visible" aria-hidden>
        <motion.path
          d="M0 24 L 20 21 L 40 22 L 60 16 L 80 17 L 100 11 L 120 12 L 140 6 L 160 3"
          fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, delay: delay + 0.8, ease: EASE }}
        />
        <motion.circle cx="160" cy="3" r="2.5" fill="#FF5A1F" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: delay + 2.1, type: 'spring', stiffness: 500, damping: 16 }} />
        <motion.circle
          cx="160" cy="3" r="2.5" fill="none" stroke="#FF5A1F" strokeWidth="1"
          initial={{ scale: 1, opacity: 0 }}
          animate={{ scale: [1, 3.2], opacity: [0.9, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut', delay: delay + 2.3 }}
          style={{ transformOrigin: '160px 3px', transformBox: 'view-box' }}
        />
      </svg>
    </Shell>
  )
}

/* 04 · Chat + Voice AI: an enquiry, the AI typing, the reply, the booking; then it plays again
   (illustrative, as in the Voice AI demo copy) */
const CHAT_STEPS = [0.6, 0.9, 1.3, 0.8, 4.2] // seconds spent before moving to the next phase
function ChatCard({ delay, side }: CardProps) {
  const d = results.truliv.demo
  const [phase, setPhase] = useState(0) // 0 empty · 1 enquiry · 2 typing · 3 reply · 4 booked
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>
    let p = 0
    const step = () => {
      p = (p + 1) % 5
      setPhase(p)
      t = setTimeout(step, CHAT_STEPS[p] * 1000)
    }
    t = setTimeout(step, (delay + CHAT_STEPS[0]) * 1000)
    return () => clearTimeout(t)
  }, [delay])

  const bubble = { initial: { opacity: 0, y: 8, scale: 0.96 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, transition: { duration: 0.25 } } }
  return (
    <Shell side={side} delay={delay} period={6} float={6}>
      <div className="flex gap-1.5">
        <Badge Icon={MessageSquareText} className={cn('transition-colors duration-300', phase >= 1 && phase <= 2 && 'bg-white/25 text-white')} />
        <Badge Icon={PhoneCall} className={cn('transition-colors duration-300', phase >= 3 && 'bg-cobalt text-white')} />
      </div>
      <div className="min-h-[124px] xl:min-h-[116px]">
        <AnimatePresence>
          {phase >= 1 && (
            <motion.p key="q" {...bubble} transition={{ duration: 0.4, ease: EASE }} className="mt-2.5 w-[88%] origin-bottom-left rounded-xl rounded-bl-sm bg-white/12 px-2.5 py-1.5 text-[10.5px] leading-snug text-white/90">
              {d.enquiry}
            </motion.p>
          )}
          {phase === 2 && (
            <motion.p key="typing" {...bubble} transition={{ duration: 0.3 }} className="ml-auto mt-1.5 flex w-fit items-center gap-1 rounded-xl rounded-br-sm bg-cobalt px-3 py-2">
              {[0, 1, 2].map((k) => (
                <motion.span key={k} className="size-1.5 rounded-full bg-white" animate={{ y: [0, -3, 0], opacity: [0.5, 1, 0.5] }} transition={{ duration: 0.7, repeat: Infinity, delay: k * 0.15 }} />
              ))}
            </motion.p>
          )}
          {phase >= 3 && (
            <motion.p key="a" {...bubble} transition={{ duration: 0.4, ease: EASE }} className="ml-auto mt-1.5 w-[88%] origin-bottom-right rounded-xl rounded-br-sm bg-cobalt px-2.5 py-1.5 text-[10.5px] leading-snug text-white">
              {d.reply}
            </motion.p>
          )}
          {phase >= 4 && (
            <motion.p
              key="booked"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.25 } }}
              transition={{ type: 'spring', stiffness: 520, damping: 18 }}
              className="mt-2 inline-flex origin-left items-center gap-1.5 rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-ink"
            >
              <span className="size-1.5 rounded-full bg-orange" /> Visit booked
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </Shell>
  )
}

export const HERO_CARDS = [BaselineCard, GrowthCard, DashboardCard, ChatCard]
