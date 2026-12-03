import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { LayoutDashboard, Lock, MessageSquareText, PhoneCall, TrendingUp, type LucideIcon } from 'lucide-react'
import { results } from '@/content/site'
import { cn } from '@/lib/utils'

/*
 * Hero floating cards: a small UI glimpse under each hero chip (desktop only, decorative: the hero layer is aria-hidden).
 * No invented figures: the only number is the SRM IST +42%, with its source, as in Results.
 */
const EASE = [0.2, 0.7, 0.2, 1] as const

function Shell({ children, className, float = 6, period = 6, delay = 0 }: { children: ReactNode; className?: string; float?: number; period?: number; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      className={cn('pointer-events-auto', className)}
    >
      <motion.div
        animate={{ y: [0, -float, 0] }}
        transition={{ duration: period, repeat: Infinity, ease: 'easeInOut', delay: delay + 0.8 }}
        whileHover={{ y: -4, scale: 1.02 }}
        className="w-[188px] rounded-2xl border border-white/15 bg-[rgba(8,12,40,0.45)] p-3 text-white shadow-[0_24px_60px_-20px_rgba(0,0,20,0.8),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-md xl:w-[212px]"
      >
        {children}
      </motion.div>
    </motion.div>
  )
}

// the chip above each card already names it, so the card opens with an icon, not a repeat of that label
function Badge({ Icon }: { Icon: LucideIcon }) {
  return (
    <span className="grid size-6 place-items-center rounded-full bg-white/10 text-white/80">
      <Icon className="size-3" strokeWidth={2} />
    </span>
  )
}

/* 01 · Locked baselines: a flat line signed off before anything starts */
function BaselineCard({ delay }: { delay: number }) {
  return (
    <Shell delay={delay} period={7}>
      <Badge Icon={Lock} />
      <svg viewBox="0 0 160 46" className="mt-2 h-[46px] w-full" aria-hidden>
        <path d="M0 30 C 20 26, 34 34, 52 29 S 86 27, 104 30 S 140 28, 160 29" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
        <motion.line
          x1="0" y1="29" x2="160" y2="29"
          stroke="#fff" strokeWidth="1.5" strokeDasharray="4 4"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, delay: delay + 0.5, ease: EASE }}
        />
      </svg>
      <div className="mt-1 flex items-center justify-between text-[11px]">
        <span className="text-white/70">Signed before day 1</span>
        <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-cobalt">Locked</span>
      </div>
    </Shell>
  )
}

/* 02 · Paid on growth: the base stays yours, we share the extra */
function GrowthCard({ delay }: { delay: number }) {
  const s = results.srm
  return (
    <Shell delay={delay} period={6.5} float={7}>
      <Badge Icon={TrendingUp} />
      <p className="mt-2 flex items-baseline gap-1.5">
        <span className="text-[26px] font-semibold leading-none tracking-[-0.04em] text-orange">{s.number}</span>
        <span className="text-[11px] leading-tight text-white/75">paid applications</span>
      </p>
      <div className="mt-3 flex h-2 overflow-hidden rounded-full bg-white/10">
        <span className="h-full w-[70%] bg-white/45" />
        <motion.span className="h-full bg-orange" initial={{ width: 0 }} animate={{ width: '30%' }} transition={{ duration: 1, delay: delay + 0.6, ease: EASE }} />
      </div>
      <div className="mt-1.5 flex justify-between text-[10px] text-white/60">
        <span>Base · yours</span>
        <span className="text-orange">Extra · shared</span>
      </div>
      <p className="t-label mt-2 text-[8.5px] text-white/40">SRM IST · 2026 closure reports</p>
    </Shell>
  )
}

/* 03 · One dashboard: media, CRM and revenue on one live screen */
function DashboardCard({ delay }: { delay: number }) {
  const rows = [
    { label: 'Media', w: '58%' },
    { label: 'CRM', w: '74%' },
    { label: 'Revenue', w: '86%', hot: true },
  ]
  return (
    <Shell delay={delay} period={7.5} float={5}>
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
              <motion.span
                className={cn('block h-full rounded-full', r.hot ? 'bg-orange' : 'bg-white/70')}
                initial={{ width: 0 }}
                animate={{ width: r.w }}
                transition={{ duration: 0.9, delay: delay + 0.5 + i * 0.12, ease: EASE }}
              />
            </span>
          </li>
        ))}
      </ul>
      <svg viewBox="0 0 160 28" className="mt-2.5 h-7 w-full" aria-hidden>
        <motion.path
          d="M0 24 L 20 21 L 40 22 L 60 16 L 80 17 L 100 11 L 120 12 L 140 6 L 160 3"
          fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, delay: delay + 0.8, ease: EASE }}
        />
      </svg>
    </Shell>
  )
}

/* 04 · Chat + Voice AI: an enquiry answered and booked (illustrative, as in the Voice AI demo copy) */
function ChatCard({ delay }: { delay: number }) {
  const d = results.truliv.demo
  return (
    <Shell delay={delay} period={6} float={6}>
      <div className="flex gap-1.5">
        <Badge Icon={MessageSquareText} />
        <Badge Icon={PhoneCall} />
      </div>
      <motion.p
        initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: delay + 0.6 }}
        className="mt-2.5 w-[88%] rounded-xl rounded-bl-sm bg-white/12 px-2.5 py-1.5 text-[10.5px] leading-snug text-white/90"
      >
        {d.enquiry}
      </motion.p>
      <motion.p
        initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: delay + 1.3 }}
        className="ml-auto mt-1.5 w-[88%] rounded-xl rounded-br-sm bg-cobalt px-2.5 py-1.5 text-[10.5px] leading-snug text-white"
      >
        {d.reply}
      </motion.p>
      <motion.p
        initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4, delay: delay + 2 }}
        className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-ink"
      >
        <span className="size-1.5 rounded-full bg-orange" /> Visit booked
      </motion.p>
    </Shell>
  )
}

export const HERO_CARDS = [BaselineCard, GrowthCard, DashboardCard, ChatCard]
