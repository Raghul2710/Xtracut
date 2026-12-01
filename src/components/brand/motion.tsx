import type { ComponentProps, ElementType } from 'react'
import MaskedHeading from '@/components/MaskedHeading'
import FadeContent from '@/components/FadeContent'
import { cn } from '@/lib/utils'
import { useIsDesktop, useIsTablet } from './hooks'

export { useMediaQuery, useIsDesktop, useIsTablet, usePrefersReducedMotion } from './hooks'

/* ---------------- solid fill for MaskedHeading ---------------- */
const fillCache = new Map<string, string>()
function solidFill(color: string) {
  if (!fillCache.has(color)) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"><rect width="8" height="8" fill="${color}"/></svg>`
    fillCache.set(color, `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`)
  }
  return fillCache.get(color)!
}

/**
 * AnimatedHeading — React Bits <MaskedHeading> (rise reveal through SVG glyph clip).
 * `scale` = [mobile, tablet, desktop] textScale (font-size = container width × scale, clamped 20–200px).
 * `image` fills the glyphs with a photograph (brand move 03); otherwise a solid brand colour.
 */
export function AnimatedHeading({
  text,
  tag = 'span',
  color = '#000000',
  image,
  scale = [0.1, 0.075, 0.058],
  lineHeight = 1.02,
  tracking = -0.035,
  weight = 800,
  trigger = 'view',
  duration = 1.0,
  className,
  style,
}: {
  text: string
  tag?: ElementType
  color?: string
  image?: string | null
  scale?: [number, number, number]
  lineHeight?: number
  tracking?: number
  weight?: number
  trigger?: 'view' | 'mount'
  duration?: number
  className?: string
  style?: React.CSSProperties
}) {
  const desk = useIsDesktop()
  const tab = useIsTablet()
  const textScale = desk ? scale[2] : tab ? scale[1] : scale[0]
  return (
    <MaskedHeading
      text={text}
      tag={tag}
      src={image ?? solidFill(color)}
      reveal="rise"
      trigger={trigger}
      align="left"
      weight={weight}
      tracking={tracking}
      lineHeight={lineHeight}
      textScale={textScale}
      duration={duration}
      stagger={0.07}
      drift={image ? 10 : 0}
      parallax={image ? 14 : 0}
      fillScale={image ? 1.15 : 1}
      className={cn('block', className)}
      style={style}
    />
  )
}

/** Reveal — React Bits <FadeContent> (GSAP ScrollTrigger inside). Children stagger when `stagger` > 0. */
export function Reveal({
  stagger = 0,
  duration = 0.6,
  delay = 0,
  className,
  children,
  ...rest
}: ComponentProps<typeof FadeContent>) {
  return (
    <FadeContent
      effect="fade"
      blur={false}
      duration={duration}
      delay={delay}
      ease="power3.out"
      threshold={0.12}
      stagger={stagger}
      once
      className={className}
      {...rest}
    >
      {children}
    </FadeContent>
  )
}

export { Heading, Lead } from './text'
