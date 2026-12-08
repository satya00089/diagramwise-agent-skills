# Diagramwise agent skill and plugin

Use Diagramwise MCP with coding agents to discover architecture components, create public architecture and data-model diagrams, and preview supported edits to owned diagrams. The skill and plugin do not replace the Diagramwise MCP server or its authentication.

## Install the skill

After this repository is published, install it with:

```sh
npx skills add satya00089/diagramwise-agent-skills --skill diagramwise
```

The command installs instructions; connect the MCP server separately. Select your supported agent in the installer and follow [client setup](skills/diagramwise/references/client-setup.md). For a local checkout before publication, `npx skills add . --skill diagramwise` can be run from this directory when the installer is available.

## Connect

Use `https://mcp.diagramwise.com/mcp` with Streamable HTTP and sign in through the host's OAuth flow. The connection uses `mcp:read` and `mcp:write`. Codex and Claude Code steps are in the [setup reference](skills/diagramwise/references/client-setup.md). The separate `/chatgpt-mcp` endpoint is anonymous and read-only; it cannot create or edit diagrams.

The root `plugin.json`, `mcp.json`, `skills/`, and `assets/` form the portable ChatGPT plugin package. The MCP connection uses dynamic client registration (DCR). A public plugin listing is not yet available. Installation of the skill alone does not install this plugin or connect ChatGPT.

## Privacy and behavior

Creation through the MCP server publishes a public diagram. Do not put confidential data in a diagram that must remain private. Editing an owned SQL or NoSQL model uses a preview and explicit confirmation, and does not republish an existing public snapshot. MCP availability depends on the host and session: check actual tool availability before assuming the plugin is connected.

The plugin package is under preparation. See [release preparation](RELEASE.md) for outstanding review and verification items.
