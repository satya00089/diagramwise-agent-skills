---
name: diagramwise
description: Use Diagramwise MCP to create or review system architectures and SQL or NoSQL data models, preview supported edits, or build and connect a Diagramwise plugin package.
---

# Diagramwise

Use the connected Diagramwise MCP tools for diagram operations. When the user asks to create, install, or connect a Diagramwise plugin, or when the tools are unavailable, read [plugin setup](references/plugin-setup.md) and help scaffold the package or complete the host-specific connection. Do not stop at saying tools are unavailable. Never claim a connection or a diagram succeeded unless verified, substitute a manually drawn diagram, or use another account or endpoint without the user's direction.

## Choose the right workflow

- For services, infrastructure, or traffic flows, use `search_components` to resolve concepts, then `create_architecture`. Inspect or validate component properties when needed; use the catalog's generic fallback when no supported component fits.
- For tables, columns, constraints, document fields, or key-value keys, use `create_data_model`. Do not model a schema as a service description. Ask one focused question if the user has not established whether they want a schema or infrastructure view, or has not chosen relational, document, or key-value storage. If they delegate the choice, state the assumption.
- For existing owned SQL or NoSQL diagrams, `preview_diagram_edit` supports adding or renaming fields. Obtain the owner's editor link if the target is unclear. Show the preview and get explicit confirmation before `apply_diagram_edit`, reusing the exact diagram, changes, and preview token. If the preview expires or the canvas changes, preview again and get fresh confirmation. Edits do not update a published snapshot.
- For explanation, comparison, or review alone, answer without creating or editing a diagram. Use read tools when they add relevant evidence.

## Creation and results

New diagrams created by the MCP server are **public**. Make this clear before creating one and respect the user's intent and the host's approval controls. A request for a private-only diagram cannot be satisfied by these creation tools; explain the limitation before writing.

Use the tool's current schema and returned data, not guessed fields. Document collections use typed fields; dotted field paths represent nested names, but do not assert they are expandable unless verified. For document references, identify one field at each endpoint. For SQL relationships, connect referenced to referencing fields, and use composite uniqueness where appropriate. The server uses the editor's left-to-right layout for new diagrams.

After a successful write, return the actual public URL and a brief description grounded in the result. Supply the owner editor URL when the user asks to edit. Never claim the diagram was saved, rendered, or updated unless verified. When retrying a timed-out create, reuse the same idempotency key if one was supplied; do not create duplicates to test connectivity.
