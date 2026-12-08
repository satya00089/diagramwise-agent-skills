# Create and connect a Diagramwise plugin

Use this reference when the user asks to create, package, install, or connect Diagramwise for an AI assistant.

## What installation provides

The command `npx skills add satya00089/diagramwise-agent-skills --skill diagramwise` installs this skill into a supported coding agent. The skill can scaffold a portable Diagramwise plugin package and guide the host setup. The command alone does not create a package, register the server in ChatGPT, authenticate an account, or publish a plugin.

A portable package contains a root `plugin.json`, root `mcp.json`, the `skills/diagramwise` folder, and assets. The MCP server is hosted by Diagramwise at `https://mcp.diagramwise.com/mcp`; creating a local package does not deploy a server.

## Scaffold the package

1. Use the requested output path. If the user did not specify one, use `./diagramwise-plugin` and explain the choice.
2. Locate this installed skill's `scripts/create-plugin.mjs` file and run it with the output path:

   ~~~sh
   node <installed-skill-directory>/scripts/create-plugin.mjs --output ./diagramwise-plugin
   ~~~

3. The generator refuses to overwrite an existing output path. If it exists, preserve it and choose another path or ask the user.
4. Inspect the generated folder. Confirm that `plugin.json`, `mcp.json`, `skills/diagramwise/SKILL.md`, the setup references, and logo are present, and that manifest paths resolve.
5. Tell the user the package was scaffolded. Do not say it is connected, installed, or published.

The generator downloads the canonical package files from one GitHub commit and writes only into a new output directory. It does not read, copy, or modify the user's existing agent configuration.

## Finish setup in the target host

### ChatGPT

ChatGPT needs a user-authorized server connection. In ChatGPT web, open Plugins, choose plus, select Add custom MCP server, enter `https://mcp.diagramwise.com/mcp`, configure OAuth with DCR when offered, review the warning, and choose Create as a plugin. Complete Diagramwise sign-in in the browser, install the resulting plugin, then verify that authenticated write tools appear in a new chat.

If the user is creating a plugin package through ChatGPT Work or Codex desktop and the `@plugin-creator` skill is available, use that skill. For an already registered MCP connection, provide its technical `plugin_asdk_app...` ID to the plugin creator and ask it to package a ChatGPT and Codex plugin with a local marketplace entry. Never guess or invent that ID. If plugin creator is unavailable, use the portable package generated above and follow the host's current local-install flow.

### Codex CLI or Claude Code

Use [client setup](client-setup.md) for the host's MCP registration and OAuth commands. Inspect the existing configuration first. Preserve other servers and do not overwrite user files. Run host configuration commands only when the user has asked to set up the connection; browser sign-in remains the user's action.

## Explain the limits

- Skill installation, plugin packaging, MCP registration, and account authorization are separate steps. Report which steps actually completed.
- Plugin packages do not deploy the Diagramwise server and the local generator does not publish a public plugin listing.
- New diagrams created through Diagramwise MCP are public. Explain this before creating one and do not use confidential data.
- If authenticated create tools are unavailable after sign-in, check the selected host, endpoint, scopes, workspace permissions, and current session. A plugin name or mention alone does not verify tool access.
