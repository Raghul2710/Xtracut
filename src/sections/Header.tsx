import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ScrollProgress } from '@/components/ui/scroll-progress'
import { Logo } from '@/components/brand'
import { AntiMetalButton } from '@/components/ui/anti-metal-button'
import { contact, nav } from '@/content/site'
import { cn } from '@/lib/utils'

function useScrolled(threshold = 24) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    let raf = 0
    const read = () => {
      raf = 0
      setScrolled(window.scrollY > threshold)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read)
    }
    read()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [threshold])
  return scrolled
}

export function Header() {
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)
  const solid = scrolled || open

  return (
    <>
      <a href="#main" className="t-label fixed left-4 top-4 z-[80] -translate-y-24 rounded-full bg-white px-4 py-3 text-ink focus:translate-y-0">
        Skip to content
      </a>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-[60] text-white transition-[background-color,height,border-color] duration-300 ease-[var(--ease-out-brand)]',
          solid ? 'h-[56px] border-b border-white/10 bg-ink' : 'h-[var(--header-h)] border-b border-transparent bg-transparent',
        )}
      >
        {/* below lg the centre nav is display:none, so a 3-column grid would drop the Menu button into the middle column */}
        <div className="shell grid h-full grid-cols-[1fr_auto] items-center gap-6 lg:grid-cols-[1fr_auto_1fr]">
          <a href="#top" aria-label="Xtracut, back to top" className="-m-2 justify-self-start p-2">
            <Logo tone="dark" className="w-[104px] min-w-[96px] md:w-[112px]" />
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="t-label relative py-2 text-white/80 transition-colors hover:text-white after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-200 hover:after:scale-x-100"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2 justify-self-end">
            <AntiMetalButton href="#contact" tone="onDark" size="sm" className="hidden md:inline-flex">
              Let’s talk revenue
            </AntiMetalButton>
            <button
              type="button"
              className="t-label inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-white/25 px-4 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>
        <ScrollProgress
          className={cn('progress absolute bottom-0 left-0 h-px w-full bg-cobalt-400 transition-opacity', solid ? 'opacity-100' : 'opacity-0')}
          springOptions={{ stiffness: 260, damping: 40 }}
        />
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  )
}

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } },
  exit: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
}
const itemVariants = {
  hidden: { y: '110%' },
  show: { y: '0%', transition: { duration: 0.6, ease: [0.2, 0.7, 0.2, 1] as const } },
  exit: { y: '110%', transition: { duration: 0.3, ease: [0.4, 0, 1, 1] as const } },
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const firstLink = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    firstLink.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  const links = [...nav, { label: 'Let’s talk revenue', href: '#contact' }]

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[55] flex flex-col bg-ink pt-[56px] text-white lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { delay: 0.15, duration: 0.2 } }}
          transition={{ duration: 0.2 }}
        >
          <motion.ul className="shell flex flex-1 flex-col justify-center gap-1" variants={listVariants} initial="hidden" animate="show" exit="exit">
            {links.map((l, i) => (
              <li key={l.href + l.label} className="overflow-hidden">
                <motion.a
                  ref={i === 0 ? firstLink : undefined}
                  variants={itemVariants}
                  href={l.href}
                  onClick={onClose}
                  className={cn('t-display flex items-baseline gap-4 py-1.5', i === links.length - 1 && 'text-cobalt-400')}
                >
                  <span className="t-label w-7 text-context">{String(i + 1).padStart(2, '0')}</span>
                  {l.label}
                </motion.a>
              </li>
            ))}
          </motion.ul>
          <div className="shell t-label flex flex-wrap gap-x-8 gap-y-2 border-t border-white/15 py-6 text-context">
            <a href={contact.phoneHref} className="min-h-[44px] py-3">
              {contact.phoneDisplay}
            </a>
            <a href={`mailto:${contact.email}`} className="min-h-[44px] py-3">
              {contact.email}
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
