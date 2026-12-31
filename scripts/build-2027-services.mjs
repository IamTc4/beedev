/* ==========================================================================
   All 7 Core Service Pages — Each with bespoke Diagnostic UI Card,
   Studio 3D Glass Visual, "What we will NOT build" disqualifier, and CTA.
   ========================================================================== */

import { CAL_30, CAL_15, CAL_NDA, WA_REVIEW, SITE, renderFaqList, renderClosingCta } from './build-2027-layout.mjs';

const SERVICES = [
  {
    slug: 'cybersecurity-ai-audit',
    title: 'AI & Agentic Cybersecurity Audits | DeveloperBee',
    desc: 'Prompt-injection red teaming, MCP tool-schema pinning, least-privilege RBAC, DPDP PII masking, and merge-ready patch PRs.',
    eyebrow: 'OWASP LLM Top 10 (2025) · NIST AI RMF 1.0',
    h1: 'Prove the real attack paths <span class="db-accent">before someone leaks data.</span>',
    lead: 'We red-team chatbots, RAG pipelines, and MCP servers in staging, reproduce every prompt-injection or access flaw, and leave merge-ready fixes inside your repository.',
    primaryLabel: 'Book confidential NDA call →',
    primaryHref: CAL_NDA,
    price: '₹55,000 – ₹1,80,000 · $650 – $2,200',
    image: '../static/editorial/guardrail-prism.webp',
    alt: 'Teal crystal optical barrier deflecting an amber beam',
    diagHtml: `<aside class="db-diag" aria-label="Trust boundary diagnostic">
      <div class="db-diag__head"><span>TRUST BOUNDARY</span><span>PRE-MODEL GATE</span></div>
      <div class="db-flow-3">
        <div class="db-flow-box"><strong>INPUT</strong><span>Untrusted PDF / chat</span><small>May carry hidden prompt</small></div>
        <div class="db-flow-arrow">→</div>
        <div class="db-flow-box" style="background:var(--db-teal-soft);border-color:var(--db-teal);"><strong>GATEWAY</strong><span>RBAC + DLP + pin</span><small>Masks PII &amp; checks hash</small></div>
        <div class="db-flow-arrow">→</div>
        <div class="db-flow-box"><strong>TOOLS</strong><span>Scoped CRM / ERP</span><small>Approval for writes</small></div>
      </div>
      <div class="db-diag__verdict">
        <span class="db-diag__verdict-label">VERDICT · BLOCKED BEFORE EXECUTION</span>
        <p>System prompts alone are not security walls. Controls must sit outside the model.</p>
      </div>
      <p class="db-diag__note">Aligned to OWASP LLM Top 10 (2025) &amp; India DPDP Act 2023 safeguards.</p>
    </aside>`,
    deliverables: ['Staging prompt-injection & indirect RAG red-team tests', 'MCP tool-schema SHA-256 pinning & least-privilege RBAC', 'Pre-LLM PII redaction rules (PAN, phone, email, records)', 'Reproducible trace logs & merge-ready patch PRs'],
    notFor: ['Companies wanting a rubber-stamp legal certification PDF without code fixes', 'Testing live destructive actions in production without a staging mirror', 'Teams looking only to tweak a system prompt wording and stop there']
  },
  {
    slug: 'agentic-ai-automation',
    title: 'AI Agents & MCP Integration — Clear Boundaries | DeveloperBee',
    desc: 'Scoped WhatsApp, CRM, and ERP automation using plain rules where deterministic works and guarded AI agents only where approved context matters.',
    eyebrow: 'Many steps is not the test',
    h1: 'Agents help only when <span class="db-accent">the next action depends on context.</span>',
    lead: 'We automate WhatsApp, CRM, and back-office workflows—using ordinary deterministic code where rules suffice, and tightly scoped MCP agents only where judgment is required.',
    primaryLabel: 'Book free 30-min review →',
    primaryHref: CAL_30,
    price: '₹65,000 – ₹1,95,000 · $790 – $2,400',
    image: '../static/editorial/mcp-boundary.webp',
    alt: 'Three matte porcelain monoliths bridged by teal glass slabs and amber approval key',
    diagHtml: `<aside class="db-diag" aria-label="Agent suitability test">
      <div class="db-diag__head"><span>ONE TASK</span><span>NINE STEPS</span></div>
      <div class="db-step-slots db-step-slots--9">
        <div class="db-slot">01</div><div class="db-slot">02</div><div class="db-slot">03</div>
        <div class="db-slot">04</div><div class="db-slot">05</div><div class="db-slot">06</div>
        <div class="db-slot">07</div><div class="db-slot">08</div><div class="db-slot">09</div>
      </div>
      <div style="display:flex;align-items:baseline;gap:12px;margin:10px 0 4px;">
        <strong class="db-mono" style="font-size:1.75rem;color:var(--db-ink);white-space:nowrap;flex-shrink:0;">0 / 9</strong>
        <span class="db-small" style="margin:0;">steps where the next action depends on approved context</span>
      </div>
      <div class="db-diag__verdict">
        <span class="db-diag__verdict-label">VERDICT · NOT AN AGENT</span>
        <p>Deterministic work should stay ordinary, fast, predictable workflow automation.</p>
      </div>
      <p class="db-diag__note">Illustrative test applied before proposing any AI agent build.</p>
    </aside>`,
    deliverables: ['Workflow decision map: rule vs. AI-assisted vs. agent', 'Scoped read-only MCP connectors with explicit tool allow-lists', 'WhatsApp & CRM qualification with pre-LLM PII masking', 'Fallback routing to a human whenever confidence drops'],
    notFor: ['Rigid form-to-sheet transfers where a 20-line webhook works better', 'Unrestricted autonomous agents with write access to billing or bank actions', 'Replacing a broken process before defining the happy path']
  },
  {
    slug: 'ai-operating-systems',
    title: 'AI Operating Systems — Fix the Handoffs | DeveloperBee',
    desc: 'Role-gated multi-agent internal operations connecting inbox, spreadsheets, CRM, and accounting without manual re-keying.',
    eyebrow: 'Handoffs, not tasks',
    h1: 'Automation for work crossing <span class="db-accent">three systems and a person in the middle.</span>',
    lead: 'Most operations are not slow—they are waiting. We connect scattered tools so one record enters once, routes cleanly, and pauses for human approval only on exceptions.',
    primaryLabel: 'Book free 30-min review →',
    primaryHref: CAL_30,
    price: '₹1,50,000 – ₹4,00,000 · $1,800 – $4,800',
    image: '../static/editorial/workflow-clarity.webp',
    alt: 'Clear glass signal cube gliding neatly along a porcelain track',
    diagHtml: `<aside class="db-diag" aria-label="Three-system handoff diagram">
      <div class="db-diag__head"><span>ONE RECORD</span><span>THREE SYSTEMS</span></div>
      <div class="db-flow-3">
        <div class="db-flow-box"><strong>INBOX</strong><span>PO-4192</span><small>Supplier request</small></div>
        <div class="db-flow-arrow">re-keyed</div>
        <div class="db-flow-box"><strong>OPS SHEET</strong><span>PO-4192</span><small>Status tracker</small></div>
        <div class="db-flow-arrow">re-keyed</div>
        <div class="db-flow-box"><strong>LEDGER</strong><span>PO-4192</span><small>Accounting entry</small></div>
      </div>
      <div class="db-diag__verdict">
        <span class="db-diag__verdict-label--amber db-diag__verdict-label">ROOT COST</span>
        <p>Every manual re-key creates both the waiting delay and most downstream errors.</p>
      </div>
      <p class="db-diag__note">Illustrative shape of a multi-system record, not client data.</p>
    </aside>`,
    deliverables: ['Cross-system state map eliminating duplicate re-keying', 'Role-gated approval queues for exceptions and financial records', 'Complete audit history inside your own database and cloud', 'Documentation and handover for your internal ops lead'],
    notFor: ['Single-team tasks solved by one Notion/CRM automation rule', 'Big-bang ERP replacements that freeze live operations', 'Unbounded “black box” agents with zero human override']
  },
  {
    slug: 'data-analytics-bi',
    title: 'Data Analytics & Live BI Pipelines | DeveloperBee',
    desc: 'Unified SQL, CRM, and accounting ETL pipelines feeding one clean KPI dashboard your team trusts every Monday.',
    eyebrow: 'One source, zero Monday rebuilds',
    h1: 'Stop rebuilding the same report <span class="db-accent">in Excel every week.</span>',
    lead: 'We unify fragmented CRM, accounting, and operations tables into clean ETL pipelines and one calm dashboard with clear definitions everyone trusts.',
    primaryLabel: 'Book free 30-min review →',
    primaryHref: CAL_30,
    price: '₹65,000 – ₹1,95,000 · $790 – $2,400',
    image: '../static/editorial/data-bi.webp',
    alt: 'Four matte ivory blocks focusing through a teal glass lens into one clean amber beam',
    diagHtml: `<aside class="db-diag" aria-label="Unified BI pipeline">
      <div class="db-diag__head"><span>4 SOURCES</span><span>1 TRUSTED VIEW</span></div>
      <div class="db-diag-rows">
        <div class="db-diag-row"><span>CRM · SQL · Tally / Ledger · Ops</span><em>Raw exports</em></div>
        <div class="db-diag-row is-active"><span>Validation + dedupe + lineage checks</span><em>Clean layer</em></div>
        <div class="db-diag-row"><span>One live KPI &amp; margin dashboard</span><em>Zero Excel copy</em></div>
      </div>
      <p class="db-diag__note">Built inside your warehouse/cloud with documented SQL transforms.</p>
    </aside>`,
    deliverables: ['Automated SQL/Python ingestion replacing manual CSV pulls', 'Schema & duplicate sanity checks before charts refresh', 'Focused executive KPI dashboard built for decisions, not vanity', 'Full SQL/script ownership in your Git repository'],
    notFor: ['Vanity dashboards stacked with 30 unreadable charts', 'Deploying predictive ML before basic historical records are clean', 'Vendor-locked BI seats with opaque transformation logic']
  },
  {
    slug: 'iot-edge-ai',
    title: 'IoT & Edge AI Smart Systems | DeveloperBee',
    desc: 'On-gateway predictive maintenance ML and encrypted MQTT Sparkplug B telemetry aligned to ISO/IEC 30141 architecture.',
    eyebrow: 'Edge-first telemetry · Encrypted OT',
    h1: 'Run local edge intelligence <span class="db-accent">where latency and uptime matter.</span>',
    lead: 'Industrial and field sensors should not halt when cloud connectivity drops. We build local gateway inference and encrypted MQTT pipelines built for clean handoff.',
    primaryLabel: 'Book confidential NDA call →',
    primaryHref: CAL_NDA,
    price: '₹95,000 – ₹2,90,000 · $1,150 – $3,500',
    image: '../static/editorial/edge-iot.webp',
    alt: 'Matte navy edge hardware gateway beneath a translucent teal glass arch cover',
    diagHtml: `<aside class="db-diag" aria-label="Edge AI gateway architecture">
      <div class="db-diag__head"><span>EDGE PILOT</span><span>LOCAL FIRST</span></div>
      <div class="db-diag-rows">
        <div class="db-diag-row"><span>01 · Sensors / PLC stream</span><em>Local ingest</em></div>
        <div class="db-diag-row is-active"><span>02 · On-gateway anomaly inference</span><em>Works offline</em></div>
        <div class="db-diag-row"><span>03 · Encrypted MQTT Sparkplug B</span><em>Secure uplink</em></div>
      </div>
      <p class="db-diag__note">Aligned to ISO/IEC 30141 reference patterns for industrial pilots.</p>
    </aside>`,
    deliverables: ['Pilot gateway pipeline with local anomaly detection', 'Encrypted MQTT Sparkplug B transport & device identity', 'Alerting & maintenance dashboard mapped to real thresholds', 'Full firmware/container handover inside your repo'],
    notFor: ['Streaming raw unencrypted OT data over public HTTP', 'Multi-plant rollouts before proving value on one pilot line']
  },
  {
    slug: 'blockchain-solutions',
    title: 'Blockchain Provenance & Trust Layers | DeveloperBee',
    desc: 'Tamper-evident audit trails, W3C VCDM 2.0 verifiable credentials, and ERC-4337 multi-sig governance with zero personal data on-chain.',
    eyebrow: 'Zero PII on-chain · Verifiable proofs',
    h1: 'Tamper-evident proof layers <span class="db-accent">without putting client data on-chain.</span>',
    lead: 'When multiple parties need verifiable audit trails or document provenance, we store only cryptographic hashes and governance rules—keeping personal data safely off-chain.',
    primaryLabel: 'Book confidential NDA call →',
    primaryHref: CAL_NDA,
    price: '₹1,10,000 – ₹3,50,000 · $1,300 – $4,200',
    image: '../static/editorial/blockchain-provenance.webp',
    alt: 'Interlocking porcelain blocks joined by teal glass plates and amber verification seal',
    diagHtml: `<aside class="db-diag" aria-label="Zero-PII provenance pattern">
      <div class="db-diag__head"><span>PROVENANCE</span><span>ZERO PII ON-CHAIN</span></div>
      <div class="db-flow-3">
        <div class="db-flow-box"><strong>OFF-CHAIN</strong><span>Private record</span><small>Encrypted DB</small></div>
        <div class="db-flow-arrow">SHA-256</div>
        <div class="db-flow-box" style="background:var(--db-teal-soft);border-color:var(--db-teal);"><strong>PROOF</strong><span>Immutable hash</span><small>Verifiable anytime</small></div>
        <div class="db-flow-arrow">sign-off</div>
        <div class="db-flow-box"><strong>ACCESS</strong><span>Multi-sig role</span><small>ERC-4337 / audit</small></div>
      </div>
      <p class="db-diag__note">Uses W3C VCDM 2.0 &amp; ERC-4337 patterns where multi-party trust applies.</p>
    </aside>`,
    deliverables: ['Architecture review deciding whether blockchain is truly needed', 'Off-chain encrypted storage paired with tamper-evident hash anchoring', 'Multi-sig governance & verifiable credential issuance flow', 'Clean security review & smart-contract handover'],
    notFor: ['Single-company databases where a standard Postgres audit log suffices', 'Speculative token launches or hype-driven crypto projects']
  },
  {
    slug: 'web-apps-geo',
    title: 'Web, Apps & GEO Launchpad | DeveloperBee',
    desc: 'Fast, minimalist static or Next.js websites and apps built for speed, Core Web Vitals, technical SEO, and AI search citation.',
    eyebrow: 'Fast · Minimalist · Built to convert',
    h1: 'Websites and apps engineered <span class="db-accent">for clarity, speed, and buyers.</span>',
    lead: 'We replace bloated template pages with clean, fast-loading architecture, structured Schema.org data, and calm conversion copy that tells buyers immediately why to trust you.',
    primaryLabel: 'Book 15-min web call →',
    primaryHref: CAL_15,
    price: '₹15,000 – ₹60,000 · $180 – $720',
    image: '../static/editorial/workflow-clarity.webp',
    alt: 'Minimalist glass routing block on warm porcelain',
    diagHtml: `<aside class="db-diag" aria-label="Launchpad milestones">
      <div class="db-diag__head"><span>WEB + GEO LAUNCH</span><span>FIXED SCOPE</span></div>
      <div class="db-diag-rows">
        <div class="db-diag-row"><span>01 · Messaging, wireframe &amp; CTA map</span><em>Clarity first</em></div>
        <div class="db-diag-row is-active"><span>02 · Lean HTML/Next.js + Schema/GEO</span><em>Fast LCP</em></div>
        <div class="db-diag-row"><span>03 · Mobile QA, deployment &amp; handover</span><em>100% repo IP</em></div>
      </div>
      <p class="db-diag__note">Starter sites from ₹15,000 ($180); custom web/mobile apps ₹35,000–₹60,000.</p>
    </aside>`,
    deliverables: ['Clean responsive UI on a single lightweight CSS/JS system', 'Technical SEO, canonicals, Open Graph, llms.txt & Schema.org', 'Direct Cal.com / WhatsApp / inquiry conversion wiring', '100% source code and deployment ownership'],
    notFor: ['Heavy animation-bloated pages that freeze mid-range phones', 'Copy-pasted agency templates that look identical to every competitor']
  }
];

export function buildAllServices() {
  return SERVICES.map((s) => ({
    out: `services/${s.slug}.html`,
    title: s.title,
    description: s.desc,
    canonicalPath: `/services/${s.slug}`,
    mdPath: `/services/${s.slug}.md`,
    activeKey: 'services',
    prefix: '../',
    extraSchema: [{
      '@type': 'Service',
      name: s.title.replace(/\s*\|.*$/, ''),
      provider: { '@id': `${SITE}/#organization` },
      description: s.desc
    }],
    body: `
<section class="db-hero">
  <div class="db-container">
    <div class="db-hero__grid">
      <div>
        <span class="db-eyebrow">${s.eyebrow}</span>
        <h1 class="db-h1">${s.h1}</h1>
        <p class="db-lead">${s.lead}</p>
        <div class="db-cta-row">
          <a class="db-btn db-btn--primary db-btn--lg" href="${s.primaryHref}" target="_blank" rel="noopener">${s.primaryLabel}</a>
          <a class="db-btn db-btn--secondary db-btn--lg" href="/one-workflow-check">Need a free check first?</a>
        </div>
        <p class="db-reassure"><span>${s.price}</span><span>40/30/30 milestones</span><span>100% client IP</span></p>
      </div>
      ${s.diagHtml}
    </div>
  </div>
</section>

<section class="db-section db-section--white">
  <div class="db-container">
    <div class="db-split">
      <div class="db-media-frame" data-db-reveal>
        <img src="${s.image}" alt="${s.alt}" width="600" height="338" loading="lazy" />
      </div>
      <div data-db-reveal>
        <span class="db-rule-label">What ships in your repo</span>
        <h2 class="db-h2">Concrete deliverables, fixed scope.</h2>
        <ul class="db-clean-list">
          ${s.deliverables.map((d) => `<li>${d}</li>`).join('\n          ')}
        </ul>
      </div>
    </div>
  </div>
</section>

<section class="db-section db-section--alt">
  <div class="db-container">
    <div class="db-grid-2">
      <article class="db-card">
        <span class="db-badge db-badge--concept" style="margin-bottom:10px;">Honest disqualifier</span>
        <h3 class="db-h3">When NOT to buy this</h3>
        <ul class="db-clean-list">
          ${s.notFor.map((n) => `<li>${n}</li>`).join('\n          ')}
        </ul>
      </article>
      <article class="db-card db-card--teal">
        <span class="db-badge db-badge--live" style="margin-bottom:10px;">How to start safely</span>
        <h3 class="db-h3">Check before committing</h3>
        <p class="db-small" style="color:var(--db-ink-2);">Bring one real example on a free 30-minute call. You get an honest recommendation, clear risks, and a written INR/USD scope—zero pressure.</p>
        <a class="db-card__link" href="/one-workflow-check">See One Workflow Check →</a>
      </article>
    </div>
  </div>
</section>

${renderClosingCta({ kicker: 'Direct with Sharvil More', headline: 'Want an honest verdict on your setup?', sub: 'Share two lines on WhatsApp or book a direct slot—no sales layer, mutual NDA available.' })}
`
  }));
}
