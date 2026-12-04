# Releases

Version each plugin independently using Semantic Versioning. Update its manifests, any marketplace entries, and its curated changelog together. Follow Keep a Changelog 1.1.0, using the release date and user-facing sections such as `New!`, `Fixed`, and `Other stuff`.

Run `bun run validate` and `bun run test`, and ensure CI passes. After review and merge, create a plain annotated tag named `<plugin>@<version>` on the release commit, for example `git tag -a lab1095-design-system@1.1.0 -m 'lab1095-design-system 1.1.0'`. No signing workflow is required.
