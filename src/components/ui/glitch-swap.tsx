import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

type Media = { src: string; alt: string; position?: string }

const EASE = [0.2, 0.7, 0.2, 1] as const

// horizontal bands that tear sideways during the glitch: top %, height %, how far they jump (px)
const BANDS = [
  { top: 8, h: 14, dx: [-28, 16, -8] },
  { top: 31, h: 7, dx: [22, -14, 6] },
  { top: 52, h: 18, dx: [-16, 24, -6] },
  { top: 79, h: 9, dx: [30, -10, 4] },
]

/**
 * Picture that changes with a glass-blur glitch, built on Motion (motion/react).
 * On every change: the old picture blurs out; the new one comes in from a heavy blur;
 * bands of it tear sideways, orange and cobalt copies split off, and a frosted glass pane sweeps across.
 * Reduced motion: a plain cross-fade.
 */
export function GlitchSwap({ id, media, reduce, className }: { id: string; media: Media; reduce?: boolean | null; className?: string }) {
  // count changes so the glitch fires on a switch, not on first paint
  // (set during render, so the glitch starts in the same frame as the new picture)
  const [prevId, setPrevId] = useState(id)
  const [burst, setBurst] = useState(0)
  const [done, setDone] = useState(0)
  if (prevId !== id) {
    setPrevId(id)
    setBurst((b) => b + 1)
  }
  // take the effect layers out once they are done, so the frosted pane is not left composited
  useEffect(() => {
    if (!burst) return
    const t = setTimeout(() => setDone(burst), 1100)
    return () => clearTimeout(t)
  }, [burst])
  const live = burst > 0 && done !== burst

  const bg = { backgroundImage: `url(${media.src})`, backgroundSize: 'cover', backgroundPosition: media.position ?? '50% 50%' }

  return (
    <div className={className} style={{ isolation: 'isolate' }}>
      <AnimatePresence initial={false}>
        <motion.img
          key={id}
          src={media.src}
          alt={media.alt}
          className="absolute inset-0 size-full object-cover"
          style={{ objectPosition: media.position }}
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.07, filter: 'blur(22px) saturate(1.5) brightness(1.2)' }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, filter: 'blur(0px) saturate(1) brightness(1)' }}
          exit={reduce ? { opacity: 0, transition: { duration: 0.3 } } : { opacity: 0, scale: 1.03, filter: 'blur(16px)', transition: { duration: 0.45, ease: EASE } }}
          transition={{ duration: reduce ? 0.3 : 0.8, ease: EASE }}
          draggable={false}
        />
      </AnimatePresence>

      {!reduce && live && (
        <div key={burst} aria-hidden className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
          {/* colour split: an orange and a cobalt copy pull apart, then snap back */}
          <motion.div
            className="absolute inset-0"
            style={{ ...bg, mixBlendMode: 'screen', filter: 'grayscale(1) sepia(1) saturate(7) hue-rotate(-18deg)' }}
            initial={{ opacity: 0, x: 0 }}
            animate={{ opacity: [0, 0.6, 0.45, 0], x: [0, 12, -6, 0] }}
            transition={{ duration: 0.5, times: [0, 0.2, 0.6, 1], ease: 'linear' }}
          />
          <motion.div
            className="absolute inset-0"
            style={{ ...bg, mixBlendMode: 'screen', filter: 'grayscale(1) sepia(1) saturate(7) hue-rotate(185deg)' }}
            initial={{ opacity: 0, x: 0 }}
            animate={{ opacity: [0, 0.55, 0.4, 0], x: [0, -12, 6, 0] }}
            transition={{ duration: 0.5, times: [0, 0.2, 0.6, 1], ease: 'linear' }}
          />
          {/* torn bands */}
          {BANDS.map((b, i) => (
            <motion.div
              key={i}
              className="absolute inset-0"
              style={{ ...bg, clipPath: `inset(${b.top}% 0 ${100 - b.top - b.h}% 0)` }}
              initial={{ opacity: 0, x: 0 }}
              animate={{ opacity: [0, 1, 1, 1, 0], x: [0, ...b.dx, 0] }}
              transition={{ duration: 0.42, delay: i * 0.035, times: [0, 0.2, 0.45, 0.75, 1], ease: 'linear' }}
            />
          ))}
          {/* scanlines */}
          <motion.div
            className="absolute inset-0"
            style={{ backgroundImage: 'repeating-linear-gradient(0deg, rgba(255,255,255,.09) 0 1px, transparent 1px 3px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 0.55, times: [0, 0.25, 1] }}
          />
          {/* frosted glass pane sweeping across */}
          <motion.div
            className="absolute inset-y-[-10%] left-0 w-[42%] border-x border-white/25 bg-white/[0.07] shadow-[inset_0_0_40px_rgba(255,255,255,0.12)] backdrop-blur-xl"
            initial={{ x: '-130%', skewX: -14, opacity: 0 }}
            animate={{ x: '270%', opacity: [0, 1, 1, 0] }}
            transition={{ duration: 0.95, ease: [0.65, 0, 0.35, 1], opacity: { duration: 0.95, times: [0, 0.15, 0.8, 1] } }}
          />
        </div>
      )}
    </div>
  )
}
