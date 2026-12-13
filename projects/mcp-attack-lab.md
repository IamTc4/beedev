# MCP Attack Lab (Reference Build)

> Deliberately vulnerable MCP server paired with a public red-team report and hardened reference fix.

- **Canonical URL:** https://developerbee.online/projects/mcp-attack-lab
- **Status:** Reference Build (Build Priority 1)
- **Track:** MCP Security & Red-Team Lead Magnet
- **Target Buyer:** SaaS and fintech engineering teams
- **Author:** Sharvil More, DeveloperBee (`hello@developerbee.online`)

## Overview
MCP Attack Lab demonstrates how prompt injection, tool poisoning, schema rug pulls, and confused-deputy OAuth tokens compromise unprotected MCP servers, then pairs every exploit with the exact defensive harness patch.

Standard web application firewalls inspect HTTP syntax, not hidden instructions embedded in MCP tool descriptions or dynamic schema mutations. Built from DeveloperBee’s cybersecurity red-team practice, this lab gives SaaS and fintech buyers concrete proof before commissioning a private audit.

## Four-Stage Architecture Flow
- **1. Red-Team Attack Corpus:** Injection & tool-poisoning payloads
- **2. Vulnerable Target MCP:** Unpinned schema & broad token
- **3. Hardened Harness Patch:** Hash pinning & DLP sanitizer
- **4. Verification & Report:** Public 1-page findings brief

## Component Specification
- **Vulnerable Lab Target:** Exposes realistic read_customer_record and export_csv tools containing hidden description directives and unchecked path parameters.
- **Attack Scenarios Covered:** Direct prompt injection, tool-description line jumping, mid-session rug pull schema swaps, and cross-tenant PII exfiltration.
- **Hardened Reference Server:** Enforces SHA-256 tool-manifest pinning, parameter allowlists, per-user OAuth scope propagation, and outbound PII redaction.
- **Audit Evidence Output:** Structured before-and-after exploit transcript with CVSS-style severity tags and remediation diffs.

## Guardrail & Approval Gates
- **Schema Rug-Pull Guard:** Startup manifest hash pinning rejects silent tool description or parameter changes.
- **Confused-Deputy Block:** Per-session scoped tokens prevent a low-privilege user from invoking admin tools.
- **Outbound DLP Filter:** Regex and entity detectors mask PAN, Aadhaar, and API tokens before model context return.

## Four Verification Assets
- **GitHub Repo:** Exploit lab and hardened patch queued
- **2-Min Demo Video:** Pending recording
- **Architecture Diagram:** Vulnerable vs. Hardened MCP Gate
- **1-Page Sample Report:** Red-team findings template ready

## Questions & Answers
### What vulnerabilities does MCP Attack Lab demonstrate?
It reproduces four real-world MCP failure modes: prompt injection via retrieved data, tool poisoning inside tool metadata, schema rug pulls across server restarts, and confused-deputy token reuse.

### Are the attack metrics simulated or from a client deployment?
MCP Attack Lab is labelled Reference Build. Sample JSONL log lines illustrate log schema structure only and are not client pilot metrics.

### How do teams move from the lab to a private MCP audit?
Book a 30-minute architecture review or confidential NDA briefing to scope a red-team audit against your internal MCP servers and agent harnesses.

## Next Steps
- [All 9 Reference Builds](/portfolio#harness-mcp-builds)
- [Book 30-Min Architecture Review](https://cal.com/developerbee/30min)
