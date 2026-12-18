# Playbooks by Channel and Corporate Material · LAB1095


Asset and token paths in this reference are relative to the plugin root.
How to apply LAB1095's visual identity to any corporate delivery — maintaining brand unity without forcing the layout of one channel on another.

---

## 1. Presentations and Slides (PowerPoint, Google Slides, Keynote, Slidev, HTML)

- **Format:** `16:9` (`1920 × 1080 px` or proportional canvas like `980 × 552 px`).
- **Margins:** `~80 px` in `1920×1080` (`~44–48 px` in `980×552`).
- **Surfaces:**
  - **Cover:** dark background `#0B0B22` or `#282758`, upper banner `--grad-brand` (`5 px`), `logo-white.png`, title in ALL CAPS with 1 word in `#14ABDD`, lowercase subtitle, optionally cold blue photo with lower scrim.
  - **Section/module divider:** dark background `#0B0B22`, giant numeral (`01`, `02`, `03`) in `#14ABDD` on the left, title in ALL CAPS and subtitle on the right.
  - **Content slides (default):** `#FFFFFF` solid light background, fixed header (`LAB1095 · <MATERIAL TITLE>` left + right section/step + `#E8E8EE` rule), fixed footer (`symbol-color.png` + `lab1095.com.br` + `NN / TOTAL`).
  - **Closing:** dark background `#0B0B22` or `#282758`, `logo-white.png`, closing phrase + movement `#RRIA` + contacts / `lab1095.com.br`.
- **Density:** one central idea per slide; maximum of 6 lines of plain text or 3–4 cards per slide. Details go to presenter's notes.
- **Transition:** hard cut (no fade, rotation or zoom between slides).

---

## 2. Corporate Documents, Commercial Proposals, Reports and PDFs

*(Word, Google Docs, HTML→PDF/WeasyPrint, Typst, LaTeX, InDesign)*

**Every PDF follows `pdf-report.md`:** exact measurements and a ready HTML template that renders the standard LAB1095 report. The rules below also apply to Word and Google Docs.

- **Format:** `A4` (`210 × 297 mm`, `20 mm` side margins, `22 mm` top/footer) or `Letter`.
- **Executive cover:**
  - Range `--grad-brand` from `5–6 pt` at the top of the page.
  - **Dark** version (background `#0B0B22` / `#282758` + `logo-white.png` — ideal for digital PDF) or **economical version for printing** (background `#FFFFFF` + stripe `--grad-brand` + `logo-color.png` + navy structural block `#282758`).
  - Title in `Avenir Bold` `28–36 pt` ALL CAPS (1 word in `#14ABDD` in dark or `#2D4B9B` in light), subtitle in `Avenir Thin/Regular`, metadata in discreet table (client, date, version, responsible).
- **Internal pages:**
  - Background `#FFFFFF`, body `10–11 pt` (`lh 1.45`) in `#333333` / `#4B4B57`, H1 titles `18–20 pt` `#282758` CAPITAL, H2 `13–15 pt` `#2D4B9B` ALL CAPS.
  - **Running header:** `LAB1095 · <DOCUMENT TITLE>` (`8 pt` ALL CAPS `#8A8A95`) + rule `0.5 pt` `#E8E8EE`.
  - **Running footer:** `symbol-color.png` (`8–10 mm` height) + `lab1095.com.br` + `Page X of Y`.
  - **Highlights / Executive Summaries:** box `#FAFAFC` with left sidebar `4 pt` in `#14ABDD` (avoid heavy shadows in printed PDF; use border `0.75 pt #E8E8EE`).
  - **Tables:** header `#282758` with text `#FFFFFF` (or `#EAF0FB` with text `#282758` for light printing), dividing lines `0.5 pt #E8E8EE`, right-aligned numbers.
  - **Page breaks:** never leave an orphan title at the end of the page (`break-after: avoid`) nor break callouts/cards in the middle (`break-inside: avoid`).

---

## 3. One-Pagers, Syllabuses, Certificates and Training Materials

- **One-Pagers / Syllabuses (1–2 A4 pages):**
  - Header in dark stripe `#282758` with upper stripe `--grad-brand` (`4–5 pt`), `logo-white.png`, program name in ALL CAPS and line stamp (`AI BELTS®` / `CONSULTING` / `DEVELOPMENT`).
  - Body in 2-column grid: executive vision + numbered modules/deliverables (`01`..`06`) + expected results in highlighted KPIs (`#2D4B9B`).
  - Footer with direct CTA and commercial contact.
- **Certificates (A4 landscape):**
  - Clean frame with top band `--grad-brand`, bottom `#FFFFFF` (or cover `#0B0B22` for digital badge), `logo-color.png` (or `logo-white.png`), participant name in `Avenir Bold` `#282758`, program banner (`WHITE BELT`, `YELLOW BELT` etc.) in `Tag`, date, workload and signatures.

---

## 4. Web, Landing Pages and Applications / Corporate Dashboards

- **Container and Grid (product extension):** maximum width `1200 px`, gutters `16 px` (mobile) → `24 px` (`≥ 640 px`) → `32 px` (`≥ 1024 px`).
- **Landing Pages:**
  - Dark Hero (`#0B0B22` / `#282758`) with top banner `--grad-brand`, `logo-white.png`, ALL CAPS headline with 1 word in `#14ABDD`, primary CTA in `--grad-cta` (`pill`), optionally cold blue photo with scrim.
  - Sections alternate between `#FFFFFF` and `#FAFAFC`, closing with a dark conversion block + footer `#0B0B22` with `logo-white.png` and `#RRIA`.
- **Apps and Dashboards:**
  - Light pattern (`#FFFFFF` + `#FAFAFC` + `--shadow-card` cards) or controlled dark mode (`#0B0B22` + `#141433` + `rgba(255,255,255,0.18)` borders).
  - Use semantic tokens exclusively (`tokens/tokens.css` or `tokens/tailwind-v4.css`) — **zero loose hex colors** in component code.
  - Form controls with minimum height `44 px`, visible cyan focus, and keyboard accessibility.

---

## 5. Social Networks and Carousels (Instagram, LinkedIn)

- **Formats:**
  - Carousel / Vertical Feed (Instagram & LinkedIn): **`1080 × 1350 px` (4:5)** — main default.
  - Square: `1080 × 1080 px` (1:1).
  - Link / LinkedIn Banner: `1200 × 628 px` or profile cover `1584 × 396 px`.
- **Mandatory post/carousel anatomy LAB1095:**
  - **Surface:** dark world (`#0B0B22` / `#282758`) or cool blue cinematic photography with black/navy scrim in the bottom 40–60%.
  - **Top right:** `logo-white.png` (respecting clear space).
  - **Headline:** `Avenir Bold/Heavy` large (`64–84 px`), ALL CAPS, **exactly 1 word in `#14ABDD`**.
  - **Base (required on social cards):** **Lock-Slider** anchored in the bottom margin (with `SparkMark` on the carousel cover and arrow `→` on the internal slides / final CTA) + discrete progress indicators.
  - **Caption:** direct tone `observation → contradiction → invitation`; emojis as point markers only (`🔒 🚀 👇 ✨`).

---

## 6. Email Marketing and Corporate Communication

- **Maximum width:** `600 px`, centered, outer background `#F2F2F5`, email body `#FFFFFF`.
- **Header:** top band `--grad-brand` (`4 px`, solid fallback `#2D4B9B` on old clients) + bar `#282758` with `logo-white.png` (or `#FFFFFF` with `logo-color.png`, width `120–140 px`).
- **Email-safe typography:** `font-family: "Avenir Next", "DM Sans", "Helvetica Neue", Arial, sans-serif;` (do not depend on `@font-face` in Outlook desktop).
- **CTA button:** capsule `#2D4B9B` (or gradient with solid fallback `#2D4B9B`), text `#FFFFFF` `14 px` Bold CAPITAL, padding `14 × 28 px`, `border-radius: 999px`.
- **Corporate Email Signature:** `symbol-color.png` (`36–44 px`), name at `#282758` Bold, title at `#4B4B57`, `lab1095.com.br` at `#2D4B9B`, tagline *Unlocking the Power of AI* at `#8A8A95`.

---

## 7. Diagrams, Architectures and Infographics

- **Background:** `#FFFFFF` (documents/slides) or `#0B0B22` (dark pieces).
- **Boxes/Nodes:** radius `12–14 px`, edge `1.5 px` (`#D4D4DC` neutral, `#2D4B9B` solution component, `#14ABDD` highlight/active flow, `#1E8E6A` validation/success, `#C0492F` risk/failure).
- **Connectors:** clean orthogonal or curved arrows (`1.5–2 px`, `#8A8A95` or `#2D4B9B`); never squiggly lines or 3D arrows.
- **Typography in the diagrams:** same family (`Avenir Next LT Pro` / `DM Sans`), short and conclusive labels, zero emojis.
