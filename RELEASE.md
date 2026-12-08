# Release preparation

Status: **not submission-ready**. This source has not been published as a public repository or submitted to a plugin directory.

## Verified foundation

- The existing ChatGPT DCR connection completed OAuth and created a public MongoDB customers/orders diagram. The public diagram showed the collections, BSON types, relationship, dotted shipping address fields, and left-to-right layout. This tested the existing connection, not installation of this package.
- The MCP implementation declares boolean `readOnlyHint`, `openWorldHint`, and `destructiveHint` on its tools. Recheck the deployed version and verify each value reflects its actual behavior during review.
- The Diagramwise site identifies Next Zen as the studio behind the product. This does not establish which individual or business identity is verified for the plugin portal. The public website and MCP support page were inspected; the existing privacy and terms pages describe catalog-only behavior and need review for authenticated writes.

## Remaining release gates

1. Verify the public repository name is available, create it under the intended account, publish only this reviewed source, and test the exact public `npx skills add` command. Never publish the private MCP server repository by accident.
2. Confirm the verified publisher identity, supported countries, and commerce declaration from the owner or portal. The product's public About page says it is free with usage limits, but this does not establish plugin-specific commerce or country targeting.
3. Verify the website, support, privacy and terms URLs are public and cover the actual authenticated diagram creation/editing and data handling. The existing local MCP privacy and terms pages describe catalog-only behavior and cannot be assumed to cover this plugin. Obtain accurate policy details and owner review before publishing or listing revised policy text.
4. Prepare a dedicated reviewer account with sample data and verified access. The reviewer must not need the owner's inbox, MFA, private network, or a production user's account. Put credentials and login instructions only in the secure review portal, never in this source, ZIP, chat, or public listing.
5. Create and host a genuine reviewer-accessible demo video: show the candidate plugin and DCR connection, a read-only search, a public data-model creation and resulting link, and one boundary such as a private-only request. Use sample data and hide credentials. Play it back and verify the actual hosted URL. Computer control or screenshots alone are not a recording.
6. Run the five positive and three negative cases in `plugin.json` against the candidate package and record actual pass/fail/blocked evidence. Create any public test diagrams only with the user's authorization. Also exercise preview, explicit confirmation, apply, and stale-preview recovery on a disposable owned diagram.
7. Validate the final archive and add only confirmed listing and review metadata. Mark an archive incomplete while required metadata, working recording, or reviewer access is missing. Uploading, submitting, and publishing are separate actions and are not authorized by package preparation alone.

## Client verification log

| Client | Status | Evidence |
| --- | --- | --- |
| ChatGPT existing DCR connection | Passed | Existing connection created and publicly rendered a MongoDB data model; package installation has not been tested. |
| Codex CLI | Not run | Local CLI help confirms `mcp add` and DCR login flags; end-to-end login and tool use remain unverified. |
| Claude Code | Blocked | CLI is not installed in this environment; no sign-in or tool call was attempted. |
| Local skill installation | Passed | `skills` 1.10.1 discovered and copied the skill and reference into isolated Codex and Claude Code project locations. |
| Public skill installation | Blocked | Automatic approval review rejected creation and public push of the requested repository; no public repository or remote install was verified. |
| Candidate plugin package | Partial | Skill metadata, JSON, DCR settings, review case fields, logo dimensions, and ZIP inventory passed local checks; fresh host installation remains unverified. |

## Demo walkthrough

1. Connect the candidate plugin to the dedicated test account without showing credentials.
2. Search for a generic Redis component and show the returned result.
3. Ask for a public MongoDB customers/orders model, approve the tool action, and open the returned public diagram.
4. Ask for a private-only diagram and show that the assistant explains the limitation without creating one.
5. Stop recording, play it back for legibility and secrets, then host it at a reviewer-accessible URL. Add the verified URL to the submission metadata only after playback succeeds.
