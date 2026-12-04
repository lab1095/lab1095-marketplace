# Visual Foundations · LAB1095

Color palette, typography, scale, spacing, elevation, borders, transparency and accessibility.

---

## 1. Color System

### 1.1 The five canonical hexes of the brand

The entire identity is born exactly from these five colors. **Never mix with secondary palettes or generic framework colors.** Use only derived tonal ramps and the three desaturated functional states below.

| Token | HEX | RGB | HSL | OKLCH (approx.) | CMYK (print ref.) | Main role |
|---|---|---|---|---|---|---|
| `--lab-cyan` | `#14ABDD` | `20, 171, 221` | `197° 82% 47%` | `68.5% 0.15 220` | `82 / 14 / 0 / 0` | Highlight on dark background · sparkle · lock-slider start · callout sidebar |
| `--lab-navy` | `#282758` | `40, 39, 88` | `243° 39% 25%` | `28.3% 0.07 280` | `95 / 92 / 25 / 35` | Main text/titles on light background · institutional dark surface |
| `--lab-blue` | `#2D4B9B` | `45, 75, 155` | `223° 55% 39%` | `41.5% 0.14 265` | `92 / 72 / 0 / 5` | Primary fill · highlighted on light background · title pills · bars |
| `--lab-purple` | `#44378D` | `68, 55, 141` | `252° 44% 38%` | `39.2% 0.15 282` | `85 / 88 / 0 / 5` | Intermediate point of gradients · secondary series in graphs |
| `--lab-magenta` | `#8D388D` | `141, 56, 141` | `300° 43% 39%` | `47.8% 0.16 328` | `45 / 88 / 0 / 5` | Final end of the brand gradient · **very restricted use; never in titles** |

> Printing note: CMYK values ​​are reference equivalences for conversion from sRGB; validate color proof with the printer in offset runs.

### 1.2 Derived tonal ramps and neutrals

| Group | Tokens and values ​​|
|---|---|
| **Cyan ramp** | `50: #E5F6FB` · `100: #B7E7F4` · `200: #7BD4ED` · `400: #14ABDD` · `600: #0E89B2` · `700: #0A6685` |
| **Blue ramp** | `50: #EAF0FB` · `200: #94ACDD` · `400: #2D4B9B` · `700: #1E3469` |
| **Navy ramp** | `700: #1A1A40` · `800: #141433` · `900: #0B0B22` (default deep dark background) |
| **Neutral** | `black: #0A0A0A` · `ink: #15151F` · `charcoal: #333333` · `gray-700: #4B4B57` · `gray-500: #8A8A95` · `gray-300: #D4D4DC` · `gray-200: #E8E8EE` · `gray-100: #F2F2F5` · `paper: #FAFAFC` · `white: #FFFFFF` |

### 1.3 Functional colors (desaturated)

Deliberately desaturated so as not to clash with the brand's palette (never use green/yellow/neon red from generic templates):

| Status | Light background | Dark background | Usage |
|---|---|---|---|
| **Success** | `#1E8E6A` | `#2BB689` | Approved, completed, validated gain, goal achieved |
| **Attention** | `#C28A1B` | `#E5A93C` | Moderated alerts, diagnostics, pending issues |
| **Error / Risk** | `#C0492F` | `#E86A50` | Failures, destructive actions, critical risks (**never use for success**) |

### 1.4 Two worlds: Clear vs. Dark (mapped by role)
- **Light World (`#FFFFFF` / `#FAFAFC`):** standard for institutional presentations, reports, commercial proposals, documents, analytical dashboards and long-read material. Titles `#282758`, body `#4B4B57`, title highlight `#2D4B9B`, signals/bars `#14ABDD`.
- **Dark World (`#0B0B22` / `#282758`):** pattern for covers, section dividers, social media posts, hero banners and high-impact screens. Titles `#FFFFFF`, body `rgba(255,255,255,0.82)`, title highlight `#14ABDD`.

### 1.5 Golden rule of highlighting (the brand's strictest rule)

> *"Use **bold** always and color variation sparingly."*

- **Bold** is the primary emphasis tool in paragraphs, lists and tables.
- **Color in the title is rationed to AT MOST ONE word per headline** (or an indivisible compound term):
  - On a light background: `#2D4B9B` (royal blue) — or `#14ABDD` occasionally in editorial highlights.
  - On dark background: `#14ABDD` (cyan).
- **Prohibited:** coloring two or more different words in the same title, using magenta in the title, using gradients covering the entire background of a slide/page, using pastel washes or rainbow text gradients.

### 1.6 Official gradients (listed uses only)

| Token | Formula | Permitted use |
|---|---|---|
| `--grad-brand` | `90deg: #14ABDD 0%, #2D4B9B 33%, #44378D 66%, #8D388D 100%` | Thin branded stripe (`4–6 px`) on top of covers and headers |
| `--grad-lock` | `90deg: #14ABDD 0%, #2D4B9B 45%, #44378D 80%, rgba(68,55,141,0) 100%` | Left inner padding (~38%) of Lock-Slider |
| `--grad-cta` | `90deg: #14ABDD 0%, #2D4B9B 100%` | Primary CTA Button (`pill`) |
| `--grad-cover` | `180deg: #0B0B22 0%, #282758 60%, #2D4B9B 100%` | Depth on dark/hero covers when applicable |
| `--grad-spark` | `radial: #7BD4ED 0%, #14ABDD 35%, #2D4B9B 70%, transparent 100%` | Glow exclusively behind the sparkle |

---

## 2. Typographic System

### 2.1 Official families and licensing

| Role | Official family | Used weights | Usage rule | Free fallback approved |
|---|---|---|---|---|
| **Display & Body** | **Avenir Next LT Pro** | Thin (200), Regular (400), Demi (600), Bold (700), Heavy (800) | All communication: titles, subtitles, body, tables, UI | **DM Sans** (already included) or **Inter** |
| **Logo** | **DM Sans** | Regular (400) for `LAB`, Medium (500) for `1095` | **Exclusively** in logo lockup (or as a free web fallback) | Avenir Next LT Pro, Arial |
| **Notes** | **Architects Daughter** | Regular (400) | Handwritten margin/commentary notes in small doses | Bradley Hand, cursive |
| **Code (technical extension)** | **JetBrains Mono** | Regular (400), Medium (500) | Only code, CLI, JSON and terminal windows in technical materials | Fira Code, monospace |
- **Font stack:** `"Avenir Next LT Pro", "Avenir Next", "DM Sans", "Inter", "Helvetica Neue", Arial, sans-serif`. Avenir is used only when installed and licensed locally; DM Sans is bundled with the full plugin and Inter is an approved fallback.
- **Font licensing:** Avenir Next LT Pro is licensed and is not distributed here. Use it when installed locally and licensed for the intended use. The shipped fallback is DM Sans; Inter is also approved.
- **Prohibited:** serif fonts (Times, Georgia, Playfair, etc.) and decorative fonts outside the list above.

### 2.2 Mandatory casing convention

Choose **exactly one** convention per element (never mix upper and lower case randomly):

| Element | Font and weight | Casing | Example |
|---|---|---|---|
| **Eyebrow / Label / Footer** | Avenir Bold (700), tracking `0.12em` | **UPPERCASE** | `STEP 01 · CONTEXT` |
| **Titles (H1 / H2)** | Avenir Bold (700) or Heavy (800) | **UPPERCASE** (always prioritize) | `BUT DOES NOT DO IT THE SAME WAY` |
| **Subtitles** | Avenir Thin (200) or Light/Regular | **lowercase** (prioritize) | `how we accelerate your journey` |
| **Body, lists and tables** | Avenir Regular (400) + Bold/Heavy for emphasis | **sentence case** | `Each team delivers a real project.` |
| **Handwritten notes** | Architects Daughter (400) | **ALWAYS ALL CAPS** | `*NOT EXHAUSTIVE` |
| **Buttons / CTAs / Tags** | Avenir Bold (700) | **UPPERCASE** (except button `ghost`) | `EXPLORE THE PROGRAM` |

### 2.3 Typographic scaling by media

| Role | Slides 16:9 (`1920×1080`) | Slidev Slides (`980×552`) | Web / App (`rem`/`px`) | Documents / PDF A4 (`pt`) |
|---|---|---|---|---|
| **Hero / Cover** | `84 px` (800, lh `1.05`) | `46 px` (800) | `48–64 px` (`3–4rem`) | `28–36 pt` |
| **H1 / Page title** | `56 px` (700, lh `1.05`) | `23–26 px` (800) | `32–40 px` (`2–2.5rem`) | `18–22 pt` |
| **H2 / Section** | `40 px` (700, lh `1.15`) | `18–20 px` (700) | `24–28 px` (`1.5–1.75rem`) | `14–16 pt` |
| **Subtitle / H3** | `28 px` (200, lh `1.15`) | `13.5–15 px` (400) | `18–20 px` (`1.125–1.25rem`) | `11–12 pt` |
| **Standard body** | `17–20 px` (400, lh `1.4`) | `14 px` (400, lh `1.4`) | `16 px` (`1rem`, lh `1.5`) | `10–11 pt` (lh `1.45`) |
| **Support / Table** | `14 px` | `12 px` | `14 px` (`0.875rem`) | `9–9.5 pt` |
| **Eyebrow / Tag** | `13 px` (700, `0.12em`) | `9.5–10 px` (700–800) | `12–13 px` (700, `0.1em`) | `8–8.5 pt` (700) |
| **Caption / Footer** | `12 px` | `9–10 px` | `12 px` (`0.75rem`) | `8 pt` |

- In tables, KPIs and numerical comparisons, activate **`font-variant-numeric: tabular-nums`** for perfect vertical alignment.

---

## 3. Spacing, Radii, Edges and Elevation

### 3.1 Spacing scale (base 8pt)
`4px (--space-1)` · `8px (--space-2)` · `12px (--space-3)` · `16px (--space-4)` · `24px (--space-5)` · `32px (--space-6)` · `48px (--space-7)` · `64px (--space-8)` · `96px (--space-9)` · `128px (--space-10)`.

### 3.2 Corner radii
- `4px` (`xs`): micro badges, inline code.
- `8px` (`sm`): `TitlePill`, inputs, selects, compact secondary buttons.
- `14px` (`md`): slide cards, alerts, code/artifact windows.
- `22px` (`lg`): social media cards, web cards, modals/dialogs.
- `32px` (`xl`): featured hero containers.
- `999px` (`pill`): `LockSlider`, `Button`, `Tag`.

### 3.3 Borders and shadows
- **Light surfaces:** prefer soft elevation `--shadow-card` (`0 6px 18px rgba(15,15,50,0.08), 0 1px 3px rgba(15,15,50,0.06)`) or discreet edge `1 px solid #E8E8EE`. `2 px` colored border only when it carries semantic meaning (success, alert, error, focus).
- **Dark surfaces:** thin border `1 px solid rgba(255,255,255,0.18)` + `--shadow-pop` (`0 18px 44px rgba(15,15,50,0.18)`).
- **Cyan Glow (`--shadow-glow`):** `0 0 32px rgba(20,171,221,0.45)` — **exclusive** for sparkle and subtle highlighting in primary CTAs; never as a generic card shadow.

### 3.4 Transparency, blur and texture
- **Transparency only allowed in 2 places:** bottom scrim on photograph and end of Lock-Slider gradient. **No glassmorphism** in content panels.
- **Blur:** only over photography behind text if necessary.
- **Texture / grain:** prohibited. Surfaces are solid and clean.

---

## 4. Accessibility (Normative Extension to Digital)

Although the original manual does not certify a WCAG table, all digital material (web, app, accessible PDF, slides) must follow:
- **WCAG AA minimum contrast:** `≥ 4.5:1` for normal text and `≥ 3:1` for large text (`≥ 18pt` / `24px` or `14pt` bold) and graphics.
  - `#282758` over `#FFFFFF` ≈ `13.4:1` (AAA) `#2D4B9B` over `#FFFFFF` ≈ `8.2:1` (AAA) `#FFFFFF` over `#0B0B22` `19.6:1` (AAA) · `#14ABDD` over `#0B0B22` ≈ `7.6:1` (AAA).
  - **Attention:** `#14ABDD` over `#FFFFFF` has contrast ≈ `2.7:1` — **do not use `#14ABDD` in small text on a white background**! For readable text on white, use `#2D4B9B` (`8.2:1`) or `#0A6685` (`6.3:1`), reserving `#14ABDD` for lines, bars, large icons, and dark backgrounds.
- **Touch targets (web/app):** minimum `44 × 44 px` for buttons, interactive links and form controls.
- **Visible focus:** cyan ring (`0 0 0 3px rgba(20,171,221,0.35)` or `outline: 2px solid #14ABDD; outline-offset: 2px`) in keyboard navigation.
- **Semantics beyond color:** never communicate error/success just by color — combine with textual label or icon.
- **Reduced movement:** always respect `@media (prefers-reduced-motion: reduce)`.
