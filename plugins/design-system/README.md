# LAB1095 Design System

Plugin oficial da **LAB1095** (*Desbloqueando o Poder da IA* · Movimento **#RRIA**) que empacota a skill portátil `lab1095-design-system`, os tokens universais, os ativos oficiais de marca (logotipos PNG, símbolo, `spark-mark.svg`, fontes) e o auditor CLI de conformidade visual.

## Instalação

### Claude Code / Claude Desktop

Registre o marketplace privado da LAB1095 e instale o plugin:

```bash
/plugin marketplace add lab1095/lab1095-marketplace
/plugin install design-system --marketplace lab1095/lab1095-marketplace
```

Ou via terminal:

```bash
claude plugin marketplace add lab1095/lab1095-marketplace
claude plugin install design-system@lab1095-marketplace
```

### Outros agentes (sem vendor lock-in)

A skill em `skills/lab1095-design-system/` segue o padrão aberto **Agent Skills** e pode ser linkada ou copiada diretamente para `~/.agents/skills/`, `.cursor/skills/`, `.gemini/antigravity/skills/` ou qualquer ambiente compatível.

## O que vem no pacote

- **Skill `lab1095-design-system`:** regras completas de identidade visual, paleta (HEX/RGB/HSL/OKLCH/CMYK), tipografia, tom de voz, componentes, dataviz, movimento e playbooks para slides, PDFs/propostas, one-pagers, certificados, web/apps, social, e-mails e diagramas.
- **Tokens universais (`tokens/`):** W3C DTCG JSON (`lab1095.tokens.json`), CSS Custom Properties (`tokens.css`, `fonts.css`, `base.css`) e preset opcional Tailwind CSS v4 (`tailwind-v4.css`).
- **Ativos oficiais (`assets/`):** 6 arquivos PNG oficiais de marca (`logo-*`, `symbol-*`), `spark-mark.svg` e fontes oficiais.
- **Auditoria (`scripts/audit-brand.mjs`):** auditor Node.js zero-dependências para validar entregas contra a paleta, tipografia e regras de marca.
