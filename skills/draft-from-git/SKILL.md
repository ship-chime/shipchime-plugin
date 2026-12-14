---
name: draft-from-git
description: Draft a release in ShipChime from this repository's git history since the last version tag. Use when someone in a code repository asks to draft or write release notes for a new version, or to turn recent commits or merged pull requests into a changelog.
---

# Draft a release from git history

Use this in a code repository, with the ShipChime MCP tools connected. Follow the `release-notes` skill for how to write the notes.

1. **Find the range.** Find the latest version tag (`git describe --tags --abbrev=0`, or `git tag --sort=-v:refname`), and list what changed since it: `git log <tag>..HEAD --no-merges --pretty=format:'%h %s'`. With no tag, ask the person where to start. If the person names a range or a version, use theirs.
2. **Read the changes.** Use the commit messages, and the merged pull requests' titles and descriptions if you can read them. Open a diff only when a message doesn't say what changed. Skip changes users won't notice: refactors, tests, CI, dependency bumps.
3. **Group them** into entries of type `new`, `improved`, `fixed`, `security` or `deprecated`, one user-visible change each, in plain words.
4. **Pick the project and version.** Call `list_projects` and choose the project this repository ships (ask if it isn't clear). Use the version the person gives you, or propose the next one from the tag and the kinds of change (a breaking change, a new feature, or only fixes), and confirm it.
5. **Find the ideas it ships.** If the `ideas_search` tool is there, search with each change's main words, as the `release-notes` skill says. Keep the ideas the release really ships, and ask when a match isn't clear.
6. **Draft it.** Call `changelog_create_release` (with an `idempotencyKey` such as `draft-<version>`, and the ideas' ids as `ideaIds`), then `changelog_create_entry` for each change with the release's `releaseId`.
7. **Update the docs it changes.** If the `docs_search` tool is there, find the page each change that alters how something works describes, and change it with `docs_update_page`, passing the release's id as `releaseId`, as the `update-docs` skill says.
8. **Hand it over.** Show the person the release and its entries, then call `changelog_submit_for_review` and give them the `dashboardUrl`. Publish only if they ask and the connection allows it.
