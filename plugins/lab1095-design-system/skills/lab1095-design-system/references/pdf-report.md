# Standard PDF Report (Mandatory for Every LAB1095 PDF)

Every LAB1095 PDF uses this layout: reports, evaluations, proposals, diagnostics, summaries and any other A4 document. Copy the template below, replace the example content, and keep the CSS as is. Do not invent a new layout, palette or font scale. Asset paths are relative to the plugin root.

The reference piece is the LAB1095 presentations review report of 18/12/2026. Its anatomy:

- **Cover (page 1):** dark `#0B0B22` page with a `6 pt` `--grad-brand` stripe on top, white logo, cyan-100 eyebrow, two-line ALL CAPS title (second line, one word, in cyan `#14ABDD`), lowercase subtitle, a thin blue rule, then a two-column metadata block (for example date and content, or client and version).
- **Overview (page 2):** blue eyebrow, navy ALL CAPS H1, one-line lead, a navy-header table with zebra rows, an H2 note and the data source.
- **Detail pages (one per item):** eyebrow `<GROUP 01> / <REVIEW>`, H1, letter-spaced subject line, score card (light box with a cyan left bar), then H2 sections with square bullets and `01 02 03` numbered steps.
- **Every inner page:** running header `LAB1095 · <DOCUMENT TITLE>` over a hairline, and a footer with the color symbol, `lab1095.com.br` and the page count ("page X of Y" in Portuguese, already set in the template). The cover has neither.

## 1. Build and Render

1. Make a work folder with the HTML file plus `brand/` and `fonts/` next to it:
   - `brand/logo-white.png` and `brand/symbol-color.png` from `assets/brand/`.
   - `fonts/DMSans-Regular.ttf`, `DMSans-Medium.ttf`, `DMSans-Bold.ttf` from `assets/fonts/`.
   - Without the plugin files (for example in Rakazo), download them from the public repo: `https://raw.githubusercontent.com/lab1095/lab1095-marketplace/main/plugins/lab1095-design-system/assets/<brand|fonts>/<file>`. Never redraw the logo.
2. Replace every `[bracketed placeholder]`, including the running header title in the CSS, with Brazilian Portuguese copy. Keep one item per detail page (each `<section>` starts a new page). Use the overview table when there are 3 or more items; drop the score card and table when the document has no scores.
3. Render with Chrome or Chromium 131 or newer (needed for the page header, footer and page numbers):
   ```bash
   chromium --headless --no-pdf-header-footer --user-data-dir="$(mktemp -d)" --print-to-pdf=out.pdf report.html
   ```
   Playwright or Puppeteer: `page.pdf({ preferCSSPageSize: true, printBackground: true })`.
4. Check it before delivering: `pdffonts out.pdf` lists only DM Sans; rasterize every page (`pdftoppm -r 72 -png out.pdf p`) and look at each one. No stray marks, no orphan titles, no card split across pages, page numbers correct.

No Chrome available? Build the same layout in ReportLab or Typst with the measurements in section 2. Register DM Sans; never fall back to Helvetica.

## 2. Measurements (A4, points)

| Element | Spec |
|---|---|
| Page | A4, side margins `56.7 pt` (20 mm), content width `481.9 pt` |
| Body | DM Sans Regular `10.8 pt`, line height `15.66 pt` (1.45), `#4B4B57` |
| Running header | Bold `8 pt`, tracking `0.65 pt`, `#4B4B57`, baseline `47 pt` from the top; hairline `0.5 pt #E8E8EE` at `58 pt` |
| Running footer | hairline `0.5 pt #E8E8EE` at `57 pt` from the bottom; `symbol-color.png` `24 pt` tall; `lab1095.com.br` and page count in Medium `8.5 pt` `#4B4B57` |
| Cover | `#0B0B22`; stripe `6 pt` `--grad-brand`; `logo-white.png` `139 pt` wide, `90 pt` from the top |
| Cover eyebrow | Bold `10 pt`, tracking `1.65 pt`, `#B7E7F4`, ALL CAPS |
| Cover title | Bold `35 pt`, line pitch `45 pt`, ALL CAPS, white; one word in `#14ABDD` on its own line |
| Cover subtitle | Regular `15 pt`, white, lowercase |
| Cover meta | rule `0.7 pt #2D4B9B`; labels Bold `8 pt`, tracking `1.4 pt`, `#B7E7F4`; values Medium `12 pt` white; second column at `260 pt` |
| Eyebrow | Bold `9 pt`, tracking `1.12 pt`, `#2D4B9B`, ALL CAPS |
| H1 | Bold `20 pt`, `#282758`, ALL CAPS (detail pages add `1.12 pt` tracking) |
| Subject line | Medium `12.5 pt`, tracking `1.12 pt`, `#4B4B57`, sentence case |
| H2 | Bold `13.5 pt`, `#2D4B9B`, ALL CAPS |
| Table | header `29 pt` tall, `#282758`, Bold `8 pt` white, tracking `0.45 pt`; rows `58 pt` min, `11 pt` padding, white and `#FAFAFC` zebra, `0.5 pt #E8E8EE` row rules; item code Bold `9 pt` blue over name Bold `10 pt` navy; text `9.6 pt`; numbers Bold `12 pt` navy, right aligned |
| Score card | `#FAFAFC` box `47 pt` tall, `4 pt` `#14ABDD` left bar; number Bold `23 pt` navy; label Bold `11 pt` navy over Medium `9 pt` level |
| Bullets | `4 × 4 pt` `#2D4B9B` squares, text indent `14 pt` |
| Numbered steps | `01 02 03` Bold `9 pt` `#2D4B9B`, text indent `24 pt` |
| Source note | Regular `8.5 pt`, `#4B4B57`, after the last block |

Copy rules from `voice-and-copy.md` still apply: Brazilian Portuguese, no dash (`—`), no emojis, bold as the main emphasis, and number formats like `8,5` and `18/12/2026`.

## 3. Template

```html
<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<title>[Document title] · LAB1095</title>
<style>
/* LAB1095 standard PDF report. A4, DM Sans, pt units. Keep this CSS as is. */
@font-face { font-family: "DM Sans"; font-weight: 400; src: url("fonts/DMSans-Regular.ttf"); }
@font-face { font-family: "DM Sans"; font-weight: 500; src: url("fonts/DMSans-Medium.ttf"); }
@font-face { font-family: "DM Sans"; font-weight: 700; src: url("fonts/DMSans-Bold.ttf"); }

:root {
  --navy-900: #0B0B22; --navy: #282758; --blue: #2D4B9B; --cyan: #14ABDD; --cyan-100: #B7E7F4;
  --purple: #44378D; --magenta: #8D388D; --text: #4B4B57; --rule: #E8E8EE; --paper: #FAFAFC;
  --grad-brand: linear-gradient(90deg, #14ABDD 0%, #2D4B9B 33%, #44378D 66%, #8D388D 100%);
}

@page {
  size: A4;
  margin: 86pt 56.7pt 78pt;
  @top-left {
    content: "LAB1095  ·  [DOCUMENT TITLE]"; /* replace with the document title in ALL CAPS */
    width: 100%; vertical-align: bottom; padding-bottom: 10pt; margin-bottom: 26pt;
    border-bottom: .5pt solid var(--rule); white-space: pre;
    font: 700 8pt "DM Sans", sans-serif; letter-spacing: .65pt; color: var(--text);
  }
  @bottom-left {
    content: "lab1095.com.br";
    width: 60%; vertical-align: top; margin-top: 21pt; padding: 13pt 0 0 31pt; border-top: .5pt solid var(--rule);
    background: url("brand/symbol-color.png") no-repeat 0 5.5pt / auto 24pt;
    font: 500 8.5pt "DM Sans", sans-serif; color: var(--text);
  }
  @bottom-right {
    content: "P\E1 gina " counter(page) " de " counter(pages);
    width: 40%; text-align: right; vertical-align: top; margin-top: 21pt; padding-top: 13pt;
    border-top: .5pt solid var(--rule);
    font: 500 8.5pt "DM Sans", sans-serif; color: var(--text);
  }
}
@page cover { margin: 0; @top-left { content: none; } @bottom-left { content: none; } @bottom-right { content: none; } }

* { box-sizing: border-box; margin: 0; padding: 0; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { font: 400 10.8pt/1.45 "DM Sans", sans-serif; color: var(--text); }
strong { font-weight: 700; color: var(--navy); }

/* Cover */
.cover { page: cover; break-after: page; position: relative; width: 210mm; height: 297mm;
  background: var(--navy-900); color: #fff; padding: 90pt 56.7pt 0; overflow: hidden; }
.cover::before { content: ""; position: absolute; inset: 0 0 auto; height: 6pt; background: var(--grad-brand); }
.cover .logo { width: 139pt; display: block; }
.cover .eyebrow { margin-top: 126pt; font: 700 10pt/1.5 "DM Sans"; letter-spacing: 1.65pt; color: var(--cyan-100); }
.cover h1 { margin-top: 20pt; font: 700 35pt/45pt "DM Sans"; text-transform: uppercase; color: #fff; }
.cover h1 span { color: var(--cyan); }  /* exactly one word, on its own line */
.cover .sub { margin-top: 14pt; font: 400 15pt/22pt "DM Sans"; }
.cover .meta { margin-top: 120pt; border-top: .7pt solid var(--blue); padding-top: 22pt;
  display: grid; grid-template-columns: 260pt 1fr; }
.cover .meta dt { font: 700 8pt/1.5 "DM Sans"; letter-spacing: 1.4pt; color: var(--cyan-100); }
.cover .meta dd { margin-top: 10pt; font: 500 12pt/1.2 "DM Sans"; }

/* Inner pages */
section { break-before: page; }
.cover + section { break-before: auto; }
.eyebrow { font: 700 9pt/1.5 "DM Sans"; letter-spacing: 1.12pt; color: var(--blue); text-transform: uppercase; }
h1 { margin-top: 16pt; font: 700 20pt/24pt "DM Sans"; color: var(--navy); text-transform: uppercase; break-after: avoid; }
h1.spaced { letter-spacing: 1.12pt; }
.lead { margin-top: 8pt; }
.subject { margin-top: 2pt; font: 500 12.5pt/17pt "DM Sans"; letter-spacing: 1.12pt; }
h2 { margin: 12pt 0 6pt; font: 700 13.5pt/16.2pt "DM Sans"; color: var(--blue); text-transform: uppercase; break-after: avoid; }
p + p { margin-top: 6pt; }
.source { margin-top: 14pt; font-size: 8.5pt; line-height: 1.4; }

/* Table */
table { width: 100%; margin-top: 18pt; border-collapse: collapse; }
thead th { background: var(--navy); color: #fff; height: 29pt; padding: 0 11pt; text-align: left;
  font: 700 8pt/1 "DM Sans"; letter-spacing: .45pt; text-transform: uppercase; }
tbody tr { break-inside: avoid; }
tbody tr:nth-child(even) td { background: var(--paper); }
td { height: 58pt; padding: 11pt; vertical-align: top; border-bottom: .5pt solid var(--rule); font-size: 9.6pt; line-height: 12.5pt; }
th.num, td.num { text-align: right; padding-right: 10pt; }
td.num { font: 700 12pt/14pt "DM Sans"; color: var(--navy); }
.code { display: block; font: 700 9pt/1.2 "DM Sans"; color: var(--blue); }
.name { display: block; margin-top: 4pt; font: 700 10pt/13pt "DM Sans"; color: var(--navy); }
.small { display: block; font: 500 8.5pt/10.2pt "DM Sans"; }
.small + .small { margin-top: 6pt; font-weight: 400; }

/* Score / highlight card */
.score { margin-top: 15pt; display: flex; align-items: center; min-height: 47pt; background: var(--paper);
  border-left: 4pt solid var(--cyan); padding: 0 15pt 0 11pt; break-inside: avoid; }
.score b { width: 64pt; font: 700 23pt/1 "DM Sans"; color: var(--navy); }
.score span { font: 700 11pt/13.2pt "DM Sans"; color: var(--navy); }
.score small { display: block; font: 500 9pt/10.8pt "DM Sans"; color: var(--text); }

/* Lists */
ul, ol { list-style: none; }
ul li { position: relative; padding-left: 14pt; }
ul li::before { content: ""; position: absolute; left: 1pt; top: 5.5pt; width: 4pt; height: 4pt; background: var(--blue); }
ol { counter-reset: step; }
ol li { position: relative; padding-left: 24pt; counter-increment: step; }
ol li::before { content: counter(step, decimal-leading-zero); position: absolute; left: 0; top: 3pt;
  font: 700 9pt/1 "DM Sans"; color: var(--blue); }
li + li { margin-top: 6pt; }
li { break-inside: avoid; }
</style>
</head>
<body>

<!-- Cover: no header or footer -->
<div class="cover">
  <img class="logo" src="brand/logo-white.png" alt="LAB1095">
  <div class="eyebrow">[EYEBROW, ALL CAPS]</div>
  <h1>[Title line one]<br><span>[One word]</span></h1>
  <div class="sub">[lowercase subtitle]</div>
  <dl class="meta">
    <div><dt>[LABEL]</dt><dd>[Date, e.g. 18 de dezembro de 2026]</dd></div>
    <div><dt>[LABEL]</dt><dd>[Value]</dd></div>
  </dl>
</div>

<!-- Overview page -->
<section>
  <div class="eyebrow">[Section eyebrow]</div>
  <h1>[Page title]</h1>
  <p class="lead">[One-line lead.]</p>
  <table>
    <thead><tr><th style="width:132pt">[Item]</th><th>[Topic]</th><th class="num" style="width:44pt">[Score]</th><th style="width:110pt">[Rating]</th></tr></thead>
    <tbody>
      <tr><td><span class="code">[G1]</span><span class="name">[Item name]</span></td><td>[Short description, up to two lines]</td><td class="num">[10]</td><td><span class="small">[Rating label]</span><span class="small">[Level]</span></td></tr>
      <tr><td><span class="code">[G2]</span><span class="name">[Item name]</span></td><td>[Short description]</td><td class="num">[8,5]</td><td><span class="small">[Rating label]</span><span class="small">[Level]</span></td></tr>
    </tbody>
  </table>
  <h2>[Note heading]</h2>
  <p>[How to read this report, in one or two sentences.]</p>
  <p class="source">[Source: where the data comes from, with date and version.]</p>
</section>

<!-- Detail page: repeat one section per item -->
<section>
  <div class="eyebrow">[Group 01]&nbsp;&nbsp;/&nbsp;&nbsp;[Review]</div>
  <h1 class="spaced">[Item name]</h1>
  <div class="subject">[Subject line, sentence case]</div>
  <div class="score"><b>[10]</b><div><span>[Rating label]</span><small>[Level]</small></div></div>
  <h2>[Overall review]</h2>
  <p>[Paragraph.]</p>
  <h2>[What was presented]</h2>
  <ul>
    <li>[Point.]</li>
    <li>[Point.]</li>
  </ul>
  <h2>[Next steps]</h2>
  <ol>
    <li>[Step.]</li>
    <li>[Step.]</li>
    <li>[Step.]</li>
  </ol>
</section>

</body>
</html>
```
