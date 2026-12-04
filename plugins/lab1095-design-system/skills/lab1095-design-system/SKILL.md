---
name: lab1095-design-system
description: MANDATORY before creating, editing or reviewing any LAB1095 corporate visual material — presentations and slides, commercial proposals, reports and PDFs, one-pagers, certificates, landing pages, web applications/dashboards, social media posts and carousels, emails, diagrams or graphics. Contains complete visual identity, universal tokens (W3C JSON, CSS, Tailwind v4), official assets (PNG logos, symbol, SparkMark SVG, fonts), tone of voice, components, dataviz, motion and audit script. Without this skill, LAB1095's visual pieces fall outside the official palette, typography, logo rules and tone of voice.
license: Proprietary - LAB1095
metadata:
  brand: LAB1095
  version: "2.0.0"
  spec: agentskills-v1
  portability: vendor-agnostic
---

# LAB1095 Complete Design System (Multi-Channel, No Vendor Lock-in)

Portable skill in the open standard **Agent Skills**, independent of tool, editor or framework. Brings together the single source of truth of **LAB1095**'s visual and verbal identity (*"Unlocking the Power of AI"* · Movement **#RRIA** — *Real Results with Artificial Intelligence*) for any corporate material.

---

Write all customer-facing marketing copy in Brazilian Portuguese.

## 1. Execution Flow (Always Follow in This Order)

1. **Identify the channel and objective** (if the user did not provide information, ask before producing):
   - What material? *(presentation/slide, proposal/report/PDF, one-pager/syllabus, certificate, landing page, web app/dashboard, social post/carousel, email, diagram/graphic)*
   - What is the central message, audience and delivery format? *(HTML, PDF, PPTX, React/Vue/CSS, Figma/tokens, Markdown etc.)*
   - Light, dark or mixed surface? Is there co-branding with the client?
2. **Read the relevant references** within this skill (using paths relative to the skill root):
   - Always read: `references/foundations.md` and `references/brand-identity.md`
   - For texts, titles and CTAs: `references/voice-and-copy.md`
   - For UI, graphics or animations: `references/components-and-motion.md`
   - For specific delivery layout: `references/surfaces-and-channels.md`
3. **Load the skill's official tokens and assets:**
   - **Web / HTML / Slidev / PDF via HTML:** import `tokens/fonts.css`, `tokens/tokens.css` and `tokens/base.css` (or `tokens/tailwind-v4.css` in Tailwind v4).
   - **Other ecosystems (PPTX, Figma, Python/ReportLab, Typst, Mobile, Style Dictionary):** consume `tokens/lab1095.tokens.json` (W3C DTCG open standard).
   - **Logos and fonts:** copy from `assets/brand/` and `assets/fonts/` to the output project; **never** use absolute machine paths or redraw the logo in SVG.
4. **Audit the result before delivering:**
   - Run the checklist in Section 5 and, for textual/code/HTML/SVG files, run:
     ```bash
     node scripts/audit-brand.mjs <path-to-material>
     ```

---
## 2. Quick Summary of Non-Negotiable Rules

### Palette (only 5 canonical colors + ramps + 3 desaturated functionals)
| Role | Token | HEX | Mandatory use |
|---|---|---|---|
| **Cyan** | `--lab-cyan` | `#14ABDD` | 1 prominent word on dark background · sparkle · lock-slider start · sidebar |
| **Navy** | `--lab-navy` | `#282758` | Titles and main text on light background · institutional dark surfaces |
| **Royal Blue** | `--lab-blue` | `#2D4B9B` | 1 prominent word on a light background · primary fill · `TitlePill` · bars |
| **Purple** | `--lab-purple` | `#44378D` | Intermediate point of gradients · secondary series in graphs |
| **Magenta** | `--lab-magenta` | `#8D388D` | End of `--grad-brand` · very restricted use; **never in titles** |
| **Dark Base** | `--lab-navy-900` | `#0B0B22` | Deep dark background (covers, dividers, social posts, dark mode) |
| **Light Base** | `--lab-white` / `--lab-paper` | `#FFFFFF` / `#FAFAFC` | Standard light background (content slides, documents, proposals, dashboards) |
| **Functional** | `--fn-success` / `warning` / `danger` | `#1E8E6A` / `#C28A1B` / `#C0492F` | Desaturated states (dark: `#2BB689` / `#E5A93C` / `#E86A50`). Never use red for success. |

### Typography and Casing
- **Display and body:** Avenir Next LT Pro is the licensed brand font when installed locally and is not distributed here. Use the shipped DM Sans or approved Inter fallback.
- **Logo:** **DM Sans** (`LAB` Regular 400 · `1095` Medium 500) — **lockup exclusive**.
- **Notes:** **Architects Daughter** — **ALWAYS UPPER CASE**, in minimum doses.
- **Technical code (extension):** **JetBrains Mono** — code/CLI/JSON only.
- **Fixed convention per element:** Titles **UPPERCASE** (Bold/Heavy) · Subtitles **lowercase** (Thin/Regular) · Body **sentence case** (Regular + Bold for emphasis) · Annotations **UPPERCASE** · Eyebrows/Tags/Buttons **UPPERCASE** (except `ghost`).

### Emphasis (the brand’s strictest rule)
- **Bold** is the primary highlighting tool.
- **Color in the title is rationed to MAXIMUM ONE word per headline** (`#2D4B9B` in light, `#14ABDD` in dark). Never use `#14ABDD` for small text on a white background (contrast < 4.5:1; use `#2D4B9B` or `#0A6685`).

### Brand and Assets
- **NEVER redraw the lock or logo in SVG.** Always use the 6 official PNGs in `assets/brand/`:
  - `logo-color.png` (light background) · `logo-white.png` (dark background)
  - `logo-color-bg.png` / `logo-white-bg.png` (photographic or uncertain backgrounds)
  - `symbol-color.png` / `symbol-white.png` (small sizes, footers, headers, app icon)
- Only the **4-pointed sparkle** can be SVG (`assets/brand/spark-mark.svg`).
- Clear space: `0.5 ×` padlock height · Minimum lockup width: `96 px` (`25 mm`) · Minimum symbol size: `24 px` (`8 mm`).

### Tone of Voice
- **Brazilian Portuguese**, direct, pragmatic, business-oriented — no "Silicon Valley" hype.
- Speak like **"we"** to **"you" / "your company"**. **Never use "I".**
- Headline pattern: **observation → contradiction → invitation**. Active imperative verbs (*Unlock, Stop, Start, Understand, Know, Speed ​​up*). Hard numbers as proof.
- **No dash (`—`)** in slides and visual pieces (use commas, colons or two sentences).

---

## 3. Skill File Map

```text
lab1095-design-system/
├── SKILL.md                             ← This entry guide
├── README.md                            ← Multi-agent installation guide (zero lock-in)
├── assets/
│   ├── brand/                           ← 6 official PNGs (logo/symbol) + spark-mark.svg
│   └── fonts/                           ← DM Sans, Architects Daughter (OFL)
├── tokens/
│   ├── lab1095.tokens.json              ← Design Tokens W3C DTCG (universal: Figma, PPTX, Python, Mobile, Web)
│   ├── tokens.css                       ← CSS Custom Properties (light + dark)
│   ├── fonts.css                        ← @font-face declarations
│   ├── base.css                         ← Semantic classes and pure CSS primitives
│   └── tailwind-v4.css                  ← Optional @theme preset for Tailwind CSS v4
├── references/
│   ├── brand-identity.md                ← Company, assets, clear space, co-branding, Lock-Slider, photos, icons
│   ├── foundations.md                   ← Palette (HEX/RGB/HSL/OKLCH/CMYK), typography, scale, shadows, WCAG
│   ├── voice-and-copy.md                ← Voice, headlines, vocabulary, microcopy and examples
│   ├── components-and-motion.md         ← Canonical components, product extensions, data visualization and motion
│   └── surfaces-and-channels.md         ← Playbooks: slides, PDFs/proposals, one-pagers, web, social, email, diagrams
└── scripts/
    └── audit-brand.mjs                  ← Zero-dependency CLI auditor (colors, fonts, emojis, em dashes)
```

---

## 4. What NEVER to Do

- **Never** invent colors outside the brand's 5 hexes, their tonal ramps and the 3 desaturated functional states.
- **Never** color more than **one** word per title, nor use magenta (`#8D388D`) in titles.
- **Never** apply a gradient covering the entire background of a slide, document page or app screen (branded gradient is only in the thin range of `4–6 px`, in `LockSlider`, in the `primary` button or controlled depth on a dark cover).
- **Never** redraw the padlock or LAB1095 logo in SVG/vector or change its colors/proportions.
- **Never** use emojis as icons in slides, documents, proposals, reports, diagrams or UI (in social captions, only `🔒 🚀 👇 ✨` sparingly).
- **Never** mix serif fonts, hand-drawn illustrations, repetitive textures, *grain*, glassmorphism, or cliche AI purple washes.
- **Never** omit the **Lock-Slider** anchored on the base of social media cards/carousels.
- **Never** write in the first person singular (*"I"*).

---

## 5. Delivery Checklist (Before Finalizing Any Piece)

- [ ] **Palette:** official LAB1095 tokens only (0 arbitrary hex colors; 0 generic framework colors).
- [ ] **Highlight:** bold as main emphasis; maximum **1 colored word per title** (`#2D4B9B` in light, `#14ABDD` in dark).
- [ ] **Brand:** Official PNG suitable for background (`color` / `white` / `-bg`), clear space `0.5×`, minimal `96 px` / `24 px`, zero redrawn padlock SVG.
- [ ] **Typography:** Avenir Next LT Pro (or free fallback DM Sans / Inter when the licensed font is unavailable), correct case convention per element, zero serifs.
- [ ] **Channel:** follows the corresponding playbook in `references/surfaces-and-channels.md` (e.g.: Lock-Slider in social; margins/page breaks in PDF; `44 px` targets and focus in web; header/footer in slides).
- [ ] **Voice:** PT-BR direct, `"we"` → `"you"`, never `"I"`, zero emojis outside of social captions, sources cited in the data.
- [ ] **Contrast and accessibility:** WCAG AA (`≥ 4.5:1` normal text), `prefers-reduced-motion` respected on animated screens.
- [ ] **Automatic audit (when applicable):** `node scripts/audit-brand.mjs <target>` returns `PASS`.
