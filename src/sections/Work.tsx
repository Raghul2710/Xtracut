import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { SectionLabel } from '@/components/brand'
import { Heading } from '@/components/brand/motion'
import { LEGACY, projects, type Project } from '@/content/site'
import { cn } from '@/lib/utils'

const EASE = [0.2, 0.7, 0.2, 1] as const

// editorial layout: featured full-width, then asymmetric pairs
const LAYOUT: { col: string; aspect: string; offset?: string }[] = [
  { col: 'md:col-span-8 lg:col-span-12', aspect: 'aspect-[16/10] md:aspect-[16/8]' },
  { col: 'md:col-span-5 lg:col-span-7', aspect: 'aspect-[4/3]' },
  { col: 'md:col-span-3 lg:col-span-4 lg:col-start-9', aspect: 'aspect-[4/3] md:aspect-[4/5]', offset: 'md:mt-24' },
  { col: 'md:col-span-4 lg:col-span-5', aspect: 'aspect-[4/3] md:aspect-[4/5]', offset: 'lg:mt-10' },
  { col: 'md:col-span-4 lg:col-span-6 lg:col-start-7', aspect: 'aspect-[4/3]', offset: 'md:mt-16 lg:mt-40' },
]

export function Work() {
  return (
    <section id="work" data-theme="dark" aria-labelledby="work-title" className="section-y bg-ink text-white">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel className="text-white/60">Selected work</SectionLabel>
            <Heading id="work-title" className="t-display mt-5 max-w-[16ch]">
              Built by the same team that runs your funnel.
            </Heading>
          </div>
          <a
            href={`${LEGACY}/portfolio/`}
            className="group t-label inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 px-5 text-white/85 transition-colors hover:bg-white hover:text-ink"
          >
            All projects
            <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.75} aria-hidden />
          </a>
        </div>

        <ol className="mt-12 grid grid-cols-4 gap-x-5 gap-y-14 md:grid-cols-8 md:gap-x-6 lg:mt-16 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-20">
          {projects.map((p, i) => (
            <li key={p.slug} className={cn('col-span-4', LAYOUT[i]?.col, LAYOUT[i]?.offset)}>
              <ProjectItem p={p} i={i} aspect={LAYOUT[i]?.aspect ?? 'aspect-[4/3]'} featured={i === 0} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function ProjectItem({ p, i, aspect, featured }: { p: Project; i: number; aspect: string; featured: boolean }) {
  return (
    <motion.article
      className="group"
      aria-label={`${p.client}: ${p.title}`}
      initial="hidden"
      whileInView="shown"
      whileHover="hover"
      viewport={{ once: true, amount: 0.25 }}
    >
      <a href={p.href} className="block focus-visible:outline-offset-8" tabIndex={-1} aria-hidden="true">
        <div className={cn('card relative overflow-hidden bg-[#e9e9e9]', aspect)}>
          <motion.div
            className="absolute inset-0"
            variants={{ hidden: { clipPath: 'inset(12% 8% 12% 8% round 20px)' }, shown: { clipPath: 'inset(0% 0% 0% 0% round 20px)' } }}
            transition={{ duration: 1, ease: [0.65, 0, 0.35, 1] }}
          >
            <motion.img
              src={p.image}
              alt={`${p.client} website shown on desktop, laptop, tablet and phone`}
              width={p.width}
              height={p.height}
              loading="lazy"
              className="h-full w-full object-cover"
              variants={{ hidden: { scale: 1.12 }, shown: { scale: 1.02 }, hover: { scale: 1.06 } }}
              transition={{ duration: 0.9, ease: EASE }}
            />
          </motion.div>
          {featured && (
            <span className="t-label absolute left-4 top-4 rounded-full bg-ink/85 px-3 py-1.5 text-white md:left-6 md:top-6">Featured</span>
          )}
        </div>
      </a>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <p className="t-label text-white/60">
            {String(i + 1).padStart(2, '0')} · {p.category} · {p.year}
          </p>
          <h3 className={cn('mt-2', featured ? 't-h1' : 't-h2')}>{p.client}</h3>
          <p className={cn('mt-2 text-[15px] leading-relaxed text-white/60', featured ? 'max-w-[60ch]' : 'max-w-[44ch] line-clamp-3')}>{p.description}</p>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1 pt-1">
          <a
            href={p.href}
            aria-label={`${p.client} project page`}
            className="grid size-11 place-items-center rounded-full border border-white/20 transition-colors hover:bg-white hover:text-ink"
          >
            <motion.span variants={{ hidden: { x: 0, y: 0 }, shown: { x: 0, y: 0 }, hover: { x: 2, y: -2 } }} className="inline-flex">
              <ArrowUpRight className="size-4" strokeWidth={1.75} aria-hidden />
            </motion.span>
          </a>
          {p.site && (
            <a href={p.site} target="_blank" rel="noopener noreferrer" className="t-label min-h-[32px] pt-2 text-white/50 underline-offset-4 hover:text-white hover:underline">
              Visit site<span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}
