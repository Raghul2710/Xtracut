/**
 * Approved homepage content.
 *
 * Sources
 *  - BB  = Xtracut Brand Book V1, October 2026 (page numbers noted)
 *  - WEB = existing https://xtracut.com/ (home, portfolio, services, footer), read 1 Dec 2026
 *
 * Rule: nothing here is invented. Where an asset or fact is missing it is `null`
 * and listed in docs/content-inventory.md as an open item.
 */

export const LEGACY = 'https://xtracut.com'

export const nav = [
  { label: 'The model', href: '#model' },
  { label: 'Results', href: '#results' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
] as const

export const contact = {
  // WEB footer
  phoneDisplay: '+91 95001 73030',
  phoneHref: 'tel:+919500173030',
  email: 'Prem@xtracut.com',
  address: ['Flat No D1 Raj Prabha,', '11 Basha Street,', 'Choolaimedu,', 'Chennai 600094.'],
  company: 'Xtracut Systems Pvt Ltd',
} as const

export const hero = {
  kicker: 'A revenue partner · Paid on growth',
  sub: 'You keep the base. We share the growth.',
  // short brand phrases (BB p5, p24, p26) shown as floating tags over the hero image
  chips: ['Locked baselines', 'Paid on growth', 'One dashboard', 'Chat + Voice AI', 'Revenue, not reach'],
  // scroll story beats over the hero film (BB p7 language)
  beats: [
    { n: '01', title: 'Your base', body: 'Locked in writing, from your own numbers, before we start.' },
    { n: '02', title: 'The extra', body: 'Revenue we add above that baseline, slice by slice.' },
    { n: '03', title: 'Our slice', body: 'Our success fee is a cut of the extra. Only the extra.' },
  ],
  // BB p3
  lead: 'Xtracut takes a small cut of the extra revenue it creates. You keep the base and most of the growth.',
  closing: 'Your loaf. Our slice.', // BB p1 / p21
} as const

export const about = {
  kicker: '01 / Who we are',
  headline: 'A revenue partner, paid on growth.',
  // BB p4
  body: 'One accountable team that owns the path from first click to collected revenue: performance media, web and CRO, CRM, Chat and Voice AI, MIS and reporting. Most of our fee arrives only when your revenue grows.',
  // BB p5 positioning statement
  positioning:
    'For owner-led businesses where every sale starts as an enquiry, Xtracut is the revenue partner that owns the funnel from first click to collected revenue. Unlike agencies that bill for activity, we lock a baseline from your own numbers and earn above it.',
  // Overview scene (sections/Overview.tsx): the positioning above in one plain belief line. Built only from BB p5 and p7
  overview: 'We believe growth should be paid for, not promised. So we lock your baseline, own the whole funnel, and earn only on the extra we add.',
  // the three steps under it, one per promise in that line. `phrase` = the words in the line each step lights up
  overviewSteps: [
    { n: '01', title: 'Lock your baseline', phrase: 'lock your baseline,', body: 'From your own numbers, in writing, before we start.' }, // BB p7
    { n: '02', title: 'Own the whole funnel', phrase: 'own the whole funnel,', body: 'Media, web and CRO, CRM, Chat and Voice AI, and reporting: one accountable team.' }, // BB p4
    { n: '03', title: 'Earn only on the extra', phrase: 'earn only on the extra', body: 'Our success fee is a cut of the extra. Only the extra.' }, // BB p7
  ],
  stats: [
    { value: '2011', label: 'Founded in Chennai' },
    { value: '~24', label: 'People in one accountable team' },
    { value: '15 yrs', label: 'Of multi-cycle proof' },
    { value: 'Day 1', label: 'International: India, GCC, Australia' },
  ],
  // BB p4. Official partner badges are NOT shipped: logo artwork and current publication approval pending.
  credentials: 'Google Premier Partner · Zoho Partner · Sector-agnostic, proof by industry',
  // client logo rail (files supplied by Xtracut, Dec 2026), all converted to white artwork for the black band. mono = supplied white
  clients: [
    { name: "SRM Institute of Science and Technology, Tiruchirappalli", src: '/media/clients/srm-ist-trichy.png', w: 195, h: 96 },
    { name: "Apollo Hospitals", src: '/media/clients/apollo-hospitals.png', w: 88, h: 96 },
    { name: "Acer", src: '/media/clients/acer.png', w: 284, h: 69 },
    { name: "SRM Prime Hospital, Ramapuram", src: '/media/clients/srm-prime-hospital.png', w: 164, h: 46, mono: true },
    { name: "Thyrocare", src: '/media/clients/thyrocare.png', w: 124, h: 41, mono: true },
    { name: "Trichy SRM Medical College Hospital & Research Centre", src: '/media/clients/trichy-srm-medical-college.png', w: 252, h: 96 },
    { name: "Daewoo", src: '/media/clients/daewoo.png', w: 360, h: 57 },
    { name: "SSN School of Advanced Career Education", src: '/media/clients/ssn-sace.png', w: 275, h: 96, mono: true },
    { name: "VELS", src: '/media/clients/vels.png', w: 91, h: 96 },
    { name: "SRM TRP Engineering College", src: '/media/clients/srm-trp-engineering.png', w: 218, h: 59 },
    { name: "Aatral", src: '/media/clients/aatral.png', w: 76, h: 96 },
    { name: "SRM Trichy College of Nursing", src: '/media/clients/srm-trichy-nursing.png', w: 172, h: 56 },
    { name: "Dr. Arumugam's Chennai Ortho", src: '/media/clients/chennai-ortho.png', w: 264, h: 96, mono: true },
    { name: "Sree Akshayam", src: '/media/clients/sree-akshayam.png', w: 220, h: 77 },
    { name: "Nightingale Matriculation Higher Secondary School", src: '/media/clients/nightingale-school.png', w: 82, h: 96 },
    { name: "eBikeGo", src: '/media/clients/ebikego.png', w: 360, h: 88 },
  ] as { name: string; src: string; w: number; h: number; mono?: boolean }[],
} as const

export const model = {
  kicker: '02 · How we get paid',
  headline: ['You keep the base.', 'We take a slice.'],
  // BB p7
  steps: [
    { n: '01', title: 'Lock the baseline', body: 'From your own numbers, in writing, before we start.' },
    { n: '02', title: 'Cover the cost', body: 'A base fee set at cost. It keeps the team running, not our margin.' },
    { n: '03', title: 'Share the extra', body: 'The success fee is a cut of revenue above the baseline. Only the extra.' },
  ],
  chartNote: 'Illustrative · The signature chart: the extra bar',
} as const

export const leak = {
  kicker: '03 · The leak',
  headline: 'Your funnel has a hole.',
  sub: 'We bring the plumber.',
  // BB p22 framing; listed as common funnel leaks, no statistics attached
  problems: ['Unanswered enquiries.', 'Slow follow-ups.', 'Disconnected lead data.', 'Missed booking opportunities.'],
  line: 'Ringing ≠ revenue.',
  // paired fix + number, BB p22 rule ("every leak image is paired with the fix and a number"), BB p25
  fix: {
    number: '400+',
    text: 'conversions from Chat and Voice AI on one funnel.',
    source: 'Truliv · Co-living · Source: Xtracut Brand Book V1, p.25',
  },
} as const

export type Capability = {
  id: string
  stage: string
  stageNo: string
  title: string
  services: { name: string; icon: string }[]
  body: string
  proof?: { number: string; text: string; source: string }
  href?: string
}

// Stage mapping from the brief; service names from BB p4 and p28; links from WEB /services/*
export const capabilities: Capability[] = [
  {
    id: 'attract',
    stageNo: '01',
    stage: 'Attract',
    title: 'Performance ads, search and SEO',
    services: [
      { name: 'Performance ads', icon: 'target' },
      { name: 'Search and SEO', icon: 'search' },
    ],
    body: 'Fully measurable media and search that bring qualified enquiries in, reported against your locked baseline rather than impressions.',
    proof: {
      number: '₹196',
      text: 'per lead against a ₹350–500 market.',
      source: 'SRM IST · 2026 intake · Source: Xtracut Brand Book V1, p.25',
    },
    href: `${LEGACY}/services/digital-marketing/`,
  },
  {
    id: 'convert',
    stageNo: '02',
    stage: 'Convert',
    title: 'Website and CRO',
    services: [{ name: 'Website and CRO', icon: 'website' }],
    body: 'Sites and landing pages designed and built in-house, then tuned so more of the traffic you already pay for becomes an enquiry.',
    href: `${LEGACY}/services/development/`,
  },
  {
    id: 'capture',
    stageNo: '03',
    stage: 'Capture and respond',
    title: 'CRM, Chat AI and Voice AI',
    services: [
      { name: 'CRM', icon: 'crm' },
      { name: 'Chat AI', icon: 'chat' },
      { name: 'Voice AI', icon: 'voice' },
    ],
    body: 'Every enquiry captured in one CRM and answered on chat or phone, so nothing rings out and nothing goes next door.',
    proof: {
      number: '400+',
      text: 'conversions from Chat and Voice AI on one funnel.',
      source: 'Truliv · Co-living · Source: Xtracut Brand Book V1, p.25',
    },
  },
  {
    id: 'measure',
    stageNo: '04',
    stage: 'Automate and measure',
    title: 'Automation, analytics and MIS',
    services: [
      { name: 'Automation', icon: 'automation' },
      { name: 'Analytics and MIS', icon: 'analytics' },
    ],
    body: 'Follow-ups that run themselves and MIS reporting that ends in one number: collected revenue above the baseline.',
  },
]

export type Service = {
  id: string
  name: string
  icon: string
  stage: string
  body: string
  media: { src: string; alt: string; position?: string }
  proof?: { number: string; text: string; source: string }
  project?: { name: string; href: string }
  href?: string
}

// Eight services (BB p4, p28). Lines marked WEB quote the legacy /services/ page.
export const services: Service[] = [
  {
    id: 'performance',
    name: 'Performance marketing',
    icon: 'target',
    stage: 'Attract',
    // WEB: "Fully measurable online marketing solutions that'll load your inbox with inquiries."
    body: 'Fully measurable online marketing that loads your inbox with enquiries, reported against your locked baseline rather than impressions.',
    media: { src: '/media/hero/poster-end.webp', alt: 'A loaf of bread on cobalt with orange slices added above it', position: '50% 45%' },
    proof: { number: '+42%', text: 'paid applications on −44% media spend.', source: 'SRM IST · 2024 → 2026 · 2026 closure reports' },
    href: `${LEGACY}/services/digital-marketing/`,
  },
  {
    id: 'seo',
    name: 'Search and SEO',
    icon: 'search',
    stage: 'Attract',
    body: 'Search visibility built around the enquiries that turn into revenue, not traffic for its own sake.',
    media: { src: '/work/rohini.jpg', alt: 'Rohini Silver Screens website on desktop, laptop, tablet and phone', position: '50% 50%' },
    href: `${LEGACY}/services/digital-marketing/`,
  },
  {
    id: 'web',
    name: 'Website and CRO',
    icon: 'website',
    stage: 'Convert',
    // WEB: Design — "Much more than just pixel pushing – this is where we ensure your site looks gorgeous and functions perfectly."
    body: 'Much more than pixel pushing: sites that look right, work perfectly and turn more of the traffic you already pay for into enquiries.',
    media: { src: '/work/sb-cinemas.jpg', alt: 'SB Cinemas website on desktop, laptop, tablet and phone', position: '50% 50%' },
    project: { name: 'SB Cinemas', href: `${LEGACY}/portfolio/sb-cinemas/` },
    href: `${LEGACY}/services/development/`,
  },
  {
    id: 'crm',
    name: 'CRM',
    icon: 'crm',
    stage: 'Capture',
    body: 'Every enquiry lands in one CRM, with an owner and a next step, inside your own stack.',
    media: { src: '/media/leak/poster.webp', alt: 'A calm receptionist while enquiry sheets pour from a crack in the wall', position: '62% 50%' },
  },
  {
    id: 'chat',
    name: 'Chat AI',
    icon: 'chat',
    stage: 'Respond',
    body: 'Instant, on-brand answers on web and messaging, handing qualified enquiries to your team.',
    media: { src: '/media/leak/poster.webp', alt: 'A calm receptionist while enquiry sheets pour from a crack in the wall', position: '78% 50%' },
    proof: { number: '400+', text: 'conversions from Chat and Voice AI on one funnel.', source: 'Truliv · Co-living · Xtracut Brand Book V1, p.25' },
  },
  {
    id: 'voice',
    name: 'Voice AI',
    icon: 'voice',
    stage: 'Respond',
    body: 'Calls answered every time. Ringing ≠ revenue, so nothing rings out and nothing goes next door.',
    media: { src: '/media/leak/poster.webp', alt: 'A calm receptionist while enquiry sheets pour from a crack in the wall', position: '50% 40%' },
    proof: { number: '400+', text: 'conversions from Chat and Voice AI on one funnel.', source: 'Truliv · Co-living · Xtracut Brand Book V1, p.25' },
  },
  {
    id: 'automation',
    name: 'Automation',
    icon: 'automation',
    stage: 'Follow up',
    body: 'Follow-ups that run themselves, so speed-to-lead stops depending on who is at the desk.',
    media: { src: '/media/museum/poster.webp', alt: 'A marble thumbs-up under glass in a cobalt gallery', position: '35% 50%' },
  },
  {
    id: 'analytics',
    name: 'Analytics and MIS',
    icon: 'analytics',
    stage: 'Measure',
    body: 'One team, one dashboard, one number: collected revenue above the baseline.',
    media: { src: '/media/museum/poster.webp', alt: 'A marble thumbs-up under glass in a cobalt gallery', position: '28% 50%' },
  },
]

// Clients shown under each service in the Capabilities section (sections/ServicesNew.tsx, /newhome).
// Only links we can stand behind ship: SRM IST (performance, the +42% closure report), the portfolio's website builds,
// and Truliv (Chat and Voice AI, Brand Book p.25). Entries marked sample are placeholders from the logo rail and show in
// dev builds only, until Xtracut confirms who used what. A service with no confirmed clients falls back to the whole rail.
// Clients without a logo file render as a wordmark (name in type) until artwork is supplied.
export type ServiceClient = { name: string; logo?: string; sample?: boolean }
const L = (name: string, file: string, sample = false): ServiceClient => ({ name, logo: '/media/clients/' + file, sample })
export const serviceClients: Record<string, ServiceClient[]> = {
  performance: [
    L('SRM Institute of Science and Technology, Tiruchirappalli', 'srm-ist-trichy.png'),
    L('Apollo Hospitals', 'apollo-hospitals.png', true),
    L('Thyrocare', 'thyrocare.png', true),
    L('VELS', 'vels.png', true),
    L('eBikeGo', 'ebikego.png', true),
  ],
  seo: [L('Acer', 'acer.png', true), L('Daewoo', 'daewoo.png', true), L('Sree Akshayam', 'sree-akshayam.png', true), L('Aatral', 'aatral.png', true)],
  web: [{ name: 'Rohini Silver Screens' }, { name: 'SB Cinemas' }, { name: 'Proscans Diagnostics' }, { name: 'Susee Homes' }, { name: 'Modern Villa' }],
  crm: [L('SRM Prime Hospital, Ramapuram', 'srm-prime-hospital.png', true), L('SSN School of Advanced Career Education', 'ssn-sace.png', true), L('SRM TRP Engineering College', 'srm-trp-engineering.png', true), L('Nightingale Matriculation Higher Secondary School', 'nightingale-school.png', true)],
  chat: [{ name: 'Truliv' }, L('SRM Trichy College of Nursing', 'srm-trichy-nursing.png', true), L("Dr. Arumugam's Chennai Ortho", 'chennai-ortho.png', true), L('Trichy SRM Medical College Hospital & Research Centre', 'trichy-srm-medical-college.png', true)],
  voice: [{ name: 'Truliv' }, L('Apollo Hospitals', 'apollo-hospitals.png', true), L('SRM Prime Hospital, Ramapuram', 'srm-prime-hospital.png', true), L('Thyrocare', 'thyrocare.png', true)],
  automation: [L('eBikeGo', 'ebikego.png', true), L('Sree Akshayam', 'sree-akshayam.png', true), L('VELS', 'vels.png', true), L('Aatral', 'aatral.png', true)],
  analytics: [L('SRM Institute of Science and Technology, Tiruchirappalli', 'srm-ist-trichy.png', true), L('Acer', 'acer.png', true), L('Daewoo', 'daewoo.png', true), L('SSN School of Advanced Career Education', 'ssn-sace.png', true)],
}

// /newhome (redesign preview): each service with its own still life (public/media/services, regenerated 17 Dec 2026 to show
// what each line of copy says, cobalt ground with orange accents, object on the right) and copy cut to two lines on desktop.
// The live home keeps `services` as it is.
const serviceUpdates: Record<string, Pick<Service, 'body' | 'media'>> = {
  performance: { body: 'Measurable marketing that fills your inbox with enquiries, reported against your locked baseline.', media: { src: '/media/services/performance.jpg', alt: 'A white inbox tray piled high with orange envelopes, more still falling in, on cobalt', position: '70% 50%' } },
  seo: { body: 'Search visibility built around the enquiries that turn into revenue, not traffic for its own sake.', media: { src: '/media/services/seo.jpg', alt: 'A brass magnifying glass over a scatter of white pebbles, picking out the one orange pebble, on cobalt', position: '72% 50%' } },
  web: { body: 'Sites that look right, work perfectly and turn the traffic you already pay for into enquiries.', media: { src: '/media/services/web.jpg', alt: 'A white ceramic browser window on cobalt: white spheres stream in, orange envelopes fly out', position: '68% 50%' } },
  crm: { body: 'Every enquiry lands in one CRM, with an owner and a next step, inside your own stack.', media: { src: '/media/services/crm.jpg', alt: 'A white rotary card file on cobalt with orange envelopes landing in it', position: '70% 50%' } },
  chat: { body: 'Instant, on-brand answers on web and messaging, handing qualified enquiries to your team.', media: { src: '/media/services/chat.jpg', alt: 'A white phone on cobalt with speech bubbles rising from its screen, the top one orange', position: '70% 50%' } },
  voice: { body: 'Calls answered every time. Ringing ≠ revenue, so nothing rings out and nothing goes next door.', media: { src: '/media/services/voice.jpg', alt: 'A white headset on cobalt with an orange microphone sending out sound waves', position: '68% 50%' } },
  automation: { body: 'Follow-ups that run themselves, so speed-to-lead stops depending on who is at the desk.', media: { src: '/media/services/automation.jpg', alt: 'A white conveyor belt carrying orange envelopes forward by itself, a stopwatch beside it, on cobalt', position: '68% 50%' } },
  analytics: { body: 'One team, one dashboard, one number: collected revenue above the baseline.', media: { src: '/media/services/analytics.jpg', alt: 'A white gauge on cobalt with its orange needle pushed into the top orange zone', position: '70% 50%' } },
}
export const newServices: Service[] = services.map((s) => ({ ...s, ...serviceUpdates[s.id] }))

export type Project = {
  slug: string
  client: string
  title: string
  category: string
  year: string
  description: string
  image: string
  width: number
  height: number
  site?: string
  href: string
}

// WEB /portfolio/* — descriptions quoted from the existing project pages
export const projects: Project[] = [
  {
    slug: 'rohini-silver-screens-website',
    client: 'Rohini Silver Screens',
    title: 'Multiplex website with integrated booking',
    category: 'Entertainment · Website',
    year: '2017',
    description:
      'Founded in the 90s as “Rohini Complex”, one of the most popular multiplexes in Chennai. We rebuilt their site from the ground up and seamlessly integrated BookMyShow booking on the website.',
    image: '/work/rohini.jpg',
    width: 3000,
    height: 2000,
    site: 'https://rohinisilverscreens.com/',
    href: `${LEGACY}/portfolio/rohini-silver-screens-website/`,
  },
  {
    slug: 'sb-cinemas',
    client: 'SB Cinemas',
    title: 'Cinema website',
    category: 'Entertainment · Website',
    year: '2017',
    description:
      'Formerly Sri Bhagavathi Thirai Arangam, one of the most popular theatres in the Poonamallee locality, Chennai. We built their site from the ground up.',
    image: '/work/sb-cinemas.jpg',
    width: 1500,
    height: 1000,
    site: 'https://sbcinemas.com/',
    href: `${LEGACY}/portfolio/sb-cinemas/`,
  },
  {
    slug: 'proscans-diagnostics',
    client: 'Proscans Diagnostics',
    title: 'Diagnostic network website',
    category: 'Healthcare · Website',
    year: '2017',
    description:
      'A leading pathology lab network in Chennai. They approached us to improve their web presence; we built their site from the ground up.',
    image: '/work/proscans.jpg',
    width: 1500,
    height: 1000,
    site: 'http://proscans.in/',
    href: `${LEGACY}/portfolio/proscans-diagnostics/`,
  },
  {
    slug: 'suseehomes',
    client: 'Susee Homes',
    title: 'Real estate website',
    category: 'Real estate · Website',
    year: '2017',
    description: 'A real estate organisation committed to building dream homes. We built their site from the ground up.',
    image: '/work/suseehomes.jpg',
    width: 1500,
    height: 1000,
    site: 'http://suseehomes.com/',
    href: `${LEGACY}/portfolio/suseehomes/`,
  },
  {
    slug: 'modern-villa',
    client: 'Modern Villa',
    title: 'Homestay website',
    category: 'Hospitality · Website',
    year: '2017',
    description: 'A homely stay property in Ooty, The Nilgiris. We built their site from the ground up.',
    image: '/work/modern-villa.jpg',
    width: 1500,
    height: 1000,
    site: 'https://modernvilla.in/',
    href: `${LEGACY}/portfolio/modern-villa/`,
  },
]

export const results = {
  kicker: '04 · Results',
  headline: 'Fewer adjectives. More ×.',
  srm: {
    kicker: 'Case study · SRM IST · 2024 → 2026',
    number: '+42%',
    line: 'paid applications on −44% media spend.',
    data: '7,107 → 10,088 paid applications · Ramapuram + Trichy · Source: 2026 closure reports',
    note: '−44% is both campuses combined · Ramapuram alone −54%',
    // BB p27 ranked bars
    bars: [
      { label: 'Trichy', value: 53 },
      { label: 'Both campuses', value: 42, extra: true },
      { label: 'Ramapuram', value: 39 },
    ],
    barsSource: 'SRM IST · 2024 → 2026 · 2026 closure reports',
    // PeakChart: only the two reported totals, no in-between points
    peak: {
      status: 'Ramapuram + Trichy',
      title: 'Paid applications · 2026',
      value: 10088,
      caption: 'Up from 7,107 in 2024',
      data: [7107, 10088],
      labels: ['2024', '2026'],
      source: '7,107 → 10,088 · Source: 2026 closure reports',
    },
    photo: null as string | null, // approved SRM campus photograph pending
  },
  snehalayaa: {
    kicker: 'Snehalayaa Silks · Online revenue a month',
    before: '₹41.5L',
    after: '₹81.2L',
    line: '+96%, from the June baseline to July.',
    source: 'June → July 2026 · Source: Shopify, pulled 20 Aug 2026',
    productImage: null as string | null, // approved client product imagery pending
  },
  truliv: {
    kicker: 'Truliv · Co-living',
    number: '400+',
    line: 'conversions from Chat and Voice AI on one funnel.',
    source: 'Source: Xtracut Brand Book V1, p.25 · Reporting period to be confirmed before publication',
    demo: {
      // spoken enquiry shown in the Voice AI demo (illustrative)
      voice: 'Hi, is a single room free from next month? I would like to visit this week.',
      steps: ['Spoken enquiry', 'Voice AI transcribes', 'Visit booked'],
      enquiry: 'Hi, is a single room available from next month?',
      reply: 'Yes, single rooms open from the 1st. Shall I book you a visit this week?',
      outcome: 'Visit booked · added to CRM',
      label: 'Illustrative flow · not a client transcript',
    },
    channels: ['Chat AI', 'Voice AI', 'CRM'],
  },
} as const

/* Voice AI CTA band (after Results): the Truliv voice demo as its own section */
export const voiceCta = {
  label: 'Voice AI · try it',
  headline: 'Ringing ≠ revenue. Answering does.',
  lead: 'Every call answered, day or night, so nothing rings out and nothing goes next door.',
  cta: 'Put Voice AI on your calls',
  secondary: 'See the Truliv result',
} as const

export type Sector = {
  id: string
  name: string
  icon: string
  line: string
  proof?: string
  image?: { src: string; alt: string }
}

// Sector names BB p6; proof lines reference only work shown elsewhere on this page or the legacy client list
export const sectors: Sector[] = [
  { id: 'edu', name: 'Higher education', icon: 'education', line: 'Admissions enquiries, followed through to paid applications.', proof: 'SRM IST · +42% paid applications, 2024 → 2026' },
  { id: 'health', name: 'Healthcare', icon: 'healthcare', line: 'Patient enquiries answered and booked, not left ringing.', proof: 'Proscans Diagnostics · website, 2017', image: { src: '/work/proscans.jpg', alt: 'Proscans Diagnostics website shown on desktop, laptop, tablet and phone' } },
  { id: 'd2c', name: 'Premium D2C and retail', icon: 'retail', line: 'Online revenue measured against your own baseline.', proof: 'Snehalayaa Silks · ₹41.5L → ₹81.2L a month, Jun → Jul 2026' },
  { id: 'b2b', name: 'B2B manufacturing', icon: 'industry', line: 'Long-cycle enquiries kept warm until they close.' },
  { id: 'realestate', name: 'Franchise and real estate', icon: 'realestate', line: 'Site-visit enquiries routed, followed up and tracked.', proof: 'Susee Homes · website, 2017', image: { src: '/work/suseehomes.jpg', alt: 'Susee Homes website shown on desktop, laptop, tablet and phone' } },
  { id: 'hospitality', name: 'Hospitality and co-living', icon: 'hospitality', line: 'Booking enquiries captured on every channel.', proof: 'Truliv · 400+ conversions from Chat and Voice AI', image: { src: '/work/modern-villa.jpg', alt: 'Modern Villa homestay website shown on desktop, laptop, tablet and phone' } },
]

export const manifesto = {
  kicker: '05 · Museum of old marketing',
  headline: 'Vanity metrics belong in a museum.',
  plaques: [
    { title: 'Gut feel, c. 2011.', meta: 'Retired.' },
    { title: 'The thumbs-up', meta: 'Marble · Engagement, undated · On loan from the old way' },
  ],
  aside: 'We measure revenue. The rest goes under glass.',
  closing: ['Impressions are nice.', 'Conversions are nicer.'],
} as const

export const why = {
  kicker: '06 · Why Xtracut',
  headline: ['Opinions welcome.', 'Baselines required.'],
  // BB p5
  reasons: [
    'Locked baselines, in writing.',
    'Base fee at cost, upside in the success fee.',
    'One team, one dashboard, one number.',
    'Your assets stay in your stack.',
    '15 years of multi-cycle proof.',
  ],
  // the same five reasons as cards: short title + one supporting line (BB p4–p5 wording)
  cards: [
    { title: 'Locked baselines', line: 'In writing, from your own numbers, before we start.' },
    { title: 'Base fee at cost', line: 'Our upside lives in the success fee, not the retainer.' },
    { title: 'One team, one number', line: 'One dashboard from first click to collected revenue.' },
    { title: 'Your stack, your assets', line: 'Accounts, data and code stay in your name.' },
    { title: '15 years of proof', line: 'Multi-cycle results since 2011, across sectors.' },
  ],
  // WEB home testimonials (published on xtracut.com)
  testimonials: [
    {
      quote:
        'They have stepped up and worked with us as a member of the team.',
      name: 'Matrika Dave',
      role: 'Public Relations Officer, Crowne Plaza',
    },
    {
      quote: 'With Xtracut, everything was exactly as promised.',
      name: 'Wil Tarnasky',
      role: 'President, SportsFleets Ventures Inc.',
    },
  ],
} as const

/*
 * Client stories: a scroll stack of testimonial cards after Selected work ("what do your clients say?").
 * Real: the two quotes published on xtracut.com (quoted exactly) and every stat without `sample` (the reported
 * results shown in Results, same sources).
 * SAMPLE: quotes with `sampleQuote` and stats with `sample` are placeholders for layout only. They render in dev
 * builds and are never rendered in production builds, so they cannot show on the live site. Replace them with approved
 * client quotes and figures, then remove the flags.
 */
export type StoryStat = { value: string; label: string; sample?: boolean }
export type Story = {
  id: string
  pill: string
  quote: string
  name: string
  role: string
  sampleQuote?: boolean
  stats: StoryStat[]
  source?: string
}

export const stories = {
  label: 'Client stories',
  headline: 'Their numbers. Their words.',
  marquee: 'Paid on growth',
  items: [
    {
      id: 'srm',
      pill: 'Higher education · SRM IST',
      quote: 'Every admissions enquiry is now followed through to a paid application.', // SAMPLE
      name: 'Client name',
      role: 'Designation, SRM IST',
      sampleQuote: true,
      stats: [
        { value: results.srm.number, label: 'paid applications' },
        { value: '−44%', label: 'media spend' },
      ],
      source: '2024 → 2026 · Source: 2026 closure reports',
    },
    {
      id: 'crowne',
      pill: 'Hospitality · Crowne Plaza',
      ...why.testimonials[0],
      stats: [
        { value: '70%', label: 'growth in sales', sample: true },
        { value: '50%', label: 'increase in enrollment ROI', sample: true },
      ],
    },
    {
      id: 'snehalayaa',
      pill: 'Premium retail · Snehalayaa Silks',
      quote: 'We finally see which campaigns bring revenue, not just traffic.', // SAMPLE
      name: 'Client name',
      role: 'Designation, Snehalayaa Silks',
      sampleQuote: true,
      stats: [
        { value: '+96%', label: 'online revenue a month' },
        { value: results.snehalayaa.after, label: 'a month by July' },
      ],
      source: results.snehalayaa.source,
    },
    {
      id: 'fleets',
      pill: 'SportsFleets Ventures Inc.',
      ...why.testimonials[1],
      stats: [
        { value: '70%', label: 'growth in sales', sample: true },
        { value: '50%', label: 'increase in enrollment ROI', sample: true },
      ],
    },
    {
      id: 'truliv',
      pill: 'Co-living · Truliv',
      quote: 'Enquiries get answered at any hour, and visits get booked.', // SAMPLE
      name: 'Client name',
      role: 'Designation, Truliv',
      sampleQuote: true,
      stats: [
        { value: results.truliv.number, label: 'conversions from Chat and Voice AI' },
        { value: '3', label: 'channels on one funnel' },
      ],
      source: results.truliv.source,
    },
  ] satisfies Story[],
}

export const footerLinks = [
  { label: 'About', href: `${LEGACY}/about/` },
  { label: 'Services', href: `${LEGACY}/services/` },
  { label: 'Development', href: `${LEGACY}/services/development/` },
  { label: 'Digital marketing', href: `${LEGACY}/services/digital-marketing/` },
  { label: 'Portfolio', href: `${LEGACY}/portfolio/` },
  { label: 'Careers', href: `${LEGACY}/careers/` },
  { label: 'Contact', href: `${LEGACY}/contact/` },
] as const

export const legalLinks = [
  { label: 'Terms and conditions', href: `${LEGACY}/terms/` },
  { label: 'Privacy policy', href: `${LEGACY}/privacy-policy/` },
] as const
