import { useId, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft } from 'lucide-react'
import { ButtonLink, SectionLabel } from '@/components/brand'
import { AntiMetalButton } from '@/components/ui/anti-metal-button'
import { Heading } from '@/components/brand/motion'
import { contact, sectors } from '@/content/site'
import { cn } from '@/lib/utils'

type Data = {
  name: string
  company: string
  email: string
  phone: string
  industry: string
  website: string
  revenue: string
  challenge: string
  more: string
  method: 'email' | 'phone'
  consent: boolean
}
const EMPTY: Data = {
  name: '',
  company: '',
  email: '',
  phone: '',
  industry: '',
  website: '',
  revenue: '',
  challenge: '',
  more: '',
  method: 'email',
  consent: false,
}
const STEPS = ['About you', 'Your business', 'Anything else'] as const
const ENDPOINT = import.meta.env.VITE_ENQUIRY_ENDPOINT as string | undefined

type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'sent' } | { kind: 'mailto' } | { kind: 'error'; message: string }

export function EnquiryForm() {
  return (
    <section id="contact" data-theme="dark" aria-labelledby="contact-title" className="section-y bg-ink text-white">
      <div className="shell grid grid-cols-4 gap-x-5 md:grid-cols-8 lg:grid-cols-12 lg:gap-x-8">
        <div className="col-span-4 md:col-span-8 lg:col-span-5">
          <SectionLabel className="text-white/60">Contact</SectionLabel>
          <Heading id="contact-title" className="t-hero mt-5">
            Let’s talk revenue.
          </Heading>
          <p className="t-lead mt-6 max-w-[26rem] text-white/85">You keep the base. We take a slice of the extra.</p>
          <p className="mt-4 max-w-[28rem] text-[15px] text-white/60">
            For established, revenue-generating businesses. Tell us where enquiries come from today and we will start with your own numbers.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <AntiMetalButton href="#enquiry" tone="onDark">
              Talk to our team
            </AntiMetalButton>
            <ButtonLink href="#model" variant="secondary" arrow={false} className="h-11 rounded-xl">
              Explore the model
            </ButtonLink>
          </div>
          <dl className="mt-12 grid gap-5 border-t border-white/20 pt-8">
            <div>
              <dt className="t-label text-context">Call</dt>
              <dd className="mt-1 text-[18px] font-bold">
                <a href={contact.phoneHref} className="-my-2.5 inline-block py-2.5 underline-offset-4 hover:underline">
                  {contact.phoneDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="t-label text-context">Email</dt>
              <dd className="mt-1 text-[18px] font-bold">
                <a href={`mailto:${contact.email}`} className="-my-2.5 inline-block py-2.5 underline-offset-4 hover:underline">
                  {contact.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="t-label text-context">Studio</dt>
              <dd className="mt-1 text-white/80">
                <address className="not-italic">{contact.address.join(' ')}</address>
              </dd>
            </div>
          </dl>
        </div>

        <div className="col-span-4 mt-16 md:col-span-8 lg:col-span-6 lg:col-start-7 lg:mt-0">
          <Form />
        </div>
      </div>
    </section>
  )
}

function Form() {
  const [step, setStep] = useState(0)
  const [d, setD] = useState<Data>(EMPTY)
  const [errors, setErrors] = useState<Partial<Record<keyof Data, string>>>({})
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const formRef = useRef<HTMLFormElement>(null)
  const set = <K extends keyof Data>(k: K, v: Data[K]) => setD((prev) => ({ ...prev, [k]: v }))

  const validate = (s: number) => {
    const e: Partial<Record<keyof Data, string>> = {}
    if (s === 0) {
      if (!d.name.trim()) e.name = 'Please add your name.'
      if (!d.company.trim()) e.company = 'Please add your company.'
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) e.email = 'Please add a valid work email.'
      if (d.phone && !/^[+\d][\d\s()-]{6,}$/.test(d.phone.trim())) e.phone = 'Please check the phone number.'
    }
    if (s === 1 && d.website && !/^(https?:\/\/)?[^\s.]+\.[^\s]{2,}$/.test(d.website.trim())) e.website = 'Please check the website address.'
    if (s === 2 && !d.consent) e.consent = 'Please confirm so we can reply.'
    setErrors(e)
    if (Object.keys(e).length) {
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus())
      return false
    }
    return true
  }

  const next = () => validate(step) && setStep((s) => Math.min(2, s + 1))
  const back = () => setStep((s) => Math.max(0, s - 1))

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault()
    if (step < 2) return next()
    if (!validate(2)) return
    if (ENDPOINT) {
      setStatus({ kind: 'sending' })
      try {
        const res = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...d, source: 'xtracut.com homepage' }) })
        if (!res.ok) throw new Error(`Server replied ${res.status}`)
        setStatus({ kind: 'sent' })
      } catch (err) {
        setStatus({ kind: 'error', message: err instanceof Error ? err.message : 'Network error' })
      }
      return
    }
    // No backend configured: hand the enquiry to the visitor's email app instead of pretending to submit.
    const body = [
      `Name: ${d.name}`,
      `Company: ${d.company}`,
      `Email: ${d.email}`,
      d.phone && `Phone: ${d.phone}`,
      d.industry && `Industry: ${d.industry}`,
      d.website && `Website: ${d.website}`,
      d.revenue && `Monthly revenue range: ${d.revenue}`,
      d.challenge && `Main challenge: ${d.challenge}`,
      d.more && `More: ${d.more}`,
      `Preferred contact: ${d.method}`,
    ]
      .filter(Boolean)
      .join('\n')
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(`Revenue enquiry from ${d.company}`)}&body=${encodeURIComponent(body)}`
    setStatus({ kind: 'mailto' })
  }

  if (status.kind === 'sent') {
    return (
      <div role="status" className="card bg-ink-3 p-8">
        <p className="t-h2">Thank you, {d.name.split(' ')[0]}.</p>
        <p className="mt-3 text-white/80">Your enquiry has reached the team. We will reply by {d.method}.</p>
      </div>
    )
  }

  return (
    <form id="enquiry" ref={formRef} noValidate onSubmit={submit} aria-labelledby="enquiry-title" className="card bg-ink-3 p-6 md:p-10">
      <div className="flex items-baseline justify-between gap-4">
        <h3 id="enquiry-title" className="t-h3">
          Start with your numbers
        </h3>
        <p className="t-label text-context" aria-live="polite">
          Step {step + 1} of 3 · {STEPS[step]}
        </p>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-2" aria-hidden>
        {STEPS.map((s, i) => (
          <span key={s} className={cn('h-[3px] rounded-full transition-colors duration-300', i <= step ? 'bg-cobalt-400' : 'bg-white/15')} />
        ))}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.fieldset
          key={step}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.28, ease: [0.2, 0.7, 0.2, 1] }}
          className="mt-8 grid gap-6"
        >
          <legend className="sr-only">{STEPS[step]}</legend>
          {step === 0 && (
            <>
              <Field label="Name" required error={errors.name}>
                {(p) => <input {...p} autoComplete="name" value={d.name} onChange={(e) => set('name', e.target.value)} />}
              </Field>
              <Field label="Company" required error={errors.company}>
                {(p) => <input {...p} autoComplete="organization" value={d.company} onChange={(e) => set('company', e.target.value)} />}
              </Field>
              <Field label="Work email" required error={errors.email}>
                {(p) => <input {...p} type="email" autoComplete="email" value={d.email} onChange={(e) => set('email', e.target.value)} />}
              </Field>
              <Field label="Phone number" hint="Optional" error={errors.phone}>
                {(p) => <input {...p} type="tel" autoComplete="tel" value={d.phone} onChange={(e) => set('phone', e.target.value)} />}
              </Field>
            </>
          )}
          {step === 1 && (
            <>
              <Field label="Industry" hint="Optional">
                {(p) => (
                  <select {...p} value={d.industry} onChange={(e) => set('industry', e.target.value)}>
                    <option value="">Choose one</option>
                    {sectors.map((s) => (
                      <option key={s.id}>{s.name}</option>
                    ))}
                    <option>Other</option>
                  </select>
                )}
              </Field>
              <Field label="Website" hint="Optional" error={errors.website}>
                {(p) => <input {...p} type="url" inputMode="url" autoComplete="url" placeholder="yourcompany.com" value={d.website} onChange={(e) => set('website', e.target.value)} />}
              </Field>
              <Field label="Current monthly revenue range" hint="Optional">
                {(p) => (
                  <select {...p} value={d.revenue} onChange={(e) => set('revenue', e.target.value)}>
                    <option value="">Prefer not to say</option>
                    <option>Under ₹10L</option>
                    <option>₹10L – ₹50L</option>
                    <option>₹50L – ₹2Cr</option>
                    <option>Over ₹2Cr</option>
                  </select>
                )}
              </Field>
              <Field label="Main business challenge" hint="Optional">
                {(p) => (
                  <select {...p} value={d.challenge} onChange={(e) => set('challenge', e.target.value)}>
                    <option value="">Choose one</option>
                    <option>Not enough qualified enquiries</option>
                    <option>Enquiries not converting</option>
                    <option>Slow or missed follow-ups</option>
                    <option>No single view of revenue</option>
                    <option>Something else</option>
                  </select>
                )}
              </Field>
            </>
          )}
          {step === 2 && (
            <>
              <Field label="Anything else we should know" hint="Optional">
                {(p) => <textarea {...p} rows={4} value={d.more} onChange={(e) => set('more', e.target.value)} />}
              </Field>
              <fieldset>
                <legend className="t-label text-context">Preferred contact method</legend>
                <div className="mt-3 flex gap-6">
                  {(['email', 'phone'] as const).map((m) => (
                    <label key={m} className="inline-flex min-h-[44px] cursor-pointer items-center gap-3 text-[16px] font-semibold capitalize">
                      <input type="radio" name="method" value={m} checked={d.method === m} onChange={() => set('method', m)} className="size-5 accent-cobalt" />
                      {m}
                    </label>
                  ))}
                </div>
              </fieldset>
              <div>
                <label className="flex cursor-pointer items-start gap-3 text-[15px] text-white/85">
                  <input
                    type="checkbox"
                    checked={d.consent}
                    onChange={(e) => set('consent', e.target.checked)}
                    aria-invalid={errors.consent ? 'true' : undefined}
                    aria-describedby={errors.consent ? 'consent-err' : undefined}
                    className="mt-1 size-5 shrink-0 accent-cobalt"
                  />
                  <span>
                    Xtracut may use these details to reply to this enquiry. See our{' '}
                    <a href="https://xtracut.com/privacy-policy/" className="underline underline-offset-4">
                      privacy policy
                    </a>
                    .
                  </span>
                </label>
                {errors.consent && (
                  <p id="consent-err" className="mt-2 text-[14px] font-semibold text-white underline decoration-white/60 underline-offset-4">
                    {errors.consent}
                  </p>
                )}
              </div>
            </>
          )}
        </motion.fieldset>
      </AnimatePresence>

      <div className="mt-10 flex items-center justify-between gap-4">
        {step > 0 ? (
          <button type="button" onClick={back} className="t-label inline-flex min-h-[48px] items-center gap-2 px-1 text-white/85 hover:text-white">
            <ArrowLeft className="size-4" strokeWidth={1.75} aria-hidden /> Back
          </button>
        ) : (
          <span />
        )}
        <AntiMetalButton type="submit" tone="onDark" disabled={status.kind === 'sending'} className="disabled:opacity-60">
          {step < 2 ? 'Next' : status.kind === 'sending' ? 'Sending…' : ENDPOINT ? 'Send enquiry' : 'Send via email'}
        </AntiMetalButton>
      </div>

      <div aria-live="polite" className="mt-6 text-[14px]">
        {status.kind === 'mailto' && (
          <p className="text-white/85">
            Your email app should now open with this enquiry addressed to {contact.email}. If it didn’t, write to us there directly or call{' '}
            {contact.phoneDisplay}.
          </p>
        )}
        {status.kind === 'error' && (
          <p className="font-semibold text-white underline decoration-white/60 underline-offset-4">
            We couldn’t send that ({status.message}). Please email {contact.email} or call {contact.phoneDisplay}.
          </p>
        )}
      </div>
    </form>
  )
}

function Field({
  label,
  hint,
  required,
  error,
  children,
}: {
  label: string
  hint?: string
  required?: boolean
  error?: string
  children: (p: Record<string, unknown> & { id: string; className: string }) => ReactNode
}) {
  const id = useId()
  const errId = `${id}-err`
  return (
    <div>
      <label htmlFor={id} className="t-label flex justify-between text-context">
        <span>
          {label}
          {required && <span aria-hidden> *</span>}
        </span>
        {hint && <span className="text-white/50">{hint}</span>}
      </label>
      {children({
        id,
        required,
        'aria-required': required || undefined,
        'aria-invalid': error ? 'true' : undefined,
        'aria-describedby': error ? errId : undefined,
        className:
          'mt-2 block min-h-[52px] w-full border-b border-white/50 bg-transparent py-2 text-[18px] text-white outline-none transition-colors placeholder:text-white/35 focus:border-white [&>option]:bg-ink',
      })}
      {error && (
        <p id={errId} className="mt-2 text-[14px] font-semibold text-white underline decoration-white/60 underline-offset-4">
          {error}
        </p>
      )}
    </div>
  )
}
