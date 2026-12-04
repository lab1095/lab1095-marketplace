# Componentes, Visualização de Dados e Movimento · LAB1095

Especificações agnósticas de framework (aplicáveis em HTML/CSS, React, Vue, Svelte, PowerPoint, Figma, PDF/WeasyPrint, Flutter etc.). Este guia distingue explicitamente **componentes canônicos da marca** de **extensões recomendadas para produtos corporativos**.

---

## 1. Componentes Canônicos da Marca

### 1.1 `BrandMark` (Logotipo / Símbolo)
- **Renderização obrigatória:** sempre imagem PNG oficial (`assets/brand/logo-*.png` ou `symbol-*.png`), preservando `aspect-ratio` (`height` definido, `width: auto`). Nunca redesenhar em SVG.
- **Variantes:** `kind: logo | symbol` × `tone: color | white` (ou `*-bg` em fundos incertos).
- **Mínimos:** `logo` ≥ `96 px` largura · `symbol` ≥ `24 px` largura/altura · clear space `0,5 ×` altura do cadeado.

### 1.2 `SparkMark` (Estrela de 4 Pontas)
- Único elemento vetorial da marca (`assets/brand/spark-mark.svg`, `viewBox="0 0 32 32"`).
- Cores permitidas: `#14ABDD` (padrão), `#2D4B9B` (claro), `#FFFFFF` (escuro).
- Opcionalmente pode receber `--shadow-glow` em destaques hero (nunca em listas repetidas).

### 1.3 `LockSlider` (Barra Assinatura de CTA / Carrossel)
- Cápsula stadium (`radius: 999px`), altura proporcional (`64–110 px` em social `4:5`; `48–60 px` em web).
- Borda `1 px solid rgba(255,255,255,0.22)` (escuro) ou `rgba(40,39,88,0.16)` (claro).
- Faixa esquerda (~38% da largura) com `--grad-lock` (`#14ABDD → #2D4B9B → #44378D → transparente`).
- Cadeado branco posicionado sobre o lado esquerdo (em web/app de produção, usar `symbol-white.png` oficial); rótulo opcional em `Avenir Regular` ao centro-esquerda; seta fina (`variant: cta`) ou `SparkMark` (`variant: spark`) ancorado à direita.

### 1.4 `Button`
| Variante | Fundo | Texto | Borda | Caixa |
|---|---|---|---|---|
| `primary` | `linear-gradient(90deg, #14ABDD, #2D4B9B)` | `#FFFFFF` | nenhuma | CAIXA ALTA (700, `0.04em`) |
| `secondary` | `#282758` | `#FFFFFF` | nenhuma | CAIXA ALTA (700, `0.04em`) |
| `outline` | transparente | `#282758` | `2 px solid #282758` | CAIXA ALTA (700, `0.04em`) |
| `ghost` | transparente | `#2D4B9B` | nenhuma | sentence case (600, `0`) |
| `danger` *(extensão)* | `#C0492F` | `#FFFFFF` | nenhuma | CAIXA ALTA (700, `0.04em`) |

- **Tamanhos:** `sm` (`12 px`, `8×16 px`), `md` (`14 px`, `12×22 px`), `lg` (`16 px`, `15×30 px`) — em interfaces interativas, garanta altura mínima de toque de `44 px`.
- **Raio:** `--radius-pill` (`999 px`).
- **Estados:** hover `filter: brightness(1.08)` (`180ms --ease-out`, sem trocar cor); active `scale(0.98)`; disabled `opacity: 0.45`; focus `--focus-ring`.

### 1.5 `Card`
| Tom | Fundo | Texto | Sombra / Borda |
|---|---|---|---|
| `light` (padrão) | `#FFFFFF` | `#282758` | `--shadow-card` (ou `1 px solid #E8E8EE` em impressão/PDF) |
| `paper` | `#FAFAFC` | `#282758` | `--shadow-card` |
| `dark` | `#282758` | `#FFFFFF` | `--shadow-pop` + `1 px solid rgba(255,255,255,0.18)` |

- **Raio:** `22 px` (`--radius-lg`) em social/web; `14 px` (`--radius-md`) em slides e PDFs.
- **Padding:** `28 × 32 px` (web/social) ou `16 × 18 px` (slides compactos).
- **Variante `accent`:** barra lateral esquerda de `6 px solid #14ABDD` (ideal para citações, cases e callouts executivos).
- **Regras:** nunca empilhar cartão dentro de cartão; bordas coloridas de `2 px` somente quando carregam semântica (sucesso `#1E8E6A`, atenção `#C28A1B`, erro `#C0492F`, destaque `#2D4B9B`).

### 1.6 `Tag` / `Badge`
- Raio `999 px`, padding `8 × 18 px` (ou `4 × 10 px` compacto), `13 px` (ou `10–11 px` compacto), peso `700`, CAIXA ALTA, tracking `0.1em`.
- Tons: `light` (`#EAF0FB` + borda `#94ACDD` + texto `#2D4B9B`), `solid` (`#2D4B9B` + texto `#FFFFFF`), `dark` (`rgba(255,255,255,0.10)` + borda `rgba(255,255,255,0.18)` + texto `#FFFFFF`).

### 1.7 `TitlePill`
- Fundo `#2D4B9B`, texto `#FFFFFF`, `22 px`, peso `700`, padding `10 × 22 px` (ou `12 × 26 px`), raio `8 px`, texto sublinhado (`2 px`, offset `4 px`).

---

## 2. Extensões Recomendadas para Produtos Web, Dashboards e Documentos

Os componentes abaixo não constam do kit original de social/slides; representam a extensão consistente dos tokens LAB1095 para produtos corporativos:

| Componente | Especificação coerente com tokens LAB1095 |
|---|---|
| **Input / Select / Textarea** | Altura mínima `44 px`, raio `8 px` (`--radius-sm`), fundo `#FFFFFF`, borda `1 px solid #D4D4DC`, texto `#282758`, placeholder `#8A8A95`, foco `--focus-ring` (`#14ABDD`), erro com borda `#C0492F` + mensagem textual vinculada. |
| **Table (Tabelas executivas/dados)** | Cabeçalho em `eyebrow` CAIXA ALTA (`#5F6074` ou `#282758` sobre `#F2F2F5`), linhas de `44–48 px` separadas por `1 px solid #E8E8EE`, sem zebra forte; números em `tabular-nums` alinhados à direita; scroll horizontal confinado ao container (nunca na página). |
| **Alert / Callout** | Raio `14 px` (`--radius-md`), barra lateral esquerda de `4 px` na cor funcional (`#14ABDD` info, `#1E8E6A` sucesso, `#C28A1B` atenção, `#C0492F` erro) + fundo tonal suave correspondente (`5%–10%`). |
| **Dialog / Modal** | Raio `22 px` (`--radius-lg`), `--shadow-pop`, fundo `#FFFFFF`, cabeçalho em `Avenir Bold` CAIXA ALTA; em confirmações destrutivas, foco inicial no botão `CANCELAR` e verbo explícito na ação destrutiva. |
| **CodeBlock / ArtifactWindow** | Raio `14 px`, `JetBrains Mono` (`11–13 px`, sem ligaduras que escondam caracteres), barra superior com nome do arquivo/origem + tag de status; destaques semânticos com `#1E8E6A` (certo), `#C0492F` (erro), `#2D4B9B` (marca) e `#8A8A95` (comentário). |
| **Frase-Síntese (`.sintese`)** | Fechamento de página/slide: barra vertical esquerda `4 px` em `#14ABDD`, texto em `#282758` (claro) ou `#FFFFFF` (escuro), 1 linha conclusiva. |
| **Navigation / Header (Web)** | Container máximo `1200 px`, superfície `#FFFFFF` com borda inferior `#E8E8EE` (ou `#0B0B22` / `#282758` em header institucional escuro), `BrandMark` à esquerda respeitando clear space. |

---

## 3. Visualização de Dados e Gráficos (Data-Viz)

Todo gráfico (barras, linhas, rosca, funil, comparativos antes/depois, KPIs) deve obedecer à paleta LAB1095:

### 3.1 Ordem categórica de séries (máx. 5 séries)
1. **Série principal / destaque:** `#2D4B9B` (fundo claro) ou `#14ABDD` (fundo escuro)
2. **Série secundária / contraste:** `#14ABDD` (fundo claro) ou `#7BD4ED` (fundo escuro)
3. **Série terciária:** `#44378D`
4. **Série quaternária:** `#282758` (claro) ou `#94ACDD` (escuro)
5. **Série de apoio / linha de base:** `#8A8A95` ou `#D4D4DC`
- **Semântica explícita (antes vs. depois / meta / erro):** usar `#1E8E6A` (ganho/sucesso), `#C28A1B` (alerta), `#C0492F` (erro/perda), `#8A8A95` (linha de base neutra).
- **Magenta (`#8D388D`):** apenas se necessário como contraste pontual de série de alto custo/destaque secundário; nunca como cor dominante do gráfico.

### 3.2 Boas práticas visuais de dados
- **Rótulos diretos** nos valores das barras/pontos em vez de depender só de eixos pesados ou legendas distantes.
- **Grade mínima:** linhas de grade finas (`1 px`, `#E8E8EE` no claro ou `rgba(255,255,255,0.12)` no escuro); remova bordas redundantes de caixa.
- **Tipografia tabular:** `font-variant-numeric: tabular-nums` em todos os valores; padrão brasileiro de formatação (`1.668`, `99,77`, `62,0%`, `US$ 0,05`).
- **Sempre citar fonte e data** abaixo do gráfico (`12 px`, `#8A8A95`).

---

## 4. Linguagem de Movimento (UI e Diagramas Explicativos)

### 4.1 Princípios
1. **Movimento explica, não decora:** anime apenas o que comunica estado, transição, fluxo ou causa-efeito.
2. **Sem bounce exagerado em UI:** use `--ease-out` (`cubic-bezier(0.22, 0.61, 0.36, 1)`).
3. **Termina parado:** diagramas explicativos rodam 1 vez e param em estado final legível (crítico para exportação PDF e leitura).

### 4.2 Tokens de tempo
- **Interface (Web/App):** hover `180ms` · mudança de estado `260ms` · entrada de bloco `480ms` (fade + `translateY(8–12px)`, sem scale pop) · pulso sutil do sparkle em hero `3s ease-in-out` (`scale 0.92 → 1.08`).
- **Diagramas explicativos animados (Slides/Web):** `instant 150ms` · `quick 300ms` · `base 500–600ms` · `move 1100ms` · `journey 2400ms` · duração total da cena `6–9 s` em corte seco entre slides (sem crossfade entre slides).

### 4.3 Performance e acessibilidade
- Anime apenas `transform`, `opacity` e `stroke-dashoffset`. **Proibido** animar `box-shadow` ou filtros SVG (`blur`, `feDropShadow`) em larga escala.
- Em exportação estática (PDF/impressão/thumbnails) e sob `prefers-reduced-motion: reduce`, renderize diretamente o **estado final completo**.
