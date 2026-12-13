# PayOps Guard (Reference Build)

> Refund and settlement reconciliation harness layered over official Razorpay and Zoho MCP servers.

- **Canonical URL:** https://developerbee.online/projects/payops-guard
- **Status:** Reference Build (Partner MCP Wrapper)
- **Track:** Payment & Refund Guardrails
- **Target Buyer:** D2C brands and e-commerce finance ops
- **Author:** Sharvil More, DeveloperBee (`hello@developerbee.online`)

## Overview
PayOps Guard wraps official Razorpay, Cashfree, PayU, and Zoho MCP servers behind a dedicated policy harness enforcing human confirmation, per-hour refund rate limits, and hard INR amount caps.

Payment and ERP vendors already maintain their own MCP connectors. Rebuilding raw payment APIs wastes engineering budget, while connecting an LLM directly to a vendor MCP invites costly refund errors. PayOps Guard treats partner MCPs as upstream connectors and supplies the missing safety layer.

## Four-Stage Architecture Flow
- **1. Refund Triage Skill:** Order, UTR & return verification
- **2. PayOps Policy Proxy:** Amount caps & hourly rate limits
- **3. Partner MCP Upstream:** Official Razorpay or Zoho MCP
- **4. Finance Sign-Off Gate:** Human confirmation + JSONL log

## Component Specification
- **Partner MCP Adapter:** Proxies official Razorpay, Cashfree, PayU, and Zoho MCP tool calls without duplicating payment gateway authentication.
- **Policy Enforcement Layer:** Enforces maximum single-refund caps, daily cumulative refund ceilings, and duplicate-UTR idempotency checks.
- **Settlement Reconciliation:** Cross-checks gateway settlement payouts against order ledger fees, TDS, and refund adjustments.
- **JSONL Transaction Ledger:** Records every proposed and confirmed refund with operator ID, order reference, and upstream partner response.

## Guardrail & Approval Gates
- **Hard Amount Cap:** Refunds exceeding configured INR thresholds automatically route to finance manager approval.
- **Velocity Circuit Breaker:** Halts automated refund staging if hourly volume exceeds normal baseline thresholds.
- **Idempotency Key Lock:** Prevents double-refunds on retried agent tool executions.

## Four Verification Assets
- **GitHub Repo:** Guardrail proxy spec queued
- **2-Min Demo Video:** Pending recording
- **Architecture Diagram:** Model to Guardrail Proxy to Partner MCP to Gate
- **1-Page Sample Report:** Settlement & cap audit sample

## Questions & Answers
### Why wrap Razorpay or Zoho MCP instead of building custom connectors?
Official vendor MCPs already track upstream API changes. Wrapping them lets your budget pay for guardrails, approval gates, and reconciliation logic instead of plumbing.

### What happens if an agent attempts a large refund?
The PayOps Guard proxy intercepts the call before it reaches Razorpay or Zoho MCP, enforces the cap, and queues it for human confirmation.

### Are partner logos or pilot metrics claimed here?
No. PayOps Guard is a Reference Build illustrating our partner-wrapper architecture; live pilot numbers are added only after client rollout.

## Next Steps
- [All 9 Reference Builds](/portfolio#harness-mcp-builds)
- [Book 30-Min Architecture Review](https://cal.com/developerbee/30min)
