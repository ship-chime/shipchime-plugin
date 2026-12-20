# ShipChime for AI agents

[ShipChime](https://shipchime.com) is one home for everything a software company ships: versioned releases, a changelog, help docs, ideas, a public roadmap and live status. This repository connects AI agents to it. Claude, ChatGPT, Gemini CLI, OpenClaw and other agents can read your product's releases and changelog, draft new releases and changelog entries from your work, and send them to your team's review queue. They can also search the ideas your readers and team suggest, add new ones, merge duplicates and link ideas to the release that ships them. And they can search, write and update your product's help docs, so a page changes with the release that changes it. On the Trailblazer plan, they can also tell you how your pages were read: how many people viewed them, where those people came from, and which AI agents read them.

The agent signs in as you, works in the one product you choose, and never does more than you can. By default, a person approves every draft, and every docs page and change, before it's public. If you publish in that product yourself, you can also let the agent publish when you connect, and if you can change its ideas, let it move them on your roadmap. Everything it writes is marked "Drafted by AI".

The MCP server's address is `https://mcp.shipchime.com/mcp`. Read [Connect your AI agent to ShipChime](https://shipchime.com/mcp) for every way to connect.

## What's here

| Path | For |
| --- | --- |
| `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json` | Claude Code, and Claude's plugin directory |
| `plugin.json`, `mcp.json`, `assets/` | ChatGPT (an agent plugin) |
| `gemini-extension.json`, `GEMINI.md` | Gemini CLI |
| `openclaw.plugin.json`, `package.json`, `index.js` | OpenClaw, and ClawHub's plugin registry |
| `skills/release-notes` | How to write release notes and changelog entries with ShipChime's tools, link the ideas a release ships, and update the docs it changes |
| `skills/draft-from-git` | Draft a release from a repository's git history since the last tag, with its docs changes |
| `skills/update-docs` | Find and update the docs page a change alters, or add one, and ship it with the release |
| `skills/announce-release` | Write an announcement, email, post or summary of what shipped, from published releases |
| `skills/capture-feedback` | Turn customer feedback into ideas, without duplicates or customers' personal details |
| `skills/tidy-ideas` | Find duplicate ideas and merge them, with the person's yes for each |
| `skills/update-roadmap` | Move ideas between the roadmap's columns, confirming each move |
| `skills/report-analytics` | Say how a product's pages were read, by people and AI agents, from its analytics |

## Install

**Claude Code**

```bash
claude plugin marketplace add ship-chime/shipchime-plugin
claude plugin install shipchime@shipchime
```

Then run `/mcp` to sign in to ShipChime. Ask "Draft release notes for 2.4.0 from the commits since the last tag", "Log this customer's request as an idea", "We've started dark mode: update the roadmap", "Update the docs for this change", "Write a post about our latest release" or "How many people read our latest release?", or run a skill such as `/shipchime:draft-from-git`.

**Claude on the web, desktop and mobile:** add a custom connector with the address above.

**ChatGPT:** add ShipChime as a connector in ChatGPT's settings, with the address above.

**Gemini CLI**

```bash
gemini extensions install https://github.com/ship-chime/shipchime-plugin
```

**OpenClaw:** install the plugin from [ClawHub](https://clawhub.ai/iammuneeb/plugins/shipchime) (OpenClaw 2026.12.5 or later).

```bash
openclaw plugins install @iammuneeb/shipchime
openclaw mcp login shipchime
```

With the Gateway running, the second command prints a link to sign in to ShipChime. Then ask your agent to draft release notes, update the docs, log feedback as ideas, update the roadmap or say how your pages were read, as with Claude Code above.

**Anything else** that takes remote MCP servers with OAuth:

```json
{ "mcpServers": { "shipchime": { "url": "https://mcp.shipchime.com/mcp" } } }
```

## Privacy and support

ShipChime receives only what the agent sends to its tools, such as a draft's text, never the rest of your conversation. You can disconnect an agent at any time from your account page in ShipChime. Read the [privacy policy](https://shipchime.com/privacy) and the [terms](https://shipchime.com/terms). For help, email [support@shipchime.com](mailto:support@shipchime.com).

## Licence

MIT. See [LICENSE](LICENSE).
