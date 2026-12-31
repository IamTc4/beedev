# Decisions and assumptions — index redesign

Owner: Sharvil. Lead: Antigravity agent. Each entry: decision, why, evidence.

## Setup
| # | Decision | Why / evidence |
|---|---|---|
| D1 | No secrets tracked. | `git ls-files` shows no `.env`; regex scan for `sk-`, `AIza`, `ghp_`, private keys returned nothing. `worker.js` reads `env.GEMINI_API_KEY` (Worker secret), not a literal. `reels-studio/.env` exists but `reels-studio/` is gitignored. |
| D2 | **BLOCKED: commit, push and branch `redesign-bee`.** | The two git write commands (`git add/commit/checkout -b`) were denied by the owner ("dont push"). Work continues in the working tree on `main`, uncommitted. Pre-change copies saved in `docs/before-snapshot/` and git HEAD is `9a19328`. Owner action: run `git checkout -b redesign-bee && git add -A && git commit` locally when ready. Never push: `deploy.yml` deploys `main` to production. |
| D3 | No `http://localhost:8765/` links exist in tracked files or `static/`. | `git grep -c "localhost:8765"` returned nothing. The local preview server uses port 8765 only for testing. |
| D4 | Stack kept: static HTML + CSS + vanilla JS served by a Cloudflare Worker (`worker.js`, `wrangler.jsonc`). GSAP + ScrollTrigger is the existing motion library and is kept. | Read `index.html` script tags (three r128, gsap 3.12.5, ScrollTrigger, AOS, anime.js). |
| D5 | Libraries self-hosted in `static/vendor/` (three 0.160 module + GLTFLoader, gsap 3.12.5, ScrollTrigger). | Offline testing needs them; also removes third-party blocking requests (Lighthouse). |
| D6 | **BLOCKED: real Tripo GLB.** The bee model `Standard_Mode_A_flying_bee_hovers_mid_air__tra` exists only as an MP4 (`Downloads/...tra.mp4`, 803,533 bytes = `static/bee-hover-hero.mp4`). No `.glb/.gltf/.fbx` found in Downloads, Desktop, Documents or `C:\work`. **Owner action: export GLB from Tripo Studio.** A temporary hand-built GLB matching the teal Tripo style is used meanwhile. |
| D7 | **BLOCKED: Blender pipeline.** Blender is not installed (`where blender` → not found). Animation states (idle, listening, thinking, talking, flying, landed) are done procedurally in code on the temporary GLB's named nodes (wings, head, body). When the Tripo GLB arrives, rig/split wings in Blender. | `where.exe blender` |
| D8 | Style target frames extracted to `docs/frames/tripo/` and `docs/frames/hover/` with ffmpeg (1 fps). Target: glossy toy-like bee, deep teal body with dark stripes, big round eyes, oval translucent wings, ball antennae. | `static/bee-tripo-3d.mp4` is byte-identical to the Downloads Tripo showcase (same size 1,674,970). |
| D9 | Section 14 (live-site fixes, 29 Dec) overrides earlier sections where they conflict: H1 "Test your AI before attackers do.", hero = headline + one line + one button + WhatsApp + bee. The hexagon service game lives inside the bee stage (it is the bee visual), not as extra hero copy. | Owner brief §14 says it overrides. |

## Truth check (from `docs/TRUTH-CHECK.md`, owner §14)
| # | Claim | Verdict & decision | Evidence |
|---|---|---|---|
| T1 | "offensive red-teamers in one sprint team" (index.html L622) | Relabel to founder-led (Sharvil More) | Only Sharvil More is named in `about.md` and `sharvil.md`; no team roster exists. |
| T2 | "12+ Systems Live / Shipped / Red-Teamed" (L527, 536, 557, 570, 675) | Relabel to "5 live client builds plus open AI security labs and demos." | Repo has 5 live client URLs, 1 surge.sh demo, 9 Reference Builds. |
| T3 | IntelliOps `Live` (L1817) | Relabel as `Concept / Demo` | Owner §14: IntelliOps was not a delivered client job. |
| T4 | FraudShield "Soon" vs "live staging walkthroughs" + two descriptions (L1885–1889, L2865) | Relabel consistently as `Planned / Concept` — fintech security and fraud-check lab | Contradictory labels/copy in index.html. |
| T5 | Redacted VAPT PDFs & client introductions (L2803, L2866) | Replace with on-page Lab Test sample report | No redacted VAPT PDF exists in repo. |
| T6 | "18 verified client reviews across AI & security" / "5.0" (L540, 680–681, 2440–2445) | Keep real quotes as written; relabel as Google Business Profile reviews (web, SEO & automation). Flag live review count for owner check. | Only 1/5 quoted mentions AI automation; 0/5 mention LLM red-teaming. |
| T7 | "20+ hrs/week" (L2475) | Keep ONLY inside Kiran Shah's attributed review quote; never generalize | Appears in Kiran Shah's quoted review. |
| T8 | "138 ms", "140ms response", "70% Lower Token Burn" (L501, 508, 573, 575, 819, 848, 941, 943, 1654, 1924) | Remove unverified figures; replace with honest descriptions | No benchmark evidence; `whatsapp-crm-lead-agent.md` says "<60s", contradicting 140ms. |
| T9 | "SOC 2 & GDPR Ready" (L486, 508, 785) | Remove certification claim; state "Technical security controls built alongside your compliance and legal teams." | No SOC 2/GDPR certification on file. |
| T10 | "IITM Data Science & Cyber Security Led" (L486) | Relabel to "Led by Sharvil More (B.Tech CSE Cybersecurity; IIT Madras Data Science)." Flag for owner credential check. | Matches `sharvil.md` bio. |
| T11 | "₹250 Cr DPDP fines" (L1723) | State what penalty is for ("failure to maintain reasonable security safeguards to prevent personal data breach") and link official MeitY page (`https://www.meity.gov.in/`). | DPDP Act 2023 Sec 8(5), Sec 33 & Schedule. |
| T12 | `aggregateRating` in Organization & LocalBusiness JSON-LD (L181–187, L272–278) | Remove both blocks | Owner §14: Google does not show stars for self-serving reviews. |
| T13 | Unverified chart numbers (`$2,900` vs `$820`, `98% Blocked`, `100% Gated`, `0% Leak`, L769–798) | Remove; replace with labelled architecture/flow diagrams | No backing dataset in repo. |

## Research & Verification Blockers
| # | Decision / Blocker | Why / evidence |
|---|---|---|
| D10 | **BLOCKED: Live external screenshots for 20 sites in `docs/RESEARCH.md`.** | Offline sandbox blocks outbound network access in Playwright/terminal; all 20 sites were researched via `search_web` and documented in `docs/RESEARCH.md`, with screenshot cells marked `BLOCKED (offline sandbox)`. |
| D11 | **Owner confirmation needed** on 3 factual items from `docs/TRUTH-CHECK.md` §4: live Google Business Profile review count ("5.0 / 18 reviews"), client reference-call consent, and exact IIT Madras credential wording. | Not independently verifiable from repo files alone. |

## Additional sections & unknowns (29 Dec 2026)
| # | Decision / Blocker / Unknown | Why / evidence |
|---|---|---|
| D12 | **BLOCKED: Real MCP Attack Lab run & downloadable PDF for Sample Report.** | `projects/mcp-attack-lab.html` is a static showcase with illustrative JSONL (`Sample JSONL Finding (Illustrative Schema)` at line 657); no runnable `target-mcp` lab server exists in `C:\work\2027bee`. Per owner rule ("If the lab cannot produce a real result, mark BLOCKED. Do not invent one"), we did not fabricate a live run or fake PDF. `#sample-report` displays the 5-part structure (`Risk level`, `Business impact`, `Proof`, `Fix`, `Retest result`) clearly labelled `"Lab test, not client data"` + honest notice that real lab trace & PDF are pending a live lab run. |
| D13 | **Data-handling unknowns (owner to confirm):** (a) Exact post-engagement retention/deletion window for temporary audit logs/evidence (currently `privacy-policy.md` specifies 7 business days for inquiry deletion requests, not audit artifacts); (b) Whether client test artifacts are strictly pinned to an India/Mumbai storage region; (c) Public URL for standard mutual NDA template (if any). | Stated only verified `privacy-policy.md` facts in `#data-handling`; omitted unverified retention/region promises. |
| D14 | **Branch `redesign-bee` remains BLOCKED.** | Local git write commands are blocked in sandbox and were denied earlier ("dont push"). All edits remain safely uncommitted in the working tree on `main`; nothing pushed or deployed. |
