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
/**
 * Which version of the page this path shows. Everything not listed here is shared.
 *   /           the home: full-screen loaf reveal (Capabilities), brand-colour Client stories, extra-bar film
 *   /newhome    option 1: split-loaf picker instead of the full-screen loaf
 *   /newhome-2  the previous home (tabbed Capabilities, original Client stories, drawn extra-bar chart), kept to compare
 */
type Variant = 'home' | 'option1' | 'previous'
const variantOf = (): Variant => {
  if (typeof window === 'undefined') return 'home'
  const p = window.location.pathname.replace(/\/+$/, '')
  return p === '/newhome' ? 'option1' : p === '/newhome-2' ? 'previous' : 'home'
}

export default function BelowFold() {
  const variant = variantOf()
  // honour a deep link (e.g. /#contact) once the target exists
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (!id || id === 'top') return
    const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'instant' as ScrollBehavior }), 60)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <>
      <Model film={variant !== 'previous'} />
      <Leak />
      <Results />
      <Accountability />
      <Stages />
      {variant === 'home' ? <ServicesReveal /> : variant === 'option1' ? <ServicesNew /> : <Services />}
      <Work />
      {variant === 'previous' ? <Stories /> : <StoriesNew />}
      <VoiceCta />
      <Manifesto />
      <Reasons />
      <EnquiryForm />
    </>
  )
}

export { Footer }
