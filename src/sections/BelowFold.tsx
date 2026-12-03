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
import { EnquiryForm } from '@/sections/EnquiryForm'
import { Footer } from '@/sections/Footer'

/**
 * Everything after the hero + intro. Loaded as its own chunk so GSAP and section code stay off the critical path.
 * Ordered by the questions a visitor asks (UX strategy deck, Dec 2026): how do you get paid → why am I losing
 * revenue → prove it → is it for a business like mine → what will you do → show me → why trust you → how do I start.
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
      <VoiceCta />
      <Manifesto />
      <Reasons />
      <EnquiryForm />
    </>
  )
}

export { Footer }
