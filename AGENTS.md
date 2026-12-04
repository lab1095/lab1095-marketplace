# Repository instructions

This is a public plugin distribution repository. Never add secrets, credentials, customer or client data, private application source, internal URLs other than the published MCP endpoints, or licensed fonts. Only distributable manifests, skills, assets, documentation, and validation belong here.

Each plugin lives in `plugins/<name>` and uses Agent Plugins 1.0 manifests and Agent Skills under `skills/<name>/SKILL.md`. Keep all manifest and marketplace versions consistent per plugin. Keep Claude manifests compatible and place OpenAI metadata under `extensions.com.openai`. Maintain a curated changelog and use SemVer per plugin. Run `bun run validate` and `bun run test` before committing; CI runs Claude validation.

Use conventional commits with kebab-case scopes of at most 20 characters. Never rewrite history or push without authorization. Review changes before release; do not auto-merge.
