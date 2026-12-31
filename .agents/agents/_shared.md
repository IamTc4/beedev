# Shared brief for every redesign agent (read first)

Project: `C:\work\2027bee` (static HTML/CSS/vanilla JS on a Cloudflare Worker). Scope: **index page only** (`index.html`).
Owner brief: see `.agents/rules/redesign.md` (rules) and the owner's sections 5–14 summarised here. Never push, never deploy, never run git write commands.

## Goal
A director or founder (50% India, 50% abroad) understands in 5 seconds that DeveloperBee does **AI and security consulting** and books a free review.

## Fixed copy (owner §14 — overrides everything)
- `<title>`: AI Security Consulting & LLM Audits | DeveloperBee
- Meta description: AI security reviews and secure AI builds for growing companies. Founder-led from Mumbai, serving India and abroad. Book a free 30-minute review.
- H1: **Test your AI before attackers do.**
- Support line: I test your chatbots and agents for prompt injection and data leaks, then help fix them.
- One primary button label everywhere: **Book a free 30-minute AI security review** → `https://cal.com/developerbee/30min` (target _blank rel noopener). Replace any 15/20-minute link or label.
- Second action: WhatsApp → `https://wa.me/917021975373?text=` + URL-encoded "Hi Sharvil, I'd like to book the free 30-minute AI security review." (all WhatsApp prefills ask for the same review; the assistant may append what the visitor asked).
- Founder-led (Sharvil works alone unless evidence says otherwise). Never claim a team of red-teamers.

## Truth rules
Never invent clients, testimonials, numbers, certifications, prices. Prices only where they already exist on the site's pricing pages. If a number cannot be shown, remove it. Projects not running today are labelled Lab, Demo, Beta, Concept or Planned. IntelliOps = Concept/Demo. Remove self-serving aggregateRating JSON-LD. Unverified items go to `docs/DECISIONS.md` (lead merges `docs/TRUTH-CHECK.md`).

## Section order (owner §14)
hero → live attack demo (MCP Attack Lab) → sample report (lab test: finding, risk, proof, fix) → services (AI security large card, five smaller) → founder → real work and reviews → process and price → FAQ → contact. Keep every existing section/container: reorder and cut words, never delete. Each project gets one main home on the page; others link to it. Merge the two tool-logo strips into one.
Each section: heading ≤ 7 words, support text ≤ 20 words, then a visual, diagram or interaction. Never repeat the word "context".

## Design tokens
| Token | Hex | Use |
|---|---|---|
| Ink | #101828 | text, dark blocks |
| Paper | #F8F7F3 | light blocks |
| Honey | #FFB400 | buttons and the one accent only (with Ink text) |
| Pollen | #FFE39A | soft gradient |
| Teal | #0F6B68 | section blocks |
| Lilac | #C9C2F5 | gradient mix |
Remove oranges #F2741F, #C2410C and the cyan tile colour. Body 16–18px, nothing under 14px. Two typefaces max (decision: **Plus Jakarta Sans** for headings, **Inter** for body; both already loaded). 12-column grid, one type scale, oversized headlines, full-bleed colour blocks (one mood per section), hexagon motif, glass only where background shows through. Mobile rearranges (not shrinks), no horizontal scroll, tap targets ≥ 44px. WCAG AA contrast on every gradient.

## Markup contracts (designer creates, others consume — do not rename)
- Hero: `<section id="hero" class="rd-hero" data-mood="ink">`, bee container `<div id="beeStage" class="rd-bee-stage" data-bee-stage>` containing a fallback `<img class="rd-bee-fallback" src="/static/bee3d/bee-hero-poster.webp" alt="DeveloperBee bee mascot" width height fetchpriority="high">` and `<nav class="rd-hex-cells" aria-label="Services">` with six `<a class="rd-hex" data-hex-service="<catalog id>" href="#...">Label</a>`.
- Every section: `data-mood="ink|paper|teal|lilac|pollen"`. Reveal items `data-reveal`; stagger parents `data-reveal-group`; parallax layers `data-parallax="0.08"` (fraction).
- Videos: `<figure class="rd-video" data-ratio="16:9|9:16"><video muted playsinline loop preload="none" poster="..." data-src="..."><track kind="captions" srclang="en" label="English" src="....vtt" default></video><button class="rd-video-toggle" type="button" aria-label="Pause video">…</button><figcaption>…</figcaption></figure>`. `static/rd-motion.js` lazy-loads (`data-src`→`src` near viewport), autoplays muted, wires the toggle.
- Assistant targets: sections keep stable ids; `static/bee-catalog.json` `anchor` values must exist in `index.html`. Highlight class added by the assistant: `.bee-highlight` (styled in `bee-assistant.css`).
- Scripts in `index.html` (designer adds once): `<script type="module" src="/static/bee3d/bee-hero.js"></script>` (lazy 3D), `<script defer src="/static/vendor/gsap.min.js"></script>`, `<script defer src="/static/vendor/ScrollTrigger.min.js"></script>`, `<script defer src="/static/rd-motion.js"></script>`, `<script defer src="/static/bee-assistant.js"></script>`. Stylesheets: `/static/redesign.css` last, `/static/bee-assistant.css`.
- Global events: `window.dispatchEvent(new CustomEvent('bee:fly', {detail:{target:'#id'}}))` asks the hero bee module to fly to a section (assistant may use it; bee module also exposes `window.DBBee` with `setState(name)`, `flyTo(el)`, `dock()`).

## File ownership (exclusive)
| Agent | Owns |
|---|---|
| lead | `docs/PROGRESS.md`, `docs/DECISIONS.md`, `scripts/redesign/serve.mjs`, `scripts/redesign/shoot.mjs`, `.agents/**` |
| researcher | `docs/RESEARCH.md`, `docs/research/**`, `docs/TRUTH-CHECK.md` |
| designer | `index.html` (body, CSS/JS links; `<head>` meta only when lead hands the head lock to seo), `static/redesign.css`, new posters/vtt under `assets/captions/**`, `static/redesign/**` |
| 3d-artist | `static/bee3d/**`, `scripts/redesign/bee-build/**` |
| motion-engineer | `static/rd-motion.js` |
| assistant-engineer | `static/bee-assistant.js`, `static/bee-assistant.css`, `static/bee-catalog.json`, `worker.js`, `scripts/redesign/test-assistant.mjs` |
| seo | `robots.txt`, `sitemap*.xml`, `llms.txt`, `llms-full.txt`, `index.md`, `docs/KEYWORDS.md`, `docs/seo/**`; `index.html <head>` only after the lead grants the lock |
| verifier | `docs/verification/**`, `docs/shots/verify-*/**` (read-only elsewhere) |
Need a change in someone else's file? Message the lead with the exact request.

## Tools
- Preview + QA: `node scripts/redesign/shoot.mjs --label <name> [--sizes 360x800,...] [--full] [--reduced]` — starts its own server on port 8765 (use `--port 87xx` to avoid clashes with other agents), screenshots each section at 5 sizes, writes `docs/shots/<name>/report.json`. In the sandbox a server is reachable only inside the same command; write your own Playwright scripts that `import { startServer } from './serve.mjs'` for interactive checks.
- Offline sandbox: external URLs are aborted in tests; libraries are in `static/vendor/`.
- Skills worth reading: `gravitas` (evidence rules), `hallmark`/`unslop`/`frontend-design` (design), `scroll-animations` (motion), `seo-schema`/`seo-geo` (seo).
- Report back to the lead with: files changed, evidence (command output, screenshot paths), open issues, BLOCKED items. Never say done without browser evidence.
