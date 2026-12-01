import { ArrowUp } from 'lucide-react'
import { Logo, SectionLabel } from '@/components/brand'
import { Heading } from '@/components/brand/motion'
import { contact, footerLinks, legalLinks, nav } from '@/content/site'

export function Footer() {
  return (
    <footer data-theme="light" className="bg-paper text-ink" aria-labelledby="footer-title">
      <div className="shell pt-[var(--section-y)]">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <SectionLabel className="text-label">The last word</SectionLabel>
            <Heading id="footer-title" className="mt-4 text-[clamp(56px,10vw,152px)] font-semibold leading-[0.9] tracking-[-0.05em]">
              Paid on growth.
            </Heading>
          </div>
          <a href="#top" className="t-label inline-flex min-h-[44px] items-center gap-2 rounded-full border border-ink/20 px-5 transition-colors hover:bg-ink hover:text-white">
            Back to top <ArrowUp className="size-4" strokeWidth={1.75} aria-hidden />
          </a>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-12 border-t border-ink/15 pt-12 md:grid-cols-4 lg:mt-20">
          <div className="col-span-2 md:col-span-1">
            <Logo tone="light" className="w-[132px]" />
            <address className="mt-6 not-italic text-[15px] leading-[1.6] text-body">
              {contact.address.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
          </div>

          <nav aria-label="On this page">
            <p className="t-label text-label">On this page</p>
            <ul className="mt-4 space-y-1">
              {nav.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="inline-flex min-h-[36px] items-center text-[15px] font-medium underline-offset-4 hover:underline">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="xtracut.com">
            <p className="t-label text-label">Xtracut</p>
            <ul className="mt-4 space-y-1">
              {footerLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="inline-flex min-h-[36px] items-center text-[15px] font-medium underline-offset-4 hover:underline">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="t-label text-label">Contact</p>
            <ul className="mt-4 space-y-1">
              <li>
                <a href={contact.phoneHref} className="inline-flex min-h-[36px] items-center text-[15px] font-medium underline-offset-4 hover:underline">
                  {contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="inline-flex min-h-[36px] items-center text-[15px] font-medium underline-offset-4 hover:underline">
                  {contact.email}
                </a>
              </li>
              <li>
                <a href="#contact" className="inline-flex min-h-[36px] items-center text-[15px] font-semibold text-cobalt underline-offset-4 hover:underline">
                  Let’s talk revenue
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-ink/15 py-8 md:flex-row md:items-center md:justify-between">
          <p className="t-label text-label">
            © {new Date().getFullYear()} {contact.company}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="t-label inline-flex min-h-[36px] items-center text-label underline-offset-4 hover:underline">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
