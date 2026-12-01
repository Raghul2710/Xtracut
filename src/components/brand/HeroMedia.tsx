import { useEffect, useRef, type CSSProperties } from 'react'
import { motion, useMotionValue, useMotionValueEvent, type MotionValue } from 'motion/react'
import { FrameSequence } from '@/components/brand/FrameSequence'
import { useIsDesktop, usePrefersReducedMotion } from '@/components/brand/hooks'
import { cn } from '@/lib/utils'

/**
 * HeroMedia — the hero background, as one swappable component.
 *
 * Modes
 *  - 'poster'       static image
 *  - 'video'        muted looping/once background video
 *  - 'scroll-video' video whose currentTime follows `progress` (0..1)
 *  - 'sequence'     indexed WebP frames drawn to canvas, frame follows `progress`
 *
 * `progress` is a Motion value. Phase 2 can drive it from GSAP ScrollTrigger:
 *   ScrollTrigger.create({ trigger, start, end, scrub: true, onUpdate: (st) => progress.set(st.progress) })
 * Reduced motion always renders the `reducedPoster` (or `poster`).
 */
export type HeroMediaSource = {
  poster: string
  reducedPoster?: string
  width: number
  height: number
  video?: { mp4: string; webm?: string }
  sequence?: { base: string; count: number; width: number; height: number }
  /** 'cover' fills the box; 'field' keeps a portrait asset whole-height on a matched colour field */
  fit?: 'cover' | 'field'
  /** focus point for cover crops, 0..1 */
  focusX?: number
  focusY?: number
  /** 'field' placement: box top offset and height as % of the hero */
  fieldTop?: number
  fieldHeight?: number
  /** backdrop colour sampled from the asset, used around a 'field' box */
  fieldColor?: string
}

export function HeroMedia({
  mode,
  desktop,
  mobile,
  progress,
  field = 'var(--color-studio)',
  label,
  parallax,
  className,
}: {
  mode: 'poster' | 'video' | 'scroll-video' | 'sequence'
  desktop: HeroMediaSource
  mobile?: HeroMediaSource
  progress?: MotionValue<number>
  field?: string
  label: string
  /** optional Motion values applied to the media layer (subtle scroll parallax) */
  parallax?: { y?: MotionValue<string>; scale?: MotionValue<number> }
  className?: string
}) {
  const isDesktop = useIsDesktop()
  const reduced = usePrefersReducedMotion()
  const showPosterOnly = reduced || mode === 'poster'
  // Desktop and mobile layers are switched by CSS (lg breakpoint), so the pre-rendered HTML is laid out
  // correctly before JS runs. Only the active layer mounts its canvas / video.
  const layers: { src: HeroMediaSource; css: string; active: boolean }[] = mobile
    ? [
        { src: mobile, css: 'lg:hidden', active: !isDesktop },
        { src: desktop, css: 'hidden lg:block', active: isDesktop },
      ]
    : [{ src: desktop, css: '', active: true }]

  return (
    <div className={cn('absolute inset-0 overflow-hidden', className)}>
      {layers.map(({ src, css, active }) => {
        const objectPosition = `${(src.focusX ?? 0.5) * 100}% ${(src.focusY ?? 0.5) * 100}%`
        return (
          <div key={css || 'only'} className={cn('absolute inset-0', css)} style={{ background: src.fieldColor ?? field }}>
            <motion.div className="absolute inset-0" style={parallax ? { y: parallax.y, scale: parallax.scale } : undefined}>
              <div style={boxStyleFor(src)}>
                {/* <picture> lets the browser fetch only the poster for the current breakpoint */}
                <picture>
                  {mobile && <source media="(min-width: 1024px)" srcSet={posterOf(desktop, reduced)} />}
                  <img
                    src={posterOf(mobile ?? desktop, reduced)}
                    alt={showPosterOnly && active ? label : ''}
                    width={src.width}
                    height={src.height}
                    fetchPriority="high"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover"
                    style={{ objectPosition }}
                  />
                </picture>
                {active && !showPosterOnly && mode === 'sequence' && src.sequence && progress && (
                  <FrameSequence
                    base={src.sequence.base}
                    count={src.sequence.count}
                    width={src.sequence.width}
                    height={src.sequence.height}
                    progress={progress}
                    load
                    focusX={src.focusX ?? 0.5}
                    focusY={src.focusY ?? 0.5}
                    label={label}
                    className="absolute inset-0 h-full w-full"
                  />
                )}
                {active && !showPosterOnly && (mode === 'video' || mode === 'scroll-video') && src.video && (
                  <HeroVideo src={src} scrub={mode === 'scroll-video' ? progress : undefined} objectPosition={objectPosition} label={label} />
                )}
              </div>
            </motion.div>
          </div>
        )
      })}
    </div>
  )
}

const posterOf = (s: HeroMediaSource, reduced: boolean) => (reduced ? (s.reducedPoster ?? s.poster) : s.poster)

// 'field': the asset sits in a box (height/top as % of the hero), centred, all edges fading into fieldColor
function boxStyleFor(src: HeroMediaSource): CSSProperties {
  if ((src.fit ?? 'cover') !== 'field') return { position: 'absolute', inset: 0 }
  const mask =
    'linear-gradient(to right, transparent 0%, #000 14%, #000 86%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 6%, #000 82%, transparent 100%)'
  return {
    position: 'absolute',
    left: '50%',
    top: `${src.fieldTop ?? -30}%`,
    height: `${src.fieldHeight ?? 118}%`,
    aspectRatio: `${src.width} / ${src.height}`,
    translate: '-50% 0',
    maskImage: mask,
    WebkitMaskImage: mask,
    maskComposite: 'intersect',
    WebkitMaskComposite: 'source-in',
  }
}

function HeroVideo({
  src,
  scrub,
  objectPosition,
  label,
}: {
  src: HeroMediaSource
  scrub?: MotionValue<number>
  objectPosition: string
  label: string
}) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const v = ref.current
    if (!v || scrub) return
    v.play().catch(() => {})
  }, [scrub])

  const idle = useMotionValue(0)
  useMotionValueEvent(scrub ?? idle, 'change', (p) => {
    const v = ref.current
    if (!v || !v.duration) return
    v.currentTime = Math.min(v.duration - 0.05, Math.max(0, p * v.duration))
  })

  return (
    <video
      ref={ref}
      className="absolute inset-0 h-full w-full object-cover"
      style={{ objectPosition }}
      poster={src.poster}
      muted
      playsInline
      preload={scrub ? 'auto' : 'metadata'}
      loop={!scrub}
      aria-label={label}
    >
      {src.video?.webm && <source src={src.video.webm} type="video/webm" />}
      {src.video && <source src={src.video.mp4} type="video/mp4" />}
    </video>
  )
}
