# ITC Rakshak Agent (Reference Build)

> LangGraph GSTR-2B reconciliation harness with vendor follow-up skills and IMS approval gates.

- **Canonical URL:** https://developerbee.online/projects/itc-rakshak-agent
- **Status:** Reference Build (India GST Stack)
- **Track:** GST Reconciliation Harness
- **Target Buyer:** CA firms and mid-market finance teams
- **Author:** Sharvil More, DeveloperBee (`hello@developerbee.online`)

## Overview
ITC Rakshak Agent pairs a deterministic GSTR-2B matching harness with portable gstr2b-reconcile and vendor-followup skills, requiring human finance approval before any Invoice Management System (IMS) action.

Input Tax Credit (ITC) mismatches cost SMBs working capital every filing cycle, yet letting an autonomous agent accept or reject invoices on the GST portal carries direct tax liability. ITC Rakshak automates reconciliation math and vendor reminders while locking IMS submissions behind human review.

## Four-Stage Architecture Flow
- **1. GST Skills Pair:** gstr2b-reconcile & vendor-followup
- **2. LangGraph State Loop:** Checkpointed batch matching
- **3. Purchase & GST MCP:** Tally purchase register + 2B JSON
- **4. IMS Approval Gate:** Mandatory CA sign-off before action

## Component Specification
- **Deterministic Matcher:** Compares GSTR-2B JSON against purchase register invoices by GSTIN, invoice number normalization, taxable value, and IGST/CGST/SGST splits.
- **Mismatch Classification:** Buckets variances into missing in 2B, missing in books, rate mismatch, rounding variance, and supplier non-filer.
- **Vendor Follow-Up Skill:** Drafts itemized discrepancy emails or WhatsApp notices per supplier GSTIN for accountant dispatch approval.
- **IMS Action Guard:** Outputs an explicit accept, reject, or keep-pending decision sheet for human sign-off prior to portal action.

## Guardrail & Approval Gates
- **Zero Autonomous IMS Submissions:** Accept, reject, and pending actions require batch approval by an authorized finance user.
- **Deterministic Tax Math:** All tax arithmetic runs in Python/TypeScript code inside the skill script, never in LLM token generation.
- **Immutable Reconciliation Log:** Stores invoice-level match decisions with rule reasons for audit defense.

## Four Verification Assets
- **GitHub Repo:** LangGraph harness & skill queued
- **2-Min Demo Video:** Pending recording
- **Architecture Diagram:** Model to LangGraph to GST MCP to IMS Gate
- **1-Page Sample Report:** GSTR-2B mismatch brief ready

## Questions & Answers
### Does ITC Rakshak compute GST tax totals using an LLM?
No. Numeric matching and tax variance calculations run in deterministic scripts invoked by the gstr2b-reconcile skill; the model handles exception triage and vendor summaries.

### Can it integrate with TallyPrime purchase registers?
Yes. It pairs directly with TallyBridge MCP to pull purchase vouchers without manual CSV exports.

### Is ITC Rakshak live with client metrics?
It is currently listed as a Reference Build; measured cycle-time figures will be added only after live CA firm pilot completion.

## Next Steps
- [All 9 Reference Builds](/portfolio#harness-mcp-builds)
- [Book 30-Min Architecture Review](https://cal.com/developerbee/30min)
