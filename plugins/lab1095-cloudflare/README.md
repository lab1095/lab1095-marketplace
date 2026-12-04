# LAB1095 Cloudflare

Connects your agent to [Cloudflare's official MCP server](https://developers.cloudflare.com/agents/model-context-protocol/mcp-servers-for-cloudflare/) (`https://mcp.cloudflare.com/mcp`). It covers the whole Cloudflare API (DNS, Workers, tunnels, Zero Trust, and more) and the Cloudflare documentation.

You sign in with your own Cloudflare account, and the agent gets only the permissions you approve. The skill tells the agent to start read-only and ask before any change.

## Install

### Claude Code

```sh
claude plugin marketplace add lab1095/lab1095-marketplace
claude plugin install lab1095-cloudflare@lab1095-marketplace
```

Run `/mcp` and sign in to `cloudflare`.

### Codex

Add the repository as a plugin marketplace and choose `lab1095-cloudflare`. Sign in when Codex asks.

### Rakazo

1. Open **Connect apps**, search for `LAB1095`, and choose **Add** on **LAB1095 Cloudflare**. On instances without the catalog entry, choose **+ → From GitHub** and paste `https://github.com/lab1095/lab1095-marketplace/tree/main/plugins/lab1095-cloudflare`.
2. Choose **Connect**, then **Sign in** and approve access in Cloudflare.
3. Choose **Add skills**. **Connect** installs only the server; the skill is added separately.
4. The server starts with no bots. Open **+ → Manage MCP servers** and change `lab1095-cloudflare: cloudflare` from **No bots** to **All bots**.

Do not choose **Install for organization**: it shares one login.
