# LAB1095 Workspace

Rakazo only for now: these MCP relays currently accept only Rakazo's OAuth callback. They are not listed in the Claude or Codex marketplaces.

The plugin connects two servers:

- **Google** (one sign-in): Gmail, Google Calendar, Google Drive, Google Docs, Google Sheets, and Google Slides. The relay at `https://mcp.lab1095.dev/google` serves the tools of Google's six official MCP servers as one.
- **Slack:** find and participate in team conversations in LAB1095 (`lab1095-workspace.slack.com`).

## Connect in Rakazo

1. If you previously added any of these servers manually by URL, delete those connections first to avoid duplicates.
2. Open **Connect apps**, search for `LAB1095`, and choose **Add** on **LAB1095 Workspace**. On instances without the catalog entry, choose **+ → From GitHub** and paste `https://github.com/lab1095/lab1095-marketplace/tree/main/plugins/lab1095-workspace`.
3. Choose **Connect**, then **Sign in** on both servers (Google, then Slack).
4. Choose **Add skills**. **Connect** installs only the servers; the skill is added separately.
5. The servers start with no bots. Open **+ → Manage MCP servers** and change each `lab1095-workspace` server from **No bots** to **All bots**. (Or press **Use in this bot** on each server to enable it for the current bot only.)
6. Test it: ask your bot for your unread email count, your next meeting, three Slack channel names, and to add a line to a test Google Doc.

Do not choose **Install for organization**: it shares one login.

## Guided setup

After **Add skills**, type `me ajuda a configurar` (or `/lab1095-setup`) in the bot's chat. The `lab1095-setup` skill checks which apps are signed in, creates the two daily routines, optionally adds LAB1095 instructions, sends a WhatsApp Web QR print to scan, and ends with a checklist.
