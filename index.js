// OpenClaw's entry for the ShipChime plugin. ClawHub requires every native
// plugin to declare one (package.json openclaw.extensions). It registers
// nothing: the skills and ShipChime's MCP server come from openclaw.plugin.json.
export default {
  id: "shipchime",
  name: "ShipChime",
  description:
    "Draft release notes, changelog entries and docs pages in ShipChime from your work, and send them to your team for review.",
  register() {},
};
