# Experimental Blood-Lang Effect Boundary Demo (R&D Only)

> **Status: Experimental Concept — NOT Running in Production**  
> DeveloperBee's production site and MCP server run on Cloudflare Workers (JS/TS). We do **not** run pre-alpha `blood-lang` in production because its crypto/TLS layers are still unaudited.

## What This File Shows
[policy_gate.blood](./policy_gate.blood) models the exact capability separation DeveloperBee enforces in production across:
- **Live MCP Catalog** (`https://developerbee.online/.well-known/agent.json`): Read-only tools (`get_service_catalog`, `estimate_sprint_roi`, `get_case_studies`, `get_booking_and_contact`) carry zero side effects.
- **TallyBridge Safe Flow** (`https://developerbee.online/projects/tallybridge-mcp`): Reading overdue balances (`TallyRead`) is strictly isolated from posting entries (`TallyWrite`), which requires explicit `HumanApproval`.

## Related Links
- Engineering breakdown: `https://developerbee.online/blogs/blood-language-vs-typescript-rust-ai-agents`
- Token-efficient TOON catalog: `https://developerbee.online/catalog.toon`
- Agent discovery guide: `https://developerbee.online/AGENTS.md`
