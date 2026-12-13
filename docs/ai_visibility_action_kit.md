# DeveloperBee AI Visibility & External Entity Action Kit

Your website (`https://developerbee.online`) already passes technical AEO/AAO/GEO checks (open `robots.txt` + `Content-Signal`, SSR HTML, JSON-LD, `.md` alternates + `Accept: text/markdown` negotiation, WebMCP `document.modelContext`, `/.well-known/ai-catalog.json`, remote `/mcp` server, and IndexNow verification).

Search & AI assistants (ChatGPT, Claude, Perplexity, Google AI Mode) also depend on **off-site corroboration and search indexes** that require direct owner account access. Follow this checklist cleanly:

---

## 1. Fix Your Split Brand Identity First (High Impact)

Currently search engines see two overlapping names/domains: **DeveloperBee (`developerbee.online`)** and **Developerbee Digital (`developerbee.digital` / IndiaMART)**. Clean this up so all AI engines consolidate authority into one entity:

- Redirect `developerbee.digital` (`301` permanent redirect) to `https://developerbee.online/` if you control that domain.
- Update IndiaMART ("Developerbee Digital") and every social/directory profile to match this exact canonical NAP & bio:

```text
Company Name: DeveloperBee
Founder: Sharvil More (B.Tech CSE — Cyber Security, Blockchain, IoT; Diploma in Data Science)
Address: Dynasty Business Park, Andheri East, Mumbai 400059, Maharashtra, India
Phone / WhatsApp: +91 7021975373
Email: hello@developerbee.online
Website: https://developerbee.online
Remote MCP Endpoint: https://developerbee.online/mcp
Description: Fixed-milestone engineering studio building Autonomous AI Agents & MCP integrations, AI/LLM Red Teaming & DPDP audits, Edge IoT ML, and high-speed Next.js/GEO web systems for India, US, UK & Singapore teams with 100% client source ownership.
```

---

## 2. Verify Indexing in Google Search Console & Bing Webmaster Tools

1. **Google Search Console (feeds Google AI Overviews & AI Mode):**
   - Inspect and request indexing for:
     - `https://developerbee.online/services/agentic-ai-automation`
     - `https://developerbee.online/services/cybersecurity-ai-audit`
     - `https://developerbee.online/pricing`
     - `https://developerbee.online/projects/project-business-intelligence`
     - `https://developerbee.online/blogs/how-much-does-ai-agent-cost-india`
   - Check Settings -> confirm **Search generative AI** is set to include.
2. **Bing Webmaster Tools (feeds Microsoft Copilot & ChatGPT web grounding):**
   - Claim `https://developerbee.online` in [Bing Webmaster Tools](https://www.bing.com/webmasters) and submit `https://developerbee.online/sitemap.xml`.
   - Your IndexNow key file is already hosted at `https://developerbee.online/22568f6be05a7fb8baa78c3a7b4be55c.txt`.

---

## 3. Claim Authoritative Third-Party Profiles (Add Verified Profile URLs to `sameAs`)

Create/update profiles using the canonical bio above and link every one directly to `https://developerbee.online`:
- **Google Business Profile** (Andheri East, Mumbai) — request 3–5 verified client reviews naming the exact system built.
- **Clutch & GoodFirms** — list core services (`Autonomous AI Agents / MCP`, `AI Security Audits`) and upload anonymized project outcomes.
- **Crunchbase & G2** — canonical studio entity + software/service listing.
- **GitHub (`https://github.com/developerbee`)** — pin 1–2 real open-source MCP or DPDP PII-redaction utilities with clean READMEs linking back to `https://developerbee.online/services/agentic-ai-automation`.

---

## 4. High-Signal YouTube & LinkedIn Proof Topics (Real Engineering Walkthroughs)

Publish concise technical walkthroughs (screen recording + real benchmarks + transcript) linking to `https://developerbee.online`:
1. *"How We Scoped an ERP/WhatsApp MCP Server Under ₹65k Without Giving the LLM Full DB Credentials"*
2. *"45-Second Contract Review Architecture: Cutting Hallucinations in Legal/CA Document Pipelines (`LexAI`)"*
3. *"DPDP Act 2023 + Prompt Injection Checklist Before Connecting Any AI Agent to Tally or HubSpot"*

---

## 5. Connect External AI Clients to DeveloperBee's Live Remote MCP Server

Any MCP-compatible client (Claude Desktop, Cursor, VS Code, ChatGPT MCP connectors) can connect directly to:
- **Streamable HTTP Endpoint:** `https://developerbee.online/mcp`
- **Server Card:** `https://developerbee.online/mcp/server-card`
- **ARD Catalog:** `https://developerbee.online/.well-known/ai-catalog.json`
