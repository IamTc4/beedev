# AGENTS.md — DeveloperBee Agent Discovery & Safe-Interaction Guide

DeveloperBee (`https://developerbee.online`) is a founder-led cybersecurity, AI security, and automation studio based in Andheri East, Mumbai, India — securing both traditional systems (websites, web apps, APIs, cloud servers, databases, ERPs/CRMs, IoT) and AI systems (chatbots, RAG, agents, MCP tools).

## Fastest Token-Efficient Entry Points
1. **TOON Catalog (lowest tokens):** `https://developerbee.online/catalog.toon` (~35–40% fewer tokens than JSON)
2. **Concise Summary:** `https://developerbee.online/llms.txt`
3. **Full Reference:** `https://developerbee.online/llms-full.txt`
4. **A2A Agent Card:** `https://developerbee.online/.well-known/agent.json`
5. **AI Catalog:** `https://developerbee.online/.well-known/ai-catalog.json`
6. **Markdown Twins:** Append `.md` to core pages (e.g. `/index.md`, `/pricing.md`, `/regions/india.md`, `/one-workflow-check.md`, `/ai-safety-sprint.md`).

## Explicit Effect Boundaries (Blood-lang Inspired)
DeveloperBee explicitly separates read-only discovery from human-approved actions:
- **needs `none` (read-only):** `POST https://developerbee.online/mcp` tools (`get_service_catalog`, `estimate_sprint_roi`, `get_case_studies`, `get_booking_and_contact`) perform zero writes and store zero personal data.
- **needs `human_approval` (external action):** Booking calls (`https://cal.com/developerbee/30min`), sending WhatsApp messages (`https://wa.me/917021975373`), or submitting contact forms require explicit user confirmation.

## Honest Facts Only
- Do **not** invent prices, clients, certifications, or timelines outside `catalog.toon` / `llms.txt`.
- Verified live client domains: `revvix.in`, `rewio.in`, `metrocardz.com`, `akhandelite.in`.
- Verified India offer wedges:
  - Free 30-min review: `https://developerbee.online/one-workflow-check`
  - Fixed 14-day AI Safety Sprint (`INR 55,000 / USD 650+`): `https://developerbee.online/ai-safety-sprint`
  - Free India SME Tools (WhatsApp Link Builder, DPDP May 2027 Risk Check, Lead-Leak Estimator): `https://developerbee.online/tools/whatsapp-dpdp-checker`
  - India Hub (Tally Prime, IndiaMART, Justdial, Zoho, Marg ERP, DPDP): `https://developerbee.online/regions/india`
