import { useEffect } from 'react'
import { Model } from '@/sections/Model'
import { Leak } from '@/sections/Leak'
import { Stages } from '@/sections/Stages'
import { Services } from '@/sections/Services'
import { Work } from '@/sections/Work'
import { Results } from '@/sections/Results'
import { VoiceCta } from '@/sections/VoiceCta'
import { Manifesto } from '@/sections/Manifesto'
import { Reasons } from '@/sections/Reasons'
import { Accountability } from '@/sections/Accountability'
import { Stories } from '@/sections/Stories'
import { EnquiryForm } from '@/sections/EnquiryForm'
import { Footer } from '@/sections/Footer'

/**
 * Everything after the hero, client logos, Who we are and the Overview. Loaded as its own chunk so GSAP and section
 * code stay off the critical path.
 * Ordered by the visitor's questions (UX deck, Dec 2026). Above this chunk: what's the deal (Hero) → who works with you
 * (Clients) → who's behind this (Who we are) → what do you believe (Overview). Then:
 *   how do you get paid (Model; the Overview ends on "earn only on the extra", and both sit on paper)
 *   → why am I losing revenue (Leak) → prove it (Results) → is it for a business like mine (Industries)
 *   → what will you do (Stages, Capabilities) → can you build things (Work) → what do clients say (Client stories)
 *   → show me it working (Voice AI) → why not just another agency (Manifesto) → why trust you (Reasons)
 *   → how do I start (Contact).
 */
export default function BelowFold() {
  // honour a deep link (e.g. /#contact) once the target exists
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (!id || id === 'top') return
    const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'instant' as ScrollBehavior }), 60)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <>
      <Model />
      <Leak />
      <Results />
      <Accountability />
      <Stages />
      <Services />
      <Work />
      <Stories />
      <VoiceCta />
      <Manifesto />
      <Reasons />
      <EnquiryForm />
    </>
  )
}

export { Footer }
