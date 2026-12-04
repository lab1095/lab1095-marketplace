# LAB1095 Workspace

Rakazo only for now: these MCP relays currently accept only Rakazo's OAuth callback. They are not listed in the Claude or Codex marketplaces.

The plugin connects four servers:

- **Gmail:** read and manage email.
- **Google Calendar:** check availability and manage events.
- **Google Drive:** find and work with files.
- **Slack:** find and participate in team conversations in LAB1095 (`lab1095-workspace.slack.com`).

## Connect in Rakazo

1. If you previously added any of these servers manually by URL, delete those connections first to avoid duplicates.
2. Choose **Connect apps → + → From GitHub**.
3. Paste `https://github.com/lab1095/lab1095-marketplace/tree/main/plugins/lab1095-workspace`.
4. Choose **Connect** and sign in on each server.

Do not choose **Install for organization**: it shares one login.
