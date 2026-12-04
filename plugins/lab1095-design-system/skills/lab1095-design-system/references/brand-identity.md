# Brand Identity · LAB1095


Asset and token paths in this reference are relative to the plugin root.
Complete positioning reference, brand assets, logo/symbol rules, co-branding, photographic direction, signature elements and iconography.

---

## 1. Who is LAB1095

- **Essence:** LAB1095 **is not just an AI course** — it positions itself as **"a project LAB"** that takes companies away from the dispersed use of AI tools and builds a real capability, governed and oriented towards business results.
- **Origin of name:** **1,095 days** (3 years) — horizon to consolidate a mature Artificial Intelligence practice in the company.
- **Official Tagline:** *Unlocking the Power of AI*
- **Movement:** **#RRIA** — *Real Results with Artificial Intelligence*
- **Official website and channel:** `lab1095.com.br` · Instagram `@lab_1095`
- **Founders:** Gabriel Bilck (`gabriel@lab1095.com.br`), Eduardo Maneira (`eduardo@lab1095.com.br`)

### Three lines of action

| # | Line | What it delivers |
|---|---|---|
| 01 | **AI Belts® / Bootcamps — Training** | Track training (White → Yellow → Blue → Purple → Black) for business, leadership and AI engineering areas. |
| 02 | **Consulting — AI Governance** | Structuring Responsible AI: governance model, processes, toolkit, policy and Gen AI playbook (*AI Excellence Framework*). |
| 03 | **Development — Automations & Agents** | Squads allocated building real applications and automations (e.g.: *Laiki*, *Sólida*). |

### Methodologies and intellectual property
- **SPARK** ("The PDCA of AI"): **S**can · **P**rompt (POPAF) · **A**pply · **R**eview · **K**nowledge Loop.
- **AI Belts®:** five-level training ladder.
- **POPAF:** prompting structure.
- **AI Excellence Framework:** governance and excellence framework in AI.

---

## 2. Logo and Symbol (Non-Negotiable Rules)

### Official assets included in `assets/brand/`

| File | Original size | Type | When to use |
|---|---|---|---|
| `logo-color.png` | `5929 × 2921` | Full color lockup (preferred) | Solid light backgrounds checked (`#FFFFFF`, `#FAFAFC`). |
| `logo-white.png` | `5929 × 2921` | White full lockup | Branded solid dark backgrounds (`#0B0B22`, `#282758`). |
| `logo-color-bg.png` | `7303 × 7303` | Colorful lockup over square tile | Photographic backgrounds, heterogeneous or of uncertain contrast. |
| `logo-white-bg.png` | `7303 × 7303` | White lockup on square tile | Complex dark backgrounds or avatars/profiles. |
| `symbol-color.png` | `2253 × 2921` | Isolated symbol (padlock + sparkle) colored | Reduced sizes, footers, headers, watermarks, app icons on a light background. |
| `symbol-white.png` | `2253 × 2921` | White isolated symbol | Footers, headers, covers and pieces on a dark background. |
| `spark-mark.svg` | `32 × 32` (vector) | Just the 4-point sparkle + 2 stars | Decorative accent on Lock-Slider heroes and interior. **Does not replace the padlock.** |

### Critical Format Rule (PNG vs SVG)
- **NEVER redraw the lock or logo in SVG/vector.** The brand does not provide an official SVG of the logo/lock. **Always** use the official PNG files (`assets/brand/`), preserving the original aspect ratio.
- Only the **isolated sparkle** (4-pointed star with two smaller stars) can be rendered in vector (`assets/brand/spark-mark.svg`).
- For optimized web deliveries, derive proportional versions in transparent PNG (e.g. up to `1200 px` wide for lockups and `512 px` for symbols) while maintaining Retina sharpness without serving `5929 px` files unnecessarily.

### Clear space and minimum sizes

| Parameter | Official Rule |
|---|---|
| **Clear space** | Minimum **0.5 × padlock height** on all four sides. |
| **Minimum full lockup width** | **96 px** (digital) / **25 mm** (printed). |
| **Minimum size of isolated symbol** | **24 px** in both dimensions (digital) / **8 mm** (printed). |
| **Favicon exception** | Browser favicon (`32×32` / `16×16`) can use `symbol-color.png` centered on white square canvas; does not override the minimum rule of `24 px` in page content. |

### Prohibited uses of the brand
- Redesign or vectorize the lock/logo manually.
- Recolor the logo/symbol to any color other than the official versions `color` and `white`.
- Distort proportions, tilt, rotate, crop or apply external shadows/glows to the logo.
- Apply the transparent version directly to the photograph without scrim or without the `-bg` variant.
- Change the typography of the wordmark (`LAB` in DM Sans Regular 400; `1095` in DM Sans Medium 500).

### Logo accessibility
- When identifying the company in an informative way: `alt="LAB1095"`.
- When repeated in a purely decorative/ornamental way (e.g.: footer repeated when the header already announces LAB1095): `alt=""` and `aria-hidden="true"`.

---

## 3. Co-branding with Customers

In workshops, joint reports, personalized proposals and in-company decks:
- **Visual separation:** position the customer logo and LAB1095 with a subtle vertical divider (`1 px`, `#D4D4DC` in light or `rgba(255,255,255,0.22)` in dark) and **optical height balance** (not width).
- **Respect for hierarchy:** keep the main palette of LAB1095 for the structure of the piece; Never mix the customer's logo inside the clear space of ​​the LAB1095 padlock.
- **White-label:** if a project is contractually white-labeled by the client, the client's identity fully replaces that of LAB1095 (no LAB1095 mark appears).

---

## 4. Signature Elements

### 4.1 Lock-Slider (most recognizable graphic element after the logo)
Used as a CTA anchored in the base of social cards, carousels and prominent banners:
- **Format:** stadium capsule (`border-radius: 999px`), proportional height (e.g.: `64–110 px` on social `1080×1350`, `48–60 px` on web).
- **Border:** `1 px solid rgba(255,255,255,0.22)` in the dark; `1 px solid rgba(40,39,88,0.16)` is on light backgrounds.
- **Left inner fill (~38% of width):** gradient `--grad-lock` (`#14ABDD 0% → #2D4B9B 45% → #44378D 80% → transparent 100%`).
- **Icon on the left (over the gradient):** open padlock symbol (in strict web/app products, prefer official `symbol-white.png` to respect the rule of not redrawing the padlock).
- **Optional label (center-left):** Avenir Next Regular, sentence case (e.g.: *"Understand…"*).
- **Indicator on the right:** thin arrow (`→`) for CTA/navigation or **SparkMark** for opening a carousel.

### 4.2 Brand Stripe (`brand-stripe`)
- Thin stripe of `4–6 px` on top of covers (decks, reports, proposals, landing heroes) using `--grad-brand` (`#14ABDD → #2D4B9B → #44378D → #8D388D`).
- **Never** expand `--grad-brand` to cover the entire background of a page or slide.

### 4.3 Title Pill (`TitlePill`)
- Solid royal blue block (`#2D4B9B`), corners `8 px`, white text `Avenir Bold` underlined (`2 px`, offset `4 px`). Used to categorize sections/blocks in decks and documents.

---

## 5. Photographic Direction and Illustration

- **Approved photography:** cinematic, high contrast, **cold blue** temperature (strong visual concepts: data/probability, technology, brain/neon, human + robot, fluted glass, modern architecture).
- **Legibility over photo:** always apply a black or deep navy scrim/gradient to the **bottom 40–60%** (or side of the text) before overlaying white typography.
- **Prohibited:**
  - Generic stock photos (corporate handshakes, people pointing at generic screens).
  - Hand-drawn illustrations, childish cartoon/flat style or free generic bank vectors.
  - Repetitive textures, aged paper, noise/grain or background patterns.
  - Overused "AI-purple" (fuzzy/pastel purple washes covering the entire screen).

---

## 6. Iconography

- LAB1095 **does not have a proprietary family of interface icons**.
- **Recommended pattern (explicit replacement):**
  - **Lucide** (`stroke-width: 1.5–2px`) or **Hugeicons** (`stroke-width: 2px`), always in a clean geometric style, consistent stroke and color from the LAB1095 palette (`#282758`, `#2D4B9B`, `#14ABDD` or `#FFFFFF`).
  - Choose **a single** library per product/material — never mix styles (filled + outline + duotone).
- **Icons never replace branding:** do not replace the official PNG symbol with generic library lock icons.
- **List markers:** solid dots (`•`) or circled numerals in the official palette.
- **Emojis:** **strictly prohibited** as conceptual icons in slides, documents, proposals, reports, diagrams and web/app interfaces. Allowed only in moderation as caption markers on social media (`🔒`, `🚀`, `👇`, `✨`).
