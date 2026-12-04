---
name: lab1095-design-system
description: OBRIGATÓRIA antes de criar, editar ou revisar qualquer material visual corporativo da LAB1095 — apresentações e slides, propostas comerciais, relatórios e PDFs, one-pagers, certificados, landing pages, aplicações web/dashboards, posts e carrosséis de redes sociais, e-mails, diagramas ou gráficos. Contém identidade visual completa, tokens universais (W3C JSON, CSS, Tailwind v4), ativos oficiais (logotipos PNG, símbolo, SparkMark SVG, fontes), tom de voz, componentes, dataviz, movimento e script de auditoria. Sem esta skill, peças visuais da LAB1095 saem fora da paleta, da tipografia, das regras de logotipo e do tom de voz oficial.
license: Proprietary - LAB1095
metadata:
  brand: LAB1095
  version: "2.0.0"
  spec: agentskills-v1
  portability: vendor-agnostic
---

# LAB1095 · Design System Completo (Multi-Canal, Sem Vendor Lock-in)

Skill portátil no padrão aberto **Agent Skills**, independente de ferramenta, editor ou framework. Reúne a fonte única de verdade da identidade visual e verbal da **LAB1095** (*"Desbloqueando o Poder da IA"* · Movimento **#RRIA** — *Resultados Reais com Inteligência Artificial*) para qualquer material corporativo.

---

## 1. Fluxo de Execução (Siga Sempre Nesta Ordem)

1. **Identifique o canal e o objetivo** (se o usuário não informou, pergunte antes de produzir):
   - Qual material? *(apresentação/slide, proposta/relatório/PDF, one-pager/ementa, certificado, landing page, app/dashboard web, post/carrossel social, e-mail, diagrama/gráfico)*
   - Qual a mensagem central, público e formato de entrega? *(HTML, PDF, PPTX, React/Vue/CSS, Figma/tokens, Markdown etc.)*
   - Superfície clara, escura ou mista? Há co-branding com cliente?
2. **Leia as referências relevantes** dentro desta skill (usando caminhos relativos à raiz da skill):
   - Sempre leia: `references/foundations.md` e `references/brand-identity.md`
   - Para textos, títulos e CTAs: `references/voice-and-copy.md`
   - Para UI, gráficos ou animações: `references/components-and-motion.md`
   - Para layout específico da entrega: `references/surfaces-and-channels.md`
3. **Carregue os tokens e ativos oficiais da própria skill:**
   - **Web / HTML / Slidev / PDF via HTML:** importe `tokens/fonts.css`, `tokens/tokens.css` e `tokens/base.css` (ou `tokens/tailwind-v4.css` em Tailwind v4).
   - **Outros ecossistemas (PPTX, Figma, Python/ReportLab, Typst, Mobile, Style Dictionary):** consuma `tokens/lab1095.tokens.json` (padrão aberto W3C DTCG).
   - **Logotipos e fontes:** copie de `assets/brand/` e `assets/fonts/` para o projeto de saída; **nunca** use caminhos absolutos da máquina nem redesenhe o logotipo em SVG.
4. **Audite o resultado antes de entregar:**
   - Execute o checklist da Seção 5 e, para arquivos textuais/código/HTML/SVG, rode:
     ```bash
     node scripts/audit-brand.mjs <caminho-do-material>
     ```

---

## 2. Resumo Rápido das Regras Inegociáveis

### Paleta (somente 5 cores canônicas + rampas + 3 funcionais dessaturadas)
| Papel | Token | HEX | Uso obrigatório |
|---|---|---|---|
| **Cyan** | `--lab-cyan` | `#14ABDD` | 1 palavra de destaque em fundo escuro · sparkle · início do lock-slider · barra lateral |
| **Navy** | `--lab-navy` | `#282758` | Títulos e texto principal em fundo claro · superfícies escuras institucionais |
| **Royal Blue** | `--lab-blue` | `#2D4B9B` | 1 palavra de destaque em fundo claro · preenchimento primário · `TitlePill` · barras |
| **Purple** | `--lab-purple` | `#44378D` | Ponto intermediário de gradientes · série secundária em gráficos |
| **Magenta** | `--lab-magenta` | `#8D388D` | Extremidade final de `--grad-brand` · uso muito restrito; **nunca em títulos** |
| **Dark Base** | `--lab-navy-900` | `#0B0B22` | Fundo escuro profundo (capas, divisores, posts sociais, dark mode) |
| **Light Base** | `--lab-white` / `--lab-paper` | `#FFFFFF` / `#FAFAFC` | Fundo claro padrão (slides de conteúdo, documentos, propostas, dashboards) |
| **Funcionais** | `--fn-success` / `warning` / `danger` | `#1E8E6A` / `#C28A1B` / `#C0492F` | Estados dessaturados (escuro: `#2BB689` / `#E5A93C` / `#E86A50`). Nunca usar vermelho para sucesso. |

### Tipografia e Caixa (Casing)
- **Display e Corpo:** **Avenir Next LT Pro** (pesos `200`, `400`, `600`, `700`, `800`). *Atenção:* fonte licenciada da Linotype — confirme licença para web embed público ou use os fallbacks livres oficiais **DM Sans** ou **Inter**.
- **Logotipo:** **DM Sans** (`LAB` Regular 400 · `1095` Medium 500) — **exclusivo no lockup**.
- **Anotações:** **Architects Daughter** — **SEMPRE CAIXA ALTA**, em doses mínimas.
- **Código técnico (extensão):** **JetBrains Mono** — somente código/CLI/JSON.
- **Convenção fixa por elemento:** Títulos **CAIXA ALTA** (Bold/Heavy) · Subtítulos **caixa baixa** (Thin/Regular) · Corpo **sentence case** (Regular + Bold para ênfase) · Anotações **CAIXA ALTA** · Eyebrows/Tags/Botões **CAIXA ALTA** (exceto `ghost`).

### Ênfase (a regra mais rígida da marca)
- **Negrito** é a ferramenta primária de destaque.
- **Cor no título é racionada a NO MÁXIMO UMA palavra por headline** (`#2D4B9B` no claro, `#14ABDD` no escuro). Nunca use `#14ABDD` em texto pequeno sobre fundo branco (contraste < 4.5:1; use `#2D4B9B` ou `#0A6685`).

### Marca e Ativos
- **NUNCA redesenhe o cadeado ou logotipo em SVG.** Use sempre os 6 PNGs oficiais em `assets/brand/`:
  - `logo-color.png` (fundo claro) · `logo-white.png` (fundo escuro)
  - `logo-color-bg.png` / `logo-white-bg.png` (fundos fotográficos ou incertos)
  - `symbol-color.png` / `symbol-white.png` (tamanhos pequenos, rodapés, cabeçalhos, app icon)
- Apenas o **sparkle de 4 pontas** pode ser SVG (`assets/brand/spark-mark.svg`).
- Clear space: `0,5 ×` altura do cadeado · Largura mínima do lockup: `96 px` (`25 mm`) · Tamanho mínimo do símbolo: `24 px` (`8 mm`).

### Tom de Voz
- **Português do Brasil**, direto, pragmático, orientado a negócios — sem hype de "Vale do Silício".
- Falar como **"nós"** para **"você" / "sua empresa"**. **Nunca usar "eu".**
- Padrão de headline: **observação → contradição → convite**. Verbos imperativos ativos (*Desbloqueie, Pare, Comece, Entenda, Conheça, Acelere*). Números concretos como prova.
- **Sem travessão (`—`)** em slides e peças visuais (usar vírgula, dois-pontos ou duas frases).

---

## 3. Mapa de Arquivos da Skill

```text
lab1095-design-system/
├── SKILL.md                             ← Este guia de entrada
├── README.md                            ← Guia de instalação multi-agente (zero lock-in)
├── assets/
│   ├── brand/                           ← 6 PNGs oficiais (logo/symbol) + spark-mark.svg
│   └── fonts/                           ← Avenir Next LT Pro, DM Sans, Architects Daughter
├── tokens/
│   ├── lab1095.tokens.json              ← Design Tokens W3C DTCG (universal: Figma, PPTX, Python, Mobile, Web)
│   ├── tokens.css                       ← CSS Custom Properties (light + dark)
│   ├── fonts.css                        ← Declarações @font-face
│   ├── base.css                         ← Classes semânticas e primitivos CSS puros
│   └── tailwind-v4.css                  ← Preset opcional @theme para Tailwind CSS v4
├── references/
│   ├── brand-identity.md                ← Empresa, ativos, respiro, co-branding, Lock-Slider, fotos, ícones
│   ├── foundations.md                   ← Paleta (HEX/RGB/HSL/OKLCH/CMYK), tipografia, escala, sombras, WCAG
│   ├── voice-and-copy.md                ← Tom de voz, headlines, vocabulário, microcopy e exemplos reais
│   ├── components-and-motion.md         ← Componentes canônicos, extensões de produto, dataviz e movimento
│   └── surfaces-and-channels.md         ← Playbooks: slides, PDFs/propostas, one-pagers, web, social, e-mail, diagramas
└── scripts/
    └── audit-brand.mjs                  ← Auditor CLI zero-dependências (cores, fontes, emojis, travessão)
```

---

## 4. O Que NUNCA Fazer

- **Nunca** invente cores fora dos 5 hexes da marca, suas rampas tonais e os 3 estados funcionais dessaturados.
- **Nunca** colora mais de **uma** palavra por título, nem use magenta (`#8D388D`) em títulos.
- **Nunca** aplique gradiente cobrindo o fundo inteiro de um slide, página de documento ou tela de app (gradiente de marca é só na faixa fina de `4–6 px`, no `LockSlider`, no botão `primary` ou profundidade controlada em capa escura).
- **Nunca** redesenhe o cadeado ou o logotipo LAB1095 em SVG/vetor nem altere suas cores/proporções.
- **Nunca** use emojis como ícones em slides, documentos, propostas, relatórios, diagramas ou UI (em legendas sociais, apenas `🔒 🚀 👇 ✨` com parcimônia).
- **Nunca** misture fontes serifadas, ilustrações desenhadas à mão, texturas repetitivas, grão (*grain*), glassmorphism ou lavagens roxas clichês de IA.
- **Nunca** omita o **Lock-Slider** ancorado na base de cards/carrosséis de redes sociais.
- **Nunca** escreva na primeira pessoa do singular (*"eu"*).

---

## 5. Checklist de Entrega (Antes de Finalizar Qualquer Peça)

- [ ] **Paleta:** apenas tokens oficiais da LAB1095 (0 cores hex arbitrárias; 0 cores genéricas de framework).
- [ ] **Destaque:** negrito como ênfase principal; no máximo **1 palavra colorida por título** (`#2D4B9B` no claro, `#14ABDD` no escuro).
- [ ] **Marca:** PNG oficial adequado ao fundo (`color` / `white` / `-bg`), clear space `0,5×`, mínimo `96 px` / `24 px`, zero SVG redesenhado do cadeado.
- [ ] **Tipografia:** Avenir Next LT Pro (ou fallback livre DM Sans / Inter se web público sem licença), convenção de caixa correta por elemento, zero serifas.
- [ ] **Canal:** segue o playbook correspondente em `references/surfaces-and-channels.md` (ex.: Lock-Slider em social; margens/quebras de página em PDF; alvos de `44 px` e foco em web; cabeçalho/rodapé em slides).
- [ ] **Voz:** PT-BR direto, `"nós"` → `"você"`, zero `"eu"`, zero emojis fora de legendas sociais, fontes citadas nos dados.
- [ ] **Contraste e acessibilidade:** WCAG AA (`≥ 4.5:1` texto normal), `prefers-reduced-motion` respeitado em telas animadas.
- [ ] **Auditoria automática (quando aplicável):** `node scripts/audit-brand.mjs <alvo>` retorna `PASS`.
