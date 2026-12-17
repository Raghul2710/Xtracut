import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'motion/react'

/*
 * The extra bar as a short film (preview pages only).
 * 8 s clip: two white blocks (before / after) sit on the locked baseline, the orange
 * "extra" grows out of the after block, then a thin slice lifts off its top (our fee).
 * It plays once when the card comes into view and rests on its last frame; the labels
 * are HTML laid over the frame and appear in step with the clip.
 * Positions are % of the 16:9 frame, read off the rendered clip.
 */
const SRC = '/media/model/extra-bar'
const BEATS = { extra: 3.4, fee: 5.6 } // seconds into the clip

export function ExtraBarFilm({ reduced }: { reduced: boolean }) {
  const wrap = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const inView = useInView(wrap, { amount: 0.5, once: true })
  const [t, setT] = useState(reduced ? 99 : 0)

  useEffect(() => {
    if (reduced || !inView) return
    video.current?.play().catch(() => setT(99))
  }, [inView, reduced])

  const replay = () => {
    const v = video.current
    if (!v || reduced) return
    v.currentTime = 0
    setT(0)
    v.play().catch(() => {})
  }

  const showExtra = t >= BEATS.extra
  const showFee = t >= BEATS.fee

  return (
    <div ref={wrap} className="relative -mx-5 md:-mx-8 md:-mb-8">
      <div className="relative aspect-video [mask-image:linear-gradient(180deg,transparent,#000_20%,#000_82%,transparent)] md:[mask-image:linear-gradient(180deg,transparent,#000_20%)]">
        {reduced ? (
          <img src={`${SRC}-end.jpg`} alt="" className="absolute inset-0 size-full object-cover" />
        ) : (
          <video
            ref={video}
            muted
            playsInline
            preload="metadata"
            poster={`${SRC}-poster.jpg`}
            onTimeUpdate={(e) => setT(e.currentTarget.currentTime)}
            onEnded={() => setT(99)}
            aria-hidden
            className="absolute inset-0 size-full object-cover"
          >
            <source src={`${SRC}.webm`} type="video/webm" />
            <source src={`${SRC}.mp4`} type="video/mp4" />
          </video>
        )}

        {/* labels over the frame (tablet and up; phones get the legend below) */}
        <div aria-hidden className="pointer-events-none absolute inset-0 hidden md:block">
          <span className="t-label absolute left-[24%] top-[88%] text-[11px] text-[#E8B98A]">Before</span>
          <span className="t-label absolute left-[46.5%] top-[88%] text-[11px] text-white/70">After</span>
          <span className="t-label absolute right-[7%] top-[52.5%] text-[11px] text-[#9FB8FF]">Locked baseline</span>
          <AnimatePresence>
            {showExtra && (
              <motion.span
                key="extra"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute left-[59%] top-[34%] block"
              >
                <span className="block text-[15px] font-medium text-white">You keep the rest of the extra.</span>
                <span className="t-label mt-1 block text-[10px] text-white/55">Your retained extra</span>
              </motion.span>
            )}
            {showFee && (
              <motion.span
                key="fee"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute left-[59%] top-[13%] block"
              >
                <span className="block text-[17px] font-semibold text-white">Our fee is a cut of this.</span>
                <span className="t-label mt-1 block text-[10px] text-orange">Xtracut success fee</span>
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>

      {!reduced && (
        <button
          type="button"
          onClick={replay}
          className="t-label absolute bottom-1 right-5 md:bottom-4 inline-flex min-h-[40px] items-center px-2 text-[10px] text-white/45 transition-colors hover:text-white md:right-8"
        >
          Replay
        </button>
      )}
    </div>
  )
}
