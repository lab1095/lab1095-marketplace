# Fundações Visuais · LAB1095

Paleta de cores, tipografia, escala, espaçamento, elevação, bordas, transparência e acessibilidade.

---

## 1. Sistema de Cores

### 1.1 Os cinco hexes canônicos da marca

A identidade inteira nasce exatamente destas cinco cores. **Nunca misture com paletas secundárias ou cores genéricas de frameworks.** Use apenas rampas tonais derivadas e os três estados funcionais dessaturados abaixo.

| Token | HEX | RGB | HSL | OKLCH (aprox.) | CMYK (ref. impressão) | Papel principal |
|---|---|---|---|---|---|---|
| `--lab-cyan` | `#14ABDD` | `20, 171, 221` | `197° 82% 47%` | `68.5% 0.15 220` | `82 / 14 / 0 / 0` | Destaque em fundo escuro · sparkle · início do lock-slider · barra lateral de callout |
| `--lab-navy` | `#282758` | `40, 39, 88` | `243° 39% 25%` | `28.3% 0.07 280` | `95 / 92 / 25 / 35` | Texto principal/títulos em fundo claro · superfície escura institucional |
| `--lab-blue` | `#2D4B9B` | `45, 75, 155` | `223° 55% 39%` | `41.5% 0.14 265` | `92 / 72 / 0 / 5` | Preenchimento primário · destaque em fundo claro · pílulas de título · barras |
| `--lab-purple` | `#44378D` | `68, 55, 141` | `252° 44% 38%` | `39.2% 0.15 282` | `85 / 88 / 0 / 5` | Ponto intermediário de gradientes · série secundária em gráficos |
| `--lab-magenta` | `#8D388D` | `141, 56, 141` | `300° 43% 39%` | `47.8% 0.16 328` | `45 / 88 / 0 / 5` | Extremidade final do gradiente da marca · **uso muito restrito; nunca em títulos** |

> Nota de impressão: os valores CMYK são equivalências de referência para conversão a partir do sRGB; valide prova de cor com a gráfica em tiragens offset.

### 1.2 Rampas tonais derivadas e neutros

| Grupo | Tokens e valores |
|---|---|
| **Cyan ramp** | `50: #E5F6FB` · `100: #B7E7F4` · `200: #7BD4ED` · `400: #14ABDD` · `600: #0E89B2` · `700: #0A6685` |
| **Blue ramp** | `50: #EAF0FB` · `200: #94ACDD` · `400: #2D4B9B` · `700: #1E3469` |
| **Navy ramp** | `700: #1A1A40` · `800: #141433` · `900: #0B0B22` (fundo escuro profundo padrão) |
| **Neutros** | `black: #0A0A0A` · `ink: #15151F` · `charcoal: #333333` · `gray-700: #4B4B57` · `gray-500: #8A8A95` · `gray-300: #D4D4DC` · `gray-200: #E8E8EE` · `gray-100: #F2F2F5` · `paper: #FAFAFC` · `white: #FFFFFF` |

### 1.3 Cores funcionais (dessaturadas)

Deliberadamente dessaturadas para não brigarem com a paleta da marca (nunca use verde/amarelo/vermelho neon de templates genéricos):

| Estado | Fundo claro | Fundo escuro | Uso |
|---|---|---|---|
| **Sucesso** | `#1E8E6A` | `#2BB689` | Aprovado, concluído, ganho validado, meta atingida |
| **Atenção** | `#C28A1B` | `#E5A93C` | Alertas moderados, diagnósticos, pendências |
| **Erro / Risco** | `#C0492F` | `#E86A50` | Falhas, ações destrutivas, riscos críticos (**nunca usar para sucesso**) |

### 1.4 Dois mundos: Claro vs. Escuro (mapeados por função)

- **Mundo Claro (`#FFFFFF` / `#FAFAFC`):** padrão para apresentações institucionais, relatórios, propostas comerciais, documentos, dashboards analíticos e material de leitura longa. Títulos `#282758`, corpo `#4B4B57`, destaque de título `#2D4B9B`, sinais/barras `#14ABDD`.
- **Mundo Escuro (`#0B0B22` / `#282758`):** padrão para capas, divisores de seção, posts de redes sociais, hero banners e telas de alto impacto. Títulos `#FFFFFF`, corpo `rgba(255,255,255,0.82)`, destaque de título `#14ABDD`.

### 1.5 Regra de ouro do destaque (a regra mais rígida da marca)

> *"Utilize o **negrito** sempre e a variação de cores com parcimônia."*

- **Negrito** é a ferramenta primária de ênfase em parágrafos, listas e tabelas.
- **Cor no título é racionada a NO MÁXIMO UMA palavra por headline** (ou um termo composto indivisível):
  - Em fundo claro: `#2D4B9B` (royal blue) — ou `#14ABDD` pontualmente em destaques editoriais.
  - Em fundo escuro: `#14ABDD` (cyan).
- **Proibido:** colorir duas ou mais palavras diferentes no mesmo título, usar magenta em título, usar gradientes cobrindo o fundo inteiro de um slide/página, usar lavagens pastéis ou degradês de texto arco-íris.

### 1.6 Gradientes oficiais (somente nos usos listados)

| Token | Fórmula | Uso permitido |
|---|---|---|
| `--grad-brand` | `90deg: #14ABDD 0%, #2D4B9B 33%, #44378D 66%, #8D388D 100%` | Faixa fina de marca (`4–6 px`) no topo de capas e cabeçalhos |
| `--grad-lock` | `90deg: #14ABDD 0%, #2D4B9B 45%, #44378D 80%, rgba(68,55,141,0) 100%` | Preenchimento interno esquerdo (~38%) do Lock-Slider |
| `--grad-cta` | `90deg: #14ABDD 0%, #2D4B9B 100%` | Botão CTA primário (`pill`) |
| `--grad-cover` | `180deg: #0B0B22 0%, #282758 60%, #2D4B9B 100%` | Profundidade em capas escuras/hero quando aplicável |
| `--grad-spark` | `radial: #7BD4ED 0%, #14ABDD 35%, #2D4B9B 70%, transparent 100%` | Brilho exclusivamente atrás do sparkle |

---

## 2. Sistema Tipográfico

### 2.1 Famílias oficiais e licenciamento

| Papel | Família oficial | Pesos usados | Regra de uso | Fallback livre aprovado |
|---|---|---|---|---|
| **Display & Corpo** | **Avenir Next LT Pro** | Thin (200), Regular (400), Demi (600), Bold (700), Heavy (800) | Toda a comunicação: títulos, subtítulos, corpo, tabelas, UI | **DM Sans** (já incluída) ou **Inter** |
| **Logotipo** | **DM Sans** | Regular (400) para `LAB`, Medium (500) para `1095` | **Exclusivamente** no lockup do logotipo (ou como fallback livre de web) | Avenir Next LT Pro, Arial |
| **Anotações** | **Architects Daughter** | Regular (400) | Notas manuscritas de margem/comentário em pequenas doses | Bradley Hand, cursive |
| **Código (extensão técnica)** | **JetBrains Mono** | Regular (400), Medium (500) | Somente código, CLI, JSON e janelas de terminal em materiais técnicos | Fira Code, monospace |

- **Aviso de licenciamento:** *Avenir Next LT Pro* é uma fonte licenciada da **Linotype** (arquivos OTF incluídos em `assets/fonts/`). Antes de distribuir web embeds públicos (landing pages, SaaS aberto, HTMLs públicos), confirme cobertura de licença ou utilize o fallback livre oficial (**DM Sans** ou **Inter**).
- **Proibido:** fontes serifadas (Times, Georgia, Playfair etc.) e fontes decorativas fora da lista acima.

### 2.2 Convenção obrigatória de caixa (casing)

Escolha **exatamente uma** convenção por elemento (nunca misture caixa alta e baixa de forma aleatória):

| Elemento | Fonte e peso | Caixa (casing) | Exemplo |
|---|---|---|---|
| **Eyebrow / Rótulo / Rodapé** | Avenir Bold (700), tracking `0.12em` | **CAIXA ALTA** | `PASSO 01 · CONTEXTO` |
| **Títulos (H1 / H2)** | Avenir Bold (700) ou Heavy (800) | **CAIXA ALTA** (priorizar sempre) | `MAS NÃO FAZ IGUAL` |
| **Subtítulos** | Avenir Thin (200) ou Light/Regular | **caixa baixa** (priorizar) | `como aceleramos sua jornada` |
| **Corpo, listas e tabelas** | Avenir Regular (400) + Bold/Heavy para ênfase | **caixa normal de frase** (sentence case) | `Cada equipe entrega um projeto real.` |
| **Anotações manuscritas** | Architects Daughter (400) | **SEMPRE CAIXA ALTA** | `*NÃO EXAUSTIVO` |
| **Botões / CTAs / Tags** | Avenir Bold (700) | **CAIXA ALTA** (exceto botão `ghost`) | `CONHEÇA O PROGRAMA` |

### 2.3 Escala tipográfica por mídia

| Papel | Slides 16:9 (`1920×1080`) | Slides Slidev (`980×552`) | Web / App (`rem`/`px`) | Documentos / PDF A4 (`pt`) |
|---|---|---|---|---|
| **Hero / Capa** | `84 px` (800, lh `1.05`) | `46 px` (800) | `48–64 px` (`3–4rem`) | `28–36 pt` |
| **H1 / Título de página** | `56 px` (700, lh `1.05`) | `23–26 px` (800) | `32–40 px` (`2–2.5rem`) | `18–22 pt` |
| **H2 / Seção** | `40 px` (700, lh `1.15`) | `18–20 px` (700) | `24–28 px` (`1.5–1.75rem`) | `14–16 pt` |
| **Subtítulo / H3** | `28 px` (200, lh `1.15`) | `13.5–15 px` (400) | `18–20 px` (`1.125–1.25rem`) | `11–12 pt` |
| **Corpo padrão** | `17–20 px` (400, lh `1.4`) | `14 px` (400, lh `1.4`) | `16 px` (`1rem`, lh `1.5`) | `10–11 pt` (lh `1.45`) |
| **Apoio / Tabela** | `14 px` | `12 px` | `14 px` (`0.875rem`) | `9–9.5 pt` |
| **Eyebrow / Tag** | `13 px` (700, `0.12em`) | `9.5–10 px` (700–800) | `12–13 px` (700, `0.1em`) | `8–8.5 pt` (700) |
| **Legenda / Rodapé** | `12 px` | `9–10 px` | `12 px` (`0.75rem`) | `8 pt` |

- Em tabelas, KPIs e comparativos numéricos, ative **`font-variant-numeric: tabular-nums`** para alinhamento vertical perfeito.

---

## 3. Espaçamento, Raios, Bordas e Elevação

### 3.1 Escala de espaçamento (base 8pt)
`4px (--space-1)` · `8px (--space-2)` · `12px (--space-3)` · `16px (--space-4)` · `24px (--space-5)` · `32px (--space-6)` · `48px (--space-7)` · `64px (--space-8)` · `96px (--space-9)` · `128px (--space-10)`.

### 3.2 Raios de canto
- `4px` (`xs`): badges micro, inline code.
- `8px` (`sm`): `TitlePill`, inputs, selects, botões secundários compactos.
- `14px` (`md`): cards de slides, alerts, janelas de código/artefato.
- `22px` (`lg`): cards de social media, cards de web, modais/dialogs.
- `32px` (`xl`): containers hero de destaque.
- `999px` (`pill`): `LockSlider`, `Button`, `Tag`.

### 3.3 Bordas e sombras
- **Superfícies claras:** prefira elevação suave `--shadow-card` (`0 6px 18px rgba(15,15,50,0.08), 0 1px 3px rgba(15,15,50,0.06)`) ou borda discreta `1 px solid #E8E8EE`. Borda colorida de `2 px` só quando carrega significado semântico (sucesso, alerta, erro, foco).
- **Superfícies escuras:** borda fina `1 px solid rgba(255,255,255,0.18)` + `--shadow-pop` (`0 18px 44px rgba(15,15,50,0.18)`).
- **Glow ciano (`--shadow-glow`):** `0 0 32px rgba(20,171,221,0.45)` — **exclusivo** para o sparkle e destaque sutil em CTAs primários; nunca como sombra genérica de card.

### 3.4 Transparência, blur e textura
- **Transparência permitida apenas em 2 lugares:** scrim inferior sobre fotografia e final do gradiente do Lock-Slider. **Sem glassmorphism** em painéis de conteúdo.
- **Blur:** apenas sobre fotografia atrás de texto, se necessário.
- **Textura / grão:** proibido. Superfícies são sólidas e limpas.

---

## 4. Acessibilidade (Extensão Normativa para Digital)

Embora o manual original não certifique uma tabela WCAG, todo material digital (web, app, PDF acessível, slides) deve seguir:
- **Contraste mínimo WCAG AA:** `≥ 4.5:1` para texto normal e `≥ 3:1` para texto grande (`≥ 18pt` / `24px` ou `14pt` bold) e elementos gráficos.
  - `#282758` sobre `#FFFFFF` ≈ `13.4:1` (AAA) · `#2D4B9B` sobre `#FFFFFF` ≈ `8.2:1` (AAA) · `#FFFFFF` sobre `#0B0B22` ≈ `19.6:1` (AAA) · `#14ABDD` sobre `#0B0B22` ≈ `7.6:1` (AAA).
  - **Atenção:** `#14ABDD` sobre `#FFFFFF` tem contraste ≈ `2.7:1` — **não use `#14ABDD` em texto pequeno sobre fundo branco**! Para texto legível sobre branco, use `#2D4B9B` (`8.2:1`) ou `#0A6685` (`6.3:1`), reservando `#14ABDD` para linhas, barras, ícones grandes e fundos escuros.
- **Alvos de toque (web/app):** mínimo `44 × 44 px` para botões, links interativos e controles de formulário.
- **Foco visível:** anel ciano (`0 0 0 3px rgba(20,171,221,0.35)` ou `outline: 2px solid #14ABDD; outline-offset: 2px`) em navegação por teclado.
- **Semântica além da cor:** nunca comunique erro/sucesso apenas por cor — combine com rótulo textual ou ícone.
- **Movimento reduzido:** respeite sempre `@media (prefers-reduced-motion: reduce)`.
