# LAB1095 Design System · Agent Skill (Portátil / Zero Vendor Lock-in)

Skill completa de identidade visual e design system da **LAB1095**, empacotada no padrão aberto **Agent Skills (`SKILL.md`)**, independente de ferramenta, LLM ou framework de UI.

## Como usar em qualquer agente ou ferramenta

Esta pasta é autocontida (documentação, tokens, fontes, logos PNG, `spark-mark.svg` e script de auditoria). Copie ou crie um symlink para o diretório de skills da sua ferramenta preferida:

- **Padrão aberto multi-agente (`~/.agents/skills` — Codex, Antigravity, agentes compatíveis):**
  ```bash
  ln -s "$(pwd)" ~/.agents/skills/lab1095-design-system
  ```
- **Claude Code (global ou por projeto):**
  ```bash
  ln -s "$(pwd)" ~/.claude/skills/lab1095-design-system
  # ou por projeto: .claude/skills/lab1095-design-system
  ```
- **Cursor / Windsurf / Copilot / Gemini CLI:**
  ```bash
  # copiar ou linkar para .cursor/skills/, .gemini/antigravity/skills/ ou pasta equivalente
  ```
- **Uso sem agente (designers e desenvolvedores):**
  - Importe `tokens/lab1095.tokens.json` (W3C DTCG) no Figma (Tokens Studio), Style Dictionary ou scripts Python/PPTX/PDF.
  - Importe `tokens/fonts.css`, `tokens/tokens.css` e `tokens/base.css` (ou `tokens/tailwind-v4.css`) em qualquer projeto web/HTML.
  - Valide entregas com `node scripts/audit-brand.mjs <arquivo-ou-pasta>`.

## Licença de fontes
Os arquivos `.otf` de **Avenir Next LT Pro** pertencem à Linotype e acompanham a skill para uso interno da marca. Para distribuição pública na web, confirme a cobertura de licença ou utilize os fallbacks livres oficiais incluídos/aprovados (**DM Sans** ou **Inter**).
