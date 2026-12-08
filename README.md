# Diagramwise agent skill and plugin

Use Diagramwise MCP with coding agents to discover architecture components, create public architecture and data-model diagrams, and preview supported edits to owned diagrams. The skill and plugin do not replace the Diagramwise MCP server or its authentication.

## Install the skill

Install the skill with:

```sh
npx skills add satya00089/diagramwise-agent-skills --skill diagramwise
```

The command installs the Diagramwise skill and its plugin-package workflow into a supported coding agent. It does not create the package or connect your account by itself.

## Create a plugin with your AI

After installation, ask your agent:

> Create a Diagramwise plugin package in ./diagramwise-plugin for ChatGPT and Codex. Preserve existing files, then guide me through connecting and testing it.

The installed skill can scaffold the package from the current public source. It includes the plugin manifest, OAuth-enabled MCP configuration, Diagramwise skill, setup references, and logo. You still complete sign-in and install the package in your chosen host; this does not publish it to a public directory. See [plugin setup](skills/diagramwise/references/plugin-setup.md).

For a local checkout before publication, run `npx skills add . --skill diagramwise` from this directory when the installer is available.

## Connect

Use `https://mcp.diagramwise.com/mcp` with Streamable HTTP and sign in through the host's OAuth flow. The connection uses `mcp:read` and `mcp:write`. Codex and Claude Code steps are in the [setup reference](skills/diagramwise/references/client-setup.md). The separate `/chatgpt-mcp` endpoint is anonymous and read-only; it cannot create or edit diagrams.

The root `plugin.json`, `mcp.json`, `skills/`, and `assets/` form the portable Agent Plugins package. Its MCP configuration uses OAuth dynamic client registration (DCR). A public plugin listing is not available yet. The skill helps an agent create the local package, but host sign-in and plugin installation remain separate steps.

## Privacy and behavior

Creation through the MCP server publishes a public diagram. Do not put confidential data in a diagram that must remain private. Editing an owned SQL or NoSQL model uses a preview and explicit confirmation, and does not republish an existing public snapshot. MCP availability depends on the host and session: check actual tool availability before assuming the plugin is connected.

The local plugin package scaffold is available. The public plugin listing is still in preparation; see [release preparation](RELEASE.md) for remaining review and verification items.
