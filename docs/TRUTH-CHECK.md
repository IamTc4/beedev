# Truth Check — `index.html` Claims Audit

**Scope:** Every factual, numeric, team, project, review, compliance, and schema claim on `index.html` (baseline `9a19328`).  
**Rule:** Never invent clients, testimonials, numbers, certifications, or prices. If a number cannot be verified in repo evidence, remove or relabel it. Projects not running live for a client today must be labelled **Live**, **Lab**, **Demo**, **Beta**, **Concept**, or **Planned**.

---

## 1. Summary Table of Claims & Verdicts

| # | Claim | Where in `index.html` | Repo Evidence | Verdict | Replacement wording (≤ 12 words) |
|---|---|---|---|---|---|
| 1 | "uniting applied AI builders with offensive red-teamers in one sprint team" / "Direct Principal Architect Access" / "Their team" | L622 (`index.html`), also L620 ("Builder + Red-Teamer Studio"), L486 | `about.md` L41–43 & `sharvil.md` L12 list **only Sharvil More** as Founder & Lead Architect. No other named engineers or red-teamers exist in the repo. Owner brief §14 confirms founder-led. | **relabel** | Founder-led by Sharvil More: I build and test your AI directly. |
| 2 | "12+ Systems Live" / "12+ AI & Security Systems Shipped" / "12+ Red-Teamed Systems" / "Explore All 12+ Systems" | L527, L536, L557, L570, L675 | `static/demos-manifest.js` L8–100 lists **5 live client sites** (`revvix.in`, `metrocardz.com`, `rewio.in`, `akhandelite.in`, `skinterios.com`) + **1 live interactive demo** (`sainath-intelliops.surge.sh`). `portfolio.md` L28 explicitly states all 9 Harness & MCP builds are **"Reference Build until a live client pilot exists"**. The 12 generic case studies in `portfolio.md` L40–53 have no live URLs or client names. | **relabel** | 5 live client builds plus open AI security labs and demos. |
| 3 | IntelliOps labelled `● Live` (and "production deployment") | L1817 (panel-products `● Live`), L566 (featured as flagship build), L865, L2865 | `static/demos-manifest.js` L104–106 lists `https://sainath-intelliops.surge.sh` with `status: "Live interactive demo"`. Owner brief §14 mandates `IntelliOps = Concept/Demo`. | **relabel** | IntelliOps (Concept / Demo) — construction operations dashboard walkthrough. |
| 4 | FraudShield: `"Soon"` badge vs "live staging walkthroughs of ... FraudShield" + two conflicting descriptions | L1885–1889 (`Soon`, "Real-time ML transaction fraud detection mapped to RBI compliance"), L2865 ("live staging walkthroughs of IntelliOps, LexAI, and FraudShield") | `static/demos-manifest.js` L199–203 has `liveUrl: ""`, `status: "Security lab preview"`, and describes it as "App/LLM VAPT, MCP Guardrails & DPDP Security Suite", contradicting `index.html` L1889 & `projects/fraudshield.md` L6 ("Score live UPI and card transactions in under 50 ms... Docker VAPT scans"). No live URL exists. | **relabel** | FraudShield (Planned / Concept) — fintech security and fraud-check lab. |
| 5 | "redacted sample VAPT/AI Red-Team PDF reports and client contact introductions" / "Get Sample Report (WhatsApp)" | L2803, L2861, L2866, L2919–2920 | **No evidence** of any redacted VAPT/AI Red-Team PDF or client-introduction list in the repo (`Get-ChildItem *.pdf` finds only `developerbee website audit report - local traffic optimization.pdf`, `developerbee-profile.pdf`, `seo keyword research for digital agency.pdf`). `portfolio.html` L397 says `"Red-team template ready"`, not a client report. | **relabel** | Inspect our lab test report on this page before booking. |
| 6 | "18 verified client reviews across AI & security" / "5.0 / 5.0 ★ Google" | L540, L596, L605, L680–681, L2440–2445 | 5 reviews are quoted on `index.html` L2459–2568 (duplicated L2572–2677). **Only 1 of 5 mentions AI/automation** (Kiran Shah); **0 of 5 mention LLM red-teaming or AI security** (Ananya Joshi mentions web portal bot protection/SEO; 3 others are websites/SEO/NFC cards). The total count "18" and "5.0" rating cannot be independently verified offline from the repo alone (needs live Google Business Profile check — flagged for `DECISIONS.md`). | **relabel** | Client reviews from our Google Business Profile (web, SEO & automation). |
| 7 | "saved our team over 20 hours of manual work every week" ("20+ hrs/week") | L2475 (and duplicate L2588) inside Kiran Shah's quoted review | Appears **only inside Kiran Shah's quoted Google Review** (`index.html` L2473–2476). No standalone case study or time-tracking log in the repo backs "20+ hrs/week" as a general guarantee. | **keep** (only inside attributed quote; never as a headline promise) | Keep only inside Kiran Shah's attributed review; do not generalize. |
| 8 | `"138 ms"` (Hero left toast: `MCP RBAC + PII Mask · 138 ms`) | L501 | **No evidence** — no benchmark script, latency log, or test harness output in repo. | **remove** | Remove metric; replace with plain capability or cut hero toast. |
| 9 | `"70% Lower Token Burn"` / `"cutting token cost up to 70%"` | L508, L575, L943 | **No evidence** — no token benchmark or production telemetry in repo. | **remove** | Open-weight models hosted in your cloud to lower API spend. |
| 10 | `"140ms response"` / `"140 ms"` (WhatsApp & CRM Lead Agent) | L573, L819, L848, L941, L1654, L1924 | **No evidence** — contradicted by `projects/whatsapp-crm-lead-agent.md` L1 & L9 which says **"in under 60 seconds"** (not 140 ms). | **remove** | Qualifies WhatsApp leads and masks PII before CRM handoff. |
| 11 | `"SOC 2 & GDPR Ready"` | L486, L508, L785 | **No evidence** of SOC 2 Type I/II attestation or GDPR legal audit. `index.html` L2877–2879 itself admits DeveloperBee does not claim third-party certification. | **remove** | Technical security controls built alongside your compliance and legal teams. |
| 12 | `"IITM Data Science & Cyber Security Led"` | L486 | `sharvil.html` L58–68 & L2159 & `sharvil.md` L12 state: **"B.Tech CSE (Cyber Security, Blockchain, IoT) + Diploma in Data Science"** and list **IIT Madras** (`Data Science program`). No certificate PDF is in the repo, so keep phrasing exact ("IIT Madras Data Science diploma") and verify with Sharvil if needed. | **relabel** | Led by Sharvil More (B.Tech CSE Cybersecurity; IIT Madras Data Science). |
| 13 | `"risks ₹250 Cr DPDP fines"` | L1723 (also `projects/whatsapp-crm-lead-agent.md` L9) | **Verified legally, needs precision:** Under India's **Digital Personal Data Protection Act, 2023** (Section 8(5) read with Section 33 and the Schedule; official framework at [meity.gov.in](https://www.meity.gov.in/)), **up to ₹250 crore** is the **maximum statutory penalty** for a Data Fiduciary's **failure to take reasonable security safeguards to prevent a personal data breach** (adjudicated by the Data Protection Board based on severity). It is not an automatic fine for any AI paste. | **relabel** | Up to ₹250 Cr max DPDP Act 2023 penalty for breach safeguards failure. |
| 14 | `aggregateRating` JSON-LD (`ratingValue: "5"`, `reviewCount: "18"`) | L181–187 (inside `Organization`), L272–278 (inside `LocalBusiness`) | Google's Review Snippet guidelines disallow **self-serving** `aggregateRating` markup on `Organization` / `LocalBusiness` about oneself. Owner brief §14 explicitly says: **Remove self-serving aggregateRating JSON-LD.** | **remove** | Remove both `aggregateRating` blocks from JSON-LD in `index.html`. |
| 15 | Unverified chart numbers: `$2,900/mo` vs `$820/mo`, `6–8 Weeks`, `98% Blocked`, `100% Gated`, `0% Leak` | L769–798 (`hive-charts-band`) | **No evidence** — no benchmark dataset or client billing logs in repo. `98% Blocked` and `0% Leak` are unverified security guarantees. | **remove** | Remove unverified percentage bars; show real MCP Attack Lab scenarios instead. |

---

## 2. Project Inventory — What Actually Runs Today?

Counted across `static/demos-manifest.js`, `portfolio.md`, `index.html`, and `projects/*.html`:

| Project | Live URL in Repo | Current Label on `index.html` | Repo Evidence | Honest Label |
|---|---|---|---|---|
| **Revvix** | `https://revvix.in` | `● Live` | `demos-manifest.js` L10–12 ("Live client app") | **Live** (client app) |
| **MetroCardz** | `https://metrocardz.com` | `● Live` | `demos-manifest.js` L31–33 ("Live client platform") | **Live** (client platform) |
| **Rewio** | `https://rewio.in` | `● Live` | `demos-manifest.js` L50–52 ("Live client PWA") | **Live** (client PWA) |
| **Techton Akhand Elite** | `https://akhandelite.in` | `● Live` | `demos-manifest.js` L68–70 ("Live client site") | **Live** (client site) |
| **Saikrupa Interios** | `https://skinterios.com` | Not in live strip (in reviews + manifest) | `demos-manifest.js` L86–88 ("Live client site") | **Live** (client site) |
| **IntelliOps** | `https://sainath-intelliops.surge.sh` | `● Live` (L1817) | `demos-manifest.js` L104–106 ("Live interactive demo"); owner §14 says Concept/Demo | **Concept / Demo** |
| **MCP Attack Lab** | None (project page + video) | `● Security Lab` | `portfolio.md` L34 ("Reference Build, Priority 1"); `demos-manifest.js` L241 | **Lab** |
| **Private Agent Workspace** | None | `● Air-Gapped` | `portfolio.md` L36 ("Reference Build"); `demos-manifest.js` L260 | **Lab / Reference** |
| **TallyBridge MCP** | None | `● Guarded` | `portfolio.md` L30 ("Reference Build"); `demos-manifest.js` L222 | **Lab / Reference** |
| **ITC Rakshak Agent** | None | `● Live` (L1997) | `portfolio.md` L31 ("Reference Build"); `demos-manifest.js` L279 | **Demo / Reference** |
| **PayOps Guard** | None | `● RBI Guard` | `portfolio.md` L32 ("Reference Build"); `demos-manifest.js` L298 | **Demo / Reference** |
| **AgentOps Console** | None | `● Console` | `portfolio.md` L38 ("Reference Build"); `demos-manifest.js` L336 | **Demo / Reference** |
| **WhatsApp CRM Lead Agent** | None | `● Live` (L1920) | `portfolio.md` L33 ("Reference Build, Priority 3"); `demos-manifest.js` L317 (no liveUrl) | **Demo / Reference** |
| **BizBot** | None | `● Live` (L1851) | `demos-manifest.js` L143–145 (`liveUrl: ""`, "Interactive UI tour") | **Demo** |
| **HealthOps (DentaFlow)** | None | `● Live` (L1902) | `demos-manifest.js` L182–184 (`liveUrl: ""`, "Interactive UI tour") | **Demo** |
| **HireIQ** | None | `Beta` (L1834) | `demos-manifest.js` L124–126 (`liveUrl: ""`, "Interactive UI tour") | **Beta / Demo** |
| **LexAI** | None | `Beta` (L1868) | `demos-manifest.js` L163–165 (`liveUrl: ""`, "Interactive UI tour") | **Beta / Demo** |
| **FraudShield** | None | `Soon` (L1885) vs "live staging" (L2865) | `demos-manifest.js` L201–203 (`liveUrl: ""`, "Security lab preview") | **Planned / Concept** |
| **AccessOS, Krishi AI, AI Traffic Signal, Digital Forensics, AI Judiciary** | GitHub org link only | R&D Lab | `index.html` L2050–2133; `sharvil.md` L25–38 (Krishi AI: 2nd place hackathon) | **Lab / R&D** |

**Count Summary:** **5 live client sites/apps**, **1 live hosted demo** (IntelliOps on surge.sh), **12+ lab/reference/demo/R&D builds** (not live client deployments). Claiming `"12+ Systems Live"` or `"12+ Red-Teamed Systems"` is inaccurate and must be relabelled.

---

## 3. Quoted Google Reviews Audit (`index.html` L2459–2568)

| Reviewer | Quoted Text (exact from `index.html`) | About AI? | About AI Security / Red-Teaming? |
|---|---|---|---|
| **Kiran Shah** (4 reviews) | *"We hired DeveloperBee for business consultancy and implementing AI & automation workflows. By building custom AI agents and automating our CRM integration, they saved our team over 20 hours of manual work every week. Our client onboarding is now fully automated and frictionless. Outstanding!"* | **Yes** (AI agents & CRM automation) | **No** |
| **Ananya Joshi** (1 review) | *"DeveloperBee has been our go-to technology partner. They developed a secure, scalable portal with advanced search and real-time validation. Their knowledge of security and SEO optimization helped protect our site from bot traffic while driving organic users. Truly professional and dedicated developers!"* | **No** | **Partial** (web portal bot-traffic security, not LLM/AI red-teaming) |
| **saikrupa interios** (1 review · 3 photos) | *"Had a great experience working with DeveloperBee for our website development, web analysis, and SEO work. Their team delivered a modern, professional, and responsive website while also improving our online visibility. Highly recommended for anyone looking for website development, SEO, and complete digital marketing solutions!"* | **No** | **No** |
| **BOMBAY SITES** (1 review) | *"Working with Developer Bee has been an excellent experience. His combination of technical expertise and marketing knowledge makes them highly effective. What truly stands out is his professionalism, communication skills, and dedication to client satisfaction. I would highly recommend them to anyone!"* | **No** | **No** |
| **Rohan Mehta** (2 reviews · 5 photos) | *"We partnered with DeveloperBee to design and build our custom NFC business card platform and e-commerce store. Their digital marketing and SEO strategies helped us rank on the first page of Google for local searches in Mumbai. Excellent service, timely delivery, and unmatched technical expertise!"* | **No** | **No** |

**Finding:** Calling them *"18 verified client reviews across AI & security"* (`index.html` L681) overstates the scope. Most quoted reviews are for websites, SEO, and NFC e-commerce; one praises AI/CRM automation (Kiran Shah) and one praises web portal security/bot protection (Ananya Joshi). Label the section honestly as **Google Reviews from past clients (web, automation & security)**.

---

## 4. Items to Flag in `docs/DECISIONS.md` (Unverified / Owner Confirmation Needed)

1. **Google Business Profile count ("5.0 / 5.0" & "18 reviews"):** Cannot be verified offline in sandbox; confirm current live count on Google Maps (`placeid=ChIJd0Q8dKwMCxARoRVP6YsEALg`) before displaying a number.
2. **Sample Report on Index Page:** No redacted client PDF exists in the repo. Per owner §14, replace "redacted client report" claims with an on-page **Lab Test Sample Report** (from MCP Attack Lab: finding, risk, proof, fix) clearly labelled as a lab test.
3. **Client Introductions:** Confirm with Sharvil whether named past clients (e.g., MetroCardz, Revvix, Saikrupa Interios) have agreed to reference calls; otherwise remove the promise of client contact introductions.
4. **IIT Madras Credential:** `sharvil.html` states `IIT Madras · Data Science` and `Diploma in Data Science`. Confirm exact degree/diploma status if displayed on the founder block.
