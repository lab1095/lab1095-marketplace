# Changelog

All notable changes to the LAB1095 Workspace plugin are documented here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this plugin uses [Semantic Versioning](https://semver.org/spec/v2.0.0/).

## [Unreleased]

## [1.3.0] - 2026-12-18

### Changed

- One Google connector, `https://mcp.lab1095.dev/google`, replaces the six Google servers. Sign in to Google once for Gmail, Calendar, Drive, Docs, Sheets, and Slides. Existing Rakazo users sign in to Google once more.
- The setup skill checks two apps: Google and Slack.

## [1.2.1] - 2026-12-18

### Fixed

- The Claude Code manifests now include Google Docs, Google Sheets, and Google Slides, matching 1.2.0.

## [1.2.0] - 2026-12-18

### Added

- Google Docs, Google Sheets, and Google Slides servers, served from the single host `https://mcp.lab1095.dev/<tool>`.

## [1.1.1] - 2026-12-05

### Fixed

- `lab1095-setup` no longer tries an in-chat connect card for Gmail, Google Calendar, Google Drive, or Slack. It goes straight to the Connect apps link.
- `lab1095-setup` sends links and steps in a normal message before the choice buttons, so links are clickable.

## [1.1.0] - 2026-12-05

### New!

- Added the `lab1095-setup` skill: the bot walks a new user through signing in to the four apps, creating the morning and end-of-day routines, adding LAB1095 instructions, connecting WhatsApp Web with a QR print, and a final checklist. Start it with "me ajuda a configurar" or `/lab1095-setup`.

## [1.0.0] - 2026-12-04

### New!

- Added Gmail, Google Calendar, Google Drive, and Slack connections through Rakazo.
- Added the LAB1095 avatar as the plugin icon.

[Unreleased]: https://github.com/lab1095/lab1095-marketplace/compare/lab1095-workspace@1.3.0...HEAD
[1.3.0]: https://github.com/lab1095/lab1095-marketplace/compare/lab1095-workspace@1.2.1...lab1095-workspace@1.3.0
[1.2.1]: https://github.com/lab1095/lab1095-marketplace/compare/lab1095-workspace@1.2.0...lab1095-workspace@1.2.1
[1.2.0]: https://github.com/lab1095/lab1095-marketplace/compare/lab1095-workspace@1.1.1...lab1095-workspace@1.2.0
[1.1.1]: https://github.com/lab1095/lab1095-marketplace/compare/lab1095-workspace@1.1.0...lab1095-workspace@1.1.1
[1.1.0]: https://github.com/lab1095/lab1095-marketplace/compare/lab1095-workspace@1.0.0...lab1095-workspace@1.1.0
[1.0.0]: https://github.com/lab1095/lab1095-marketplace/releases/tag/lab1095-workspace@1.0.0
