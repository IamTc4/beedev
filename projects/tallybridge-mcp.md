# TallyBridge MCP (Reference Build)

> Read-only TallyPrime and GST MCP server with approval-gated writes and JSONL audit trails.

- **Canonical URL:** https://developerbee.online/projects/tallybridge-mcp
- **Status:** Reference Build (Build Priority 2)
- **Track:** Indian SMB Finance & Accounting Wedge
- **Target Buyer:** CA firms and Indian SMBs
- **Author:** Sharvil More, DeveloperBee (`hello@developerbee.online`)

## Overview
TallyBridge MCP connects AI harnesses to TallyPrime’s local XML HTTP gateway on port 9000, defaulting every query to read-only inspection while staging ledger writes behind explicit human sign-off.

TallyPrime has no modern REST API, forcing teams to parse legacy XML envelopes over a local gateway. Open-source connectors expose raw access without approval gates or CA-ready logs. TallyBridge adds managed tunneling, strict read/write separation, and immutable JSONL audit trails.

## Four-Stage Architecture Flow
- **1. Model & Tally Skill:** tally-ledger SOP loaded on demand
- **2. Harness Policy Layer:** Read-only default & GSTIN scope
- **3. TallyBridge MCP Server:** XML envelope builder & parser
- **4. Approval & Audit Gate:** Human voucher sign-off + JSONL

## Component Specification
- **Tally XML Gateway Bridge:** Translates structured MCP tool calls into TallyPrime XML TDL/Export requests over local port 9000 or an encrypted tailnet.
- **Read-Only Tool Surface:** Supports get_trial_balance, list_overdue_receivables, get_ledger_vouchers, and get_gst_summary without mutation rights.
- **Staged Write Gate:** Voucher creation or alteration never commits directly; the harness stages a draft payload for partner or accountant approval.
- **CA Audit Trail:** Every XML request hash, user identity, timestamp, and approved voucher reference appends to a local JSONL audit file.

## Guardrail & Approval Gates
- **Read-First Execution:** All ledger mutation tools remain disabled unless explicitly enabled per company file.
- **Period Lock Enforcement:** Rejects draft entries targeting closed GST filing periods or locked financial years.
- **Dual-Party Voucher Sign-Off:** Writes require explicit human confirmation in the approval queue before XML import executes.

## Four Verification Assets
- **GitHub Repo:** XML gateway bridge spec queued
- **2-Min Demo Video:** Pending recording
- **Architecture Diagram:** Model to Harness to XML MCP to Gate
- **1-Page Sample Report:** CA ledger audit sample ready

## Questions & Answers
### Does TallyBridge MCP work with TallyPrime on a local Windows server?
Yes. TallyPrime exposes an XML HTTP port locally; TallyBridge connects locally or over an encrypted private tunnel without exposing Tally to the public internet.

### Can an AI agent post accounting entries autonomously?
No. By design, write actions are staged as pending drafts and require explicit human approval before Tally receives an import XML payload.

### What is the Reference Build status on TallyBridge MCP?
TallyBridge MCP is a Reference Build documenting our verified XML bridge and guardrail architecture; pilot metrics will be published only after live CA firm deployments.

## Next Steps
- [All 9 Reference Builds](/portfolio#harness-mcp-builds)
- [Book 30-Min Architecture Review](https://cal.com/developerbee/30min)
