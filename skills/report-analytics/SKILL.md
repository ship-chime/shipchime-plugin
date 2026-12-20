---
name: report-analytics
description: Report how a product's pages in ShipChime were read, by people and by AI agents, with its MCP tools. Use when someone asks how many people read a release, how a release or docs page landed, which pages AI agents read most, where readers came from, or for a report on the changelog, docs or ideas.
---

# Report how pages were read

ShipChime counts how a product's public pages are read: its releases, changelog entries, docs pages and ideas, on its own pages and inside the product's app. You read the numbers with `analytics_get` and report them; you don't change anything. You work in the one product the person chose when they connected you.

## Find what to ask about

`analytics_get` takes an id, not a name, and one at most:

- **A release:** call `list_projects`, then `changelog_list_releases` with the project's id, and pass the release's id as `releaseId`.
- **A changelog entry:** its id as `entryId`, from its release or from `changelog_list_entries`.
- **A docs page:** find it with `docs_search` and pass its id as `pageId`.
- **An idea:** find it with `ideas_search` and pass its id, not its number, as `ideaId`.
- **The whole product:** pass no id. `projectId` keeps to one project.

To compare two releases, call it once for each.

## Pick the days

- Without `from` and `to`, it's the last 30 days. Both are UTC days (`YYYY-MM-DD`), both counted, 400 days at most.
- For "since it came out", start on the release's `publishedAt` day.
- The product's numbers have `countingSince`, the first day ShipChime counted. Before it there are no numbers, which isn't the same as no readers: say so.

## Read the numbers right

- `views` are people's views, and `visitors` the people behind them.
- `aiReads` are AI agents reading the page, such as ChatGPT or Claude fetching it to answer someone. `aiApps` splits them by app, most first. `aiFormats` says how they read: the page, its Markdown, or the product's reader MCP server (`mcp`).
- `channels` is where people came from: `search`, `social`, `email`, another `website`, straight in (`direct`), inside the product's app (`app`) and so on. `ai` there means people who followed a link in an AI app's answer, not the agents' own reads.
- `appViews` is the part of `views` inside the product's app, through the Embed SDK. A release's or entry's `popup` says how often its pop-up was shown, clicked and dismissed. An idea's `votes` are the votes it got in those days.
- For the product: `totals` against `previousTotals` (the same number of days just before), and `mostRead`, the 5 most read by people's views.
- The team's own views aren't counted, so every number is readers'.

## Write it

- Report only the numbers `analytics_get` returned, with their days. Compare them with each other (this release against the last, this month against the one before), but never invent a benchmark, a cause or a trend they don't show. Small numbers are fine: say them plainly.
- They're counts, never people: don't guess who read something.
- Link `dashboardUrl`, the product's Analytics page, for the rest.
- For a team update, pair the numbers with what shipped (the `announce-release` skill).

## What to suggest

Suggest these; don't do them unless the person asks:

- A docs page AI agents read a lot is answering people's questions: worth keeping current (the `update-docs` skill).
- A release few people saw might need an announcement (the `announce-release` skill).

## Errors

Every error has a stable `code`. `plan_feature_unavailable` means the product's plan doesn't include analytics: Trailblazer does, and on Free the person can see the last 7 days on the Analytics page in ShipChime. `insufficient_scope` means this connection can't read analytics: the person can connect again to allow it. `invalid_range` means the days are wrong (`from` after `to`, or more than 400 days), and `one_item` that you passed more than one id. `rate_limited` comes with `retryAfter` seconds: wait, then try again.
