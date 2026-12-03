import HalftoneWordmarkFooter, { type FooterColumn } from '@/components/ui/halftone-wordmark-footer'
import { Logo } from '@/components/brand'
import { useMediaQuery } from '@/components/brand/hooks'
import { contact, footerLinks, legalLinks, nav } from '@/content/site'

/*
 * Footer: the "xtracut" wordmark printed enormous in halftone dots and cropped by the bottom edge. The dots part
 * around the pointer and warm to orange; a click sends a ring through the word. Above it: the logo and address, the
 * link columns (Manrope, sentence case, under small mono titles), then a hairline with the copyright, legal links and Back to top.
 * Paper ground and ink dots, so it reads as the close of the page after the black contact section.
 */

const COLUMNS: FooterColumn[] = [
  { title: 'On this page', links: nav.map((l) => ({ label: l.label, href: l.href })) },
  { title: 'Xtracut', links: footerLinks.map((l) => ({ label: l.label, href: l.href })) },
  {
    title: 'Contact',
    links: [
      { label: contact.phoneDisplay, href: contact.phoneHref },
      { label: contact.email, href: `mailto:${contact.email}` },
      { label: 'Let’s talk revenue', href: '#contact' },
    ],
  },
]

export function Footer() {
  // phones: a finer dot grid, so the smaller word keeps its edges
  const phone = useMediaQuery('(max-width: 720px)')
  return (
    <div data-theme="light">
      <HalftoneWordmarkFooter
        wordmark="xtracut"
        label={<Logo tone="light" className="w-[132px]" />}
        meta={contact.address.join(' ')}
        columns={COLUMNS}
        smallPrint={`© ${new Date().getFullYear()} ${contact.company}`}
        legal={legalLinks.map((l) => ({ label: l.label, href: l.href }))}
        palette={{ background: '#F6F5F1', ink: '#000000', warm: '#FF5A1F' }}
        fontFamily="'Manrope Variable', 'Manrope', Arial, sans-serif"
        fontWeight={800}
        textFamily="var(--font-sans)"
        monoFamily="'IBM Plex Mono', ui-monospace, monospace"
        dotGap={phone ? 4 : 6}
        // the links set the height; the padding below them is the room the cropped word takes (about 16% of the width)
        height="auto"
        className="pb-[calc(16vw+32px)]"
      />
    </div>
  )
}
