# Golden I website revamp: methodology (Roupya Ramani Rout)
Fill [brackets] with your own screenshots and scores. Export to PDF (3–6 pages).

## 1. Audit of current site (https://www.goldeni.co.in, single page)
| # | Issue | Category | Fix in redesign |
|---|---|---|---|
| 1 | Floor plan image labelled "3BHK" but product is office space | Content | Labelled "Office unit, 566 sq ft" |
| 2 | Overview, highlights and hero repeat the same claims | Content | One home summary; specs split by category on their own page |
| 3 | "Read more", "Explore More Amenities", "Get Location" all open the enquiry pop-up | UX | Read more expands in place; each CTA goes to real content |
| 4 | Wrong alt text: airport icon "Primary School", "Advant, Sector 142", "Akshardham Temple", metro/railway mislabelled | SEO/A11y | Accurate alt text; decorative icons use empty alt |
| 5 | Pop-up form appears on load | UX | Removed. Dedicated enquiry page + sticky mobile call/enquire/WhatsApp bar |
| 6 | No pricing table, yield or comparison data | Content | Pricing table, derived ₹/sq ft (marked derived), ROI calculator (user inputs only) |
| 7 | Generic template look | Visual | Dark slate + gold gradient system, serif/sans pairing |
| 8 | Title/description generic ("Golden I, Golden I Noida"); one page, one H1 structure unclear | SEO | Unique titles, descriptions, OG tags, 5+ pages |
| 9 | Viewport `maximum-scale=1, user-scalable=no` blocks pinch zoom | Accessibility | Removed |
| 10 | "₹48.11 Lakhs*" and "566 Sq.Ft.*" asterisks have no visible footnote | Trust | Table caption explains; prices subject to change |
| 11 | Garbled copy: "Automatic RO BO (AOS) System in expert cybernation", "CentralAtrium", "fillfoam" | Content | Cleaned where meaning is clear; unclear item placeholdered |
| 12 | "Earthquake Proof" is an absolute claim | Trust | Marked [to be confirmed] |

### Contradictions to REPORT (do not pick a number)
- "Ready to move / Occupancy Certificate received" alongside "Limited Unit Left"; no unit count given.
- Overview says "shops" and logo says Shop·Work·Live·Entertain, but only office units are offered.
- Metro: no station name or distance. 40 mins is given for both Jewar Airport and New Delhi Railway Station.
- Intro calls prices "affordable" while no price list exists beyond one unit.
- Developer section is generic marketing copy with no developer name.
- Site is run by a channel partner (disclosed in small print only); we surface it in every footer.
Add yours after opening the live site: [mobile screenshots, Lighthouse mobile scores, console errors, broken links].

## 2. Company & goals
Channel partner sells ready-to-move office units (Towers T1/T2, from 566 sq ft, from ₹48.11 L*, 25 acres, 135 m road). Goal: qualified callbacks, site visits and WhatsApp leads. KPIs: enquiries per visit, calculator use, call taps.

## 3. Personas
- **Investor (Rohit, 38, Delhi NCR):** wants rental/appreciation. Asks: price, yield, risk. Action: calculator -> callback.
- **SME/start-up owner (Neha, 31):** needs ready office. Asks: size, power backup, commute. Action: site visit.
- **First-time buyer (Amit, 29):** needs clarity and trust. Asks: RERA, GST, OC. Action: WhatsApp.
(Personas are illustrative, not research data.)

## 4. Brand analysis
Kept: Golden I wordmark (logo from site), gold gradient, dark slate base, tagline theme. Refined: gold used for price and CTAs only; Fraunces (serif headings, premium) + Manrope (readable body); AA contrast; visible focus. Tone: factual and calm, no inflated claims. [Add logo/colour screenshots and sampled hex values from the live site.]

## 5. Information architecture
Home · Floor plans & pricing · Amenities & specifications · Location & connectivity · Enquiry/callback · ROI calculator (bonus). Global: RERA, channel-partner disclaimer, concept note, sticky CTA.

## 6. Design & build
Next.js 14 App Router, plain CSS, no UI library. Server components for pages; client components only for the form and calculator. Deployed on Vercel: [URL]. Lighthouse mobile: [Perf / A11y / SEO / BP].

## 7. AI workflow
See AI_LOG.md.
