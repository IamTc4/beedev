# DPDP Act & LLM Security Checklist for Production Teams

> Practical engineering checklist for LLM prompt-injection testing, MCP RBAC scoping, PII redaction, and DPDP Act compliance.

- **Canonical URL:** https://developerbee.online/blogs/dpdp-act-llm-security-checklist
- **Organization:** DeveloperBee (`hello@developerbee.online`, `+91 7021975373`)

Technical security controls make DPDP Act 2023 compliance verifiable in production. Before connecting any LLM to customer tables, enforce three non-negotiables: least-privilege MCP RBAC scopes, pre-inference PII redaction, and adversarial PDF/email prompt-injection testing.

1. 1. Scoped MCP Tool Permissions
2. 2. Pre-LLM PII Redaction
3. 3. Prompt-Injection Red Teaming
4. 4. Security & Hardening FAQs
5. 5. Test Firewall Trace Demo
An enterprise LLM security checklist is a concrete set of technical guardrails—covering access permissions, data masking, and prompt-injection tests—that keep customer records safe. Software engineering never replaces legal counsel; instead, we deliver verifiable code controls under India's DPDP Act 2023.

## 1. Scoped MCP Tool Permissions (Zero Over-Privilege)
Never give an AI workflow raw database admin keys. Every Model Context Protocol server we deploy enforces scoped read/write permissions, row-level tenant checks, and human confirmation before writes or exports.

## 2. Pre-LLM PII Masking & Zero External Retention
Customer phone numbers, Aadhaar or PAN strings, and financial IDs are tokenized prior to leaving your VPC for commercial LLM inference—or processed inside private small language models.

## 3. Adversarial Prompt-Injection & Egress Red Teaming
During our ₹55,000 ($650) audit sprint, engineers test indirect prompt injection inside PDFs and emails, parameter tampering, key exposure, and audit logging—delivering reproducible test logs and remediation code.

### Audit Control Matrix

| Control Layer | Risk Blocked | Audit Deliverable |
| --- | --- | --- |
| MCP RBAC Scope | Cross-tenant data leaks | Policy schema + permission unit tests |
| DLP / PII Masking | Raw PII sent to external APIs | Regex + NER redaction middleware |
| Prompt Red Team | Indirect PDF/email hijacking | Exploit traces + sanitization patch |

### Key Security Definitions
- **Indirect Prompt Injection:** Indirect prompt injection is an attack hidden inside external text, PDFs, or emails that hijacks AI tool calls.
- **Scoped MCP RBAC:** Scoped MCP RBAC refers to strict least-privilege rules limiting what records an AI tool may read or write.

## 4. Security Questions & Hardening Sequence

### Does technical hardening replace formal DPDP legal review?
Security architecture supports compliance teams rather than replacing legal counsel. We supply verifiable logs, consent flags, and deletion workflows that help your internal compliance lead document technical safeguards accurately.

### How to Harden an AI Workflow Under DPDP Rules?

1. Strip raw database admin roles from every tool connector and enforce RBAC.
2. Mask phone, tax, and medical identifiers prior to external LLM requests.
3. Require human sign-off before emails, refunds, or bulk exports execute.
4. Run adversarial prompt tests across uploaded files and webhooks pre-launch.

### Book an NDA Threat Review
Inspect a redacted VAPT deliverable and map prompt-injection risks before opening AI workflows to customers.

## Related Playbooks & Service Pillars: DPDP & LLM Security
Explore companion engineering benchmarks or review fixed-milestone execution on Explore AI Security & VAPT Audits .

## Next Steps
- [DeveloperBee Home](https://developerbee.online/)
- [Book Free 30-Min AI & Security Audit](https://cal.com/developerbee/30min)
- [Contact DeveloperBee](https://developerbee.online/contact)
