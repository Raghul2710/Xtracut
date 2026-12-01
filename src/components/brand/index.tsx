import type { ReactNode } from 'react'
import { motion, type HTMLMotionProps } from 'motion/react'
import {
  AppWindow,
  ArrowRight,
  BedDouble,
  Building2,
  ChartNoAxesColumn,
  Cross,
  Factory,
  GraduationCap,
  MessageSquarePlus,
  Mic,
  Search,
  ShoppingBag,
  Target,
  Users,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'

/* ---------------- Logo (original artwork, extracted from Brand Book p8/p9) ---------------- */
export function Logo({ tone, className }: { tone: 'light' | 'dark'; className?: string }) {
  // tone = the ground the logo sits on
  const src = tone === 'dark' ? '/brand/xtracut-logo-on-dark.png' : '/brand/xtracut-logo-on-light.png'
  return (
    <img
      src={src}
      alt="Xtracut"
      width={tone === 'dark' ? 1191 : 794}
      height={tone === 'dark' ? 373 : 249}
      className={cn('block h-auto w-[132px] min-w-[96px] select-none', className)}
      draggable={false}
    />
  )
}

/* ---------------- Section label (IBM Plex Mono kicker, with a small square bullet) ---------------- */
export function SectionLabel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn('t-label inline-flex items-center gap-2', className)}>
      <span aria-hidden className="size-1.5 bg-current" />
      {children}
    </p>
  )
}

/* ---------------- Source line — every number carries one ---------------- */
export function SourceLine({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn('t-label mt-4 max-w-[60ch]', className)}>
      <span className="sr-only">Source: </span>
      {children}
    </p>
  )
}

/* ---------------- Buttons ---------------- */
type BtnVariant = 'primary' | 'secondary' | 'inverse' | 'ghost' | 'dark' | 'outline'
const btnBase =
  'btn group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-5 font-mono text-[12px] font-medium uppercase tracking-[0.07em] transition-colors duration-200 ease-[var(--ease-out-brand)] focus-visible:outline-2 focus-visible:outline-offset-4'
const btnVariants: Record<BtnVariant, string> = {
  // cobalt is the action colour on light AND dark grounds; never orange
  primary: 'bg-cobalt text-white hover:bg-cobalt-700',
  // translucent pill for use over photography / dark grounds
  secondary: 'border border-white/25 bg-white/10 text-white hover:bg-white/20',
  inverse: 'bg-white text-ink hover:bg-paper',
  ghost: 'rounded-none px-0 underline decoration-1 underline-offset-[6px] hover:decoration-2',
  dark: 'bg-ink text-white hover:bg-ink-3',
  outline: 'border border-ink/80 text-ink hover:bg-ink hover:text-white',
}

const arrowVariants = { rest: { x: 0 }, hover: { x: 3 } }

export function ButtonLink({
  variant = 'primary',
  arrow = true,
  className,
  children,
  ...rest
}: Omit<HTMLMotionProps<'a'>, 'children'> & { variant?: BtnVariant; arrow?: boolean; children: ReactNode }) {
  return (
    <motion.a
      className={cn(btnBase, btnVariants[variant], className)}
      initial="rest"
      animate="rest"
      whileHover="hover"
      whileFocus="hover"
      {...rest}
    >
      <span>{children}</span>
      {arrow && (
        <motion.span aria-hidden className="inline-flex" variants={arrowVariants} transition={{ duration: 0.18, ease: [0.2, 0.7, 0.2, 1] }}>
          <ArrowRight className="size-4" strokeWidth={2} />
        </motion.span>
      )}
    </motion.a>
  )
}

/* ---------------- Icons: 24px grid, 1.75px stroke, round caps (p28) ---------------- */
const ICONS: Record<string, LucideIcon> = {
  target: Target,
  search: Search,
  website: AppWindow,
  crm: Users,
  chat: MessageSquarePlus,
  voice: Mic,
  automation: Zap,
  analytics: ChartNoAxesColumn,
  education: GraduationCap,
  healthcare: Cross,
  retail: ShoppingBag,
  industry: Factory,
  realestate: Building2,
  hospitality: BedDouble,
}
export function BrandIcon({ name, className }: { name: string; className?: string }) {
  const Icon = ICONS[name] ?? Target
  return <Icon aria-hidden className={cn('size-6', className)} strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" />
}
