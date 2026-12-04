# LAB1095 Marketplace

> **Resultados Reais com Inteligência Artificial.** Movimento **#RRIA**.

Repositório privado oficial da **LAB1095** para distribuição versionada de plugins multi-agente (Claude Code, Google Antigravity e padrão aberto Agent Skills).

## Plugins disponíveis

| Plugin | Versão | Descrição |
|---|---|---|
| [`lab1095-design-system`](./plugins/lab1095-design-system/) | `1.0.0` | Design System completo da LAB1095 para qualquer material visual corporativo (identidade, tokens W3C/CSS/Tailwind, ativos oficiais, tom de voz, playbooks multi-canal e auditor CLI). |

## Como instalar

### Claude Code / Claude Desktop

```bash
claude plugin marketplace add lab1095/lab1095-marketplace
claude plugin install lab1095-design-system@lab1095-marketplace
```

Ou dentro de uma sessão do Claude Code:

```text
/plugin marketplace add lab1095/lab1095-marketplace
/plugin install lab1095-design-system --marketplace lab1095/lab1095-marketplace
```

Para instalar no escopo de um repositório específico da equipe (compartilhando em `.claude/settings.json`):

```bash
claude plugin marketplace add lab1095/lab1095-marketplace --scope project
claude plugin install lab1095-design-system@lab1095-marketplace --scope project
```

### Google Antigravity (`agy`)

Instale o plugin diretamente do GitHub:

```bash
agy plugin install https://github.com/lab1095/lab1095-marketplace/tree/main/plugins/lab1095-design-system
```

Ou, para carregar automaticamente todos os plugins do repositório via clone local (efeito marketplace com `git pull`), adicione em `~/.gemini/config/plugins.json`:

```json
{
  "entries": [
    { "path": "/caminho/para/lab1095-marketplace/plugins" }
  ]
}
```

### Outros agentes (Codex, Cursor, Gemini CLI — sem vendor lock-in)

Cada plugin expõe suas skills no padrão aberto **Agent Skills** sob `plugins/<plugin>/skills/<skill>/`. Após clonar o repositório, crie um symlink ou copie a pasta da skill:

```bash
ln -s "$(pwd)/plugins/lab1095-design-system/skills/lab1095-design-system" ~/.agents/skills/lab1095-design-system
```

## Estrutura do repositório

```text
lab1095-marketplace/
├── .claude-plugin/
│   └── marketplace.json                # Catálogo oficial da LAB1095
├── plugins/
│   └── lab1095-design-system/          # Plugin isolado, versionado e multi-provider
│       ├── .claude-plugin/plugin.json  # Manifesto Claude Code / Desktop
│       ├── .antigravity-plugin/plugin.json # Manifesto Google Antigravity
│       ├── icon.png                    # Ícone oficial 512x512 derivado de symbol-color.png
│       ├── LICENSE
│       ├── README.md
│       └── skills/
│           └── lab1095-design-system/
├── LICENSE
└── README.md
```

## Como adicionar um novo plugin

1. Crie uma nova pasta isolada em `plugins/lab1095-<capacidade>/` com `.claude-plugin/plugin.json`, `.antigravity-plugin/plugin.json`, `icon.png`, `README.md`, `LICENSE` e os componentes (`skills/`, `.mcp.json` / `mcp_config.json`, etc.).
2. Registre a entrada correspondente em `.claude-plugin/marketplace.json` com `"source": "./plugins/lab1095-<capacidade>"`.
3. Valide catálogo e plugin antes de abrir PR:
   ```bash
   claude plugin validate . --strict
   claude plugin validate ./plugins/lab1095-<capacidade> --profile directory --strict
   agy plugin validate ./plugins/lab1095-<capacidade>
   ```
