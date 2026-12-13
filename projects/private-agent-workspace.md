# Private Agent Workspace (Reference Build)

> On-premises Ollama and private RAG wired through an RBAC MCP gateway for DPDP readiness.

- **Canonical URL:** https://developerbee.online/projects/private-agent-workspace
- **Status:** Reference Build (On-Prem & DPDP)
- **Track:** Self-Hosted AI & RBAC Gateway
- **Target Buyer:** Mid-size and regulated enterprises
- **Author:** Sharvil More, DeveloperBee (`hello@developerbee.online`)

## Overview
Private Agent Workspace runs open-weight models locally on Ollama beside encrypted document RAG and an MCP gateway that enforces per-department role permissions and DPDP Act 2023 audit logging.

Finance, healthcare, and legal teams often block SaaS AI tools because sensitive client records cannot leave company infrastructure. Private Agent Workspace keeps inference, embeddings, and tool execution inside your VPC or on-prem hardware.

## Four-Stage Architecture Flow
- **1. On-Prem Ollama Models:** Zero external prompt egress
- **2. Scoped Dept Skills:** Finance, HR & Legal packs
- **3. RBAC MCP Gateway:** Per-role tool & doc ACLs
- **4. DPDP Audit & Retention:** Consent tags & purge logs

## Component Specification
- **Local Model Runtime:** Hosts quantized open-weight models on local GPUs or private cloud nodes via Ollama with deterministic tool-calling templates.
- **Department-Isolated RAG:** Indexes internal SOPs and PDFs with document-level ACL metadata so HR queries never surface finance ledgers.
- **RBAC MCP Gateway:** Central proxy authenticating SSO users and filtering visible MCP tools by department role.
- **DPDP Act 2023 Controls:** Tracks data principal purpose tags, blocks unmasked PII exports, and writes tamper-evident access logs.

## Guardrail & Approval Gates
- **Zero External Egress:** Network policies block outbound calls to public LLM APIs when running in private mode.
- **Department ACL Check:** Every RAG retrieval and MCP tool invocation validates the caller’s role claim.
- **Break-Glass Kill Switch:** Admins can revoke department skill packs or MCP connectors in one config reload.

## Four Verification Assets
- **GitHub Repo:** Gateway RBAC spec queued
- **2-Min Demo Video:** Pending recording
- **Architecture Diagram:** Ollama to RBAC Gateway to Dept MCP
- **1-Page Sample Report:** DPDP access control matrix

## Questions & Answers
### Can Private Agent Workspace run completely offline?
Yes. When deployed with local Ollama weights and an on-prem vector store, prompts and documents never leave the local network.

### How does it enforce DPDP Act 2023 safeguards?
It combines local hosting with purpose-tagged RAG indexing, PII redaction filters, and user-attributed JSONL audit logs.

### What hardware is required?
Sizing depends on concurrent users and model size; we scope GPU or private VPC requirements during the initial architecture review.

## Next Steps
- [All 9 Reference Builds](/portfolio#harness-mcp-builds)
- [Book 30-Min Architecture Review](https://cal.com/developerbee/30min)
