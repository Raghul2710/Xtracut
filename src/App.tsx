import { lazy, Suspense, useEffect, useState } from 'react'
import { MotionConfig } from 'motion/react'
import { Header } from '@/sections/Header'
import { Hero } from '@/sections/Hero'
import { Clients, Intro } from '@/sections/Intro'
import { Overview } from '@/sections/Overview'

const loadBelowFold = () => import('@/sections/BelowFold')
const BelowFold = lazy(loadBelowFold)
const Footer = lazy(() => loadBelowFold().then((m) => ({ default: m.Footer })))

/** Mount the below-the-fold chunk once the hero is interactive and the main thread is idle
 *  (or immediately when arriving on a deep link such as /#contact). */
function useBelowFoldReady() {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    if (window.location.hash && window.location.hash !== '#top') {
      setReady(true)
      return
    }
    const go = () => setReady(true)
    const onScroll = () => go()
    window.addEventListener('scroll', onScroll, { once: true, passive: true })
    // a nav click before idle: mount now; BelowFold scrolls to the hash on mount
    window.addEventListener('hashchange', go, { once: true })
    const hasIdle = 'requestIdleCallback' in window
    const handle = hasIdle ? window.requestIdleCallback(go, { timeout: 2000 }) : window.setTimeout(go, 1200)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('hashchange', go)
      if (hasIdle) window.cancelIdleCallback(handle)
      else window.clearTimeout(handle)
    }
  }, [])
  return ready
}

const Placeholder = () => <div className="min-h-[100svh] bg-paper" aria-hidden />

export default function App() {
  const ready = useBelowFoldReady()
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main id="main">
        <Hero />
        <Clients />
        <Intro />
        <Overview />
        {ready ? (
          <Suspense fallback={<Placeholder />}>
            <BelowFold />
          </Suspense>
        ) : (
          <Placeholder />
        )}
      </main>
      {ready && (
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      )}
    </MotionConfig>
  )
}
