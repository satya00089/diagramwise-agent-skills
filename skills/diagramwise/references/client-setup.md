# Connect Diagramwise MCP

The skill supplies instructions; it does not install, configure, authenticate, or grant access to an MCP server. The full Diagramwise server uses Streamable HTTP at `https://mcp.diagramwise.com/mcp` and OAuth scopes `mcp:read` and `mcp:write`. Users sign in through their own Diagramwise account. Never ask users to paste passwords, access tokens, or refresh tokens into a chat or repository.

Check the host's current configuration before adding a server. Do not replace, remove, or overwrite a user's existing server configuration without their approval. A host may need a new session before tools become available.

## Codex CLI

If a Diagramwise server is not already configured, add it and sign in:

```sh
codex mcp add diagramwise --url https://mcp.diagramwise.com/mcp
codex mcp login diagramwise --oauth-client-registration dcr
codex mcp get diagramwise
```

Complete the browser sign-in promptly; authorization requests expire. DCR is the tested ChatGPT path. Codex's DCR command is documented, but its end-to-end connection still needs testing in the user's environment. If this Codex version lacks the registration option, consult its `codex mcp login --help` and current [Codex MCP documentation](https://learn.chatgpt.com/docs/extend/mcp?surface=cli). Restart or open a new session if the connected tools do not appear.

## Claude Code

If a Diagramwise server is not already configured, add it in the intended project:

```sh
claude mcp add --transport http diagramwise https://mcp.diagramwise.com/mcp
```

In Claude Code, run `/mcp`, select Diagramwise, and complete sign-in in the browser. Check `/mcp` again and open a new session if necessary. Claude Code defaults to project-local configuration; choose a different scope only when the user requests it. See [Claude Code MCP documentation](https://code.claude.com/docs/en/mcp). The CLI connection and write flow have not yet been verified end-to-end for this package.

## ChatGPT and other clients

Install the Diagramwise plugin through a supported plugin installation route, connect its app, and complete Diagramwise sign-in. If manually adding the server, select OAuth and Dynamic Client Registration (DCR) when the host offers the choice. A published directory listing is not yet available. Verify that authenticated tools such as `create_data_model` appear in the current chat; a plugin mention alone does not prove tool access.

For other clients, use their documented remote HTTP MCP and OAuth setup, pointing to `/mcp` and requesting the two scopes. Client support and configuration vary; do not promise an untested client works. `https://mcp.diagramwise.com/chatgpt-mcp` is an anonymous read-only catalog surface and cannot create or edit diagrams.

If authorization expired, start a new connection attempt rather than reopening an expired authorization URL. For missing tools or 401/403 errors, check the selected endpoint, account, connection status, and scopes; repeat sign-in through the host as needed. Preserve existing configurations and avoid deleting connections without permission. A response request ID can help Diagramwise support investigate a server-side failure.
