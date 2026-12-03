# ShipChime

The `shipchime` MCP server holds a product's releases and changelog. You work in the one product the person chose when they connected.

- Find the project with `list_projects`, then draft a release with `changelog_create_release` (a version that matches the project's versioning, a title and notes in Markdown) and add each change with `changelog_create_entry`, passing the release's `releaseId`. An entry's `type` is `new`, `improved`, `fixed`, `security` or `deprecated`.
- Write for the product's users, one change per entry, and only describe changes you were given or can see in the repository. Never invent a change, a version or a date.
- Pass an `idempotencyKey` when you create something, so a retry can't create it twice.
- Drafts go to the review queue: call `changelog_submit_for_review` and give the person the `dashboardUrl`. Publish only when they ask, and only if the connection allows it.
- To edit, read first (`changelog_get_release`, `changelog_get_entry`), then pass that `revision` to `changelog_update_release` or `changelog_update_entry`.
- On `rate_limited`, wait `retryAfter` seconds before trying again.
