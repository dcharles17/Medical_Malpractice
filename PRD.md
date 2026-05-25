# Product Requirements Document
# Utah Medical Malpractice Law Website
**Firm:** [FIRM NAME] — Jake Cragun, Attorney  
**Status:** Pre-development  
**Date:** May 2026  
**Stack:** Pure HTML5 / CSS3 / Vanilla JS (static, no build process)

---

## 1. Project Overview

A new standalone website and LLC for Jake Cragun's medical malpractice practice — legally and visually separate from Cragun Legal (the general practice). This is a high-intent, statewide practice targeting Utah residents who have been harmed by medical negligence. Medical malpractice is a premium legal vertical with $50–200+ PPC cost-per-click, meaning organic SEO wins have enormous monetary value.

### Core Differentiators to Build Into the Site

1. **Specialty focus** — not a general firm that "also does" med mal. One thing, done best.
2. **Statewide Utah reach** — explicitly serve every major metro and region.
3. **Contingency fee** — no win, no fee. Remove financial barrier for injured patients.
4. **Jake Cragun's credentials** — Utah-licensed, experienced, personally accessible.
5. **Compassionate tone** — clients are in pain, scared, grieving. Every word matters.

---

## 2. Business Objectives

| Priority | Goal | Metric |
|---|---|---|
| 1 | Rank top 3 organically for "Utah medical malpractice attorney" | Google Search Console rankings |
| 2 | Appear in Google Local Pack for SLC, Provo, Ogden, St. George searches | Maps impressions |
| 3 | Cited by AI search tools (ChatGPT, Perplexity, Google AI Overviews) | Referral traffic source |
| 4 | Generate 15+ qualified consultation requests per month | Form/call conversions |
| 5 | E-A-T authority recognized by Google for medical-legal queries | Core Updates survival |

---

## 3. Utah Medical Malpractice Legal Context

All content and SEO targeting must reflect Utah's specific legal landscape:

### Key Laws
- **Statute of Limitations:** 2 years from injury or discovery (Utah Code § 78B-3-404). With minor exceptions.
- **Pre-litigation Panel:** Utah requires a pre-litigation review panel before filing (Utah Code § 78B-3-416). This is a major differentiator vs. other states — explain it clearly so clients understand the process.
- **Damage Cap:** Non-economic damages capped at approximately $600,000+ (adjusted for inflation annually from the $450,000 base). Economic damages are uncapped.
- **Expert Witness Requirement:** Utah requires a qualified medical expert to support a malpractice claim.

### Major Hospital Systems to Reference
- Intermountain Health (formerly IHC) — largest in state
- University of Utah Health — academic medical center
- CommonSpirit / Dignity Health — multiple locations
- HCA Healthcare (St. Mark's, Timpanogos, etc.)
- Mountain Point Medical Center
- Steward Health Care facilities

---

## 4. Target Audience

### Primary: Injured Patients
- Utah resident who received negligent medical care
- Typically 35–65, dealing with serious injury or long-term harm
- May not know if they have a case — education is a conversion lever
- Emotionally charged search: looking for answers, validation, and an advocate

### Secondary: Family Members
- Spouse, adult child, or parent of an injured or deceased patient
- May be researching on behalf of someone unable to do so
- Wrongful death due to malpractice — distinct emotional framing needed

### Tertiary: Referral Network
- Other attorneys referring out medical malpractice cases
- Doctors, nurses who believe a colleague was negligent
- Social workers, patient advocates

---

## 5. Competitive Landscape

### Top Utah Medical Malpractice Firms (Primary Competitors)

| Firm | Strengths | Weaknesses |
|---|---|---|
| Christensen & Hymas | Established brand, big ad spend | Generic design, slow site |
| Strong Law | Good Local Pack presence | Limited content depth |
| Younker Hyde Macfarlane | Martindale AV rated | Outdated site |
| Parker & McConkie | Multi-practice authority | Not med mal focused |
| Siegfried & Jensen | Heavy TV advertising | Diluted specialty focus |
| Craig Swapp & Associates | Brand recognition | Personal injury generalist |

### Our Competitive Advantage
- **Specialty-only branding** — dedicated med mal site beats a general firm's practice area page every time for relevance signals
- **Deep educational content** — most competitors have thin practice area pages (300–500 words). We build 2,000+ word authoritative pages
- **Statewide city targeting** — explicit location pages for every major Utah city
- **AI-optimized structure** — structured FAQs, clear answers, entity markup that AI tools will cite
- **Contingency fee prominently featured** — removes the #1 objection before it forms

---

## 6. Site Architecture

### Pages (Minimum Viable Launch)

```
/                              → Home
/medical-malpractice/          → Practice Area Hub (all case types)
/surgical-errors/              → Surgical Errors
/misdiagnosis/                 → Misdiagnosis & Delayed Diagnosis
/birth-injuries/               → Birth Injuries
/anesthesia-errors/            → Anesthesia Errors
/medication-errors/            → Medication Errors
/hospital-negligence/          → Hospital Negligence
/wrongful-death/               → Wrongful Death (Medical)
/nursing-home-negligence/      → Nursing Home Neglect & Abuse
/about/                        → About Jake Cragun
/results/                      → Case Results (subject to Utah bar rules)
/faq/                          → Utah Medical Malpractice FAQ
/resources/                    → Utah Med Mal Law Guide (blog hub)
/contact/                      → Contact + Free Consultation
/salt-lake-city/               → Salt Lake City Location Page
/provo/                        → Provo / Utah County Page
/ogden/                        → Ogden / Weber County Page
/st-george/                    → St. George / Washington County Page
/utah-county/                  → Utah County Page
sitemap.xml
robots.txt
```

### Phase 2 Pages (Post-launch, Month 2–3)
```
/cancer-misdiagnosis/
/emergency-room-errors/
/spine-surgery-errors/
/utah-malpractice-law/         → Comprehensive Utah law explainer (authority page)
/how-much-is-my-case-worth/    → High-intent query page
/statute-of-limitations-utah/  → High-traffic informational
/pre-litigation-panel-utah/    → Utah-specific explainer
/resources/[blog-posts]/       → Individual blog posts
```

---

## 7. Page-by-Page Content Requirements

### 7.1 Home Page (`index.html`)

**Purpose:** Convert visitors immediately. Establish trust, specialty, and urgency.

**Above-the-fold Hero:**
- H1: `Utah Medical Malpractice Attorney | Free Consultation`
- Subheadline: 1–2 sentences on Jake's specialty, contingency fee, and statewide service
- Primary CTA button: "Get Your Free Case Review" → scrolls to contact form
- Secondary CTA: click-to-call phone number (large, mobile-prominent)
- Trust badge row: Utah State Bar, contingency fee, X years experience, free consultation

**Section: What We Handle**
- 8-card grid of case types (icons + short label + brief description)
- Each card links to that practice area page
- Cards: Surgical Errors, Misdiagnosis, Birth Injuries, Anesthesia Errors, Medication Errors, Hospital Negligence, Wrongful Death, Nursing Home Negligence

**Section: Do You Have a Case?**
- Conversational prose answering: "Most people don't know if what happened to them was malpractice."
- 4-point checklist of malpractice indicators (no legal advice language)
- CTA: "Tell us what happened — free, confidential review"
- This section is LLM-bait: structured as a clear answer to "do I have a malpractice case in Utah?"

**Section: Why Jake Cragun**
- 4 differentiators with icons (specialty focus, statewide service, no win no fee, personal attention)
- Short attorney bio excerpt → links to /about/

**Section: How It Works**
- 3-step process: (1) Free consultation → (2) We investigate → (3) We fight for you
- HowTo schema markup on this section

**Section: Utah Medical Malpractice FAQs (Top 6)**
- Embedded FAQ accordion on home page
- Q&A format optimized for AI answer extraction
- FAQPage schema on this section

**Section: Service Areas**
- Map or visual with Utah counties/cities listed
- Text: "Serving all of Utah including Salt Lake City, Provo, Ogden, St. George, Logan, Cedar City..."
- Links to each city landing page

**Section: Contact/Consultation Form**
- Name, Phone, Email, Brief description of what happened
- Submission via Web3Forms API (same as Jake_Website)
- Privacy note: "Confidential. No obligation."

---

### 7.2 Medical Malpractice Hub (`medical-malpractice.html`)

**Purpose:** SEO hub page + depth signal for the practice

**Target keyword:** `medical malpractice attorney Utah`

**Content:** 2,500+ words covering:
- Definition of medical malpractice under Utah law
- The 4 elements of a malpractice claim (duty, breach, causation, damages)
- Utah's pre-litigation panel process (§ 78B-3-416) explained in plain English
- Types of cases handled (8 case types, each with a paragraph + link to dedicated page)
- Utah statute of limitations (§ 78B-3-404) — when the clock starts
- Utah damage caps — explained plainly (what you can and cannot recover)
- Why you need a Utah specialist (not an out-of-state attorney)
- How contingency fees work
- What to do if you think you were a victim
- FAQ section (8 Q&As) with FAQPage schema

---

### 7.3 Case Type Pages (8 pages)

Each page follows this template and targets a specific case type keyword:

**Target length:** 1,800–2,500 words

**Template sections:**
1. **H1** — `[Case Type] Attorney in Utah | [FIRM NAME]`
2. **Overview** — What this type of malpractice is, how common it is in Utah
3. **Common Causes** — Bullet list of specific negligent acts (H2)
4. **Signs You May Have a Case** — Checklist format (LLM-friendly, FAQPage schema candidate)
5. **Utah Law** — Any state-specific rules relevant to this case type
6. **What Compensation Can You Recover** — Economic + non-economic breakdown
7. **Our Approach** — How Jake Cragun handles these cases
8. **FAQ Section** — 5–6 Q&As with FAQPage schema
9. **CTA Section** — Free consultation form or call button

**Per-page target keywords:**

| Page | Primary Keyword | Secondary Keywords |
|---|---|---|
| Surgical Errors | `surgical error attorney Utah` | `wrong site surgery Utah`, `surgical negligence lawyer` |
| Misdiagnosis | `misdiagnosis attorney Utah` | `delayed diagnosis lawyer Utah`, `failure to diagnose` |
| Birth Injuries | `birth injury attorney Utah` | `cerebral palsy lawyer Utah`, `Erb's palsy attorney` |
| Anesthesia | `anesthesia error attorney Utah` | `anesthesia malpractice lawyer Utah` |
| Medication Errors | `medication error attorney Utah` | `prescription error lawyer Utah` |
| Hospital Negligence | `hospital negligence attorney Utah` | `hospital malpractice lawyer Salt Lake City` |
| Wrongful Death | `medical wrongful death attorney Utah` | `wrongful death lawyer Utah hospital` |
| Nursing Home | `nursing home negligence attorney Utah` | `nursing home abuse lawyer Utah` |

---

### 7.4 About Page (`about.html`)

**Purpose:** Build E-A-T (Expertise, Authoritativeness, Trustworthiness). Critical for YMYL (Your Money or Your Life) rankings.

**Content:**
- Professional headshot (high-quality, approachable-but-serious)
- H1: `Jake Cragun | Utah Medical Malpractice Attorney`
- Bar admission: Utah State Bar, year
- Education (undergrad + law school)
- Years handling injury/malpractice cases
- Why he chose medical malpractice (personal, compelling story)
- Professional associations (Utah State Bar, Utah Association for Justice, etc.)
- What clients say about working with him
- Attorney schema markup (comprehensive)

---

### 7.5 FAQ Page (`faq.html`)

**Purpose:** Capture informational queries. AI/LLM citation bait. Featured snippet target.

**Content:** 20–30 questions organized by category:

**Category 1: The Basics**
- What is medical malpractice in Utah?
- How do I know if I have a medical malpractice case?
- What is the difference between a bad outcome and malpractice?
- How long do I have to file a medical malpractice claim in Utah?

**Category 2: The Process**
- What is Utah's pre-litigation panel for medical malpractice?
- How long does a medical malpractice case take in Utah?
- Do I need an expert witness for a Utah malpractice case?
- Will my case go to trial?

**Category 3: Compensation**
- How much is a medical malpractice case worth in Utah?
- What is Utah's cap on malpractice damages?
- What damages can I recover in a Utah medical malpractice case?
- Can I sue a hospital in Utah?

**Category 4: Working With Us**
- How much does it cost to hire a medical malpractice attorney?
- What is a contingency fee?
- What should I bring to my free consultation?
- Can you take my case even though I'm not near Salt Lake City?

All 30 Q&As get FAQPage schema markup.

---

### 7.6 City/Location Pages (4 pages at launch)

**Purpose:** Local SEO — capture "[city] medical malpractice attorney" searches

**Template per city (1,200–1,500 words):**
1. H1: `Medical Malpractice Attorney in [City], Utah`
2. Paragraph introducing Jake's service to this region
3. Local context: major hospitals, medical centers, healthcare providers in that area
4. Types of cases common in that area (brief)
5. How to work with a Utah medical malpractice attorney remotely (since Jake may not be physically in every city)
6. Local court information (which district court handles their county)
7. CTA + consultation form

**City pages at launch:**
- Salt Lake City (Salt Lake County) — `/salt-lake-city/`
- Provo (Utah County) — `/provo/`
- Ogden (Weber County) — `/ogden/`
- St. George (Washington County) — `/st-george/`

---

### 7.7 Results Page (`results.html`)

**Purpose:** Proof of competence. One of the highest-converting trust signals.

**Note:** Follow Utah Rules of Professional Conduct Rule 7.1 — no false or misleading claims. Include required disclaimers: "Past results do not guarantee future outcomes."

**Content:**
- Notable case results (dollar amounts if permissible and available)
- Case type + brief description + outcome
- No client identifying information without written consent
- Aggregate statement: "Our clients have recovered [X] in medical malpractice cases"

---

### 7.8 Contact Page (`contact.html`)

**Purpose:** Convert visitors. Make it frictionless.

**Content:**
- H1: `Free Medical Malpractice Consultation in Utah`
- Reassurance copy: "Confidential. No obligation. We respond within 24 hours."
- Consultation form: Name, Phone, Email, County/City, "What happened?" (textarea)
- What to expect after submitting (sets expectations, reduces anxiety)
- Phone number (large, click-to-call)
- Hours of availability
- Contingency fee reminder: "You pay nothing unless we win"
- FAQPage schema with 5 process Q&As

---

## 8. SEO Strategy

### 8.1 Technical SEO (All Pages)

Every page must include:

```html
<!-- Title: 50–60 chars, keyword first -->
<title>Utah Medical Malpractice Attorney | Free Consultation | [FIRM NAME]</title>

<!-- Meta description: 150–160 chars, include keyword + CTA + geo -->
<meta name="description" content="...">

<!-- Canonical URL -->
<link rel="canonical" href="https://www.[domain].com/[page]/">

<!-- Open Graph (Facebook, LinkedIn share preview) -->
<meta property="og:title" content="...">
<meta property="og:description" content="...">
<meta property="og:image" content="https://[domain]/images/og-image.jpg">
<meta property="og:type" content="website">

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image">

<!-- Viewport -->
<meta name="viewport" content="width=device-width, initial-scale=1">

<!-- Robots -->
<meta name="robots" content="index, follow">
```

### 8.2 Schema Markup Strategy

**Home Page:** LegalService + Attorney + FAQPage + HowTo + AggregateRating (once reviews exist)

**Practice Area Pages:** Service + FAQPage + BreadcrumbList

**City Pages:** LegalService (with city-specific address/areaServed) + FAQPage + BreadcrumbList

**FAQ Page:** FAQPage (full page, 30 Q&As)

**About Page:** Attorney (Person) with full credentials + BreadcrumbList

**Contact Page:** FAQPage + BreadcrumbList

**Sample LegalService Schema (Home):**
```json
{
  "@context": "https://schema.org",
  "@type": "LegalService",
  "name": "[FIRM NAME]",
  "description": "Utah medical malpractice attorney representing victims of surgical errors, misdiagnosis, birth injuries, and hospital negligence statewide.",
  "url": "https://www.[domain].com",
  "telephone": "[PHONE]",
  "priceRange": "Contingency Fee — No Win, No Fee",
  "areaServed": [
    {"@type": "State", "name": "Utah"},
    {"@type": "City", "name": "Salt Lake City"},
    {"@type": "City", "name": "Provo"},
    {"@type": "City", "name": "Ogden"},
    {"@type": "City", "name": "St. George"},
    {"@type": "AdministrativeArea", "name": "Salt Lake County"},
    {"@type": "AdministrativeArea", "name": "Utah County"},
    {"@type": "AdministrativeArea", "name": "Weber County"},
    {"@type": "AdministrativeArea", "name": "Washington County"}
  ],
  "knowsAbout": [
    "Medical Malpractice", "Surgical Errors", "Misdiagnosis",
    "Birth Injuries", "Anesthesia Errors", "Hospital Negligence",
    "Wrongful Death", "Utah Medical Malpractice Law"
  ]
}
```

### 8.3 On-Page SEO Per Page

**Heading hierarchy:**
- One H1 per page (keyword-rich, geographic modifier)
- H2s for main sections
- H3s for subsections
- Never skip levels

**Keyword density:**
- Primary keyword: 1.5–2.0% (natural)
- LSI/semantic keywords throughout
- Geographic terms: city + county + "Utah" — vary the phrasing

**Internal linking:**
- Home → all 8 practice area pages
- Practice area pages → hub page + 2–3 related case types
- City pages → relevant practice area pages
- FAQ → relevant practice area and city pages
- Every page → Contact

**Image SEO:**
- All images: descriptive alt text with keywords where natural
- File names: `utah-medical-malpractice-attorney.jpg` not `IMG_3842.jpg`
- Use WebP format
- Lazy load below-fold images
- Explicit width/height to prevent CLS

### 8.4 Target Keyword Matrix

**Tier 1 (highest value, most competitive):**
- `Utah medical malpractice attorney`
- `medical malpractice lawyer Utah`
- `Salt Lake City medical malpractice attorney`
- `Utah medical malpractice lawyer`

**Tier 2 (case type specific):**
- `birth injury attorney Utah`
- `surgical error lawyer Utah`
- `misdiagnosis attorney Salt Lake City`
- `hospital negligence lawyer Utah`
- `wrongful death medical malpractice Utah`
- `anesthesia error attorney Utah`
- `nursing home negligence attorney Utah`
- `medication error lawyer Utah`

**Tier 3 (city + case type long-tail):**
- `medical malpractice attorney Provo Utah`
- `Ogden medical malpractice lawyer`
- `St George Utah medical malpractice attorney`
- `birth injury lawyer Salt Lake City`
- `cerebral palsy attorney Utah`

**Tier 4 (informational — AI/LLM targets):**
- `how long do I have to file medical malpractice in Utah`
- `Utah medical malpractice statute of limitations`
- `what is Utahs pre-litigation panel for malpractice`
- `how much is a medical malpractice case worth in Utah`
- `can you sue a hospital in Utah`
- `Utah malpractice damage cap`
- `do I have a medical malpractice case Utah`

---

## 9. LLM / AI Search Optimization Strategy

### Why This Matters in 2026
AI Overviews (Google), ChatGPT, Perplexity, Claude, and Bing Copilot now answer legal questions directly in search results. A potential client asking "what should I do if I was injured by a doctor in Utah?" may get an AI answer that cites a specific law firm's content. Being that citation is a major conversion opportunity.

### Key Principles

**1. Direct Answer Format**
Every FAQ, every section that answers a question must lead with the direct answer — not a preamble. AI tools extract the most direct, factual answer.

Bad: *"That's a great question. There are many factors involved in determining whether..."*
Good: *"In Utah, you have 2 years from the date of injury — or 2 years from when you discovered (or should have discovered) the injury — to file a medical malpractice claim."*

**2. Named Entity Consistency**
Use consistent name/entity throughout:
- Attorney: "Jake Cragun" — always the same format
- Firm: "[FIRM NAME]" — always the same
- Location: "Utah" + specific city — never just "we"
- Laws: cite the actual Utah Code section numbers

This trains AI models to associate Jake Cragun → Utah medical malpractice attorney as a named entity.

**3. Factual Specificity**
AI tools favor specific, verifiable facts over vague claims. Include:
- Actual Utah Code section numbers
- Specific damage cap amounts (updated annually)
- Real court names (Third District Court, Salt Lake County)
- Specific hospital names where relevant
- Named case outcomes (anonymized per bar rules)

**4. Answer "People Also Ask" Questions**
Every practice area page should include an FAQ section addressing the top PAA questions Google shows for that keyword. Structure each answer as 2–4 sentences: direct answer + brief explanation.

**5. Structured Data for AI**
Beyond FAQPage schema, use:
- `HowTo` schema for the consultation process
- `Article` schema for blog posts
- `Person` schema for Jake Cragun with full credentials
- `LegalService` with detailed `knowsAbout`

**6. E-A-T Signals for YMYL**
Medical malpractice is peak YMYL (Your Money or Your Life). Google and AI systems apply extreme scrutiny. Required:
- Attorney bio with full credentials on every page (footer or sidebar)
- Utah State Bar number displayed
- Year admitted to practice
- All legal claims backed by specific statute citations
- No exaggerated claims ("best", "top-rated" without proof)
- "Attorney Advertising" disclaimer in footer (check Utah bar rules)
- Review date on all legal information pages ("Last updated: [month year]")

**7. Conversational Content**
Write practice area pages so they answer how a person actually asks the question — not how a lawyer writes. Match the language of someone in distress Googling at midnight.

**8. Topical Authority**
Covering every Utah medical malpractice topic comprehensively signals topical authority. The cluster structure (hub → spokes → city pages → blog) builds this. Phase 2 blog posts accelerate it.

---

## 10. Design System

### Visual Identity
This is a **separate brand** from Cragun Legal — deliberately distinct in color and feel. Medical malpractice clients need to feel they've found a specialist, not a general firm that does "a bit of everything."

**Tone:** Serious, compassionate, authoritative. Conveys: "I will fight for you and I know exactly what I'm doing."

### Color Palette

| Role | Color | Hex | Rationale |
|---|---|---|---|
| Primary | Deep Navy | `#0f2744` | Gravitas, trust, authority |
| Secondary | Steel Blue | `#2a6496` | Professionalism, healthcare adjacent |
| Accent | Warm Amber | `#e07b39` | Energy, urgency, CTA buttons |
| Background | Off-White | `#f8f9fa` | Clean, clinical feel |
| Dark Text | Charcoal | `#1a1a2e` | Readability |
| Light Text | Medium Gray | `#6c757d` | Secondary info |
| Success/Trust | Muted Green | `#2d6a4f` | Checkmarks, trust badges |

**DO NOT reuse Jake_Website's gold `#c9a961`** — visual separation is intentional.

### Typography

| Usage | Font | Weight |
|---|---|---|
| Headings | Playfair Display (serif) | 700, 600 |
| Body | Source Sans Pro (sans-serif) | 400, 600 |
| CTAs | Source Sans Pro | 700 |

Load from Google Fonts with `preconnect` tags for performance.

**Why Playfair Display (not Merriweather from Jake_Website):** More dramatic, legal-authority feel, and visually distinguishes the two Cragun brands.

### Layout Principles

- Max content width: 1200px, centered
- Base font size: 18px (slightly larger — many med mal clients are older)
- Line height: 1.7 for body (easy reading when anxious)
- Section spacing: generous — this is not a cluttered site
- Mobile-first — 60%+ of legal searches are mobile

### Component Patterns

**Hero:**
- Full-width background: dark navy overlay on a serious, professional photo (courthouse, or attorney at desk — no stock "handshake" photos)
- H1 in white, large (52px desktop, 36px mobile)
- CTA button: amber `#e07b39` — high contrast, visible
- Phone number always visible in hero on mobile

**Trust Badges Row:**
- Below hero, above fold on desktop
- Icons + short text: "Utah State Bar", "Free Consultation", "No Win No Fee", "Statewide Service"

**Practice Area Cards:**
- 4-per-row desktop, 2-per-row tablet, 1-per-row mobile
- Icon (medical/legal themed) + case type name + 1-sentence description
- Hover: slight elevation shadow, underline on text

**FAQ Accordion:**
- Plus/minus toggle
- Smooth CSS transition on expand
- Each question as `<h3>` for semantic heading hierarchy

**Contact Form:**
- Prominent, above fold on contact page
- Appears as a sticky sidebar on practice area pages (desktop only)
- High-contrast submit button: amber

**Navigation:**
- Logo left, phone number prominently right (always visible)
- Hamburger menu mobile
- Active page highlighted
- Dropdown for "Practice Areas" → links to all 8 case type pages

**Footer:**
- Attorney disclaimer / "Attorney Advertising" per Utah bar rules
- Links: all practice areas + cities + FAQ + about + contact
- NAP (Name, Address, Phone)
- Utah State Bar number
- Privacy policy link

---

## 11. Technical Requirements

### Performance Targets
- **Largest Contentful Paint (LCP):** < 2.0 seconds
- **First Input Delay (FID) / INP:** < 100ms
- **Cumulative Layout Shift (CLS):** < 0.05
- **Mobile PageSpeed score:** 90+
- **Desktop PageSpeed score:** 95+

### Implementation

**Images:**
- WebP format for all images
- Explicit `width` and `height` attributes to prevent CLS
- `loading="lazy"` for below-fold images
- Hero image: pre-optimized < 200KB, no lazy load
- Responsive images with `srcset` for different viewports

**Fonts:**
- `<link rel="preconnect">` for Google Fonts domains
- Only load weights actually used
- `font-display: swap` in CSS

**CSS:**
- Single `styles.css` file (same pattern as Jake_Website)
- CSS custom properties for all design tokens (colors, spacing, typography)
- Mobile-first media queries

**JavaScript:**
- Single `main.js` file
- Vanilla JS, no frameworks
- Features: mobile nav toggle, FAQ accordion, scroll animations (Intersection Observer), contact form handler, rating popup (delayed, same pattern as Jake_Website)
- No third-party scripts beyond Web3Forms

**Forms:**
- Web3Forms API (same as Jake_Website, new access key for this site)
- Async/await fetch pattern
- Submissions to `[ATTORNEY EMAIL]`
- Client-side validation (required fields, basic email format)
- Success/error messaging without page reload

**Site Files:**
```
/
├── index.html
├── about.html
├── contact.html
├── faq.html
├── medical-malpractice.html
├── surgical-errors.html
├── misdiagnosis.html
├── birth-injuries.html
├── anesthesia-errors.html
├── medication-errors.html
├── hospital-negligence.html
├── wrongful-death.html
├── nursing-home-negligence.html
├── salt-lake-city.html
├── provo.html
├── ogden.html
├── st-george.html
├── sitemap.xml
├── robots.txt
├── css/
│   └── styles.css
├── js/
│   └── main.js
└── images/
    ├── logo.png
    ├── favicon.png
    ├── jake-cragun.jpg
    ├── og-image.jpg
    └── [case type icons, hero image]
```

### Deployment
- Netlify (same as Jake_Website) — free tier, automatic HTTPS, fast CDN
- Custom domain: TBD
- Automatic deploys from GitHub repo

---

## 12. Analytics & Tracking Setup

### Required Before Launch
- [ ] **Google Analytics 4** — track organic sessions, conversions (form submits, phone clicks)
- [ ] **Google Search Console** — submit sitemap, monitor crawl, track keyword rankings
- [ ] **Goal tracking in GA4:**
  - Contact form submission (conversion event)
  - Phone number click (conversion event)
  - "Case review" button click (engagement event)
  - Page scrolled 75%+ on practice area pages (engagement)

### Recommended After Launch
- [ ] **Google Business Profile** — create new listing for the medical malpractice LLC (separate from Cragun Legal GBP)
- [ ] **CallRail** — phone call tracking with keyword attribution (high-value for med mal)
- [ ] **Microsoft Clarity** — free heatmaps and session recordings

### KPIs to Track Monthly
- Organic sessions by landing page
- Rankings for top 20 target keywords
- Local pack impressions (Search Console)
- Contact form submissions
- Phone call conversions
- Bounce rate on practice area pages
- Average session duration

---

## 13. Legal Directory & Citation Strategy

Submit NAP (Name, Address, Phone) consistently to:

**Tier 1 — Legal Directories (highest authority):**
1. Avvo.com — claim profile, add practice area, upload photo
2. Justia.com — free profile
3. FindLaw.com — attorney directory listing
4. Lawyers.com (Martindale-Hubbell)
5. Martindale.com — peer review ratings if eligible
6. Utah State Bar directory
7. Super Lawyers (apply after 5 years if eligible)

**Tier 2 — General Business:**
8. Google Business Profile (new listing for this LLC)
9. Yelp Business
10. Bing Places
11. Apple Maps Connect
12. Better Business Bureau

**Tier 3 — Legal Aggregators:**
13. LawInfo.com
14. HG.org
15. AttorneyPages.com
16. Nolo.com attorney directory
17. WhoCanISue.com
18. InjuryClaimCoach.com

**NAP to use everywhere (fill in when finalized):**
```
Name: [FIRM NAME]
Address: [OFFICE ADDRESS]
Phone: [PHONE NUMBER]
Website: https://www.[domain].com
```

---

## 14. Content Production Plan

### Pre-Launch (Weeks 1–6)
All pages in the site architecture must be written, reviewed, and marked up before launch. No placeholder content goes live.

**Content checklist:**
- [ ] Home page (2,000+ words)
- [ ] 8 practice area pages (1,800–2,500 words each)
- [ ] Medical malpractice hub (2,500+ words)
- [ ] 4 city pages (1,200–1,500 words each)
- [ ] About page (800+ words)
- [ ] FAQ page (30 Q&As)
- [ ] Contact page (400+ words)
- [ ] All schema markup validated
- [ ] All meta titles and descriptions written

### Post-Launch Blog Schedule (Month 2+)

**High-intent informational posts (2/month minimum):**

1. "Utah Medical Malpractice Statute of Limitations: What You Need to Know in 2026"
2. "Utah's Pre-Litigation Panel: What Is It and How Does It Affect Your Case?"
3. "How Much Is My Utah Medical Malpractice Case Worth?"
4. "Suing Intermountain Health: What Utah Patients Should Know"
5. "Birth Injury vs. Birth Defect: What's the Legal Difference in Utah?"
6. "5 Signs Your Doctor Committed Malpractice"
7. "Can You Sue the University of Utah Hospital for Malpractice?"
8. "Utah Malpractice Damage Cap: What It Means for Your Recovery"
9. "What Is a Medical Expert Witness and Do You Need One in Utah?"
10. "How Long Does a Medical Malpractice Case Take in Utah?"

Each post: 1,500+ words, FAQ section, internal links, FAQPage schema, Article schema.

---

## 15. Launch Checklist

### Content & SEO
- [ ] All pages have unique, optimized title tags (50–60 chars)
- [ ] All pages have unique meta descriptions (150–160 chars)
- [ ] Canonical URLs correct on every page
- [ ] All internal links work (no 404s)
- [ ] All images have descriptive alt text
- [ ] All images are WebP, compressed, with explicit dimensions
- [ ] Schema markup on every page — validated with Google Rich Results Test
- [ ] sitemap.xml generated and correct
- [ ] robots.txt configured

### Technical
- [ ] HTTPS certificate active
- [ ] Mobile menu works on iOS Safari and Android Chrome
- [ ] Contact form submissions received at correct email
- [ ] All phone numbers are `<a href="tel:...">` links
- [ ] PageSpeed Insights score 90+ mobile
- [ ] No console errors in browser dev tools
- [ ] Viewport meta tag correct

### Legal / Business
- [ ] Attorney disclaimer in footer
- [ ] Privacy policy page live
- [ ] "Attorney Advertising" language per Utah bar rules
- [ ] Google Analytics 4 firing on all pages
- [ ] Google Search Console property verified
- [ ] sitemap.xml submitted to Search Console
- [ ] Google Business Profile created for new LLC
- [ ] Web3Forms API key confirmed working
- [ ] Top 10 legal directory listings submitted

---

## 16. Placeholders to Fill Before Development

| Item | Status |
|---|---|
| Firm / LLC name | TBD |
| Domain name | TBD |
| Office address(es) | TBD |
| Phone number | TBD |
| Attorney email | TBD |
| Web3Forms access key | Get new key at web3forms.com |
| Google Review URL | After GBP is created |
| Bar admission number | From Jake Cragun |
| Google Analytics 4 Measurement ID | After GA4 property created |
| Attorney headshot | High-res professional photo needed |
| Case results / testimonials | With client consent |
| Utah damage cap current amount | Verify current year figure |

---

## 17. Success Milestones

| Timeframe | Target |
|---|---|
| Week 1–2 | All pages indexed by Google, sitemap submitted |
| Month 1 | Ranking for long-tail informational keywords (Tier 4) |
| Month 2–3 | Ranking top 10 for city + case type queries (Tier 3) |
| Month 3–6 | Ranking top 10 for primary case type keywords (Tier 2) |
| Month 6–12 | Ranking top 5 for "Utah medical malpractice attorney" (Tier 1) |
| Month 3+ | Cited in AI Overviews / Perplexity answers for Utah med mal questions |
| Month 6+ | 15+ consultation requests per month from organic search |

---

*PRD Version 1.0 — May 2026*  
*Tech stack: Pure HTML5/CSS3/Vanilla JS — static site, Netlify deployment*  
*Parent site reference: Jake_Website (cragunlegal.com) — separate brand, shared deployment pattern*
