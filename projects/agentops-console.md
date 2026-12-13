# AgentOps Console (Reference Build)

> Execution traces, regression evaluations, schema-drift alerts, and token cost monitoring for any MCP harness.

- **Canonical URL:** https://developerbee.online/projects/agentops-console
- **Status:** Reference Build (Retainer Upsell)
- **Track:** Observability, Evals & Token FinOps
- **Target Buyer:** Retained client AI deployments
- **Author:** Sharvil More, DeveloperBee (`hello@developerbee.online`)

## Overview
AgentOps Console ingests JSONL audit logs and OpenTelemetry spans from client harnesses, running nightly evaluation suites and alerting teams when model updates, MCP schemas, or token costs drift.

Selling a one-off build puts pricing pressure on ₹65k (~$790) connectors. AgentOps Console anchors recurring monthly retainers by giving clients continuous visibility into accuracy, approval-gate rates, and cost per resolved task.

## Four-Stage Architecture Flow
- **1. Harness Trace Ingest:** JSONL audit & OTel spans
- **2. Regression Eval Suite:** Golden-case accuracy checks
- **3. FinOps & Drift Monitor:** Token spend & schema hashes
- **4. Monthly Retainer Brief:** Actionable tuning backlog

## Component Specification
- **Unified Trace Viewer:** Inspects step-by-step skill activation, MCP tool calls, latency, and human approval outcomes.
- **Golden Eval Runner:** Replays anonymized test cases after prompt edits or LLM model upgrades to catch regressions before production.
- **Token & Cache FinOps:** Breaks down token consumption by skill pack, tool schema size, and workflow track.
- **Schema Drift Watcher:** Alerts maintainers immediately when an upstream partner MCP changes tool signatures or descriptions.

## Guardrail & Approval Gates
- **PII-Safe Trace Ingestion:** Redacts sensitive payloads prior to observability storage so eval logs stay DPDP-safe.
- **Budget Threshold Alerts:** Triggers Slack or email warnings when daily token spend or tool retry loops exceed bounds.
- **Upstream Schema Diff Gate:** Flags unreviewed partner MCP tool changes before agents rely on them.

## Four Verification Assets
- **GitHub Repo:** Telemetry schema spec queued
- **2-Min Demo Video:** Pending recording
- **Architecture Diagram:** Harness Logs to Evals & Drift Alerts
- **1-Page Sample Report:** Monthly AgentOps digest ready

## Questions & Answers
### Does AgentOps Console work with existing LangGraph or custom MCP harnesses?
Yes. Any harness emitting structured JSONL or OpenTelemetry spans can stream traces into the console.

### Why is AgentOps Console paired with a monthly retainer?
Models, prompts, and upstream partner MCPs change continuously; ongoing evals and schema-drift checks keep production harnesses reliable after launch.

### Does this page report live client SLA numbers?
No. AgentOps Console is a Reference Build documenting our observability blueprint; SLA figures are reported only per active retainer contract.

## Next Steps
- [All 9 Reference Builds](/portfolio#harness-mcp-builds)
- [Book 30-Min Architecture Review](https://cal.com/developerbee/30min)
