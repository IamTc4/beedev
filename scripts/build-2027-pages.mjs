/* ==========================================================================
   Page Definitions for DeveloperBee 2027 Minimalist Diagnostic Redesign
   Truthful, founder-led, anti-hype copy adhering strictly to TRUTH-CHECK.md
   ========================================================================== */

import { CAL_30, CAL_15, CAL_NDA, WA_BASE, WA_REVIEW, SITE, renderFaqList, renderClosingCta } from './build-2027-layout.mjs';

export const LIVE_CLIENTS = [
  { name: 'Revvix', tag: 'Live client app', url: 'https://revvix.in', desc: 'QR loyalty passes and merchant wallet platform running in production.' },
  { name: 'MetroCardz', tag: 'Live client platform', url: 'https://metrocardz.com', desc: 'NFC digital business card platform, custom storefront, and Mumbai local SEO.' },
  { name: 'Rewio', tag: 'Live client PWA', url: 'https://rewio.in', desc: 'Digital stamp loyalty web app built for fast mobile checkout repeat visits.' },
  { name: 'Techton Akhand Elite', tag: 'Live client site', url: 'https://akhandelite.in', desc: 'High-speed web presence engineered for clarity, lead routing, and search visibility.' },
  { name: 'Saikrupa Interios', tag: 'Live client site', url: 'https://skinterios.com', desc: 'Modern responsive portfolio site with technical SEO and analytics setup.' }
];

export const LAB_BUILDS = [
  { name: 'MCP Attack Lab', status: 'Lab', href: '/projects/mcp-attack-lab', desc: 'Prompt-injection, tool poisoning, and RBAC defense sandbox.' },
  { name: 'TallyBridge MCP', status: 'Lab / Reference', href: '/projects/tallybridge-mcp', desc: 'Read-only scoped MCP connector pattern for accounting workflows.' },
  { name: 'Private Agent Workspace', status: 'Lab / Reference', href: '/projects/private-agent-workspace', desc: 'Zero-retention private VPC deployment pattern for sensitive docs.' },
  { name: 'WhatsApp CRM Lead Agent', status: 'Demo / Reference', href: '/projects/whatsapp-crm-lead-agent', desc: 'Lead qualification flow with pre-LLM PII masking and CRM handoff.' },
  { name: 'ITC Rakshak Agent', status: 'Demo / Reference', href: '/projects/itc-rakshak-agent', desc: 'Reconciliation assistant pattern for GST / invoice exception triage.' },
  { name: 'PayOps Guard', status: 'Demo / Reference', href: '/projects/payops-guard', desc: 'Approval-gated payment operations checklist and audit trail.' },
  { name: 'AgentOps Console', status: 'Demo / Reference', href: '/projects/agentops-console', desc: 'Trace logging, token budget caps, and tool-permission visibility.' },
  { name: 'IntelliOps', status: 'Concept / Demo', href: '/projects/intelliops', desc: 'Construction operations dashboard walkthrough (hosted demo).' },
  { name: 'FraudShield', status: 'Planned / Concept', href: '/projects/fraudshield', desc: 'Fintech security and fraud-check lab concept.' }
];

export const GOOGLE_REVIEWS = [
  {
    name: 'Kiran Shah',
    meta: '4 reviews · Google Review (AI & CRM automation)',
    quote: 'We hired DeveloperBee for business consultancy and implementing AI & automation workflows. By building custom AI agents and automating our CRM integration, they saved our team over 20 hours of manual work every week. Our client onboarding is now fully automated and frictionless. Outstanding!'
  },
  {
    name: 'Ananya Joshi',
    meta: '1 review · Google Review (web portal security & SEO)',
    quote: 'DeveloperBee has been our go-to technology partner. They developed a secure, scalable portal with advanced search and real-time validation. Their knowledge of security and SEO optimization helped protect our site from bot traffic while driving organic users. Truly professional and dedicated developers!'
  },
  {
    name: 'Rohan Mehta',
    meta: '2 reviews · Google Review (NFC platform & SEO)',
    quote: 'We partnered with DeveloperBee to design and build our custom NFC business card platform and e-commerce store. Their digital marketing and SEO strategies helped us rank on the first page of Google for local searches in Mumbai. Excellent service, timely delivery, and unmatched technical expertise!'
  },
  {
    name: 'saikrupa interios',
    meta: '1 review · Google Review (website & SEO)',
    quote: 'Had a great experience working with DeveloperBee for our website development, web analysis, and SEO work. Their team delivered a modern, professional, and responsive website while also improving our online visibility. Highly recommended for anyone looking for website development, SEO, and complete digital marketing solutions!'
  },
  {
    name: 'BOMBAY SITES',
    meta: '1 review · Google Review (web & growth)',
    quote: 'Working with Developer Bee has been an excellent experience. His combination of technical expertise and marketing knowledge makes them highly effective. What truly stands out is his professionalism, communication skills, and dedication to client satisfaction. I would highly recommend them to anyone!'
  }
];

export const SERVICE_PILLARS = [
  {
    slug: 'cybersecurity-ai-audit',
    title: 'AI & Agentic Cybersecurity',
    shortDesc: 'Prompt-injection testing, MCP tool-schema pinning, least-privilege RBAC, DPDP PII masking, and merge-ready patch PRs.',
    inr: '₹55,000 – ₹1,80,000',
    usd: '$650 – $2,200',
    image: 'static/editorial/guardrail-prism.webp',
    badge: 'Flagship'
  },
  {
    slug: 'agentic-ai-automation',
    title: 'Autonomous AI Agents & MCP',
    shortDesc: 'Scoped WhatsApp, CRM, and ERP workflows with deterministic rules where possible and human approval on risky actions.',
    inr: '₹65,000 – ₹1,95,000',
    usd: '$790 – $2,400',
    image: 'static/editorial/mcp-boundary.webp',
    badge: 'Core'
  },
  {
    slug: 'ai-operating-systems',
    title: 'AI Operating Systems',
    shortDesc: 'Role-gated multi-agent internal operations connecting inbox, sheets, CRM, and ledger without blind copy-paste.',
    inr: '₹1,50,000 – ₹4,00,000',
    usd: '$1,800 – $4,800',
    image: 'static/editorial/workflow-clarity.webp',
    badge: 'Build'
  },
  {
    slug: 'data-analytics-bi',
    title: 'Data Analytics & Live BI',
    shortDesc: 'Unified SQL, CRM, and accounting ETL pipelines feeding one clean KPI view your team actually trusts.',
    inr: '₹65,000 – ₹1,95,000',
    usd: '$790 – $2,400',
    image: 'static/editorial/data-bi.webp',
    badge: 'Core'
  },
  {
    slug: 'iot-edge-ai',
    title: 'IoT & Edge AI Systems',
    shortDesc: 'On-gateway predictive maintenance models and encrypted MQTT Sparkplug B telemetry for industrial environments.',
    inr: '₹95,000 – ₹2,90,000',
    usd: '$1,150 – $3,500',
    image: 'static/editorial/edge-iot.webp',
    badge: 'Specialist'
  },
  {
    slug: 'blockchain-solutions',
    title: 'Blockchain Provenance & Trust',
    shortDesc: 'Tamper-evident audit trails, W3C verifiable credentials, and multi-sig governance with zero personal data on-chain.',
    inr: '₹1,10,000 – ₹3,50,000',
    usd: '$1,300 – $4,200',
    image: 'static/editorial/blockchain-provenance.webp',
    badge: 'Specialist'
  },
  {
    slug: 'web-apps-geo',
    title: 'Web, Apps & GEO Launchpad',
    shortDesc: 'Fast static or Next.js sites and web apps built for clarity, Core Web Vitals, technical SEO, and AI search citation.',
    inr: '₹15,000 – ₹60,000',
    usd: '$180 – $720',
    image: 'static/editorial/workflow-clarity.webp',
    badge: 'Launchpad'
  }
];

function renderReviewCards() {
  return `<div class="db-grid-3">${GOOGLE_REVIEWS.map((r) => `
    <article class="db-card">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
        <strong style="font-size:0.95rem;">${r.name}</strong>
        <span class="db-mono" style="font-size:0.74rem;color:var(--db-amber-ink);">5/5</span>
      </div>
      <p style="font-size:0.89rem;line-height:1.58;color:var(--db-ink-2);margin:0 0 12px;">“${r.quote}”</p>
      <p class="db-small" style="margin:0;font-size:0.76rem;">${r.meta}</p>
    </article>`).join('')}
  </div>`;
}

export function buildIndex() {
  return {
    out: 'index.html',
    title: 'DeveloperBee — Test Your AI & Fix the Workflow First',
    description: 'Founder-led AI security consulting and guarded workflow engineering from Mumbai. Leak-test chatbots, agents, and MCP tools, or fix one messy workflow first. Free 30-min review.',
    canonicalPath: '/',
    mdPath: '/index.md',
    activeKey: 'home',
    prefix: '',
    useGsap: true,
    extraSchema: [{
      '@type': 'WebSite',
      '@id': `${SITE}/#website`,
      name: 'DeveloperBee',
      url: `${SITE}/`,
      inLanguage: 'en-IN',
      publisher: { '@id': `${SITE}/#organization` }
    }],
    body: `
<!-- 01 · HERO -->
<section class="db-hero" aria-label="Hero">
  <div class="db-container">
    <div class="db-hero__grid">
      <div>
        <span class="db-eyebrow" data-db-hero-in>AI Security &amp; Guarded Workflow Engineering</span>
        <h1 class="db-h1" data-db-hero-in>Don't ship unguarded&nbsp;AI.<br/><span class="db-accent">Test the workflow first.</span></h1>
        <p class="db-lead" data-db-hero-in>I audit chatbots, agents, and MCP tools for prompt injection and data leaks—then build the simplest system worth owning. No agency handoff, no hype, direct with Sharvil More.</p>
        <div class="db-cta-row" data-db-hero-in>
          <a class="db-btn db-btn--primary db-btn--lg" href="${CAL_30}" target="_blank" rel="noopener">Book free 30-min review →</a>
          <a class="db-btn db-btn--secondary db-btn--lg" href="#attack-demo">See a leak blocked</a>
        </div>
        <p class="db-reassure" data-db-hero-in>
          <span>No spec doc needed</span>
          <span>Mutual NDA on request</span>
          <span>100% client GitHub &amp; IP</span>
        </p>
      </div>

      <aside class="db-diag" data-db-diag-cycle data-db-hero-in aria-label="Diagnostic preview">
        <div class="db-diag__head">
          <span>ONE AI WORKFLOW</span>
          <span>TWO CHECKS BEFORE BUILD</span>
        </div>
        <div class="db-diag-rows">
          <div class="db-diag-row is-active" data-diag-step>
            <span>01 · Where work actually breaks</span>
            <em>Rule vs. Agent</em>
          </div>
          <div class="db-diag-row" data-diag-step>
            <span>02 · Prompt injection &amp; RAG boundary</span>
            <em>OWASP LLM 2025</em>
          </div>
          <div class="db-diag-row is-warn" data-diag-step>
            <span>03 · Bulk PII &amp; write-action path</span>
            <em>RBAC + Approval</em>
          </div>
          <div class="db-diag-row" data-diag-step>
            <span>04 · Merge-ready fix &amp; audit trace</span>
            <em>100% client IP</em>
          </div>
        </div>
        <div class="db-diag__verdict">
          <span class="db-diag__verdict-label">VERDICT · TWO HONEST OUTCOMES</span>
          <p>Fix what genuinely earns its cost, or use a simpler rule and leave AI out of it.</p>
        </div>
        <p class="db-diag__note">Illustrative shape of every 30-minute review and 14-day safety sprint.</p>
      </aside>
    </div>

    <div class="db-facts" data-db-stagger>
      <div class="db-fact"><strong>5</strong><span>Live client websites &amp; apps</span></div>
      <div class="db-fact"><strong>14 days</strong><span>Fixed AI safety sprint</span></div>
      <div class="db-fact"><strong>40 / 30 / 30</strong><span>Milestone billing, written scope</span></div>
      <div class="db-fact"><strong>100%</strong><span>Client GitHub &amp; IP ownership</span></div>
    </div>
  </div>
</section>

<!-- 02 · FOUNDER NOTE -->
<section class="db-section db-section--white db-section--compact">
  <div class="db-container db-container--narrow" style="text-align:center;" data-db-reveal>
    <span class="db-rule-label">A note from the founder</span>
    <p style="font-size:clamp(1.12rem,2vw,1.38rem);line-height:1.58;color:var(--db-ink);margin:0 0 14px;font-weight:500;letter-spacing:-0.015em;">
      “Most businesses do not need another flashy agent demo. They need one workflow that stops breaking, and certainty that an unguarded prompt will not leak customer data. I work directly with founders on both.”
    </p>
    <p class="db-small" style="margin:0;">Sharvil More · Founder &amp; Lead Architect, DeveloperBee (B.Tech CSE Cybersecurity; IIT Madras Data Science)</p>
  </div>
</section>

<!-- 03 · LIVE ATTACK & FIX SIMULATOR -->
<section class="db-section" id="attack-demo">
  <div class="db-container">
    <div class="db-split-head" data-db-reveal>
      <div>
        <span class="db-rule-label">Interactive lab preview</span>
        <h2 class="db-h2">Watch an attack and <span class="db-accent">the guardrail block it.</span></h2>
      </div>
      <p class="db-lead" style="margin:0;">Pick a failure mode from MCP Attack Lab and flip between unguarded and defended execution. Zero signup, zero sales deck.</p>
    </div>

    <div class="db-sim" id="dbAttackSim" data-db-reveal>
      <div class="db-sim__bar">
        <div class="db-preset-row" style="margin:0;">
          <button type="button" class="db-preset is-active" data-sim-preset="injection">Prompt injection</button>
          <button type="button" class="db-preset" data-sim-preset="poison">Tool poisoning</button>
          <button type="button" class="db-preset" data-sim-preset="pii">Bulk PII ask</button>
          <button type="button" class="db-preset" data-sim-preset="write">Unauthorized refund</button>
        </div>
        <div class="db-preset-row" style="margin:0;">
          <button type="button" class="db-preset" data-sim-mode="unguarded">Unguarded</button>
          <button type="button" class="db-preset is-active" data-sim-mode="guarded">Guarded</button>
        </div>
      </div>
      <div class="db-sim__body">
        <div>
          <p class="db-mono" style="font-size:0.74rem;color:var(--db-muted);margin:0 0 8px;">Untrusted input / tool request</p>
          <div class="db-terminal" style="min-height:116px;"><span class="t-dim" id="dbSimPayload"></span></div>
          <div class="db-diag__verdict" style="margin-top:14px;">
            <span class="db-diag__verdict-label" id="dbSimVerdictLabel">VERDICT · GUARDED (ILLUSTRATIVE LAB TEST)</span>
            <p id="dbSimVerdict"></p>
          </div>
        </div>
        <div>
          <p class="db-mono" style="font-size:0.74rem;color:var(--db-muted);margin:0 0 8px;">Execution trace</p>
          <div class="db-terminal" style="min-height:116px;"><span class="t-teal" id="dbSimTrace"></span></div>
          <div class="db-cta-row" style="margin-top:14px;">
            <a class="db-btn db-btn--teal db-btn--sm" href="/ai-safety-sprint">Leak-test my AI (14 days) →</a>
            <a class="db-btn db-btn--secondary db-btn--sm" href="/projects/mcp-attack-lab">Full MCP Attack Lab</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- 04 · LAB TEST SAMPLE REPORT -->
<section class="db-section db-section--alt" id="sample-report">
  <div class="db-container">
    <div class="db-split-head" data-db-reveal>
      <div>
        <span class="db-rule-label">Sample finding · Lab test, not client data</span>
        <h2 class="db-h2">What you actually read <span class="db-accent">before you hire us.</span></h2>
      </div>
      <p class="db-lead" style="margin:0;">No gated 40-page brochure. Every audit finding follows one plain structure: what breaks, business risk, proof trace, and exact fix.</p>
    </div>

    <div class="db-grid-4" data-db-stagger>
      <div class="db-card">
        <span class="db-badge db-badge--concept" style="margin-bottom:10px;">01 · Finding</span>
        <h3 class="db-h3">Indirect prompt injection via PDF</h3>
        <p class="db-small" style="margin:0;">Hidden instruction inside an uploaded document triggers an unauthorized MCP tool call during invoice parsing.</p>
      </div>
      <div class="db-card">
        <span class="db-badge db-badge--concept" style="margin-bottom:10px;">02 · Business Risk</span>
        <h3 class="db-h3">Customer PII exposure</h3>
        <p class="db-small" style="margin:0;">Under India's <a href="https://www.meity.gov.in/" target="_blank" rel="noopener noreferrer" style="color:var(--db-teal-deep);font-weight:600;">DPDP Act 2023</a>, failure to maintain reasonable security safeguards to prevent a personal data breach carries a maximum statutory penalty of up to ₹250 Cr.</p>
      </div>
      <div class="db-card">
        <span class="db-badge db-badge--lab" style="margin-bottom:10px;">03 · Proof</span>
        <h3 class="db-h3">Reproducible trace schema</h3>
        <p class="db-small" style="margin:0;">Illustrative request, blocked tool-call log, and manifest hash comparison your developers can replay in staging.</p>
      </div>
      <div class="db-card">
        <span class="db-badge db-badge--live" style="margin-bottom:10px;">04 · Fix</span>
        <h3 class="db-h3">RBAC, pinning &amp; DLP gate</h3>
        <p class="db-small" style="margin:0;">Strict tool allow-list, SHA-256 schema pinning, pre-LLM PII redaction, and human sign-off for write actions.</p>
      </div>
    </div>
  </div>
</section>

<!-- 05 · HOW WE WORK -->
<section class="db-section db-section--white">
  <div class="db-container">
    <div class="db-split-head" data-db-reveal>
      <div>
        <span class="db-rule-label">How we work</span>
        <h2 class="db-h2">Humans diagnose. <span class="db-accent">Rules and AI execute.</span></h2>
      </div>
      <p class="db-lead" style="margin:0;">Most wasted AI spend comes from automating the wrong step. We trace the real handoff first, decide whether AI belongs there at all, then build inside your repo.</p>
    </div>

    <div class="db-grid-3" data-db-stagger>
      <div class="db-step-col">
        <div class="db-step-num">01</div>
        <h3 class="db-h3">Listen &amp; trace.</h3>
        <ul class="db-clean-list">
          <li>Bring one WhatsApp, Excel, Tally, or AI workflow.</li>
          <li>No finished spec doc or slide deck required.</li>
          <li>Direct call with Sharvil More—no account manager layer.</li>
        </ul>
      </div>
      <div class="db-step-col">
        <div class="db-step-num">02</div>
        <h3 class="db-h3">Map &amp; decide.</h3>
        <ul class="db-clean-list">
          <li>Separate deterministic steps from judgment steps.</li>
          <li>Pinpoint prompt-injection, PII, and access risks.</li>
          <li>Written scope and fixed 40/30/30 pricing before day one.</li>
        </ul>
      </div>
      <div class="db-step-col">
        <div class="db-step-num">03</div>
        <h3 class="db-h3">Ship &amp; hand over.</h3>
        <ul class="db-clean-list">
          <li>Built in your GitHub and cloud accounts.</li>
          <li>Tested with staging checks and approval gates.</li>
          <li>100% client code and IP ownership on completion.</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<!-- 06 · VENDOR SAYS VS REALITY -->
<section class="db-section">
  <div class="db-container">
    <div class="db-split-head" data-db-reveal>
      <div>
        <span class="db-rule-label">Anti-hype filter</span>
        <h2 class="db-h2">Your team isn't asking <span class="db-accent">for another agent.</span></h2>
      </div>
      <p class="db-lead" style="margin:0;">When vendors sell buzzwords, here is the concrete engineering decision we actually propose instead.</p>
    </div>

    <div class="db-grid-2" data-db-stagger>
      <article class="db-vs-card">
        <div class="db-vs-top"><span class="db-vs-pill">Vendor says</span><span class="db-vs-quote">“Autonomous AI agent for everything”</span></div>
        <p class="db-vs-reality">Deterministic steps stay plain, reliable rules. AI handles only the messy steps that depend on approved context—with a human exit when unsure.</p>
      </article>
      <article class="db-vs-card">
        <div class="db-vs-top"><span class="db-vs-pill">Vendor says</span><span class="db-vs-quote">“Plug an LLM straight into your ERP”</span></div>
        <p class="db-vs-reality">Read-only scoped MCP tools, pre-LLM PII redaction, and mandatory approval before any record write, refund, or invoice dispatch.</p>
      </article>
      <article class="db-vs-card">
        <div class="db-vs-top"><span class="db-vs-pill">Vendor says</span><span class="db-vs-quote">“40-page AI security PDF”</span></div>
        <p class="db-vs-reality">Reproducible exploit paths, audit traces, and merge-ready patch PRs delivered directly inside your repository.</p>
      </article>
      <article class="db-vs-card">
        <div class="db-vs-top"><span class="db-vs-pill">Vendor says</span><span class="db-vs-quote">“6-month transformation retainer”</span></div>
        <p class="db-vs-reality">Start with one free 30-minute check or one fixed 14-day safety sprint (₹55,000 / $650). Expand only if the first outcome pays off.</p>
      </article>
      <article class="db-vs-card">
        <div class="db-vs-top"><span class="db-vs-pill">Vendor says</span><span class="db-vs-quote">“Guaranteed certified compliance”</span></div>
        <p class="db-vs-reality">Honest technical controls aligned to OWASP LLM Top 10 (2025) and NIST AI RMF 1.0, built alongside your legal and compliance teams.</p>
      </article>
      <article class="db-vs-card">
        <div class="db-vs-top"><span class="db-vs-pill">Vendor says</span><span class="db-vs-quote">“Dedicated squad with account lead”</span></div>
        <p class="db-vs-reality">Direct Slack, email, or WhatsApp access to Sharvil More—the person who designs the guardrails and writes the fixes.</p>
      </article>
    </div>
  </div>
</section>

<!-- 07 · CAPABILITIES (1 flagship + 5 secondary) -->
<section class="db-section db-section--alt" id="services">
  <div class="db-container">
    <div class="db-split-head" data-db-reveal>
      <div>
        <span class="db-rule-label">Capabilities</span>
        <h2 class="db-h2">Security first. <span class="db-accent">Systems built to own.</span></h2>
      </div>
      <div style="text-align:left;">
        <p class="db-lead" style="margin:0 0 12px;">Every engagement uses fixed scope, dual INR/USD bands, and 100% client IP ownership.</p>
        <a class="db-card__link" style="margin-top:0;" href="/services/">Open full service directory →</a>
      </div>
    </div>

    <div class="db-svc-grid" data-db-stagger>
      <article class="db-svc-hero">
        <div>
          <span class="db-badge db-badge--lab" style="margin-bottom:10px;">Primary practice</span>
          <h3 class="db-h3" style="font-size:1.38rem;">AI &amp; Agentic Cybersecurity</h3>
          <p class="db-small" style="margin:0 0 10px;">Prompt-injection red teaming, MCP tool-schema pinning, least-privilege RBAC, DPDP PII masking, and Zero-Trust DevSecOps built alongside your compliance teams.</p>
          <div class="db-svc-price">₹55,000 – ₹1,80,000 · $650 – $2,200</div>
          <a class="db-card__link" href="/services/cybersecurity-ai-audit">View security audit scope →</a>
        </div>
        <div class="db-media-frame">
          <img src="static/editorial/guardrail-prism.webp" alt="Minimalist teal crystal guardrail deflecting an amber ray" width="600" height="338" loading="lazy" />
        </div>
      </article>

      ${SERVICE_PILLARS.slice(1, 6).map((s) => `
      <article class="db-card" style="display:flex;flex-direction:column;">
        <div class="db-media-frame" style="margin-bottom:16px;">
          <img src="${s.image}" alt="${s.title}" width="480" height="270" loading="lazy" />
        </div>
        <span class="db-badge" style="align-self:flex-start;margin-bottom:8px;">${s.badge}</span>
        <h3 class="db-h3">${s.title}</h3>
        <p class="db-small" style="margin:0;flex:1;">${s.shortDesc}</p>
        <div class="db-svc-price">${s.inr} · ${s.usd}</div>
        <a class="db-card__link" href="/services/${s.slug}">View details →</a>
      </article>`).join('')}
    </div>
  </div>
</section>

<!-- 08 · TWO HONEST ENTRY WEDGES -->
<section class="db-section db-section--white">
  <div class="db-container">
    <div class="db-grid-2" data-db-stagger>
      <article class="db-card db-card--teal" style="padding:30px;">
        <span class="db-badge db-badge--live" style="margin-bottom:12px;">Free · 30 minutes</span>
        <h3 class="db-h3" style="font-size:1.45rem;">One Workflow Check</h3>
        <p class="db-small" style="color:var(--db-ink-2);margin:0 0 18px;">Show one messy process across WhatsApp, Excel, Tally, or AI. Leave with one honest call: fix it with AI, simplify with plain rules, or leave it alone.</p>
        <a class="db-btn db-btn--teal" href="/one-workflow-check">See how the free check works →</a>
      </article>
      <article class="db-card db-card--dark" style="padding:30px;">
        <span class="db-badge" style="background:#16243b;border-color:#2d4366;color:#fdba74;margin-bottom:12px;">Fixed ₹55,000 / $650 · 14 days</span>
        <h3 class="db-h3" style="font-size:1.45rem;">14-Day AI Safety Sprint</h3>
        <p class="db-small" style="color:#cbd5e1;margin:0 0 18px;">Leak-test your chatbot, RAG pipeline, or MCP server in staging against OWASP LLM Top 10 (2025). Includes mutual NDA, trace logs, and merge-ready patch PRs.</p>
        <a class="db-btn db-btn--amber" href="/ai-safety-sprint">Inspect the 14-day sprint →</a>
      </article>
    </div>
  </div>
</section>

<!-- 09 · PROOF DECK (Interactive Tabs: Live / Labs / Reviews) -->
<section class="db-section" id="proof">
  <div class="db-container" data-db-tabs>
    <div class="db-split-head" style="margin-bottom:24px;" data-db-reveal>
      <div>
        <span class="db-rule-label">Verified proof &amp; honest labels</span>
        <h2 class="db-h2">Live client work, separate <span class="db-accent">from labs and demos.</span></h2>
      </div>
      <p class="db-lead" style="margin:0;">We never inflate counts or pass off concept builds as client deployments. Inspect each category directly.</p>
    </div>

    <div class="db-tabs" role="tablist" aria-label="Proof categories">
      <button type="button" class="db-tab is-active" role="tab" aria-selected="true" data-tab-target="live">5 Live client builds</button>
      <button type="button" class="db-tab" role="tab" aria-selected="false" data-tab-target="labs">Labs &amp; reference builds</button>
      <button type="button" class="db-tab" role="tab" aria-selected="false" data-tab-target="reviews">Google reviews (5 quoted)</button>
    </div>

    <div class="db-tab-panel is-active" data-tab-panel="live" role="tabpanel">
      <div class="db-grid-3">
        ${LIVE_CLIENTS.map((c) => `
        <article class="db-card">
          <span class="db-badge db-badge--live" style="margin-bottom:10px;">${c.tag}</span>
          <h3 class="db-h3">${c.name}</h3>
          <p class="db-small" style="margin:0;">${c.desc}</p>
          <a class="db-card__link" href="${c.url}" target="_blank" rel="noopener noreferrer">Visit ${c.url.replace('https://', '')} →</a>
        </article>`).join('')}
        <article class="db-card db-card--teal" style="display:flex;flex-direction:column;justify-content:center;">
          <h3 class="db-h3">Need reference context?</h3>
          <p class="db-small" style="color:var(--db-ink-2);margin:0;">Browse the complete build inventory, status labels, and architecture notes on our proof page.</p>
          <a class="db-card__link" href="/portfolio">Open portfolio &amp; labs →</a>
        </article>
      </div>
    </div>

    <div class="db-tab-panel" data-tab-panel="labs" role="tabpanel" hidden>
      <div class="db-grid-3">
        ${LAB_BUILDS.slice(0, 6).map((l) => `
        <article class="db-card">
          <span class="db-badge db-badge--lab" style="margin-bottom:10px;">${l.status}</span>
          <h3 class="db-h3">${l.name}</h3>
          <p class="db-small" style="margin:0;">${l.desc}</p>
          <a class="db-card__link" href="${l.href}">Inspect build →</a>
        </article>`).join('')}
      </div>
    </div>

    <div class="db-tab-panel" data-tab-panel="reviews" role="tabpanel" hidden>
      <p class="db-small" style="margin:0 0 18px;">Quoted verbatim from our Google Business Profile (covering web development, SEO, NFC e-commerce, web portal security, and AI/CRM automation).</p>
      ${renderReviewCards()}
    </div>
  </div>
</section>

<!-- 10 · CATEGORIZED FAQ -->
<section class="db-section db-section--white" id="faq">
  <div class="db-container db-container--narrow" data-db-tabs>
    <div style="margin-bottom:24px;" data-db-reveal>
      <span class="db-rule-label">Questions before you book</span>
      <h2 class="db-h2">Straight answers, <span class="db-accent">no sales fluff.</span></h2>
    </div>

    <div class="db-tabs" role="tablist" aria-label="FAQ categories">
      <button type="button" class="db-tab is-active" role="tab" aria-selected="true" data-tab-target="faq-start">Starting out</button>
      <button type="button" class="db-tab" role="tab" aria-selected="false" data-tab-target="faq-sec">Security &amp; IP</button>
      <button type="button" class="db-tab" role="tab" aria-selected="false" data-tab-target="faq-price">Pricing &amp; fit</button>
    </div>

    <div class="db-tab-panel is-active" data-tab-panel="faq-start" role="tabpanel">
      ${renderFaqList([
        { q: 'Do I need a finished brief or spec document?', a: 'No. Bring one real workflow, chatbot, or problem described in a few lines—or show it live on a screen share during the 30-minute review.' },
        { q: 'What if AI is not the right fix for us?', a: 'We tell you directly. If a plain webhook, validation rule, or existing tool solves the bottleneck better and cheaper than an AI agent, we recommend that instead.' },
        { q: 'Who joins the call and builds the work?', a: 'You speak directly with founder Sharvil More. There is no SDR gatekeeper or handoff to junior staff you never met.' }
      ])}
    </div>

    <div class="db-tab-panel" data-tab-panel="faq-sec" role="tabpanel" hidden>
      ${renderFaqList([
        { q: 'Can we sign a mutual NDA before sharing code or workflows?', a: 'Yes. Use the <a href="' + CAL_NDA + '" target="_blank" rel="noopener">Confidential NDA track</a> before sharing repositories, prompts, Tally schemas, or customer data.' },
        { q: 'Who owns the code, prompts, and keys?', a: 'You do—100%. Work happens inside your GitHub and cloud accounts with no proprietary lock-in.' },
        { q: 'Does an AI audit make us legally DPDP or SOC 2 certified?', a: 'No. We build and test technical security controls aligned to OWASP LLM Top 10 (2025) and NIST AI RMF 1.0 to support your legal and compliance teams—not replace formal legal certification.' }
      ])}
    </div>

    <div class="db-tab-panel" data-tab-panel="faq-price" role="tabpanel" hidden>
      ${renderFaqList([
        { q: 'How are engagements priced and billed?', a: 'Fixed scope in writing before day one, with dual INR/USD pricing bands and 40 / 30 / 30 milestone billing (kickoff, working staging review, final handover).' },
        { q: 'What is the smallest paid way to test working together?', a: 'The <a href="/ai-safety-sprint">14-Day AI Safety Sprint</a> at INR 55,000 / USD 650 for security audits, or a starter Web + GEO launchpad build from INR 15,000 / USD 180.' },
        { q: 'Do you work with companies outside India?', a: 'Yes. We are based in Andheri East, Mumbai and work remotely with teams in the US, UK, Singapore, and UAE.' }
      ])}
    </div>
  </div>
</section>

<!-- 11 · CLOSING CTA -->
${renderClosingCta({
  kicker: 'Start with one problem',
  headline: 'Bring one risky AI flow or messy process.',
  sub: 'Not a six-month retainer. Book a free 30-minute review directly with Sharvil More, or send two lines on WhatsApp.'
})}
`
  };
}

export function buildOneWorkflowCheck() {
  return {
    out: 'one-workflow-check.html',
    title: 'One Workflow Check — Free 30-Min Review | DeveloperBee',
    description: 'Show us one messy workflow across WhatsApp, Excel, Tally, or AI. Free 30-minute review with two honest outcomes: fix it or leave it alone. No spec doc needed.',
    canonicalPath: '/one-workflow-check',
    mdPath: '/one-workflow-check.md',
    activeKey: 'services',
    prefix: '',
    extraSchema: [{
      '@type': 'Service',
      name: 'One Workflow Check',
      provider: { '@id': `${SITE}/#organization` },
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' }
    }],
    body: `
<section class="db-hero">
  <div class="db-container">
    <div class="db-hero__grid">
      <div>
        <span class="db-eyebrow">Free 30-minute check · One workflow only</span>
        <h1 class="db-h1">Show us one messy workflow.<br/><span class="db-accent">Don't buy an agent first.</span></h1>
        <p class="db-lead">Bring the single WhatsApp, Excel, Tally, CRM, or AI process leaking time or errors. We trace where the work actually breaks and tell you honestly whether AI, plain automation, or nothing at all belongs there.</p>
        <div class="db-cta-row">
          <a class="db-btn db-btn--primary db-btn--lg" href="${CAL_30}" target="_blank" rel="noopener">Show us what's broken →</a>
          <a class="db-btn db-btn--wa db-btn--lg" href="${WA_BASE}?text=${encodeURIComponent('Hi Sharvil, I want the free One Workflow Check. The workflow slowing us down is: ')}" target="_blank" rel="noopener">WhatsApp 2 lines</a>
        </div>
        <p class="db-reassure"><span>INR 0 / USD 0</span><span>Zero spec doc needed</span><span>Mutual NDA available</span></p>
      </div>

      <aside class="db-diag" aria-label="One workflow diagnostic diagram">
        <div class="db-diag__head"><span>ONE WORKFLOW</span><span>6-STEP TRACE</span></div>
        <div class="db-diag-legend"><span class="db-diag-dot db-diag-dot--muted"></span><span>What gets complained about most</span></div>
        <div class="db-step-slots">
          <div class="db-slot">01</div>
          <div class="db-slot is-symptom">02</div>
          <div class="db-slot">03</div>
          <div class="db-slot is-root">04</div>
          <div class="db-slot">05</div>
          <div class="db-slot">06</div>
        </div>
        <div class="db-diag-legend"><span class="db-diag-dot db-diag-dot--teal"></span><span>Where the handoff or rule is actually broken</span></div>
        <div class="db-diag__verdict">
          <span class="db-diag__verdict-label">WHY THIS COMES FIRST</span>
          <p>The expensive mistake is automating step 02 when the real leak sits at step 04.</p>
        </div>
        <p class="db-diag__note">Illustrative diagram showing how a single process is reviewed on the call.</p>
      </aside>
    </div>
  </div>
</section>

<section class="db-section db-section--white">
  <div class="db-container">
    <div class="db-split">
      <div data-db-reveal>
        <span class="db-rule-label">Is this you?</span>
        <h2 class="db-h2">For a workflow that has already become a real cost.</h2>
        <p class="db-lead">You do not need a company-wide AI roadmap. Start where the team is already re-typing data, chasing approvals, or fixing silent mistakes every week.</p>
      </div>
      <div class="db-media-frame" data-db-reveal>
        <img src="static/editorial/workflow-clarity.webp" alt="Clear glass signal block routing cleanly away from clutter" width="600" height="338" loading="lazy" />
      </div>
    </div>
  </div>
</section>

<section class="db-section db-section--alt">
  <div class="db-container">
    <div class="db-split-head" data-db-reveal>
      <div>
        <span class="db-rule-label">Two honest outcomes</span>
        <h2 class="db-h2">We are equally willing to reach either.</h2>
      </div>
      <p class="db-lead" style="margin:0;">If AI adds maintenance without saving real money or reducing risk, we say so on the call.</p>
    </div>
    <div class="db-grid-2" data-db-stagger>
      <article class="db-card db-card--teal" style="padding:28px;">
        <span class="db-badge db-badge--live" style="margin-bottom:10px;">Outcome A</span>
        <h3 class="db-h3">There is a fix worth building</h3>
        <ul class="db-clean-list">
          <li>Exact failure-point map across your current tools.</li>
          <li>Clear recommendation: plain rule vs. scoped AI vs. guardrails.</li>
          <li>Written fixed-scope 40/30/30 quote if you want us to build it.</li>
        </ul>
      </article>
      <article class="db-card" style="padding:28px;">
        <span class="db-badge" style="margin-bottom:10px;">Outcome B</span>
        <h3 class="db-h3">Leave it alone (or use a simpler tool)</h3>
        <ul class="db-clean-list">
          <li>No unnecessary custom agent or monthly token bill.</li>
          <li>Plain note pointing to the simpler webhook, sheet rule, or form fix.</li>
          <li>Zero follow-up pressure or retainer pitch.</li>
        </ul>
      </article>
    </div>
  </div>
</section>

<section class="db-section db-section--white">
  <div class="db-container db-container--narrow">
    <span class="db-rule-label">Questions</span>
    <h2 class="db-h2" style="margin-bottom:24px;">Before you book the 30 minutes</h2>
    ${renderFaqList([
      { q: 'What should I bring to the call?', a: 'Just one real example—a WhatsApp thread, spreadsheet handoff, Tally step, or AI tool. No spec doc or deck needed.' },
      { q: 'Is there a catch to it being free?', a: 'No. Checking one workflow takes 30 minutes and lets both sides see whether a fixed build makes sense.' },
      { q: 'What if we already built an AI tool and fear leaks?', a: 'Skip straight to the <a href="/ai-safety-sprint">14-Day AI Safety Sprint</a> (fixed INR 55,000 / USD 650) with mutual NDA.' }
    ])}
  </div>
</section>

${renderClosingCta({ kicker: 'Ready when you are', headline: 'Pick a slot and show one broken step.', sub: '30 minutes directly with Sharvil More. Honest verdict either way.' })}
`
  };
}

export function buildAiSafetySprint() {
  return {
    out: 'ai-safety-sprint.html',
    title: '14-Day AI Safety Sprint — OWASP LLM Audit | DeveloperBee',
    description: 'Fixed-price 14-day AI security audit mapped to OWASP LLM Top 10 (2025) + NIST AI RMF 1.0. Prompt-injection testing, MCP RBAC, DPDP PII masking, and patch PRs.',
    canonicalPath: '/ai-safety-sprint',
    mdPath: '/ai-safety-sprint.md',
    activeKey: 'services',
    prefix: '',
    extraSchema: [{
      '@type': 'Service',
      name: '14-Day AI Safety Sprint',
      provider: { '@id': `${SITE}/#organization` },
      offers: { '@type': 'Offer', price: '55000', priceCurrency: 'INR' }
    }],
    body: `
<section class="db-hero">
  <div class="db-container">
    <div class="db-hero__grid">
      <div>
        <span class="db-eyebrow db-eyebrow--amber">Fixed 14-day sprint · OWASP LLM Top 10 (2025)</span>
        <h1 class="db-h1">Your AI &amp; client data,<br/><span class="db-accent">leak-tested in 14 days.</span></h1>
        <p class="db-lead">Not a 40-page PDF that collects dust. We test your chatbot, RAG pipeline, and MCP tools inside staging, trace every leak or write-abuse path, and deliver merge-ready fixes.</p>
        <div class="db-cta-row">
          <a class="db-btn db-btn--primary db-btn--lg" href="${CAL_NDA}" target="_blank" rel="noopener">Book confidential NDA call →</a>
          <a class="db-btn db-btn--secondary db-btn--lg" href="/projects/mcp-attack-lab">Try Attack Lab</a>
        </div>
        <p class="db-reassure"><span>Fixed INR 55,000 / USD 650+</span><span>40/30/30 milestones</span><span>100% client IP</span></p>
      </div>

      <aside class="db-diag" aria-label="14-day fixed sprint schedule">
        <div class="db-diag__head"><span>AI SAFETY SPRINT</span><span>FIXED FEE · FIXED DATE</span></div>
        <div class="db-bars" aria-hidden="true">
          <span style="height:22%"></span><span style="height:28%"></span><span style="height:34%"></span><span style="height:40%"></span>
          <span class="is-hi" style="height:48%"></span><span class="is-hi" style="height:54%"></span><span class="is-hi" style="height:60%"></span><span class="is-hi" style="height:66%"></span>
          <span class="is-hi" style="height:72%"></span><span class="is-hi" style="height:80%"></span><span class="is-hi" style="height:86%"></span><span class="is-hi" style="height:92%"></span>
          <span class="is-hi" style="height:96%"></span><span class="is-end" style="height:100%"></span>
        </div>
        <div class="db-diag-rows">
          <div class="db-diag-row"><span>DAY 01 · Mutual NDA &amp; key map</span><em>Scope lock</em></div>
          <div class="db-diag-row"><span>DAY 05 · Prompt-injection &amp; RAG probes</span><em>Red-team</em></div>
          <div class="db-diag-row is-active"><span>DAY 10 · RBAC, PII mask &amp; gates</span><em>Hardening</em></div>
          <div class="db-diag-row is-warn"><span>DAY 14 · Trace report &amp; patch PRs</span><em>Handover</em></div>
        </div>
        <p class="db-diag__note">Scope is agreed in writing before day one, never padded mid-sprint.</p>
      </aside>
    </div>
  </div>
</section>

<section class="db-section db-section--white">
  <div class="db-container">
    <div class="db-split">
      <div class="db-media-frame" data-db-reveal>
        <img src="static/editorial/guardrail-prism.webp" alt="Teal crystal guardrail plate filtering an amber ray" width="600" height="338" loading="lazy" />
      </div>
      <div data-db-reveal>
        <span class="db-rule-label">One outcome, not a retainer</span>
        <h2 class="db-h2">Technical controls your engineers can actually merge.</h2>
        <ul class="db-clean-list">
          <li><strong>Prompt-injection filter:</strong> delimiter hygiene and tool allow-lists against untrusted PDFs/emails.</li>
          <li><strong>Scoped MCP RBAC:</strong> least-privilege tokens and SHA-256 tool-schema pinning.</li>
          <li><strong>PII redaction (DPDP):</strong> masks personal identifiers before third-party model inference.</li>
          <li><strong>Approval gates &amp; traces:</strong> pauses high-risk writes and writes auditable execution logs.</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section class="db-section db-section--alt">
  <div class="db-container">
    <div class="db-grid-2" data-db-stagger>
      <article class="db-card">
        <span class="db-badge db-badge--live" style="margin-bottom:10px;">What is included</span>
        <h3 class="db-h3">Artifacts left inside your repo</h3>
        <ul class="db-clean-list">
          <li>Reproducible exploit traces for every finding discovered.</li>
          <li>Pull requests for RBAC policies, input/output filters, and PII rules.</li>
          <li>Retest verification on patched staging paths.</li>
        </ul>
      </article>
      <article class="db-card">
        <span class="db-badge db-badge--concept" style="margin-bottom:10px;">Deliberately absent</span>
        <h3 class="db-h3">What this sprint is NOT</h3>
        <ul class="db-clean-list">
          <li>Not a legal SOC 2 or ISO certification—we build technical controls alongside your legal/compliance team.</li>
          <li>Not a padded deck with vague “consider best practices” bullets.</li>
          <li>Not production-destructive testing—probes run safely in staging.</li>
        </ul>
      </article>
    </div>
  </div>
</section>

${renderClosingCta({ kicker: 'Confidential briefing', headline: 'Start with a signed NDA, not an open repo.', sub: 'Fixed INR 55,000 / USD 650 starting scope. Book a confidential 30-minute scoping call directly with Sharvil More.', primaryLabel: 'Book NDA call →', primaryHref: CAL_NDA })}
`
  };
}

export function buildContact() {
  return {
    out: 'contact.html',
    title: 'Contact DeveloperBee — Start With the Work That Needs to Change',
    description: 'Book a free 30-min AI security or workflow review, confidential NDA briefing, or send a short brief directly to Sharvil More in Mumbai.',
    canonicalPath: '/contact',
    mdPath: '/contact.md',
    activeKey: 'contact',
    prefix: '',
    extraSchema: [{
      '@type': 'ContactPage',
      '@id': `${SITE}/contact#webpage`,
      url: `${SITE}/contact`,
      name: 'Contact DeveloperBee'
    }],
    body: `
<section class="db-hero">
  <div class="db-container">
    <div class="db-hero__grid" style="align-items:start;">
      <div>
        <span class="db-eyebrow">Contact DeveloperBee</span>
        <h1 class="db-h1">Start with the problem<br/><span class="db-accent">that needs to change.</span></h1>
        <p class="db-lead">Bring one risky AI flow, broken workflow, or build decision. A short paragraph is enough—Sharvil More replies personally.</p>

        <div class="db-grid-2" style="margin:24px 0;">
          <div class="db-card" style="padding:16px 18px;">
            <span class="db-mono" style="font-size:0.72rem;color:var(--db-muted);">EMAIL</span>
            <a href="mailto:hello@developerbee.online" style="display:block;font-weight:600;color:var(--db-ink);text-decoration:none;margin-top:4px;font-size:0.9rem;">hello@developerbee.online</a>
          </div>
          <div class="db-card" style="padding:16px 18px;">
            <span class="db-mono" style="font-size:0.72rem;color:var(--db-muted);">WHATSAPP / PHONE</span>
            <a href="${WA_REVIEW}" target="_blank" rel="noopener" style="display:block;font-weight:600;color:var(--db-wa);text-decoration:none;margin-top:4px;font-size:0.9rem;">+91 7021975373 →</a>
          </div>
        </div>

        <div class="db-facts" style="grid-template-columns:repeat(3,1fr);margin-top:16px;">
          <div class="db-fact" style="padding:14px 16px;"><strong style="font-size:1.15rem;">5</strong><span>Live client builds</span></div>
          <div class="db-fact" style="padding:14px 16px;"><strong style="font-size:1.15rem;">14d</strong><span>Safety sprint</span></div>
          <div class="db-fact" style="padding:14px 16px;"><strong style="font-size:1.15rem;">5 regions</strong><span>IN · US · UK · SG · UAE</span></div>
        </div>

        <div class="db-card" style="margin-top:18px;padding:18px 20px;">
          <span class="db-rule-label" style="margin-bottom:10px;">Before you send</span>
          <p class="db-small" style="margin:0 0 8px;"><strong>Do we need a finished brief?</strong> No. Two lines describing what is leaking time, errors, or data is enough.</p>
          <p class="db-small" style="margin:0;"><strong>Is it confidential?</strong> Yes. Use the NDA track before sharing code, API keys, CRM schemas, or Tally data.</p>
        </div>
      </div>

      <div class="db-form-card" data-db-tabs>
        <div class="db-form-tabs" role="tablist">
          <button type="button" class="db-form-tab is-active" role="tab" aria-selected="true" data-tab-target="write">
            <strong>Write a brief</strong>
            <small>2–3 lines is enough</small>
          </button>
          <button type="button" class="db-form-tab" role="tab" aria-selected="false" data-tab-target="call">
            <strong>Book a call</strong>
            <small>Direct Cal.com slots</small>
          </button>
        </div>

        <div class="db-tab-panel is-active" data-tab-panel="write" role="tabpanel">
          <form id="dbContactForm" novalidate>
            <div class="db-field-grid">
              <div class="db-field">
                <label for="f-name">Full name *</label>
                <input id="f-name" name="name" type="text" placeholder="Your name" required />
              </div>
              <div class="db-field">
                <label for="f-email">Work email *</label>
                <input id="f-email" name="email" type="email" placeholder="you@company.com" required />
              </div>
              <div class="db-field db-field--full">
                <label for="f-company">Company (optional)</label>
                <input id="f-company" name="company" type="text" placeholder="Company or team name" />
              </div>
              <div class="db-field db-field--full">
                <label for="f-topic">What fits closest?</label>
                <select id="f-topic" name="topic">
                  <option value="One Workflow Check (Free)">One Workflow Check (Free)</option>
                  <option value="14-Day AI Safety Sprint">14-Day AI Safety Sprint (₹55k / $650)</option>
                  <option value="AI Agents & MCP Build">AI Agents &amp; MCP Build</option>
                  <option value="Data Analytics & Live BI">Data Analytics &amp; Live BI</option>
                  <option value="Edge IoT / Blockchain">Edge IoT / Blockchain</option>
                  <option value="Web, App & GEO">Web, App &amp; GEO</option>
                </select>
              </div>
              <div class="db-field db-field--full">
                <label for="f-budget">Rough budget (optional)</label>
                <select id="f-budget" name="budget">
                  <option value="Not decided yet">Not decided yet</option>
                  <option value="₹15k – ₹60k ($180 – $720)">₹15k – ₹60k ($180 – $720)</option>
                  <option value="₹55k – ₹1.8L ($650 – $2,200)">₹55k – ₹1.8L ($650 – $2,200)</option>
                  <option value="₹1.8L – ₹4L ($2,200 – $4,800)">₹1.8L – ₹4L ($2,200 – $4,800)</option>
                  <option value="₹4L+ ($4,800+)">₹4L+ ($4,800+)</option>
                </select>
              </div>
              <div class="db-field db-field--full">
                <label for="f-brief">What's breaking or what do you want tested? *</label>
                <textarea id="f-brief" name="brief" placeholder="A few lines about the workflow, AI tool, or risk you want to examine..." required></textarea>
              </div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
              <span class="db-small" style="font-size:0.78rem;">Private. Opens direct WhatsApp or email draft to Sharvil.</span>
              <button type="submit" class="db-btn db-btn--primary">Prepare brief →</button>
            </div>
            <div id="dbFormStatus" class="db-form-status" role="status" aria-live="polite"></div>
          </form>
        </div>

        <div class="db-tab-panel" data-tab-panel="call" role="tabpanel" hidden>
          <div class="db-diag-rows" style="gap:10px;">
            <a class="db-card" style="padding:16px 18px;text-decoration:none;" href="${CAL_30}" target="_blank" rel="noopener">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <strong>AI &amp; Workflow Review (30 min)</strong>
                <span class="db-badge db-badge--live">Free</span>
              </div>
              <p class="db-small" style="margin:6px 0 0;">Best for messy workflows, AI agents, MCP tools, or BI pipelines.</p>
            </a>
            <a class="db-card" style="padding:16px 18px;text-decoration:none;" href="${CAL_NDA}" target="_blank" rel="noopener">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <strong>Confidential NDA Briefing (30–45 min)</strong>
                <span class="db-badge db-badge--lab">NDA</span>
              </div>
              <p class="db-small" style="margin:6px 0 0;">Best for the 14-Day AI Safety Sprint, fintech, healthcare, or private schemas.</p>
            </a>
            <a class="db-card" style="padding:16px 18px;text-decoration:none;" href="${CAL_15}" target="_blank" rel="noopener">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <strong>Web &amp; GEO Call (15 min)</strong>
                <span class="db-badge">Quick</span>
              </div>
              <p class="db-small" style="margin:6px 0 0;">Fast quote for high-speed websites, apps, SEO, and AI-search readiness.</p>
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
`
  };
}
