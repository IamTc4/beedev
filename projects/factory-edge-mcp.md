# Factory Edge MCP (Reference Build)

> Gateway sensor telemetry exposed as MCP tools with predictive maintenance and on-chain action logs.

- **Canonical URL:** https://developerbee.online/projects/factory-edge-mcp
- **Status:** Reference Build (IoT & Provenance)
- **Track:** Industrial OT Telemetry & Blockchain Proof
- **Target Buyer:** Industrial manufacturers and plant ops
- **Author:** Sharvil More, DeveloperBee (`hello@developerbee.online`)

## Overview
Factory Edge MCP exposes industrial gateway telemetry as read-only MCP tools for predictive-maintenance agents, requiring operator sign-off before PLC/work-order actions and anchoring approved logs on-chain.

Combining Edge IoT and blockchain provenance creates a technical moat generic web agencies cannot replicate. Plant engineers get natural-language diagnostics over live machine vibration and thermal streams without exposing OT control planes to unverified AI writes.

## Four-Stage Architecture Flow
- **1. Edge Gateway Telemetry:** Modbus, OPC-UA & MQTT ingest
- **2. Maintenance Harness:** Anomaly detection & SOP skill
- **3. Read-Only OT MCP:** Isolated sensor query surface
- **4. Sign-Off & Chain Anchor:** Operator approval + hash proof

## Component Specification
- **Edge Telemetry Bridge:** Aggregates windowed vibration, temperature, and power-draw metrics from industrial gateways without touching PLC write coils.
- **Predictive Maintenance Skill:** Guides root-cause checks against equipment manuals and historical fault codes.
- **Work-Order Staging:** Drafts maintenance tickets and spare-part checks for plant supervisor approval.
- **On-Chain Provenance Anchor:** Hashes inspection records and operator approvals into an immutable ledger anchor for compliance and warranty audits.

## Guardrail & Approval Gates
- **OT Read-Only Isolation:** MCP tools expose telemetry snapshots and diagnostics only; direct machine actuation is physically blocked.
- **Supervisor Sign-Off Gate:** Maintenance shutoffs and work orders require authenticated operator confirmation.
- **Tamper-Evident Log Hash:** Periodic Merkle roots anchor maintenance decisions for ISO and OEM warranty verification.

## Four Verification Assets
- **GitHub Repo:** OT telemetry bridge spec queued
- **2-Min Demo Video:** Pending recording
- **Architecture Diagram:** Edge Gateway to MCP to Sign-Off to Chain
- **1-Page Sample Report:** Maintenance provenance sample

## Questions & Answers
### Can the AI agent directly stop or modify factory machinery?
No. Factory Edge MCP enforces strict OT isolation: the agent reads telemetry and drafts maintenance recommendations, while human engineers execute physical controls.

### Why anchor maintenance actions on-chain?
Regulated manufacturing, pharma, and OEM warranty teams require tamper-evident proof of when an anomaly was flagged and which supervisor signed off.

### Are plant uptime percentages claimed here?
No. Factory Edge MCP is labelled Reference Build; measured plant outcomes are published only after an on-site pilot.

## Next Steps
- [All 9 Reference Builds](/portfolio#harness-mcp-builds)
- [Book 30-Min Architecture Review](https://cal.com/developerbee/30min)
