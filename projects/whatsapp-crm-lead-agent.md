# WhatsApp CRM Lead Agent (Reference Build)

> CRM MCP with lead-qualification skills, DPDP PII masking, and human closer handover.

- **Canonical URL:** https://developerbee.online/projects/whatsapp-crm-lead-agent
- **Status:** Reference Build (Build Priority 3)
- **Track:** Entry Offer for Lead Ops
- **Target Buyer:** Real estate developers and D2C brands
- **Author:** Sharvil More, DeveloperBee (`hello@developerbee.online`)

## Overview
WhatsApp CRM Lead Agent qualifies inbound inquiries using a portable lead-qualification skill, masks personal identifiers before LLM context assembly, and hands warm prospects to human closers with structured transcripts.

Generic WhatsApp bots push raw customer phone numbers, addresses, and budgets into third-party prompts and hallucinate inventory pricing. This Reference Build separates PII redaction from qualification logic and enforces human handover before price quotes or site commitments.

## Four-Stage Architecture Flow
- **1. Qualification Skill:** Intent, budget & timeline rubric
- **2. DPDP PII Masking Gate:** Tokenizes phone, email & IDs
- **3. CRM & WhatsApp MCP:** Official Cloud API & CRM sync
- **4. Human Closer Handover:** Warm transfer before price quotes

## Component Specification
- **Lead-Qualification Skill:** Structured SKILL.md rubric collecting project preference, unit size, financing readiness, and preferred callback window.
- **DPDP PII Tokenizer:** Replaces phone numbers, Aadhaar/PAN snippets, and emails with deterministic vault tokens before model calls.
- **CRM MCP Connector:** Reads live unit availability and logs structured qualification notes to Zoho CRM, HubSpot, or custom PostgreSQL.
- **Human Handover Trigger:** Automatically pauses AI replies and assigns a sales closer whenever discount negotiation or booking payment arises.

## Guardrail & Approval Gates
- **Zero Unapproved Quotes:** Agent cannot issue custom discounts, payment links, or legal commitments without closer approval.
- **PII Redaction Gate:** Raw contact fields remain in the local vault and are re-hydrated only at CRM write time.
- **Opt-Out Compliance:** Immediate suppression flag honors STOP/unsubscribe keywords across the WhatsApp session.

## Four Verification Assets
- **GitHub Repo:** CRM skill and PII proxy queued
- **2-Min Demo Video:** Pending recording
- **Architecture Diagram:** Model to PII Harness to CRM MCP to Closer
- **1-Page Sample Report:** Qualification handover log ready

## Questions & Answers
### How does PII masking work with WhatsApp conversations?
Inbound phone numbers and personal identifiers are tokenized inside the harness before reaching the language model, then mapped back only when writing the authorized CRM record.

### Does this use official WhatsApp Business APIs?
Yes. It integrates via official WhatsApp Business Platform webhooks rather than unofficial browser scraping bridges.

### Why is it Build Priority 3 after MCP Attack Lab and TallyBridge?
Together, Builds 5, 1, and 4 form a complete ladder: a security lead magnet, an India-specific accounting wedge, and a fast commercial entry offer.

## Next Steps
- [All 9 Reference Builds](/portfolio#harness-mcp-builds)
- [Book 30-Min Architecture Review](https://cal.com/developerbee/30min)
