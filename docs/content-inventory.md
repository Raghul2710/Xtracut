# Xtracut homepage — content and asset inventory

Sources read on 1 Dec 2026:

- **BB**: *Xtracut Brand Book V1, October 2026* (30 pages, all read).
- **Brief**: *Xtracut Homepage Master Prompt* (the master brief pasted in chat).
- **WEB**: the live xtracut.com site: home, /portfolio/ and 7 project pages, /services/, and the footer. The site has a bot-check wall, so it was read in a browser.

The approved copy lives in `src/content/site.ts`. Nothing on the page is invented. Where something is missing, it is either left out or shown as clearly labelled typography, and listed under **Open items** below.

## 1. Positioning and copy (BB is the authority)

| Item | Used in | Source |
|---|---|---|
| "We only earn on the extra." and lead sentence | Hero | BB p3 |
| "Your loaf. Our slice." | Hero closing line | BB p1, p21 |
| "A revenue partner, paid on growth." and team description | About | BB p4 |
| Positioning statement | About (quote) | BB p5 |
| 2011 · ~24 · 15 yrs · Day 1 | About stats | BB p4 |
| Google Premier Partner · Zoho Partner (text only) | About | BB p4 |
| "You keep the base. We take a slice." and three steps | The model | BB p7 |
| Extra bar chart (illustrative) | The model | BB p7, p27 |
| "Your funnel has a hole. We bring the plumber." and "Ringing ≠ revenue." | Leak | BB p17, p22 |
| "Every unanswered enquiry goes somewhere. Usually next door." | Leak | BB p22 |
| Services: performance media, web and CRO, CRM, Chat and Voice AI, MIS and reporting | Capabilities | BB p4, p28 |
| "One team. One dashboard. One number." | Capabilities | BB p24 |
| "Fewer adjectives. More ×." | Results | BB p26 |
| "Every sale starts as an enquiry." and the six sectors | Industries | BB p6 |
| Museum lines | Manifesto | BB p23, p26 |
| Five reasons to believe | Why Xtracut | BB p5 |
| "Opinions welcome. Baselines required." / "Paid on growth." | Why / Footer | BB p26, p30 |

## 2. Verified results (unchanged numbers, each with its source)

| Result | Figures | Source line on page |
|---|---|---|
| SRM IST | +42% paid applications on −44% media spend; 7,107 → 10,088; Ramapuram + Trichy | 2026 closure reports (BB p15, p18) |
| SRM IST ranked bars | Trichy +53% · Both +42% · Ramapuram +39% | BB p27 |
| SRM IST note | −44% is both campuses combined; Ramapuram alone −54% | BB p15 |
| SRM IST cost per lead | ₹196 per lead against a ₹350–500 market | SRM IST · 2026 intake (BB p25) |
| Snehalayaa Silks | ₹41.5L → ₹81.2L, +96%, June → July 2026 | Shopify, pulled 20 Aug 2026 (BB p19, p25) |
| Truliv | 400+ conversions from Chat and Voice AI on one funnel | BB p25. **No reporting period given**; the page says so. |

## 3. Legacy content kept from xtracut.com

| Item | Where on the page | WEB location |
|---|---|---|
| Phone +91 95001 73030, email Prem@xtracut.com, Choolaimedu address | Contact, footer, mobile menu | Footer |
| Xtracut Systems Pvt Ltd (©) | Footer | Footer |
| About, Services, Development, Digital marketing, Portfolio, Careers, Contact links | Footer | Navigation |
| Terms and conditions, Privacy policy | Footer, form consent | Footer |
| Notable clients (names only) | About | Home, "Notable Clients" |
| Testimonials: Matrika Dave (Crowne Plaza), Wil Tarnasky (SportsFleets) | Why Xtracut | Home testimonials, single sentences quoted exactly |
| Projects: Rohini Silver Screens, SB Cinemas, Proscans Diagnostics, Susee Homes, Modern Villa | Selected work | /portfolio/{slug}/, descriptions condensed from each page; images are the original mockups from cdn.xtracut.com |

## 4. Asset inventory

| Asset | File | Origin |
|---|---|---|
| Logo, horizontal, on light | `public/brand/xtracut-logo-on-light.png` | Taken from BB p9 (white tile) with the white ground made transparent. Not redrawn or recoloured. |
| Logo, horizontal, on dark | `public/brand/xtracut-logo-on-dark.png` | Taken from BB p8 (black ground) with the black ground made transparent. Used on black only. |
| Mark (favicon) | `public/brand/xtracut-mark.png` | BB p9 |
| Portfolio mockups (5) | `public/work/*.jpg` | cdn.xtracut.com, the originals |
| Cinematic scenes | `public/media/**` | Generated on Higgsfield (see `docs/asset-manifest.md`) |

## 5. Open items (needed before publishing)

1. **SRM campus photograph** for "the photo lives in the number" (+42%). Right now the number is solid white. Set `results.srm.photo` in `src/content/site.ts` once an approved photo exists, and `<MaskedHeading>` will fill the glyphs with it.
2. **Snehalayaa Silks product imagery**. None was available, so none is shown.
3. **Truliv reporting period** and approved Truliv imagery. The page currently says "Reporting period to be confirmed before publication". Remove that line once the period is confirmed.
4. **Official Google Premier Partner and Zoho Partner badge artwork**, and confirmation they can currently be published. Text only for now.
5. **Client logos** (`/wp-content/uploads/2024/06/New-Project-*.png`) are blocked by the site's bot check and their reuse rights are unconfirmed, so client names are shown as text.
6. **Sector photography** for Higher education, Premium D2C and B2B manufacturing. These show a typographic plate with the brand icon; the other three reuse real portfolio mockups.
7. **Founder or team portrait** for the footer "behind the subject" move. The BB p30 portrait was not cut out or reused without approval.
8. **Social links**. The live footer has a "LIKE US" heading but no social links, so none are shown.
9. **Form backend**. No verified xtracut.com endpoint or CRM was available. Set `VITE_ENQUIRY_ENDPOINT` (it receives a JSON POST). Without it, the form opens the visitor's email app addressed to Prem@xtracut.com, and it never shows a fake "sent" message.
10. **Portfolio recency**. The newest public portfolio entries date from 2017. Newer approved case-study imagery would strengthen "Selected work".
11. **Capability and sector descriptions**. These are short descriptive lines written from BB p4–p6, not legacy service copy; the legacy /services/ page has only one-line Design, Development and Marketing blurbs. Review them before publishing.
