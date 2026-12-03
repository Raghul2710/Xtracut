import { usePrefersReducedMotion } from '@/components/brand/motion'

/*
 * "Who we are" visual: the Xtracut mark alone, in dark gunmetal with glowing edges.
 * Higgsfield (Dec 2026): still by gpt_image_2_6, 5s loop by seedance_2_5 with the still as both first and last frame,
 * so it repeats seamlessly. Masters in assets-src/higgsfield/about. Decorative; the copy beside it carries the meaning.
 */
const BASE = '/media/about/metal-x'

export default function AboutOrbit() {
  const reduced = usePrefersReducedMotion()
  return (
    <div aria-hidden className="mx-auto aspect-square w-full max-w-[420px] overflow-hidden [mask-image:radial-gradient(closest-side,black_72%,transparent)]">
      {reduced ? (
        <img src={`${BASE}-poster.webp`} alt="" width={720} height={720} loading="lazy" className="size-full -translate-y-[7%] object-cover" />
      ) : (
        <video className="size-full -translate-y-[7%] object-cover" poster={`${BASE}-poster.webp`} autoPlay muted loop playsInline preload="metadata" disablePictureInPicture>
          <source src={`${BASE}.webm`} type="video/webm" />
          <source src={`${BASE}.mp4`} type="video/mp4" />
        </video>
      )}
    </div>
  )
}
