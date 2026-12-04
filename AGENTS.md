# Repository instructions

Public distribution repository for LAB1095 agent plugins.

## Boundaries

- Never add secrets, credentials, client or customer data, private application source, or internal URLs beyond the published MCP endpoints.
- Never commit Avenir Next LT Pro files or other licensed fonts. Distribute third-party fonts only with permission and their license texts.
- Repository content must be in English. The design system may instruct agents to write customer-facing copy in Brazilian Portuguese.
- Keep only distributable manifests, skills, assets, documentation, and validation automation here.

## Standards

- Put each plugin in `plugins/<name>` with Agent Plugins 1.0 manifests and Agent Skills under `skills/<name>/SKILL.md`.
- Skill folders contain text files only; put assets, tokens, and scripts at the plugin root.
- Keep each plugin's version consistent across its manifests and marketplace entries.
- Keep Claude manifests compatible; place OpenAI metadata under `extensions.com.openai`.
- Use Semantic Versioning per plugin and maintain a curated changelog.
- Run `bun run validate` and `bun run test`; CI runs Claude validation.

## Git

- Use conventional commits with kebab-case scopes of at most 20 characters.
- Never rewrite history or push without authorization.
- Review release changes; never auto-merge.
