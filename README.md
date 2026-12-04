# LAB1095 Marketplace

> **Resultados Reais com Inteligência Artificial.** Movimento **#RRIA**.

Repositório privado oficial da **LAB1095** para distribuição versionada de plugins, skills portáteis (padrão aberto Agent Skills) e conectores internos.

## Plugins disponíveis

| Plugin | Versão | Descrição |
|---|---|---|
| [`design-system`](./plugins/design-system/) | `1.0.0` | Design System completo da LAB1095 para qualquer material visual corporativo (identidade, tokens W3C/CSS/Tailwind, ativos oficiais, tom de voz, playbooks multi-canal e auditor CLI). |

## Como instalar

### Claude Code / Claude Desktop

```bash
claude plugin marketplace add lab1095/lab1095-marketplace
claude plugin install design-system@lab1095-marketplace
```

Ou dentro de uma sessão do Claude Code:

```text
/plugin marketplace add lab1095/lab1095-marketplace
/plugin install design-system --marketplace lab1095/lab1095-marketplace
```

Para instalar no escopo de um repositório específico da equipe (compartilhando em `.claude/settings.json`):

```bash
claude plugin marketplace add lab1095/lab1095-marketplace --scope project
claude plugin install design-system@lab1095-marketplace --scope project
```

### Outros agentes (Codex, Antigravity, Cursor, Gemini CLI — sem vendor lock-in)

Cada plugin expõe suas skills no padrão aberto **Agent Skills** sob `plugins/<plugin>/skills/<skill>/`. Após clonar o repositório, basta criar um symlink ou copiar a pasta da skill para o diretório do seu agente:

```bash
ln -s "$(pwd)/plugins/design-system/skills/lab1095-design-system" ~/.agents/skills/lab1095-design-system
```

## Estrutura do repositório

```text
lab1095-marketplace/
├── .claude-plugin/
│   └── marketplace.json         # Catálogo oficial da LAB1095
├── plugins/
│   └── design-system/           # Plugin isolado e versionado
│       ├── .claude-plugin/
│       │   └── plugin.json
│       ├── icon.png             # Ícone oficial 512x512 derivado de symbol-color.png
│       ├── LICENSE
│       ├── README.md
│       └── skills/
│           └── lab1095-design-system/
├── LICENSE
└── README.md
```

## Como adicionar um novo plugin

1. Crie uma nova pasta isolada em `plugins/<nome-do-plugin>/` com `.claude-plugin/plugin.json`, `icon.png`, `README.md`, `LICENSE` e os componentes (`skills/`, `.mcp.json`, etc.).
2. Registre a entrada correspondente em `.claude-plugin/marketplace.json` com `"source": "./plugins/<nome-do-plugin>"`.
3. Valide catálogo e plugin antes de abrir PR:
   ```bash
   claude plugin validate . --strict
   claude plugin validate ./plugins/<nome-do-plugin> --strict
   ```
