# LAB1095 Marketplace

Public distribution repository for LAB1095 agent plugins. Content is proprietary; see [LICENSE](LICENSE).

| Plugin | Version | Purpose |
| --- | --- | --- |
| [LAB1095 Design System](plugins/lab1095-design-system/) | 1.1.0 | Brand identity, tokens, assets, and guidance. |
| [LAB1095 Workspace](plugins/lab1095-workspace/) | 1.0.0 | Gmail, Calendar, Drive, and Slack. Rakazo only for now. |
| [LAB1095 Cloudflare](plugins/lab1095-cloudflare/) | 1.0.0 | Cloudflare's official MCP server: DNS, Workers, tunnels, and docs. |

## Install

### Claude Code

```sh
claude plugin marketplace add lab1095/lab1095-marketplace
claude plugin install lab1095-design-system@lab1095-marketplace
claude plugin install lab1095-cloudflare@lab1095-marketplace
```

### Codex

Add the repository as a plugin marketplace in Codex and choose `lab1095-design-system` or `lab1095-cloudflare`. The marketplace manifest is at `.agents/plugins/marketplace.json`.

### Google Antigravity

Add the design system using `https://github.com/lab1095/lab1095-marketplace/plugins/lab1095-design-system` as the GitHub plugin URL.

### Rakazo

Use **Connect apps → + → From GitHub** and paste a plugin folder link:

- Design system: `https://github.com/lab1095/lab1095-marketplace/tree/main/plugins/lab1095-design-system`
- Workspace: `https://github.com/lab1095/lab1095-marketplace/tree/main/plugins/lab1095-workspace`
- Cloudflare: `https://github.com/lab1095/lab1095-marketplace/tree/main/plugins/lab1095-cloudflare`

Rakazo installs only the skill text. The design system assets, tokens, and scripts are available in Claude Code, Codex, and Antigravity but not in Rakazo. For workspace connections choose **Connect**, then sign in to each server. See the [workspace instructions](plugins/lab1095-workspace/README.md). Workspace is Rakazo only for now because its relays accept only Rakazo's OAuth callback.

## Contributing

Follow [AGENTS.md](AGENTS.md), use scoped conventional commits, update the relevant plugin changelog and version, and run `bun run validate` and `bun run test`. See [RELEASING.md](RELEASING.md).
