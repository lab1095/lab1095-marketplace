# Identidade da Marca · LAB1095

Referência completa de posicionamento, ativos de marca, regras de logotipo/símbolo, co-branding, direção fotográfica, elementos assinatura e iconografia.

---

## 1. Quem é a LAB1095

- **Essência:** a LAB1095 **não é apenas um curso de IA** — posiciona-se como **"um LAB de projetos"** que tira empresas do uso disperso de ferramentas de IA e constrói uma capacidade real, governada e orientada a resultados de negócio.
- **Origem do nome:** **1.095 dias** (3 anos) — horizonte para consolidar uma prática madura de Inteligência Artificial na empresa.
- **Tagline oficial:** *Desbloqueando o Poder da IA*
- **Movimento:** **#RRIA** — *Resultados Reais com Inteligência Artificial*
- **Site e canal oficial:** `lab1095.com.br` · Instagram `@lab_1095`
- **Fundadores:** Gabriel Bilck (`gabriel@lab1095.com.br`), Eduardo Maneira (`eduardo@lab1095.com.br`)

### Três linhas de atuação

| # | Linha | O que entrega |
|---|---|---|
| 01 | **AI Belts® / Bootcamps — Treinamentos** | Formação por faixas (White → Yellow → Blue → Purple → Black) para áreas de negócio, lideranças e engenharia de IA. |
| 02 | **Consultoria — Governança de IA** | Estruturação de IA Responsável: modelo de governança, processos, toolkit, política e playbook de Gen AI (*AI Excellence Framework*). |
| 03 | **Desenvolvimento — Automações & Agents** | Squads alocados construindo aplicações e automações reais (ex.: *Laiki*, *Sólida*). |

### Metodologias e propriedade intelectual
- **SPARK** ("O PDCA da IA"): **S**can · **P**rompt (POPAF) · **A**pply · **R**eview · **K**nowledge Loop.
- **AI Belts®:** escada de capacitação em cinco níveis.
- **POPAF:** estrutura de prompting.
- **AI Excellence Framework:** framework de governança e excelência em IA.

---

## 2. Logotipo e Símbolo (Regras Inegociáveis)

### Ativos oficiais incluídos em `assets/brand/`

| Arquivo | Dimensão original | Tipo | Quando usar |
|---|---|---|---|
| `logo-color.png` | `5929 × 2921` | Lockup completo colorido (preferencial) | Fundos claros sólidos verificados (`#FFFFFF`, `#FAFAFC`). |
| `logo-white.png` | `5929 × 2921` | Lockup completo branco | Fundos escuros sólidos da marca (`#0B0B22`, `#282758`). |
| `logo-color-bg.png` | `7303 × 7303` | Lockup colorido sobre tile quadrado | Fundos fotográficos, heterogêneos ou de contraste incerto. |
| `logo-white-bg.png` | `7303 × 7303` | Lockup branco sobre tile quadrado | Fundos escuros complexos ou avatares/perfis. |
| `symbol-color.png` | `2253 × 2921` | Símbolo isolado (cadeado + sparkle) colorido | Tamanhos reduzidos, rodapés, cabeçalhos, marcas d'água, ícones de app sobre fundo claro. |
| `symbol-white.png` | `2253 × 2921` | Símbolo isolado branco | Rodapés, cabeçalhos, capas e peças sobre fundo escuro. |
| `spark-mark.svg` | `32 × 32` (vetorial) | Apenas o sparkle de 4 pontas + 2 estrelas | Acento decorativo em heróis e interior do Lock-Slider. **Não substitui o cadeado.** |

### Regra crítica de formato (PNG vs SVG)
- **NUNCA redesenhe o cadeado ou o logotipo em SVG/vetor.** A marca não disponibiliza SVG oficial do logotipo/cadeado. Use **sempre** os arquivos PNG oficiais (`assets/brand/`), preservando a proporção original.
- Apenas o **sparkle isolado** (estrela de 4 pontas com duas estrelas menores) pode ser renderizado em vetor (`assets/brand/spark-mark.svg`).
- Para entregas web otimizadas, derive versões proporcionais em PNG transparente (ex.: até `1200 px` de largura para lockups e `512 px` para símbolos) mantendo a nitidez Retina sem servir arquivos de `5929 px` desnecessariamente.

### Área de respiro e tamanhos mínimos

| Parâmetro | Regra oficial |
|---|---|
| **Área de respiro (clear space)** | Mínimo de **0,5 × altura do cadeado** em todos os quatro lados. |
| **Largura mínima do lockup completo** | **96 px** (digital) / **25 mm** (impresso). |
| **Tamanho mínimo do símbolo isolado** | **24 px** em ambas as dimensões (digital) / **8 mm** (impresso). |
| **Exceção de favicon** | Favicon de navegador (`32×32` / `16×16`) pode usar `symbol-color.png` centralizado em canvas quadrado branco; não substitui a regra mínima de `24 px` no conteúdo da página. |

### Usos proibidos da marca
- Redesenhar ou vetorizar o cadeado/logotipo manualmente.
- Recolorir o logotipo/símbolo para qualquer cor além das versões oficiais `color` e `white`.
- Distorcer proporções, inclinar, rotacionar, cortar ou aplicar sombras/brilhos externos sobre o logotipo.
- Aplicar a versão transparente diretamente sobre fotografia sem scrim ou sem a variante `-bg`.
- Alterar a tipografia do wordmark (`LAB` em DM Sans Regular 400; `1095` em DM Sans Medium 500).

### Acessibilidade do logotipo
- Quando identifica a empresa de forma informativa: `alt="LAB1095"`.
- Quando repetido de forma meramente decorativa/ornamental (ex.: rodapé repetido quando o cabeçalho já anuncia LAB1095): `alt=""` e `aria-hidden="true"`.

---

## 3. Co-branding com Clientes

Em workshops, relatórios conjuntos, propostas personalizadas e decks in-company:
- **Separação visual:** posicione o logotipo do cliente e o da LAB1095 com um divisor vertical sutil (`1 px`, `#D4D4DC` no claro ou `rgba(255,255,255,0.22)` no escuro) e **equilíbrio ótico de altura** (não de largura).
- **Respeito à hierarquia:** mantenha a paleta principal da LAB1095 para a estrutura da peça; nunca misture o logotipo do cliente dentro da área de respiro do cadeado LAB1095.
- **White-label:** se um projeto for contratualmente white-label de cliente, a identidade do cliente substitui integralmente a da LAB1095 (nenhuma marca LAB1095 aparece).

---

## 4. Elementos Assinatura

### 4.1 Lock-Slider (elemento gráfico mais reconhecível após o logotipo)
Usado como CTA ancorado na base de cards sociais, carrosséis e banners de destaque:
- **Formato:** cápsula stadium (`border-radius: 999px`), altura proporcional (ex.: `64–110 px` em social `1080×1350`, `48–60 px` em web).
- **Borda:** `1 px solid rgba(255,255,255,0.22)` no escuro; `1 px solid rgba(40,39,88,0.16)` no claro.
- **Preenchimento interno esquerdo (~38% da largura):** gradiente `--grad-lock` (`#14ABDD 0% → #2D4B9B 45% → #44378D 80% → transparente 100%`).
- **Ícone à esquerda (sobre o gradiente):** símbolo de cadeado aberto (em produtos web/app rigorosos, prefira `symbol-white.png` oficial para respeitar a regra de não redesenhar o cadeado).
- **Rótulo opcional (centro-esquerda):** Avenir Next Regular, sentence case (ex.: *"Entenda…"*).
- **Indicador à direita:** seta fina (`→`) para CTA/navegação ou **SparkMark** para abertura de carrossel.

### 4.2 Faixa de Marca (`brand-stripe`)
- Filete fino de `4–6 px` no topo de capas (decks, relatórios, propostas, landing heroes) usando `--grad-brand` (`#14ABDD → #2D4B9B → #44378D → #8D388D`).
- **Nunca** expandir `--grad-brand` para cobrir o fundo inteiro de uma página ou slide.

### 4.3 Pílula de Título (`TitlePill`)
- Bloco azul royal sólido (`#2D4B9B`), cantos `8 px`, texto branco `Avenir Bold` sublinhado (`2 px`, offset `4 px`). Usado para categorizar seções/blocos em decks e documentos.

---

## 5. Direção Fotográfica e Ilustração

- **Fotografia aprovada:** cinematográfica, alto contraste, temperatura **azul-fria** (conceitos visuais fortes: dados/probabilidade, tecnologia, cérebro/neon, humano + robô, vidro canelado, arquitetura moderna).
- **Legibilidade sobre foto:** aplique sempre um scrim/gradiente preto ou navy profundo nos **40–60% inferiores** (ou lado do texto) antes de sobrepor tipografia branca.
- **Proibido:**
  - Stock photos clichês (apertos de mão corporativos, pessoas apontando para telas genéricas).
  - Ilustrações desenhadas à mão, estilo cartoon/flat infantil ou vetores genéricos de bancos gratuitos.
  - Texturas repetitivas, papel envelhecido, ruído/grão (*grain*) ou padrões de fundo.
  - "AI-purple" clichê (lavagens roxas difusas/pastel cobrindo a tela toda).

---

## 6. Iconografia

- A LAB1095 **não possui família proprietária de ícones de interface**.
- **Padrão recomendado (substituição explícita):**
  - **Lucide** (`stroke-width: 1.5–2px`) ou **Hugeicons** (`stroke-width: 2px`), sempre em estilo geométrico limpo, traço consistente e cor da paleta LAB1095 (`#282758`, `#2D4B9B`, `#14ABDD` ou `#FFFFFF`).
  - Escolha **uma única** biblioteca por produto/material — nunca misture estilos (filled + outline + duotone).
- **Ícones nunca substituem a marca:** não troque o símbolo PNG oficial por ícones genéricos de cadeado de bibliotecas.
- **Marcadores de lista:** pontos sólidos (`•`) ou numerais em círculo na paleta oficial.
- **Emojis:** **estritamente proibidos** como ícones conceituais em slides, documentos, propostas, relatórios, diagramas e interfaces web/app. Permitidos apenas com moderação como marcadores de legenda em redes sociais (`🔒`, `🚀`, `👇`, `✨`).
