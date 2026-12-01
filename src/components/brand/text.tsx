import { Fragment } from 'react'
import { motion, type Variants } from 'motion/react'
import { TextAnimate } from '@/components/ui/text-animate'
import { cn } from '@/lib/utils'

/* Motion-only text helpers (no GSAP) — safe to use above the fold. */

/**
 * Word "landing" — the house heading reveal, matched to the Glyph Mound voice input:
 * each word arrives faint and blurred (opacity 0.3→1, blur 7px→0, 0.5 s) one after another.
 */
export const wordLand: Variants = {
  hidden: { opacity: 0, filter: 'blur(7px)' },
  show: {
    opacity: [0, 0.3, 1],
    filter: ['blur(7px)', 'blur(7px)', 'blur(0px)'],
    transition: { duration: 0.6, times: [0, 0.15, 1], ease: [0.33, 0, 0.2, 1] },
  },
}

/** seconds between words */
export const WORD_STEP = 0.09

/**
 * LandWords — the same word-landing reveal for above-the-fold text that must paint immediately
 * (e.g. the hero h1): words start at the voice input's resting state (opacity 0.3, blurred) instead of
 * invisible, so the pre-rendered HTML is visible before JS and counts for LCP.
 */
export function LandWords({ text, delay = 0, className }: { text: string; delay?: number; className?: string }) {
  const words = text.split(' ')
  return (
    <span aria-hidden className={className}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <motion.span
            className="inline-block"
            initial={{ opacity: 0.3, filter: 'blur(7px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            transition={{ duration: 0.5, delay: delay + i * WORD_STEP, ease: [0.33, 0, 0.2, 1] }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </span>
  )
}

/** TextAnimate's `duration` is spread across segments (words + spaces), so derive it from the step */
export const landDuration = (text: string) => text.split(/(\s+)/).length * (WORD_STEP / 2)

/** Heading — Magic UI <TextAnimate> with the word-landing reveal, inside a semantic heading element. */
export function Heading({
  as: Tag = 'h2',
  id,
  className,
  children,
  delay = 0,
}: {
  as?: 'h1' | 'h2' | 'h3' | 'p'
  id?: string
  className?: string
  children: string
  delay?: number
}) {
  return (
    <Tag id={id} className={className}>
      <TextAnimate as="span" by="word" variants={wordLand} once startOnView delay={delay} duration={landDuration(children)}>
        {children}
      </TextAnimate>
    </Tag>
  )
}

/** Lead — Magic UI <TextAnimate> word-by-word slide up. */
export function Lead({
  children,
  className,
  delay = 0,
  duration = 0.6,
  as = 'p',
}: {
  children: string
  className?: string
  delay?: number
  duration?: number
  as?: 'p' | 'span' | 'h2' | 'h3' | 'div'
}) {
  return (
    <TextAnimate as={as} animation="slideUp" by="word" once startOnView delay={delay} duration={duration} className={cn('lead', className)}>
      {children}
    </TextAnimate>
  )
}
