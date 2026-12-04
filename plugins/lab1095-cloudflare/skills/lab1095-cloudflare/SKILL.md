---
name: lab1095-cloudflare
description: Use Cloudflare's official MCP server to inspect and manage LAB1095 Cloudflare resources such as DNS, Workers, tunnels, and Zero Trust.
---

# LAB1095 Cloudflare

Use the `cloudflare` tools to work with the Cloudflare API and documentation. They act with the signed-in user's own Cloudflare permissions.

- Start read-only: list accounts, zones, records, Workers, or tunnels before proposing a change.
- Confirm the account and zone (for example `lab1095.dev`) before acting; LAB1095 may have more than one.
- Always show the exact change and ask the user before creating, editing, or deleting anything (DNS records, Workers, tunnels, Access policies, rules).
- Never print API tokens, tunnel tokens, or other secrets in the chat.
- For "how do I" questions, search the Cloudflare documentation through the same tools before answering.
