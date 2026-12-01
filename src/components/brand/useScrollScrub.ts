import { useEffect, type RefObject } from 'react'
import { useMotionValue, type MotionValue } from 'motion/react'

/**
 * GSAP ScrollTrigger → Motion value bridge.
 *
 * Returns a Motion value (0..1) that follows the scroll position of `target` between `start` and `end`,
 * smoothed by ScrollTrigger's `scrub` (seconds of catch-up). GSAP is imported lazily so it stays out of
 * the critical bundle; until it arrives the value stays at 0 (the first frame / poster).
 */
export function useScrollScrub(
  target: RefObject<HTMLElement | null>,
  { enabled = true, start = 'top top', end = 'bottom bottom', scrub = 0.6 }: { enabled?: boolean; start?: string; end?: string; scrub?: number } = {},
): MotionValue<number> {
  const progress = useMotionValue(0)

  useEffect(() => {
    const el = target.current
    if (!el || !enabled) return
    let cancelled = false
    let cleanup = () => {}
    let started = false

    // Progress is 0 until the visitor scrolls, so GSAP can wait for the first intent (or idle time).
    const intents = ['scroll', 'wheel', 'touchstart', 'keydown', 'pointerdown'] as const
    const kick = () => {
      if (started) return
      started = true
      intents.forEach((e) => window.removeEventListener(e, kick))
      load()
    }
    intents.forEach((e) => window.addEventListener(e, kick, { passive: true, once: true }))
    const hasIdle = typeof window.requestIdleCallback === 'function'
    const idle = hasIdle ? window.requestIdleCallback(kick, { timeout: 4000 }) : globalThis.setTimeout(kick, 2500)
    if (window.scrollY > 0) kick()

    function load() {
      return Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled || !el) return
      gsap.registerPlugin(ScrollTrigger)
      const proxy = { p: progress.get() }
      const tween = gsap.to(proxy, {
        p: 1,
        ease: 'none',
        onUpdate: () => progress.set(proxy.p),
        scrollTrigger: { trigger: el, start, end, scrub, invalidateOnRefresh: true },
      })
      // measurements depend on fonts and late layout (lazy sections below)
      const refresh = () => ScrollTrigger.refresh()
      document.fonts?.ready.then(refresh).catch(() => {})
      window.addEventListener('load', refresh)
      cleanup = () => {
        window.removeEventListener('load', refresh)
        tween.scrollTrigger?.kill()
        tween.kill()
      }
      })
    }

    return () => {
      cancelled = true
      intents.forEach((e) => window.removeEventListener(e, kick))
      if (hasIdle) window.cancelIdleCallback(idle as number)
      else globalThis.clearTimeout(idle as ReturnType<typeof setTimeout>)
      cleanup()
    }
  }, [target, enabled, start, end, scrub, progress])

  return progress
}
