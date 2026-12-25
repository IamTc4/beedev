# Reconcile GSTR-2B in minutes. Gate every IMS click.

Canonical URL: https://developerbee.online/projects/itc-rakshak-agent
Provider: DeveloperBee (Andheri East, Mumbai) · hello@developerbee.online · WhatsApp +91 7021975373

> Stop manual Excel VLOOKUPs before the 14th cutoff. Built for Indian CA firms, ITC Rakshak matches TallyPrime books against GSTR-2B deterministically and cuts cycle time by 60–80%.

## Overview
ITC Rakshak Agent is a deterministic GSTR-2B reconciliation AI and GST IMS automation harness engineered for Indian Chartered Accountant (CA) firms and mid-market finance teams managing multi-GSTIN TallyPrime purchase registers. Because businesses face a 12% to 22% initial purchase-register-to-GSTR-2B variance and unactioned supplier entries become Deemed Accepted on the 14th —creating direct Rule 88D ( DRC-01C ) and Section 50 (18% p.a. interest) exposure—manual spreadsheets break at scale. ITC Rakshak executes all IGST, CGST, SGST, and invoice-number normalization in deterministic Python/TypeScript scripts via TallyBridge MCP , drafts itemized supplier notices via vendor-followup , and locks every IMS Accept, Reject, or Keep Pending action behind mandatory human CA sign-off with an immutable JSONL audit trail. Reference Build #2 Target: CA Firms (10–500+ GSTINs) Stack: LangGraph + TallyBridge MCP Skills: gstr2b-reconcile & vendor-followup Audit: Immutable JSONL Decision Log

## 4-Step Deployment Guide
1. **Connect TallyBridge MCP & GSTR-2B JSON**: Pull TallyPrime vouchers & stage GSTN IMS payloads
2. **Run Deterministic gstr2b-reconcile**: Normalize invoices & verify IGST/CGST/SGST splits
3. **Draft vendor-followup Discrepancy Notices**: Group blocked ITC by supplier GSTIN for review
4. **Approve Human IMS Gate & Seal JSONL**: Lock Accept/Reject/Pending before the 14th cutoff

## Benchmark Sources
Sources: GSTN Invoice Management System (IMS) operational guidance, TallySolutions IMS workflow analysis, and India CA practice reconciliation benchmarks (2025–2026).

## Frequently Asked Questions
### Does ITC Rakshak compute GST tax totals using an LLM?
No. All invoice normalization, taxable value comparisons, and IGST/CGST/SGST variance arithmetic execute in deterministic Python or TypeScript scripts inside the gstr2b-reconcile skill. The LangGraph model layer only handles exception summaries and supplier follow-up drafting.

### How does ITC Rakshak prevent GST IMS Deemed Acceptance on the 14th?
Under GSTN IMS rules, unreviewed supplier invoices default to Deemed Accepted when GSTR-2B compiles on the 14th of each month. ITC Rakshak runs pre-cutoff batch checks and stages explicit Accept, Reject, or Keep Pending recommendations behind a mandatory human CA approval gate.

### Can it integrate directly with TallyPrime purchase registers?
Yes. It pairs directly with TallyBridge MCP to query TallyPrime purchase vouchers, supplier GSTINs, HSN codes, and tax ledgers without manual CSV or Excel exports.

### Does the agent ever submit Accept or Reject actions to the GST portal autonomously?
Never. Autonomous GST portal mutation creates direct tax liability under Section 16(2)(aa) and Rule 88D ( DRC-01C ). Every IMS action stays locked in pending_ca_review state until an authorized finance user or Chartered Accountant signs off.

### Is ITC Rakshak live with client pilot metrics?
ITC Rakshak Agent is currently published as Reference Build #2 in the India GST Stack. Industry figures cited on this page reflect published 2025–2026 GSTN IMS and CA practice benchmarks; measured firm cycle-time metrics will be published only after live CA pilot completion.

### Do CA firms and enterprises own the codebase after deployment?
Yes. Upon milestone completion, 100% of the LangGraph harness, gstr2b-reconcile and vendor-followup skill packs, TallyBridge MCP wiring, and deployment scripts transfer directly to your firm's repository.
