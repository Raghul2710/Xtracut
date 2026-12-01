import { useEffect, useRef } from 'react'
import { useMotionValueEvent, type MotionValue } from 'motion/react'

type Props = {
  /** e.g. "/media/hero/frames/f" → f000.webp … */
  base: string
  count: number
  width: number
  height: number
  /** 0..1 progress driving the frame index (from Motion useScroll/useTransform) */
  progress: MotionValue<number>
  /** start loading only once true (lazy) */
  load: boolean
  /** object-position focus for cover crop, 0..1 */
  focusX?: number
  focusY?: number
  className?: string
  label: string
}

/**
 * Draws an indexed WebP sequence to a <canvas>, cover-fitted, driven by a Motion value.
 * Frames load progressively (keyframes first) and the nearest loaded frame is drawn,
 * so scrubbing works before the full sequence has arrived.
 */
export function FrameSequence({ base, count, width, height, progress, load, focusX = 0.5, focusY = 0.5, className, label }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const frames = useRef<(HTMLImageElement | null)[]>(Array(count).fill(null))
  const current = useRef(0)
  const raf = useRef(0)

  const draw = () => {
    raf.current = 0
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const target = current.current
    // nearest loaded frame
    let img: HTMLImageElement | null = null
    for (let d = 0; d < count && !img; d++) {
      img = frames.current[target - d] ?? frames.current[target + d] ?? null
    }
    if (!img) return
    const cw = canvas.width
    const ch = canvas.height
    const s = Math.max(cw / width, ch / height)
    const dw = width * s
    const dh = height * s
    ctx.drawImage(img, (cw - dw) * focusX, (ch - dh) * focusY, dw, dh)
  }
  const schedule = () => {
    if (!raf.current) raf.current = requestAnimationFrame(draw)
  }

  // size canvas to element × DPR (capped)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ro = new ResizeObserver(([entry]) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const { width: w, height: h } = entry.contentRect
      canvas.width = Math.max(1, Math.round(w * dpr))
      canvas.height = Math.max(1, Math.round(h * dpr))
      schedule()
    })
    ro.observe(canvas)
    return () => ro.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // progressive loading: every 8th frame first, then fill in
  useEffect(() => {
    if (!load) return
    let cancelled = false
    const order: number[] = []
    for (let step = 8; step >= 1; step = Math.floor(step / 2)) {
      for (let i = 0; i < count; i += step) if (!order.includes(i)) order.push(i)
      if (step === 1) break
    }
    if (!order.includes(count - 1)) order.splice(1, 0, count - 1)
    let idx = 0
    const next = () => {
      if (cancelled || idx >= order.length) return
      const i = order[idx++]
      const img = new Image()
      img.decoding = 'async'
      img.src = `${base}${String(i).padStart(3, '0')}.webp`
      img.onload = () => {
        if (cancelled) return
        frames.current[i] = img
        if (Math.abs(i - current.current) < 6) schedule()
        next()
      }
      img.onerror = () => next()
    }
    // a few parallel lanes
    for (let lane = 0; lane < 4; lane++) next()
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [load, base, count])

  useMotionValueEvent(progress, 'change', (p) => {
    const i = Math.min(count - 1, Math.max(0, Math.round(p * (count - 1))))
    if (i !== current.current) {
      current.current = i
      schedule()
    }
  })

  useEffect(() => () => cancelAnimationFrame(raf.current), [])

  return <canvas ref={canvasRef} role="img" aria-label={label} className={className} />
}
