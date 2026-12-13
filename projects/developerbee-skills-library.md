# DeveloperBee Skills Library (Reference Build)

> Open repository of portable SKILL.md procedure packs for GST filing, clinic triage, and D2C returns.

- **Canonical URL:** https://developerbee.online/projects/developerbee-skills-library
- **Status:** Reference Build (Open Skills Repo)
- **Track:** Portable AAIF SKILL.md Packs
- **Target Buyer:** Engineering, CA, healthcare, and D2C teams
- **Author:** Sharvil More, DeveloperBee (`hello@developerbee.online`)

## Overview
DeveloperBee Skills Library packages domain-specific operating procedures into open SKILL.md bundles aligned with the Agentic AI Foundation (AAIF) standard, reducing context bloat through progressive disclosure.

Giving an agent raw MCP tools without step-by-step SOPs causes wasted tool calls and inconsistent edge-case handling. Portable SKILL.md packs keep startup metadata small (~30 to 50 tokens) and load detailed checklists and validation scripts only when activated.

## Four-Stage Architecture Flow
- **1. YAML Frontmatter:** Lightweight trigger metadata
- **2. Progressive SKILL.md:** Step-by-step domain SOP
- **3. Deterministic Scripts:** Validation & parsing helpers
- **4. Cross-Harness Portability:** Works across MCP runtimes

## Component Specification
- **gst-filing-checklist:** Guides monthly GSTR-1 / GSTR-3B pre-filing checks, HSN summary validation, and ITC variance flagging.
- **dental-clinic-ops:** Standardizes patient intake triage, follow-up reminders, and DPDP consent logging without clinical diagnosis.
- **d2c-returns-triage:** Encodes return eligibility windows, photo verification prompts, and refund-vs-store-credit routing.
- **Progressive Structure:** Separates SKILL.md instructions from references/ policy tables and scripts/ validators to protect context windows.

## Guardrail & Approval Gates
- **No Secrets in Skills:** Skills contain zero credentials or client endpoints; runtime secrets live strictly in the harness.
- **Deterministic Validators:** Numeric checks and format validations run via bundled scripts rather than model guesswork.
- **Open Inspection:** Public GitHub structure lets buyers audit exact SOP rules before deploying in production.

## Four Verification Assets
- **GitHub Repo:** SKILL.md packs queued
- **2-Min Demo Video:** Pending recording
- **Architecture Diagram:** Progressive Disclosure to Script Validation
- **1-Page Sample Report:** Skill specification card ready

## Questions & Answers
### What is the difference between an MCP server and a SKILL.md file?
MCP standardizes how an agent connects to external tools and data. A SKILL.md pack teaches the agent the exact business procedure, edge cases, and verification steps for using those tools.

### Which harnesses support AAIF Agent Skills?
Portable SKILL.md directories work across modern agent harnesses and coding runtimes adopting the Agentic AI Foundation specification.

### Can custom company SOPs be turned into private skills?
Yes. We package proprietary finance, HR, or operations playbooks into private git-hosted skill repositories during client sprints.

## Next Steps
- [All 9 Reference Builds](/portfolio#harness-mcp-builds)
- [Book 30-Min Architecture Review](https://cal.com/developerbee/30min)
