# Playbooks por Canal e Material Corporativo · LAB1095

Como aplicar a identidade visual da LAB1095 em qualquer entrega corporativa — mantendo unidade de marca sem forçar o layout de um canal no outro.

---

## 1. Apresentações e Slides (PowerPoint, Google Slides, Keynote, Slidev, HTML)

- **Formato:** `16:9` (`1920 × 1080 px` ou canvas proporcional como `980 × 552 px`).
- **Margens:** `~80 px` em `1920×1080` (`~44–48 px` em `980×552`).
- **Superfícies:**
  - **Capa:** fundo escuro `#0B0B22` ou `#282758`, faixa superior `--grad-brand` (`5 px`), `logo-white.png`, título CAIXA ALTA com 1 palavra em `#14ABDD`, subtítulo lowercase, opcionalmente foto azul-fria com scrim inferior.
  - **Divisor de seção / módulo:** fundo escuro `#0B0B22`, numeral gigante (`01`, `02`, `03`) em `#14ABDD` à esquerda, título CAIXA ALTA e subtítulo à direita.
  - **Slides de conteúdo (padrão):** fundo claro sólido `#FFFFFF`, cabeçalho fixo (`LAB1095 · <TÍTULO DO MATERIAL>` à esquerda + seção/etapa à direita + filete `#E8E8EE`), rodapé fixo (`symbol-color.png` + `lab1095.com.br` + `NN / TOTAL`).
  - **Encerramento:** fundo escuro `#0B0B22` ou `#282758`, `logo-white.png`, frase de fechamento + movimento `#RRIA` + contatos / `lab1095.com.br`.
- **Densidade:** uma ideia central por slide; máximo de 6 linhas de texto corrido ou 3–4 cards por slide. O detalhamento vai para notas do apresentador.
- **Transição:** corte seco (sem fade, giro ou zoom entre slides).

---

## 2. Documentos Corporativos, Propostas Comerciais, Relatórios e PDFs

*(Word, Google Docs, HTML→PDF/WeasyPrint, Typst, LaTeX, InDesign)*

- **Formato:** `A4` (`210 × 297 mm`, margens `20 mm` laterais, `22 mm` topo/rodapé) ou `Letter`.
- **Capa executiva:**
  - Faixa `--grad-brand` de `5–6 pt` no topo da página.
  - Versão **escura** (fundo `#0B0B22` / `#282758` + `logo-white.png` — ideal para PDF digital) ou versão **econômica de impressão** (fundo `#FFFFFF` + faixa `--grad-brand` + `logo-color.png` + bloco navy `#282758` estrutural).
  - Título em `Avenir Bold` `28–36 pt` CAIXA ALTA (1 palavra em `#14ABDD` no escuro ou `#2D4B9B` no claro), subtítulo em `Avenir Thin/Regular`, metadados em tabela discreta (cliente, data, versão, responsável).
- **Páginas internas:**
  - Fundo `#FFFFFF`, corpo `10–11 pt` (`lh 1.45`) em `#333333` / `#4B4B57`, títulos H1 `18–20 pt` `#282758` CAIXA ALTA, H2 `13–15 pt` `#2D4B9B` CAIXA ALTA.
  - **Cabeçalho corrido:** `LAB1095 · <TÍTULO DO DOCUMENTO>` (`8 pt` CAIXA ALTA `#8A8A95`) + filete `0.5 pt` `#E8E8EE`.
  - **Rodapé corrido:** `symbol-color.png` (`8–10 mm` altura) + `lab1095.com.br` + `Página X de Y`.
  - **Destaques / Resumos executivos:** caixa `#FAFAFC` com barra lateral esquerda `4 pt` em `#14ABDD` (evitar sombras pesadas em PDF impresso; usar borda `0.75 pt #E8E8EE`).
  - **Tabelas:** cabeçalho `#282758` com texto `#FFFFFF` (ou `#EAF0FB` com texto `#282758` para impressão leve), linhas divisórias `0.5 pt #E8E8EE`, números alinhados à direita.
  - **Quebras de página:** nunca deixar título órfão no fim da página (`break-after: avoid`) nem quebrar callouts/cards no meio (`break-inside: avoid`).

---

## 3. One-Pagers, Ementas, Certificados e Materiais de Treinamento

- **One-Pagers / Ementas (1–2 páginas A4):**
  - Cabeçalho em faixa escura `#282758` com faixa superior `--grad-brand` (`4–5 pt`), `logo-white.png`, nome do programa em CAIXA ALTA e selo da linha (`AI BELTS®` / `CONSULTORIA` / `DESENVOLVIMENTO`).
  - Corpo em grid de 2 colunas: visão executiva + módulos/entregáveis numerados (`01`..`06`) + resultados esperados em KPIs destacados (`#2D4B9B`).
  - Rodapé com CTA direto e contato comercial.
- **Certificados (A4 paisagem):**
  - Moldura limpa com faixa superior `--grad-brand`, fundo `#FFFFFF` (ou capa `#0B0B22` para badge digital), `logo-color.png` (ou `logo-white.png`), nome do participante em `Avenir Bold` `#282758`, faixa do programa (`WHITE BELT`, `YELLOW BELT` etc.) em `Tag`, data, carga horária e assinaturas.

---

## 4. Web, Landing Pages e Aplicações / Dashboards Corporativos

- **Container e Grid (extensão de produto):** largura máxima `1200 px`, gutters `16 px` (mobile) → `24 px` (`≥ 640 px`) → `32 px` (`≥ 1024 px`).
- **Landing Pages:**
  - Hero escuro (`#0B0B22` / `#282758`) com faixa superior `--grad-brand`, `logo-white.png`, headline CAIXA ALTA com 1 palavra em `#14ABDD`, CTA primário em `--grad-cta` (`pill`), opcionalmente foto azul-fria com scrim.
  - Seções alternadas entre `#FFFFFF` e `#FAFAFC`, fechando com bloco escuro de conversão + footer `#0B0B22` com `logo-white.png` e `#RRIA`.
- **Apps e Dashboards:**
  - Padrão claro (`#FFFFFF` + `#FAFAFC` + cards `--shadow-card`) ou dark mode controlado (`#0B0B22` + `#141433` + bordas `rgba(255,255,255,0.18)`).
  - Usar exclusivamente tokens semânticos (`tokens/tokens.css` ou `tokens/tailwind-v4.css`) — **zero cores hex soltas** em código de componente.
  - Controles de formulário com altura mínima `44 px`, foco ciano visível e acessibilidade de teclado.

---

## 5. Redes Sociais e Carrosséis (Instagram, LinkedIn)

- **Formatos:**
  - Carrossel / Feed vertical (Instagram & LinkedIn): **`1080 × 1350 px` (4:5)** — padrão principal.
  - Quadrado: `1080 × 1080 px` (1:1).
  - Link / Banner LinkedIn: `1200 × 628 px` ou capa de perfil `1584 × 396 px`.
- **Anatomia obrigatória de post/carrossel LAB1095:**
  - **Superfície:** mundo escuro (`#0B0B22` / `#282758`) ou fotografia cinematográfica azul-fria com scrim preto/navy nos 40–60% inferiores.
  - **Topo direito:** `logo-white.png` (respeitando clear space).
  - **Headline:** `Avenir Bold/Heavy` grande (`64–84 px`), CAIXA ALTA, **exatamente 1 palavra em `#14ABDD`**.
  - **Base (obrigatório em cards sociais):** **Lock-Slider** ancorado na margem inferior (com `SparkMark` na capa do carrossel e seta `→` nos slides internos / CTA final) + indicadores discretos de progresso.
  - **Legenda:** tom direto `observação → contradição → convite`; emojis apenas como marcadores pontuais (`🔒 🚀 👇 ✨`).

---

## 6. E-mail Marketing e Comunicação Corporativa

- **Largura máxima:** `600 px`, centralizado, fundo externo `#F2F2F5`, corpo do e-mail `#FFFFFF`.
- **Cabeçalho:** faixa superior `--grad-brand` (`4 px`, fallback sólido `#2D4B9B` em clientes antigos) + barra `#282758` com `logo-white.png` (ou `#FFFFFF` com `logo-color.png`, largura `120–140 px`).
- **Tipografia segura para clientes de e-mail:** `font-family: "Avenir Next", "DM Sans", "Helvetica Neue", Arial, sans-serif;` (não depender de `@font-face` no Outlook desktop).
- **Botão CTA:** cápsula `#2D4B9B` (ou gradiente com fallback sólido `#2D4B9B`), texto `#FFFFFF` `14 px` Bold CAIXA ALTA, padding `14 × 28 px`, `border-radius: 999px`.
- **Assinatura de e-mail corporativo:** `symbol-color.png` (`36–44 px`), nome em `#282758` Bold, cargo em `#4B4B57`, `lab1095.com.br` em `#2D4B9B`, tagline *Desbloqueando o Poder da IA* em `#8A8A95`.

---

## 7. Diagramas, Arquiteturas e Infográficos

- **Fundo:** `#FFFFFF` (documentos/slides) ou `#0B0B22` (peças escuras).
- **Caixas / Nós:** raio `12–14 px`, borda `1.5 px` (`#D4D4DC` neutro, `#2D4B9B` componente da solução, `#14ABDD` destaque/fluxo ativo, `#1E8E6A` validação/sucesso, `#C0492F` risco/falha).
- **Conectores:** setas ortogonais ou curvas limpas (`1.5–2 px`, `#8A8A95` ou `#2D4B9B`); nunca linhas rabiscadas ou setas 3D.
- **Tipografia nos diagramas:** mesma família (`Avenir Next LT Pro` / `DM Sans`), rótulos curtos e conclusivos, zero emojis.
