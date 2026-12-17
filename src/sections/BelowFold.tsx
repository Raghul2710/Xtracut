import { useEffect } from 'react'
import { Model } from '@/sections/Model'
import { Leak } from '@/sections/Leak'
import { Stages } from '@/sections/Stages'
import { Services } from '@/sections/Services'
import { ServicesNew } from '@/sections/ServicesNew'
import { ServicesReveal } from '@/sections/ServicesReveal'
import { Work } from '@/sections/Work'
import { Results } from '@/sections/Results'
import { VoiceCta } from '@/sections/VoiceCta'
import { Manifesto } from '@/sections/Manifesto'
import { Reasons } from '@/sections/Reasons'
import { Accountability } from '@/sections/Accountability'
import { Stories } from '@/sections/Stories'
import { StoriesNew } from '@/sections/StoriesNew'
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
/** /newhome previews the redesigned Capabilities (split-loaf picker) and Client stories (brand-colour cards); every
 *  other path shows the live versions. Everything else on the page is shared. */
// /newhome-2: option 2 of Capabilities, the full-screen loaf that reveals one service per slice
const previewOf = () => {
  if (typeof window === 'undefined') return null
  const m = window.location.pathname.match(/^\/newhome(-2)?\/?$/)
  return m ? (m[1] ? 2 : 1) : null
}

export default function BelowFold() {
  const preview = previewOf()
  // honour a deep link (e.g. /#contact) once the target exists
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (!id || id === 'top') return
    const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'instant' as ScrollBehavior }), 60)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <>
      <Model film={!!preview} />
      <Leak />
      <Results />
      <Accountability />
      <Stages />
      {preview === 2 ? <ServicesReveal /> : preview === 1 ? <ServicesNew /> : <Services />}
      <Work />
      {preview ? <StoriesNew /> : <Stories />}
      <VoiceCta />
      <Manifesto />
      <Reasons />
      <EnquiryForm />
    </>
  )
}

export { Footer }
