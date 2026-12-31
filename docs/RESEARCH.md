# Live-Site, 3D & Video Research — DeveloperBee Index Redesign

**Stack:** Static HTML + CSS + vanilla JS + GSAP 3.12.5 (`ScrollTrigger`) + Three.js 0.160 (self-hosted in `static/vendor/`), served on Cloudflare Workers.  
**Design tokens:** Ink `#101828`, Paper `#F8F7F3`, Honey `#FFB400`, Pollen `#FFE39A`, Teal `#0F6B68`, Lilac `#C9C2F5`. Fonts: **Plus Jakarta Sans** (headings) + **Inter** (body).  
**Screenshot status:** Live external screenshots (`docs/research/01-*.png`–`20-*.png`) are **BLOCKED** — the terminal/Playwright sandbox runs offline with no outbound network access (`external URLs are aborted in tests`). All 20 sites were researched via live `search_web` summaries.

---

## 1. Twenty Live Reference Sites

### A. AI Consultancies (7)

| # | Site & URL | Screenshot | One Thing to Borrow | One Thing to Avoid | How to Build in Our Stack (HTML + GSAP + Three.js) |
|---|---|---|---|---|---|
| 01 | **Tribe AI** — `https://www.tribe.ai/` | BLOCKED (offline sandbox) | Warm editorial paper-and-ink palette (`#FAFAF8` + deep charcoal) with restrained accent blocks and human-first framing. | Over-abstract "orbit" diagrams that hide what the consultancy actually ships. | Full-bleed `data-mood="paper"` and `data-mood="ink"` alternating `<section>` bands with Plus Jakarta Sans display headlines and clean 12-col CSS Grid. |
| 02 | **Winder.AI** — `https://winder.ai/` | BLOCKED (offline sandbox) | Pragmatic engineer-to-engineer tone with explicit technical breakdowns instead of enterprise fluff. | Dense walls of prose above the fold that slow down a 5-second founder scan. | Keep section headings ≤ 7 words and support lines ≤ 20 words, followed immediately by a visual or interactive diagram. |
| 03 | **Unit8** — `https://unit8.com/` | BLOCKED (offline sandbox) | Swiss-precision grid and clean vector line schematics that demystify complex AI pipelines. | Heavy enterprise jargon ("Technology Radar" committees) that feels slow for SMEs. | Inline lightweight SVG architecture diagrams inside `data-mood="paper"` cards, with GSAP `ScrollTrigger` stroke/node reveal (`data-reveal-group`). |
| 04 | **Datatonic** — `https://datatonic.com/` | BLOCKED (offline sandbox) | Bold full-bleed color-blocked sections and fast, modular case-study cards. | Partner-badge overload (cloud vendor logos crowding out original proof). | Merge the two existing tool-logo strips into one compact strip; give each section a single `data-mood` color block. |
| 05 | **Neurons Lab** — `https://neurons-lab.com/` | BLOCKED (offline sandbox) | High-contrast dark-to-light section rhythm that guides buyers from PoC to production. | Long multi-step animations that delay readability on mobile. | Use GSAP `ScrollTrigger` with `once: true` and short `0.45s` `y: 18` lifts; disable motion cleanly under `prefers-reduced-motion`. |
| 06 | **HatchWorks AI** — `https://hatchworks.com/` | BLOCKED (offline sandbox) | Product-led UI polish and explicit client IP ownership framing. | Generic stock-style ROI stat counters without verifiable sources. | Keep the existing interactive milestone/ROI planner in Process & Price using only verified prices from `pricing.html`; remove invented percentages. |
| 07 | **Vellum** — `https://www.vellum.ai/` | BLOCKED (offline sandbox) | Interactive product walkthrough right on the homepage so visitors see the agent workflow immediately. | Playful SaaS-heavy micro-copy that weakens security gravitas for CISOs/CTOs. | Put the interactive **MCP Attack Lab** demo right after the hero so founders click and see a real prompt-injection block in 5 seconds. |

### B. Security Consultancies — AI Red Teaming & LLM Security (7)

| # | Site & URL | Screenshot | One Thing to Borrow | One Thing to Avoid | How to Build in Our Stack (HTML + GSAP + Three.js) |
|---|---|---|---|---|---|
| 08 | **Trail of Bits** — `https://www.trailofbits.com/` | BLOCKED (offline sandbox) | Research-first authority: show real findings, reproducible proofs, and exact fixes instead of marketing slogans. | Ultra-austere blog-heavy layout that buries the booking CTA for non-technical founders. | Add the **Sample Report** section right after the live attack demo: 4-part structured card (`Finding`, `Risk`, `Proof`, `Fix`) from MCP Attack Lab + Honey CTA button. |
| 09 | **Bishop Fox** — `https://bishopfox.com/` | BLOCKED (offline sandbox) | Direct, consequence-driven hero headline ("break it before attackers do") and crisp offensive service framing. | Multi-layer enterprise nav menus and gating every resource behind lead forms. | Use owner-fixed H1 (**"Test your AI before attackers do."**) + single primary CTA (**"Book a free 30-minute AI security review"**) + WhatsApp secondary link. |
| 10 | **NCC Group** — `https://www.nccgroup.com/` | BLOCKED (offline sandbox) | Clear mapping of AI red-teaming deliverables to recognized frameworks (OWASP LLM Top 10) without claiming fake certifications. | Corporate bloat and slow-loading generic stock banners. | One crisp services grid: **AI Security** as the large hero card (span 6–8 cols) with 5 compact secondary service cards beside/below it. |
| 11 | **Lakera** — `https://www.lakera.ai/` | BLOCKED (offline sandbox) | Hands-on prompt-injection experience (like Gandalf) that proves the threat viscerally in seconds. | Turning the homepage into a SaaS-only product pitch when the buyer wants a consultant. | Wire the **MCP Attack Lab** interactive simulator with clickable attack vs. defended toggles (vanilla JS) and a direct "Test my AI" CTA. |
| 12 | **Promptfoo** — `https://www.promptfoo.dev/` | BLOCKED (offline sandbox) | Concrete red-team report preview (severity badge, exploit trace, patched output) visible without a signup wall. | Developer-only CLI jargon that alienates business founders/directors. | Render the **Sample Report** in plain English (no jargon walls) with a clean expandable technical proof drawer for CTOs. |
| 13 | **HiddenLayer** — `https://hiddenlayer.com/` | BLOCKED (offline sandbox) | Clean trust-boundary diagrams showing where guardrails sit between user, model, and tools. | Dark-neon "cyber" clichés (glowing brains, cyan/purple matrix gradients). | Use our Ink `#101828`, Paper `#F8F7F3`, Teal `#0F6B68`, and Honey `#FFB400` tokens with clean geometric hexagon/node SVG diagrams. |
| 14 | **Invariant Labs** — `https://invariantlabs.ai/` | BLOCKED (offline sandbox) | Laser focus on MCP tool poisoning and agentic security with concise, verifiable lab examples. | Purely academic tone with no clear commercial engagement path or pricing transparency. | Pair our MCP Attack Lab proof with transparent 40/30/30 milestone process and verified `pricing.html` ranges. |

### C. Award-Winning 3D / WebGL Sites (6)

| # | Site & URL | Screenshot | One Thing to Borrow | One Thing to Avoid | How to Build in Our Stack (HTML + GSAP + Three.js) |
|---|---|---|---|---|---|
| 15 | **Igloo Inc. (Abeto)** — `https://www.igloo.inc/` | BLOCKED (offline sandbox) | **Single-object gravitas:** one finely lit 3D hero centerpiece with scroll-linked camera/object motion. | Heavy multi-MB texture bundles that block First Contentful Paint on mobile. | Lazy-load `/static/bee3d/bee-hero.js` (Three.js 0.160 ES module) over an instant `<img class="rd-bee-fallback" fetchpriority="high">` poster; pause RAF when off-screen. |
| 16 | **Messenger (Abeto)** — `https://messenger.abeto.co/` | BLOCKED (offline sandbox) | Playful, toy-like low-poly charm running smoothly at 60fps with crisp art direction. | Full-screen canvas takeover that hides scannable text and breaks accessibility. | Keep the glossy teal/ink 3D bee inside `#beeStage` (`rd-bee-stage`) on the right half of the hero grid, leaving the left column pure high-contrast HTML typography. |
| 17 | **Lusion** — `https://lusion.co/` | BLOCKED (offline sandbox) | Seamless DOM-over-canvas typography and effortless color-mood transitions between sections. | Heavy post-processing bloom/liquid shaders that throttle mid-range Indian Android phones. | Skip expensive WebGL post-processing passes; use clean PBR/toon materials + soft studio lighting in Three.js and CSS full-bleed `data-mood` section blocks. |
| 18 | **Active Theory** — `https://activetheory.net/` | BLOCKED (offline sandbox) | Subtle pointer parallax and atmospheric depth behind crisp UI controls. | Audio autoplay or mandatory WebGL loading screens before showing content. | Subtle mouse-follow head/body tilt on desktop only (`pointer: fine`), zero loading screen, instant HTML paint, muted-by-default videos. |
| 19 | **Bruno Simon** — `https://bruno-simon.com/` | BLOCKED (offline sandbox) | Tactile mini-interaction where the 3D mascot physically responds to user choices. | Full physics-engine navigation that slows down busy B2B buyers. | Place 6 hexagonal service buttons (`<nav class="rd-hex-cells">`) around `#beeStage`; hovering/clicking a hex flies/tilts the bee toward that cell and jumps to the service or triggers `bee:fly`. |
| 20 | **Lando Norris (OFF+BRAND)** — `https://landonorris.com/` | BLOCKED (offline sandbox) | Oversized editorial display typography paired with a focused 3D centerpiece and disciplined mobile rearrangement. | Complex scroll-hijacking (Lenis) that causes wheel lag on Windows trackpads. | Native scroll only (no Lenis) + GSAP `ScrollTrigger` for subtle parallax (`data-parallax="0.08"`) and section reveals; on mobile (`≤768px`), stack headline → CTA → compact bee stage with 44px+ hex pills. |

---

## 2. Study of Past 3D & Motion Work (`C:\work\3d deessign`)

Read-only audit of `C:\work\3d deessign`:
- **What exists:** An earlier snapshot of DeveloperBee's site featuring `static/motion-craft.js` (399 lines), `static/script.js` (297 lines), `static/ok.webm` (257 KB looping bee video), `static/bee-3d-hero.webp` (25 KB poster), `static/bee-waving.webp` (42 KB), `static/bs4.mp4` (9.0 MB), and `static/create 3d bee model .png` (1.19 MB). There are **no `.glb`/`.gltf` files** and no Three.js bee scene yet—the hero bee was a `<video>` with CSS 3D tilt.
- **Good patterns to keep:**
  1. **Zero-lag native scroll:** `motion-craft.js` explicitly removed Lenis after encountering wheel lag. Keep native scroll + GSAP `ScrollTrigger`.
  2. **No opacity-0 traps on hero CTAs:** `motion-craft.js` animates `y: 14` with `clearProps: 'transform'` so CTAs are immediately visible on first paint even if JS is slow.
  3. **Damped spring physics (`createSpring`):** Lightweight 30-line spring solver (`stiffness`, `damping`, `mass`) for tactile hover tilt on desktop (`!isTouch && !prefersReduced`).
  4. **Off-screen video pausing (`IntersectionObserver`):** Automatically pauses videos outside the viewport (`rootMargin: '120px 0px'`) to prevent scroll frame drops.
- **Weaknesses to fix in this redesign:**
  1. **Duplicate scroll listeners & conflicting motion engines:** `3d deessign` loaded AOS, Anime.js, GSAP ScrollTrigger, AND raw `window.addEventListener('scroll')` in `script.js` simultaneously. Consolidate everything into one clean `/static/rd-motion.js` powered solely by GSAP + `IntersectionObserver`.
  2. **Video-only bee:** Replace the static `ok.webm` loop with a real interactive Three.js bee (`static/bee3d/bee-hero.js`) that supports `idle`, `listening`, `thinking`, `talking`, `flying`, and `landed` states, with a crisp WebP fallback poster for instant LCP and `prefers-reduced-motion`.
  3. **Hero clutter:** `3d deessign` floated two unverified metric toasts (`138 ms`, `70% Lower Token Burn`) over the bee stage. Remove both toasts and let the 3D bee + 6 interactive hex service cells own the stage.

---

## 3. Video Inventory & Section Mapping (`ffprobe` Verified)

Probed with `ffprobe.exe` across `C:\work\2027bee\assets\videos\` (13 files) and `C:\work\2027bee\reels-studio\out\` (37 files).

### Key Aspect-Ratio Finding
- **16:9 Landscape (`1920×1080`):** Only **2** unique landscape videos exist:
  1. `assets/videos/intelliops.mp4` (`1920×1080`, 91.8s, 9.54 MB) — compressed version of `reels-studio/out/Promo01-IntelliOps-Landscape-16x9.mp4` (25.58 MB).
  2. `reels-studio/out/McpAttackLab-YouTube-Long-16x9.mp4` (`1920×1080`, 585s / 9m45s, 33.76 MB; captions available in `McpAttackLab-YouTube-Long.srt`).
- **9:16 Vertical (`1080×1920`):** Every other video in both folders is **9:16 vertical**. Putting a 9:16 video inside a wide 16:9 container crops or pillarboxes badly—always match `data-ratio="9:16"` (phone/vertical frame) vs `data-ratio="16:9"` (landscape frame)!

### Recommended Video-to-Section Mapping

| Index Section | Best Video File(s) | Resolution & Ratio | Duration & Size | Why It Fits |
|---|---|---|---|---|
| **Live Attack Demo (MCP Attack Lab)** | `assets/videos/mcp-attack-lab.mp4` (same as `Mcp01-Attack-Lab-Reel.mp4`) | `1080×1920` (`9:16`) | `46.6s` · `9.92 MB` | Concise visual proof of prompt injection & tool poisoning + fix alongside the interactive attack simulator. (Link to `McpAttackLab-YouTube-Long-16x9.mp4` only if trimmed/hosted externally; 33.8 MB is too heavy for inline autoplay.) |
| **Explore Projects & OS** (Showcase Panel 0) | `assets/videos/intelliops.mp4` | `1920×1080` (`16:9`) | `91.8s` · `9.54 MB` | Only compact **16:9** video in `assets/videos/`—fits the wide landscape showcase frame cleanly. Label explicitly as **IntelliOps (Concept / Demo)**. |
| **Customer Trust** (Showcase Panel 1) | `assets/videos/Ad04-Code-Kiske-Naam.mp4` (or `private-agent-workspace.mp4`) | `1080×1920` (`9:16`) | `38.2s` · `6.83 MB` (`29.7s` · `6.49 MB`) | Directly addresses 100% client IP / repo ownership (`Ad04-Code-Kiske-Naam.mp4`) or zero-retention private VPC (`private-agent-workspace.mp4`). Render inside a `data-ratio="9:16"` frame so it isn't cropped. |
| **Know About Us / Founder** (Showcase Panel 2) | **Static photo** (`static/sharvil-photo.webp` or `static/photo/crm.webp`) — no video | — | — | None of the `reels-studio/out` MP4s are a founder intro video; a crisp founder portrait + direct bio is faster and more trustworthy than reusing a generic reel. |
| **Reels & Video Studio** (Showcase Panel 3 & `#reels-studio` grid) | 1. `assets/videos/mcp-attack-lab.mp4`<br>2. `assets/videos/Ad07-Prompt-Injection.mp4`<br>3. `assets/videos/Ad01-Samsung-AI-Leak.mp4`<br>4. `assets/videos/whatsapp-crm-lead-agent.mp4`<br>5. `assets/videos/tallybridge-mcp.mp4`<br>6. `assets/videos/Ad04-Code-Kiske-Naam.mp4` | All `1080×1920` (`9:16`) | `25s–50s` · `4.0–10.9 MB` | All 6 are already in `assets/videos/`, true 9:16 vertical, and lead with AI security first (MCP Attack Lab, Prompt Injection, Data Leaks) followed by CRM/ERP agents and Client IP. |
| **Optional Fresh Security Reels from `reels-studio/out`** (not yet in `assets/videos/`) | `Ad02-PAN-Aadhaar-Mask.mp4` (29.7s, 6.49 MB), `Ad08-Chatbot-Prompt-Injection-Trick.mp4` (21.7s, 5.09 MB), `day1_shield.mp4` (27.0s, 8.11 MB, has `.srt`), `Revvix-Review-Reel.mp4` (49.1s, 8.70 MB — live client proof) | All `1080×1920` (`9:16`) | `21s–49s` · `5.1–8.7 MB` | `Revvix-Review-Reel.mp4` is great for the **Real Work & Reviews** section (already copied as `assets/videos/revvix.mp4`, 8.70 MB). `day1_shield.mp4` already has an `.srt` file ready for WebVTT caption conversion. |

*Note on performance:* Every `<video>` MUST use `preload="none"`, `muted playsinline loop`, a lightweight `.webp`/`.jpg` `poster`, `data-src` lazy-loading via `static/rd-motion.js`, a `<track kind="captions">`, and a visible Pause/Play button (`.rd-video-toggle`).

---

## 4. Top 10 Ideas We Will Use

1. **5-Second Security Positioning Above the Fold** *(from Bishop Fox & Trail of Bits)*: Oversized Plus Jakarta Sans H1 (**"Test your AI before attackers do."**), one plain support line, one Honey primary CTA (**"Book a free 30-minute AI security review"**), and a WhatsApp link—zero floating fake-metric toasts.
2. **Single-Object 3D Hero with Interactive Hex Service Game** *(from Igloo Inc. & Bruno Simon)*: One glossy teal/ink Three.js bee in `#beeStage` surrounded by 6 hexagonal service cells (`<nav class="rd-hex-cells">`). Hovering/clicking a hex animates the bee toward it; instant WebP poster fallback keeps LCP fast.
3. **Hands-On Attack Demo Right After the Hero** *(from Lakera & Vellum)*: Move the **MCP Attack Lab** interactive simulator directly to Section 2 so founders can trigger a prompt-injection / tool-poisoning attack and watch the guardrail block it immediately.
4. **Ungated Lab Test Sample Report** *(from Promptfoo & Trail of Bits)*: Section 3 shows a real, readable 4-part lab report card (**Finding → Risk → Proof → Fix**) from MCP Attack Lab—proving technical depth without fabricating redacted client PDFs.
5. **Asymmetric Services Grid Led by AI Security** *(from Datatonic & NCC Group)*: Make **AI & Agentic Security** the dominant featured card (large span), flanked by 5 compact secondary cards (Agents & MCP, AI OS, Edge IoT, Blockchain, Data & BI).
6. **Full-Bleed Color-Mood Section Rhythm** *(from Tribe AI & Neurons Lab)*: Alternate `data-mood="ink"`, `paper`, `teal`, `pollen`, and `lilac` full-bleed blocks—one mood per section, WCAG AA contrast everywhere, removing all legacy orange `#F2741F` and cyan tiles.
7. **Founder-Led Honesty Block** *(from Winder.AI & Tribe AI)*: Put Sharvil More front and center with exact credentials, Mumbai + global remote coverage, and direct architect accountability—no fake "team of red-teamers" copy.
8. **Strict Aspect-Ratio Video Framing & Lazy Loading** *(from `ffprobe` & `3d deessign` audit)*: Use `16:9` only for `intelliops.mp4` (labelled Concept/Demo) and `9:16` phone frames for vertical reels, with `preload="none"`, `data-src` lazy-loading, captions (`.vtt`), and viewport-pause via `IntersectionObserver`.
9. **Native Scroll + Single Consolidated GSAP Motion Engine** *(from `3d deessign` lessons & Lando Norris)*: Drop Lenis, AOS, and Anime.js; run all reveals (`data-reveal`), staggers (`data-reveal-group`), and light parallax (`data-parallax="0.08"`) in one `static/rd-motion.js` with zero opacity-0 traps and full `prefers-reduced-motion` support.
10. **Merged Single Tool Strip & Honest Proof Hierarchy** *(from Datatonic & Invariant Labs)*: Merge the two redundant logo marquees into one clean strip, separate **Live Client Sites** (5 verified URLs) from **Labs & Demos** (explicitly badged), and quote Google Reviews honestly for web/SEO/automation without self-serving `aggregateRating` JSON-LD.
