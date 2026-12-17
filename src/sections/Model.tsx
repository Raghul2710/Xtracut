import { useEffect, useId, useRef, useState } from 'react'
import { animate, motion, useInView, useMotionValue, useTransform, type MotionValue } from 'motion/react'
import { ArrowDown } from 'lucide-react'
import { SectionLabel } from '@/components/brand'
import { AntiMetalButton } from '@/components/ui/anti-metal-button'
import { Heading, Reveal, useIsTablet, usePrefersReducedMotion } from '@/components/brand/motion'
import { model } from '@/content/site'
import { ExtraBarFilm } from '@/components/ExtraBarFilm'

/** film: the preview pages show the extra bar as a short film instead of the drawn chart */
export function Model({ film = false }: { film?: boolean }) {
  const card = useRef<HTMLDivElement>(null)
  const inView = useInView(card, { amount: 0.45, once: true })
  const reduced = usePrefersReducedMotion()
  const p = useMotionValue(reduced ? 1 : 0)
  // once the build-up has played, the chart stays alive with ambient loops (not under reduced motion)
  const [live, setLive] = useState(false)
  const [hot, setHot] = useState(false)

  useEffect(() => {
    if (reduced) return p.set(1)
    if (!inView) return
    const controls = animate(p, 1, { duration: 3.2, ease: [0.45, 0, 0.25, 1] })
    controls.then(() => setLive(true))
    return () => controls.stop()
  }, [inView, reduced, p])

  return (
    <section id="model" data-theme="light" aria-labelledby="model-title" className="section-y bg-paper text-ink">
      <div className="shell grid grid-cols-4 items-center gap-x-5 gap-y-14 md:grid-cols-8 lg:grid-cols-12 lg:gap-x-10">
        <div className="col-span-4 md:col-span-8 lg:col-span-6">
          <SectionLabel className="text-label">How we get paid</SectionLabel>
          <Heading id="model-title" className="t-display mt-5 max-w-[16ch] text-balance">
            You keep the base. We take a slice.
          </Heading>
          <p className="t-lead mt-5 max-w-[32rem] text-body">
            Unlike agencies that bill for activity, we lock a baseline from your own numbers and earn above it.
          </p>

          <Reveal stagger={0.08} className="mt-10 border-t border-rule">
            {model.steps.map((s) => (
              <div key={s.n} className="grid grid-cols-[2.25rem_1fr] gap-3 border-b border-rule py-5">
                <span className="t-label pt-1 text-label">{s.n}</span>
                <div>
                  <h3 className="t-h3">{s.title}</h3>
                  <p className="mt-1 text-[15px] text-body xl:text-nowrap">{s.body}</p>
                </div>
              </div>
            ))}
          </Reveal>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <AntiMetalButton href="#contact" tone="onLight">
              Let’s talk revenue
            </AntiMetalButton>
            <a
              href="#calculator"
              onClick={(e) => {
                e.preventDefault()
                openCalculator(reduced)
              }}
              className="group t-label inline-flex min-h-[44px] items-center gap-2 px-2 text-cobalt underline-offset-4 hover:underline"
            >
              Try illustrative numbers
              <ArrowDown className="size-4 transition-transform duration-200 group-hover:translate-y-0.5" strokeWidth={1.75} aria-hidden />
            </a>
          </div>
        </div>

        <div className="col-span-4 md:col-span-8 lg:col-span-6">
          <div
            ref={card}
            onPointerEnter={() => setHot(true)}
            onPointerLeave={() => setHot(false)}
            className="card relative overflow-hidden bg-ink p-5 text-white md:p-8"
          >
            {/* soft orange bloom that wakes up behind the extra once the chart is live */}
            <motion.div
              aria-hidden
              className="pointer-events-none absolute left-[30%] top-[18%] size-[46%] rounded-full bg-[#F2541B] blur-[90px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: live && !reduced ? (hot ? 0.22 : [0.08, 0.16, 0.08]) : 0 }}
              transition={hot ? { duration: 0.4 } : { duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            />
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="t-h3">The extra bar</p>
                <p className="mt-1 text-[13px] text-white/55">Revenue before and after, against your locked baseline</p>
              </div>
              {!film && <span className="t-label rounded-full border border-white/20 px-3 py-1.5 text-white/70">Illustrative</span>}
            </div>
            {film ? (
              <div className="mt-4">
                <p className="sr-only">
                  Two equal bars, before and after, reach your locked baseline. Above the after bar sits the extra; our fee is a
                  cut of that extra and you keep the rest.
                </p>
                <ExtraBarFilm reduced={reduced} />
              </div>
            ) : (
              <div className="mt-6">
                <Chart p={p} live={live && !reduced} hot={hot} />
              </div>
            )}
            {/* small screens: annotations as readable HTML instead of tiny SVG text */}
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 text-[13px] md:hidden">
              <li className="flex items-center gap-2"><span aria-hidden className="size-3 rounded-sm bg-white" />Locked baseline</li>
              <li className="flex items-center gap-2"><span aria-hidden className="size-3 rounded-sm bg-[#F2541B]" />The extra</li>
              <li className="col-span-2 text-white/85"><strong className="font-semibold text-white">Our fee is a cut of the extra.</strong> You keep the rest.</li>
            </ul>
          </div>
        </div>

        <div id="calculator" className="col-span-4 scroll-mt-[calc(var(--header-h)+24px)] md:col-span-8 lg:col-span-12">
          <RevenueCalculator />
        </div>
      </div>
    </section>
  )
}

/* ---------------- The extra bar (Brand Book p7; on-black colours p27) ---------------- */
function Chart({ p, live, hot }: { p: MotionValue<number>; live: boolean; hot: boolean }) {
  const wide = useIsTablet()
  const titleId = useId()
  const descId = useId()
  const bars = useTransform(p, [0, 0.22], [0, 1])
  const line = useTransform(p, [0.14, 0.32], [0, 1])
  const lineLabel = useTransform(p, [0.26, 0.34], [0, 1])
  const extra = useTransform(p, [0.36, 0.62], [0, 1])
  const extraLabel = useTransform(p, [0.56, 0.64], [0, 1])
  const sliceY = useTransform(p, [0.66, 0.82], [0, -22])
  const sliceR = useTransform(p, [0.66, 0.82], [0, -5])
  const feeLabel = useTransform(p, [0.76, 0.86], [0, 1])
  const keepLabel = useTransform(p, [0.86, 0.98], [0, 1])

  const floor = 400
  const base = 210
  const top = 96
  const sliceH = 22
  const label = { className: 'font-mono', fontSize: 13, letterSpacing: '0.06em' }
  const clipId = useId()
  const sheenId = useId()
  const speed = hot ? 0.6 : 1 // hover makes the loops livelier

  return (
    <svg viewBox={wide ? '0 0 720 440' : '20 60 430 380'} className="h-auto w-full overflow-visible" role="img" aria-labelledby={`${titleId} ${descId}`}>
      <title id={titleId}>The extra bar: you keep the base, we take a slice</title>
      <desc id={descId}>
        Illustrative chart. Two equal bars show revenue before and after at the locked baseline. Above the after bar an orange block shows the extra
        revenue. A small slice from the top of the extra is Xtracut’s success fee; the rest of the extra is kept by the client.
      </desc>

      {/* hairline grid */}
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1={20} x2={700} y1={floor - i * 95} y2={floor - i * 95} stroke="rgba(255,255,255,0.07)" strokeWidth={1} />
      ))}

      <motion.rect x={40} y={base} width={170} height={floor - base} rx={6} fill="#FFFFFF" style={{ scaleY: bars, transformBox: 'fill-box', transformOrigin: '50% 100%' }} />
      <motion.rect x={260} y={base} width={170} height={floor - base} rx={6} fill="#FFFFFF" style={{ scaleY: bars, transformBox: 'fill-box', transformOrigin: '50% 100%' }} />

      <motion.g style={{ scaleY: extra, transformBox: 'fill-box', transformOrigin: '50% 100%' }}>
        <rect x={260} y={top + sliceH} width={170} height={base - top - sliceH} fill="#F2541B" />
        <motion.g
          animate={live ? { y: hot ? -8 : [0, -5, 0] } : { y: 0 }}
          transition={live && !hot ? { duration: 3.2 * speed, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <motion.rect
            x={260}
            y={top}
            width={170}
            height={sliceH - 2}
            rx={3}
            fill="#F2541B"
            style={{ y: sliceY, rotate: sliceR, transformBox: 'fill-box', transformOrigin: '0% 100%' }}
          />
        </motion.g>
      </motion.g>

      {/* live: a sheen rising through the extra, and sparks drifting up into the slice */}
      {live && (
        <g aria-hidden>
          <defs>
            <clipPath id={clipId}>
              <rect x={260} y={top + sliceH} width={170} height={base - top - sliceH} />
            </clipPath>
            <linearGradient id={sheenId} x1="0" y1="1" x2="0" y2="0">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.5" stopColor="#fff" stopOpacity="0.32" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <g clipPath={`url(#${clipId})`}>
            <motion.rect
              x={260}
              width={170}
              height={46}
              fill={`url(#${sheenId})`}
              initial={{ y: base }}
              animate={{ y: [base, top + sliceH - 46] }}
              transition={{ duration: 2.6 * speed, repeat: Infinity, repeatDelay: 0.8 * speed, ease: 'easeInOut' }}
            />
          </g>
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.circle
              key={i}
              cx={284 + i * 30}
              r={2.4}
              fill="#FFB08A"
              initial={{ cy: top + sliceH + 30, opacity: 0 }}
              animate={{ cy: [top + sliceH + 30, top - 6], opacity: [0, 1, 0] }}
              transition={{ duration: 1.8 * speed, repeat: Infinity, delay: i * 0.37, repeatDelay: 0.9 * speed, ease: 'easeOut' }}
            />
          ))}
        </g>
      )}
      <motion.text x={276} y={top + sliceH + 32} {...label} fontWeight={600} fill="#000" style={{ opacity: extraLabel }}>
        THE EXTRA
      </motion.text>

      <motion.line x1={20} x2={455} y1={base} y2={base} stroke="#BDBDBD" strokeWidth={2} strokeDasharray="0" style={{ pathLength: line }} />
      {/* live: a light pulse travelling along the locked baseline */}
      {live && (
        <motion.line
          aria-hidden
          x1={20}
          x2={455}
          y1={base}
          y2={base}
          stroke="#FFFFFF"
          strokeWidth={3}
          strokeLinecap="round"
          strokeDasharray="56 900"
          initial={{ strokeDashoffset: 56 }}
          animate={{ strokeDashoffset: -480 }}
          transition={{ duration: 2.4 * speed, repeat: Infinity, repeatDelay: 1.2 * speed, ease: 'easeInOut' }}
          style={{ filter: 'drop-shadow(0 0 6px rgba(255,255,255,0.9))' }}
        />
      )}
      {wide && (
        <motion.text x={462} y={base + 5} {...label} fill="rgba(255,255,255,0.7)" style={{ opacity: lineLabel }}>
          LOCKED BASELINE
        </motion.text>
      )}

      <motion.g style={{ opacity: feeLabel, display: wide ? undefined : 'none' }}>
        <motion.path
          d={`M446 ${top - 22} h10 v${sliceH} h-10`}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth={2}
          animate={live ? { x: hot ? 4 : [0, 3, 0] } : { x: 0 }}
          transition={live && !hot ? { duration: 3.2 * speed, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.4 }}
        />
        <text x={466} y={top - 14} fontSize={17} fontWeight={600} fill="#FFFFFF">
          Our fee is a cut of this.
        </text>
        <text x={466} y={top + 6} {...label} fontSize={11} fill="rgba(255,255,255,0.6)">
          XTRACUT SUCCESS FEE
        </text>
      </motion.g>
      <motion.g style={{ opacity: keepLabel, display: wide ? undefined : 'none' }}>
        <text x={466} y={top + 60} fontSize={15} fill="rgba(255,255,255,0.85)">
          You keep the rest of the extra.
        </text>
        <text x={466} y={top + 80} {...label} fontSize={11} fill="rgba(255,255,255,0.6)">
          YOUR RETAINED EXTRA
        </text>
      </motion.g>

      <text x={40} y={floor + 28} {...label} fill="rgba(255,255,255,0.6)">
        BEFORE
      </text>
      <text x={260} y={floor + 28} {...label} fill="rgba(255,255,255,0.6)">
        AFTER
      </text>
    </svg>
  )
}

/* ---------------- Illustrative revenue calculator ---------------- */

/** "Try illustrative numbers": open the calculator, glide down to it, flash a cobalt ring, then put focus in the first field. */
function openCalculator(reduced: boolean) {
  const wrap = document.getElementById('calculator')
  const d = wrap?.querySelector('details')
  if (!wrap || !d) return
  d.open = true
  history.replaceState(null, '', '#calculator')
  wrap.scrollIntoView({ behavior: reduced ? ('instant' as ScrollBehavior) : 'smooth', block: 'start' })
  d.classList.add('ring-2', 'ring-cobalt')
  window.setTimeout(() => d.classList.remove('ring-2', 'ring-cobalt'), 1600)
  window.setTimeout(() => d.querySelector('input')?.focus({ preventScroll: true }), reduced ? 0 : 700)
}
const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })

function RevenueCalculator() {
  const [base, setBase] = useState(2000000)
  const [extra, setExtra] = useState(600000)
  const [pct, setPct] = useState(15)
  const fee = Math.round((extra * pct) / 100)
  const keep = extra - fee
  const ids = { base: useId(), extra: useId(), pct: useId() }
  const ref = useRef<HTMLDetailsElement>(null)

  // a deep link or any other link to #calculator opens it too
  useEffect(() => {
    const sync = () => {
      if (window.location.hash === '#calculator' && ref.current) ref.current.open = true
    }
    sync()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  return (
    <details ref={ref} className="card group border border-rule bg-white transition-shadow duration-500">
      <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-6 px-6 py-4 md:px-8 [&::-webkit-details-marker]:hidden">
        <span className="t-h3">Try it with illustrative numbers</span>
        <span aria-hidden className="grid size-9 place-items-center rounded-full border border-rule text-[18px] transition-transform group-open:rotate-45">
          +
        </span>
      </summary>
      <div className="grid gap-10 px-6 pb-8 pt-2 md:px-8 lg:grid-cols-12 lg:gap-8">
        <form className="grid gap-6 lg:col-span-6" onSubmit={(e) => e.preventDefault()}>
          <NumberField id={ids.base} label="Existing monthly revenue (your baseline)" value={base} onChange={setBase} />
          <NumberField id={ids.extra} label="Additional monthly revenue above the baseline" value={extra} onChange={setExtra} />
          <div>
            <label htmlFor={ids.pct} className="t-label text-label">
              Illustrative success-fee percentage: {pct}%
            </label>
            <input id={ids.pct} type="range" min={5} max={30} step={1} value={pct} onChange={(e) => setPct(Number(e.target.value))} className="mt-4 h-11 w-full accent-cobalt" />
          </div>
        </form>
        <dl className="grid content-start lg:col-span-5 lg:col-start-8" aria-live="polite">
          <Row term="Baseline (you keep it all)" value={inr.format(base)} />
          <Row term="Extra revenue" value={inr.format(extra)} />
          <Row term={`Illustrative success fee (${pct}% of the extra)`} value={inr.format(fee)} />
          <Row term="You keep of the extra" value={inr.format(keep)} strong />
        </dl>
        <p className="t-label text-label lg:col-span-12">
          Hypothetical figures for explanation only. The percentage is not Xtracut pricing, and no revenue improvement is implied or guaranteed. The baseline and fee are
          agreed in writing, from your own numbers, before work starts.
        </p>
      </div>
    </details>
  )
}

function NumberField({ id, label, value, onChange }: { id: string; label: string; value: number; onChange: (n: number) => void }) {
  return (
    <div>
      <label htmlFor={id} className="t-label text-label">
        {label}
      </label>
      <div className="mt-2 flex items-center border-b border-ink/40 transition-[border-color,box-shadow] duration-200 focus-within:border-cobalt focus-within:shadow-[0_1px_0_0_var(--color-cobalt)]">
        <span className="pr-2 text-[20px] font-semibold text-label">₹</span>
        <input
          id={id}
          inputMode="numeric"
          value={value.toLocaleString('en-IN')}
          onChange={(e) => {
            const n = Number(e.target.value.replace(/[^\d]/g, ''))
            onChange(Number.isFinite(n) ? Math.min(n, 1e11) : 0)
          }}
          className="no-focus-ring min-h-[48px] w-full bg-transparent text-[22px] font-semibold tracking-[-0.02em] caret-cobalt outline-none"
        />
      </div>
    </div>
  )
}

function Row({ term, value, strong }: { term: string; value: string; strong?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-b border-rule py-3.5">
      <dt className="text-[15px] text-body">{term}</dt>
      <dd className={strong ? 't-h3 text-ink' : 'text-[18px] font-semibold tracking-[-0.02em]'}>{value}</dd>
    </div>
  )
}
