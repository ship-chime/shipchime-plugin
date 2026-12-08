---
name: announce-release
description: Write announcements and summaries of what a product shipped, from its published releases in ShipChime. Use when someone asks what shipped recently or in a given period, or for an announcement, email, social post, in-app message or team update about a release.
---

# Announce what shipped

ShipChime holds a product's releases. You read them with its MCP tools and write what the person asks for; you don't publish, post or send anything. You work in the one product the person chose when they connected you.

## Find the releases

1. Call `list_projects`. If the person names a project, use it; if they ask about the whole product, read each project.
2. Call `changelog_list_releases` with the project's id and `state: "published"`. Releases come newest first, with their entries; page through with `nextCursor` to reach earlier ones. Keep the version or the dates the person asked about (`publishedAt`).
3. If a release's `notesTruncated` is true, call `changelog_get_release` for its full notes.

Only published releases are news. If the person asks about a draft, say it isn't out yet. Write about it only if they ask you to prepare an announcement ahead of the release, and say in your answer that it isn't published.

## Write it

- Lead with what users can do now, then what works better, then what's fixed. Leave out changes users won't notice.
- Use only what the releases say. Never add a feature, number, date, customer or quote that isn't there.
- Fit the format the person asked for: a social post short and plain; an email or blog post with a line or two on each change; a team update grouped by project; an in-app message in one or two sentences. Match the tone of the product's release notes.
- Link each release's `publicUrl`, so readers can see all of it. If the release shipped ideas (`ideas`), say so: the people who asked for them like to hear it.
- Leave posting and sending to the person.

## Summaries

For "what did we ship", list each release newest first, with its project, version, date, a line on what it brought and its `publicUrl`.

## Errors

`rate_limited` comes with `retryAfter` seconds: wait, then try again.
