# Components, Data Visualization and Motion · LAB1095


Asset and token paths in this reference are relative to the plugin root.
Framework-agnostic specifications (applicable to HTML/CSS, React, Vue, Svelte, PowerPoint, Figma, PDF/WeasyPrint, Flutter, etc.). This guide explicitly distinguishes **canonical brand components** from **recommended extensions for enterprise products**.

---

## 1. Canonical Brand Components

### 1.1 `BrandMark` (Logo / Symbol)
- **Render required:** always official PNG image (`assets/brand/logo-*.png` or `symbol-*.png`), preserving `aspect-ratio` (`height` defined, `width: auto`). Never redraw in SVG.
- **Variants:** `kind: logo | symbol` × `tone: color | white` (or `*-bg` in uncertain backgrounds).
- **Minimum:** `logo` ≥ `96 px` width · `symbol` ≥ `24 px` width/height · clear space `0.5 ×` padlock height.

### 1.2 `SparkMark` (4-Pointed Star)
- Single vector element of the brand (`assets/brand/spark-mark.svg`, `viewBox="0 0 32 32"`).
- Allowed colors: `#14ABDD` (standard), `#2D4B9B` (light), `#FFFFFF` (dark).
- Optionally apply `--shadow-glow` in hero highlights (never in repeated lists).

### 1.3 `LockSlider` (CTA Signature Bar / Carousel)
- Stadium capsule (`radius: 999px`), proportional height (`64–110 px` on social `4:5`; `48–60 px` on web).
- Border `1 px solid rgba(255,255,255,0.22)` (dark) or `rgba(40,39,88,0.16)` (light).
- Left lane (~38% of width) with `--grad-lock` (`#14ABDD → #2D4B9B → #44378D → transparent`).
- White padlock positioned on the left side (in production web/app, use official `symbol-white.png`); optional label at `Avenir Regular` at center left; thin arrow (`variant: cta`) or `SparkMark` (`variant: spark`) anchored to the right.

### 1.4 `Button`
| Variant | Background | Text | Border | Casing |
|---|---|---|---|---|
| `primary` | `linear-gradient(90deg, #14ABDD, #2D4B9B)` | `#FFFFFF` | none | ALL CAPS (700, `0.04em`) |
| `secondary` | `#282758` | `#FFFFFF` | none | ALL CAPS (700, `0.04em`) |
| `outline` | transparent | `#282758` | `2 px solid #282758` | ALL CAPS (700, `0.04em`) |
| `ghost` | transparent | `#2D4B9B` | none | sentence case (600, `0`) |
| `danger` *(extension)* | `#C0492F` | `#FFFFFF` | none | ALL CAPS (700, `0.04em`) |

- **Sizes:** `sm` (`12 px`, `8×16 px`), `md` (`14 px`, `12×22 px`), `lg` (`16 px`, `15×30 px`) — in interactive interfaces, ensure a minimum touch height of `44 px`.
- **Radius:** `--radius-pill` (`999 px`).
- **States:** hover `filter: brightness(1.08)` (`180ms --ease-out`, without changing color); activate `scale(0.98)`; disabled `opacity: 0.45`; focus `--focus-ring`.

### 1.5 `Card`
| Tone | Background | Text | Shadow/Border |
|---|---|---|---|
| `light` (default) | `#FFFFFF` | `#282758` | `--shadow-card` (or `1 px solid #E8E8EE` in print/PDF) |
| `paper` | `#FAFAFC` | `#282758` | `--shadow-card` |
| `dark` | `#282758` | `#FFFFFF` | `--shadow-pop` + `1 px solid rgba(255,255,255,0.18)` |

- **Radius:** `22 px` (`--radius-lg`) on social/web; `14 px` (`--radius-md`) in slides and PDFs.
- **Padding:** `28 × 32 px` (web/social) or `16 × 18 px` (compact slides).
- **Variant `accent`:** left sidebar of `6 px solid #14ABDD` (ideal for quotes, cases and executive callouts).
- **Rules:** never stack cards inside cards; `2 px` colored borders only when carrying semantics (success `#1E8E6A`, attention `#C28A1B`, error `#C0492F`, highlight `#2D4B9B`).

### 1.6 `Tag` / `Badge`
- Radius `999 px`, padding `8 × 18 px` (or `4 × 10 px` compact), `13 px` (or `10–11 px` compact), weight `700`, ALL CAPS, tracking `0.1em`.
- Shades: `light` (`#EAF0FB` + border `#94ACDD` + text `#2D4B9B`), `solid` (`#2D4B9B` + text `#FFFFFF`), `dark` (`rgba(255,255,255,0.10)` + border `rgba(255,255,255,0.18)` + text `#FFFFFF`).

### 1.7 `TitlePill`
- Background `#2D4B9B`, text `#FFFFFF`, `22 px`, weight `700`, padding `10 × 22 px` (or `12 × 26 px`), radius `8 px`, underlined text (`2 px`, offset `4 px`).

---

## 2. Recommended Extensions for Web Products, Dashboards and Documents

The components below are not included in the original social/slides kit; represent the consistent extension of LAB1095 tokens for enterprise products:

| Component | Specification consistent with tokens LAB1095 |
|---|---|
| **Input / Select / Textarea** | Minimum height `44 px`, radius `8 px` (`--radius-sm`), background `#FFFFFF`, border `1 px solid #D4D4DC`, text `#282758`, placeholder `#8A8A95`, focus `--focus-ring` (`#14ABDD`), error with border `#C0492F` + linked textual message. |
| **Table (Executive/data tables)** | Header in `eyebrow` ALL CAPS (`#5F6074` or `#282758` over `#F2F2F5`), lines of `44–48 px` separated by `1 px solid #E8E8EE`, without strong zebra; numbers in `tabular-nums` aligned to the right; horizontal scroll confined to the container (never on the page). |
| **Alert / Callout** | Radius `14 px` (`--radius-md`), left sidebar of `4 px` in functional color (`#14ABDD` info, `#1E8E6A` success, `#C28A1B` attention, `#C0492F` error) + corresponding soft tonal background (`5%–10%`). |
| **Dialog / Modal** | Radius `22 px` (`--radius-lg`), `--shadow-pop`, background `#FFFFFF`, header in `Avenir Bold` UPPER CASE; in destructive confirmations, initial focus on the `CANCEL` button and explicit verb in the destructive action. |
| **CodeBlock / ArtifactWindow** | Radius `14 px`, `JetBrains Mono` (`11–13 px`, without ligatures that hide characters), top bar with file name/source + status tag; semantic highlights with `#1E8E6A` (correct), `#C0492F` (error), `#2D4B9B` (mark) and `#8A8A95` (comment). |
| **Synthesis Sentence (`.sintese`)** | Page/slide closure: left vertical bar `4 px` in `#14ABDD`, text in `#282758` (light) or `#FFFFFF` (dark), 1 conclusive line. |
| **Navigation / Header (Web)** | Maximum container `1200 px`, surface `#FFFFFF` with bottom border `#E8E8EE` (or `#0B0B22` / `#282758` in dark institutional header), `BrandMark` on the left respecting clear space. |

---

## 3. Data Visualization and Graphs (Data-Viz)

Every chart (bars, lines, donut, funnel, before/after comparisons, KPIs) must comply with the LAB1095 palette:

### 3.1 Categorical order of series (max. 5 series)
1. **Main/Featured Series:** `#2D4B9B` (light background) or `#14ABDD` (dark background)
2. **Secondary series/contrast:** `#14ABDD` (light background) or `#7BD4ED` (dark background)
3. **Tertiary series:** `#44378D`
4. **Quaternary series:** `#282758` (light) or `#94ACDD` (dark)
5. **Support/Baseline Series:** `#8A8A95` or `#D4D4DC`
- **Explicit semantics (before vs. after/goal/error):** use `#1E8E6A` (win/success), `#C28A1B` (alert), `#C0492F` (error/loss), `#8A8A95` (neutral baseline).
- **Magenta (`#8D388D`):** only if necessary as a specific contrast for a high-contrast series/secondary highlight; never as the dominant color of the graph.

### 3.2 Visual data best practices
- **Direct labels** on bar/point values instead of just relying on heavy axes or distant labels.
- **Minimal grid:** fine grid lines (`1 px`, `#E8E8EE` in light or `rgba(255,255,255,0.12)` in dark); remove redundant box edges.
- **Tabular typography:** `font-variant-numeric: tabular-nums` in all values; Brazilian formatting standard (`1.668`, `99,77`, `62,0%`, `US$ 0,05`).
- **Always cite source and date** below the graph (`12 px`, `#8A8A95`).

---

## 4. Motion Language (UI and Explanatory Diagrams)

### 4.1 Principles
1. **Movement explains, does not decorate:** animate only what communicates state, transition, flow or cause-effect.
2. **No excessive bounce in UI:** use `--ease-out` (`cubic-bezier(0.22, 0.61, 0.36, 1)`).
3. **Finish at rest:** explanatory diagrams run 1 time and stop in a readable final state (critical for PDF export and reading).

### 4.2 Time tokens
- **Interface (Web/App):** hover `180ms` · state change `260ms` · block entrance `480ms` (fade + `translateY(8–12px)`, no scale pop) · subtle sparkle pulse in hero `3s ease-in-out` (`scale 0.92 → 1.08`).
- **Animated explanatory diagrams (Slides/Web):** `instant 150ms` · `quick 300ms` · `base 500–600ms` · `move 1100ms` · `journey 2400ms` · total duration of the scene `6–9 s` in hard cut between slides (without crossfade between slides).

### 4.3 Performance and accessibility
- Animate only `transform`, `opacity` and `stroke-dashoffset`. **Do not** animate `box-shadow` or SVG filters (`blur`, `feDropShadow`) on a large scale.
- In static export (PDF/print/thumbnails) and under `prefers-reduced-motion: reduce`, directly render the **complete final state**.
