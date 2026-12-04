# Releasing plugins

Each plugin is versioned independently with Semantic Versioning.

## Preparation

- Update the plugin's version across its manifests and marketplace entries.
- Update its curated changelog using Keep a Changelog 1.1.0, the release date, and user-facing sections such as `New!`, `Fixed`, and `Other stuff`.
- Keep repository content in English and never commit Avenir Next LT Pro files.
- Run `bun run validate` and `bun run test`, and ensure CI passes.
- Prepare releases through review; never auto-merge.

## Publication

- After review and merge, create a plain annotated tag named `<plugin>@<version>` on the release commit.
- For example: `git tag -a lab1095-design-system@1.1.0 -m 'lab1095-design-system 1.1.0'`.
- Update changelog comparison links for the next release. No signing workflow is required.
