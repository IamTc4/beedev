/* ==========================================================================
   Hub, Proof, Pricing, About, Founder, Blog & Link-in-Bio Builders
   ========================================================================== */

import fs from 'node:fs';
import path from 'node:path';
import { CAL_30, CAL_15, CAL_NDA, WA_BASE, WA_REVIEW, SITE, renderFaqList, renderClosingCta } from './build-2027-layout.mjs';
import { LIVE_CLIENTS, LAB_BUILDS, GOOGLE_REVIEWS, SERVICE_PILLARS } from './build-2027-pages.mjs';

export function buildServicesHub() {
  return {
    out: 'services/index.html',
    title: 'Services — Fix the Workflow, Risk, or System | DeveloperBee',
    description: 'Security-first AI, workflow automation, MCP integration, Data BI, Edge IoT, blockchain provenance, and fast Web+GEO builds with fixed INR/USD pricing.',
    canonicalPath: '/services/',
    mdPath: '/services/index.md',
    activeKey: 'services',
    prefix: '../',
    body: `
<section class="db-hero">
  <div class="db-container">
    <div class="db-hero__grid">
      <div>
        <span class="db-eyebrow">What we build &amp; audit</span>
        <h1 class="db-h1">Fix the workflow, risk, or system <span class="db-accent">costing you control.</span></h1>
        <p class="db-lead">Seven focused capabilities—led by AI security and guarded workflows. Every project starts with plain diagnosis before you commit to a build.</p>
        <div class="db-cta-row">
          <a class="db-btn db-btn--primary db-btn--lg" href="/one-workflow-check">Start with One Workflow Check →</a>
          <a class="db-btn db-btn--secondary db-btn--lg" href="/pricing">See fixed pricing</a>
        </div>
        <p class="db-reassure"><span>Written scope first</span><span>40/30/30 milestones</span><span>100% client IP</span></p>
      </div>

      <aside class="db-diag" aria-label="Entry point routing">
        <div class="db-diag__head"><span>WHERE TO START</span><span>4 PATHS</span></div>
        <div class="db-diag-rows">
          <a class="db-diag-row is-active" href="/one-workflow-check" style="text-decoration:none;"><span>Unsure what's broken?</span><em>Free 30-min check →</em></a>
          <a class="db-diag-row is-warn" href="/ai-safety-sprint" style="text-decoration:none;"><span>Already running an AI tool?</span><em>14-day audit →</em></a>
          <a class="db-diag-row" href="/services/agentic-ai-automation" style="text-decoration:none;"><span>Work stuck between apps?</span><em>Workflows &amp; MCP →</em></a>
          <a class="db-diag-row" href="/services/web-apps-geo" style="text-decoration:none;"><span>Need a fast site or MVP?</span><em>Web &amp; GEO →</em></a>
        </div>
        <p class="db-diag__note">If two rows apply, start with the free One Workflow Check before scoping anything larger.</p>
      </aside>
    </div>
  </div>
</section>

<section class="db-section db-section--white">
  <div class="db-container">
    <div class="db-split-head" data-db-reveal>
      <div>
        <span class="db-rule-label">Decision matrix</span>
        <h2 class="db-h2">Which capability do you actually need?</h2>
      </div>
      <p class="db-lead" style="margin:0;">Match the symptom you feel this week to the smallest right intervention.</p>
    </div>

    <div class="db-table-wrap" data-db-reveal>
      <table class="db-table">
        <thead><tr><th>Symptom this week</th><th>Start here</th><th>Fixed band (INR / USD)</th></tr></thead>
        <tbody>
          <tr><td>Chatbot, RAG, or MCP tool might leak PII or execute bad prompts</td><td><a href="/services/cybersecurity-ai-audit">AI &amp; Agentic Cybersecurity →</a></td><td class="db-mono">₹55k–₹1.8L / $650–$2,200</td></tr>
          <tr><td>Leads or requests stall between WhatsApp, Excel, CRM, and email</td><td><a href="/services/agentic-ai-automation">AI Agents &amp; MCP →</a></td><td class="db-mono">₹65k–₹1.95L / $790–$2,400</td></tr>
          <tr><td>Multiple departments share manual approval &amp; exception bottlenecks</td><td><a href="/services/ai-operating-systems">AI Operating Systems →</a></td><td class="db-mono">₹1.5L–₹4L / $1,800–$4,800</td></tr>
          <tr><td>Team rebuilds the same weekly report across scattered sheets</td><td><a href="/services/data-analytics-bi">Data Analytics &amp; BI →</a></td><td class="db-mono">₹65k–₹1.95L / $790–$2,400</td></tr>
          <tr><td>Factory or field machines need local, encrypted telemetry ML</td><td><a href="/services/iot-edge-ai">IoT &amp; Edge AI →</a></td><td class="db-mono">₹95k–₹2.9L / $1,150–$3,500</td></tr>
          <tr><td>Records require tamper-evident provenance without putting PII on-chain</td><td><a href="/services/blockchain-solutions">Blockchain Provenance →</a></td><td class="db-mono">₹1.1L–₹3.5L / $1,300–$4,200</td></tr>
          <tr><td>Current website is slow, inconsistent, or invisible in Google &amp; AI search</td><td><a href="/services/web-apps-geo">Web, Apps &amp; GEO →</a></td><td class="db-mono">₹15k–₹60k / $180–$720</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="db-section db-section--alt">
  <div class="db-container">
    <span class="db-rule-label">All 7 capabilities</span>
    <h2 class="db-h2" style="margin-bottom:28px;">Every service built to hand over cleanly.</h2>
    <div class="db-grid-3" data-db-stagger>
      ${SERVICE_PILLARS.map((s) => `
      <article class="db-card" style="display:flex;flex-direction:column;">
        <div class="db-media-frame" style="margin-bottom:16px;">
          <img src="../${s.image}" alt="${s.title}" width="480" height="270" loading="lazy" />
        </div>
        <span class="db-badge" style="align-self:flex-start;margin-bottom:8px;">${s.badge}</span>
        <h3 class="db-h3">${s.title}</h3>
        <p class="db-small" style="margin:0;flex:1;">${s.shortDesc}</p>
        <div class="db-svc-price">${s.inr} · ${s.usd}</div>
        <a class="db-card__link" href="/services/${s.slug}">Inspect scope &amp; diagram →</a>
      </article>`).join('')}
    </div>
  </div>
</section>

${renderClosingCta({ kicker: 'Not sure which box fits?', headline: 'Show us one messy workflow first.', sub: 'Free 30-minute diagnostic call directly with Sharvil More. Honest answer either way.' })}
`
  };
}

export function buildPortfolio() {
  return {
    out: 'portfolio.html',
    title: 'Proof & Case Studies — Live Builds vs Labs | DeveloperBee',
    description: 'Inspect DeveloperBee’s 5 live client deployments separately from open AI security labs, MCP reference builds, and concept demos. Zero inflated claims.',
    canonicalPath: '/portfolio',
    mdPath: '/portfolio.md',
    activeKey: 'portfolio',
    prefix: '',
    body: `
<section class="db-hero">
  <div class="db-container">
    <div class="db-hero__grid">
      <div>
        <span class="db-eyebrow">Verified proof &amp; lab inventory</span>
        <h1 class="db-h1">See the work in the <span class="db-accent">context it had to survive.</span></h1>
        <p class="db-lead">Live client systems are listed separately from open security labs, reference builds, and concept demos. Every badge matches what actually runs today.</p>
        <div class="db-cta-row">
          <a class="db-btn db-btn--primary db-btn--lg" href="#live-work">View 5 live client builds</a>
          <a class="db-btn db-btn--secondary db-btn--lg" href="/projects/mcp-attack-lab">Open MCP Attack Lab</a>
        </div>
      </div>

      <aside class="db-diag" aria-label="Inventory honesty breakdown">
        <div class="db-diag__head"><span>PORTFOLIO INVENTORY</span><span>HONEST LABELS</span></div>
        <div class="db-diag-rows">
          <div class="db-diag-row is-active"><span>Live client sites &amp; apps</span><em>5 verified URLs</em></div>
          <div class="db-diag-row"><span>Security &amp; MCP reference labs</span><em>Open inspectable</em></div>
          <div class="db-diag-row"><span>Concept / interactive demos</span><em>Clearly badged</em></div>
        </div>
        <div class="db-diag__verdict">
          <span class="db-diag__verdict-label">DELIBERATELY ABSENT</span>
          <p>We do not bundle internal prototypes into inflated “deployed client systems” counts.</p>
        </div>
      </aside>
    </div>
  </div>
</section>

<section class="db-section db-section--white" id="live-work">
  <div class="db-container">
    <span class="db-rule-label">Production client deployments</span>
    <h2 class="db-h2" style="margin-bottom:26px;">5 live client sites &amp; apps running today.</h2>
    <div class="db-grid-3" data-db-stagger>
      ${LIVE_CLIENTS.map((c) => `
      <article class="db-card">
        <span class="db-badge db-badge--live" style="margin-bottom:10px;">${c.tag}</span>
        <h3 class="db-h3">${c.name}</h3>
        <p class="db-small" style="margin:0;">${c.desc}</p>
        <a class="db-card__link" href="${c.url}" target="_blank" rel="noopener noreferrer">Visit live site →</a>
      </article>`).join('')}
    </div>
  </div>
</section>

<section class="db-section db-section--alt" id="labs">
  <div class="db-container">
    <div class="db-split-head" data-db-reveal>
      <div>
        <span class="db-rule-label">Reference architecture &amp; security R&amp;D</span>
        <h2 class="db-h2">Labs, MCP blueprints &amp; demos.</h2>
      </div>
      <p class="db-lead" style="margin:0;">Built to prove engineering patterns and attack/defense flows transparently before you commit to a pilot.</p>
    </div>
    <div class="db-grid-3" data-db-stagger>
      ${LAB_BUILDS.map((l) => `
      <article class="db-card">
        <span class="db-badge ${l.status.includes('Concept') ? 'db-badge--concept' : 'db-badge--lab'}" style="margin-bottom:10px;">${l.status}</span>
        <h3 class="db-h3">${l.name}</h3>
        <p class="db-small" style="margin:0;">${l.desc}</p>
        <a class="db-card__link" href="${l.href}">Inspect build →</a>
      </article>`).join('')}
    </div>
  </div>
</section>

<section class="db-section db-section--white">
  <div class="db-container">
    <span class="db-rule-label">Google Business Profile</span>
    <h2 class="db-h2" style="margin-bottom:10px;">Quoted client reviews</h2>
    <p class="db-lead">Verbatim feedback from past engagements across web development, SEO, NFC e-commerce, portal security, and AI/CRM automation.</p>
    <div class="db-grid-3">
      ${GOOGLE_REVIEWS.map((r) => `
      <article class="db-card">
        <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
          <strong style="font-size:0.95rem;">${r.name}</strong>
          <span class="db-mono" style="font-size:0.74rem;color:var(--db-amber-ink);">5/5</span>
        </div>
        <p class="db-small" style="color:var(--db-ink-2);margin:0 0 10px;">“${r.quote}”</p>
        <p class="db-small" style="margin:0;font-size:0.75rem;">${r.meta}</p>
      </article>`).join('')}
    </div>
  </div>
</section>

${renderClosingCta({ kicker: 'Want to test your setup?', headline: 'Inspect an architecture walkthrough live.', sub: 'Book a 30-minute review to walk through the closest lab pattern mapped to your own stack.' })}
`
  };
}

export function buildPricing() {
  return {
    out: 'pricing.html',
    title: 'Pricing — Fixed Scope, INR & USD | DeveloperBee',
    description: 'Transparent fixed-scope INR and USD milestone pricing for OWASP LLM audits, AI agents, Data BI, Edge IoT, blockchain provenance, and Web+GEO builds. 40/30/30 split.',
    canonicalPath: '/pricing',
    mdPath: '/pricing.md',
    activeKey: 'pricing',
    prefix: '',
    body: `
<section class="db-hero">
  <div class="db-container db-hero__center">
    <span class="db-eyebrow">Transparent INR &amp; USD bands</span>
    <h1 class="db-h1">Fixed scope, fixed price,<br/><span class="db-accent">in writing before day one.</span></h1>
    <p class="db-lead">No mystery retainers or padded hourly logs. Start small with a free workflow check or a fixed 14-day audit, and expand only if the outcome earns it.</p>
    <div class="db-tabs" role="group" aria-label="Currency toggle">
      <button type="button" class="db-tab is-active" data-db-currency="INR">India (INR ₹)</button>
      <button type="button" class="db-tab" data-db-currency="USD">Global (USD $)</button>
    </div>
  </div>
</section>

<section class="db-section db-section--white">
  <div class="db-container">
    <div class="db-grid-3" data-db-stagger>
      <article class="db-card">
        <span class="db-badge db-badge--live" style="margin-bottom:10px;">Step 1 · Free</span>
        <h3 class="db-h3">One Workflow Check</h3>
        <div class="db-mono" style="font-size:1.75rem;font-weight:700;margin:10px 0;" data-inr="₹0" data-usd="$0">₹0</div>
        <p class="db-small">30-minute diagnostic call on one messy workflow or AI risk. Two honest outcomes: fix it or leave it alone.</p>
        <a class="db-btn db-btn--secondary" style="width:100%;margin-top:16px;" href="${CAL_30}" target="_blank" rel="noopener">Book free check →</a>
      </article>
      <article class="db-card db-card--dark" style="border-top:3px solid var(--db-amber);">
        <span class="db-badge" style="background:#16243b;border-color:#2d4366;color:#fdba74;margin-bottom:10px;">Step 2 · Fixed Sprint</span>
        <h3 class="db-h3">14-Day AI Safety Sprint</h3>
        <div class="db-mono" style="font-size:1.75rem;font-weight:700;color:#fff;margin:10px 0;" data-inr="₹55,000+" data-usd="$650+">₹55,000+</div>
        <p class="db-small" style="color:#cbd5e1;">OWASP LLM Top 10 (2025) prompt-injection probes, MCP RBAC diffs, DPDP PII masking, trace logs &amp; patch PRs.</p>
        <a class="db-btn db-btn--amber" style="width:100%;margin-top:16px;" href="${CAL_NDA}" target="_blank" rel="noopener">Book NDA call →</a>
      </article>
      <article class="db-card db-card--teal">
        <span class="db-badge db-badge--lab" style="margin-bottom:10px;">Step 3 · Full Build</span>
        <h3 class="db-h3">Scoped System Build</h3>
        <div class="db-mono" style="font-size:1.75rem;font-weight:700;margin:10px 0;" data-inr="₹65,000+" data-usd="$790+">₹65,000+</div>
        <p class="db-small" style="color:var(--db-ink-2);">Custom guarded AI agents, Data BI pipelines, Edge IoT pilots, or multi-agent ops—100% inside your repo.</p>
        <a class="db-btn db-btn--teal" style="width:100%;margin-top:16px;" href="${CAL_30}" target="_blank" rel="noopener">Scope a build →</a>
      </article>
    </div>
  </div>
</section>

<section class="db-section db-section--alt">
  <div class="db-container">
    <h2 class="db-h2" style="margin-bottom:22px;">Full capability bands</h2>
    <div class="db-table-wrap">
      <table class="db-table">
        <thead><tr><th>Capability</th><th>Scope</th><th>Band</th></tr></thead>
        <tbody>
          <tr><td><a href="/services/cybersecurity-ai-audit">AI / LLM &amp; MCP Red-Team Audit</a></td><td>Prompt injection, RBAC, PII masking, patch PRs</td><td class="db-mono" data-inr="₹55,000 – ₹1,80,000" data-usd="$650 – $2,200">₹55,000 – ₹1,80,000</td></tr>
          <tr><td><a href="/services/agentic-ai-automation">Custom MCP Server &amp; RAG</a></td><td>WhatsApp/CRM/ERP guarded workflow</td><td class="db-mono" data-inr="₹65,000 – ₹1,95,000" data-usd="$790 – $2,400">₹65,000 – ₹1,95,000</td></tr>
          <tr><td><a href="/services/ai-operating-systems">Multi-Agent Business Ops</a></td><td>Role-gated internal workflows + approvals</td><td class="db-mono" data-inr="₹1,50,000 – ₹4,00,000" data-usd="$1,800 – $4,800">₹1,50,000 – ₹4,00,000</td></tr>
          <tr><td><a href="/services/data-analytics-bi">Data Analytics &amp; Live BI</a></td><td>Unified SQL/accounting ETL + dashboards</td><td class="db-mono" data-inr="₹65,000 – ₹1,95,000" data-usd="$790 – $2,400">₹65,000 – ₹1,95,000</td></tr>
          <tr><td><a href="/services/iot-edge-ai">Edge AI + IoT Pilot POC</a></td><td>Gateway ML &amp; encrypted MQTT telemetry</td><td class="db-mono" data-inr="₹95,000 – ₹2,90,000" data-usd="$1,150 – $3,500">₹95,000 – ₹2,90,000</td></tr>
          <tr><td><a href="/services/blockchain-solutions">Blockchain Provenance &amp; Trust</a></td><td>Zero-PII audit trails &amp; governance</td><td class="db-mono" data-inr="₹1,10,000 – ₹3,50,000" data-usd="$1,300 – $4,200">₹1,10,000 – ₹3,50,000</td></tr>
          <tr><td><a href="/services/web-apps-geo">Next.js / Static + GEO Starter</a></td><td>Fast site, schema, SEO/GEO foundation</td><td class="db-mono" data-inr="₹15,000 – ₹28,000" data-usd="$180 – $340">₹15,000 – ₹28,000</td></tr>
          <tr><td><a href="/services/web-apps-geo">Custom Web / Mobile App + GEO</a></td><td>Full interactive web/app build</td><td class="db-mono" data-inr="₹35,000 – ₹60,000" data-usd="$420 – $720">₹35,000 – ₹60,000</td></tr>
          <tr><td>Monthly AgentOps Retainer</td><td>Eval monitoring, guardrails, tuning</td><td class="db-mono" data-inr="₹45,000 – ₹1,25,000/mo" data-usd="$550 – $1,500/mo">₹45,000 – ₹1,25,000/mo</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="db-section db-section--white">
  <div class="db-container">
    <div class="db-grid-2">
      <article class="db-card">
        <span class="db-rule-label">40 / 30 / 30 Milestones</span>
        <h3 class="db-h3">You never pay 100% upfront</h3>
        <ul class="db-clean-list">
          <li><strong>40% Kickoff:</strong> written scope, NDA, threat/workflow map locked.</li>
          <li><strong>30% Working staging:</strong> review real tests and flows before launch.</li>
          <li><strong>30% Final handover:</strong> code, keys, docs, and 100% GitHub IP transfer.</li>
        </ul>
      </article>
      <article class="db-card">
        <span class="db-rule-label">Deliberately absent</span>
        <h3 class="db-h3">What is not in our quotes</h3>
        <ul class="db-clean-list">
          <li>No hidden vendor lock-in or proprietary hosting traps.</li>
          <li>No mandatory annual retainer after a fixed sprint.</li>
          <li>Read full terms in our <a href="/pricing-policy" style="color:var(--db-teal-deep);font-weight:600;">Pricing Policy →</a></li>
        </ul>
      </article>
    </div>
  </div>
</section>

${renderClosingCta({ kicker: 'Fixed quote in writing', headline: 'Need an exact figure for your stack?', sub: 'Show us the workflow or repository scope on a 30-minute call and receive a clean written quote.' })}
`
  };
}

export function buildAbout() {
  return {
    out: 'about.html',
    title: 'About DeveloperBee — Founder-Led AI & Security Practice',
    description: 'DeveloperBee is a founder-led AI security and guarded workflow engineering practice in Mumbai, serving teams across India, US, UK, Singapore, and UAE.',
    canonicalPath: '/about',
    mdPath: '/about.md',
    activeKey: 'about',
    prefix: '',
    body: `
<section class="db-hero">
  <div class="db-container">
    <div class="db-hero__grid">
      <div>
        <span class="db-eyebrow">About DeveloperBee</span>
        <h1 class="db-h1">Built like an engineering practice, <span class="db-accent">not a pitch agency.</span></h1>
        <p class="db-lead">Technology helps when it removes friction and lowers risk—not when it adds a flashy demo layer nobody trusts. DeveloperBee works close enough to your actual workflow to fix the right thing once.</p>
        <div class="db-cta-row">
          <a class="db-btn db-btn--primary db-btn--lg" href="/sharvil">Meet the founder →</a>
          <a class="db-btn db-btn--secondary db-btn--lg" href="/portfolio">Inspect live work &amp; labs</a>
        </div>
      </div>

      <aside class="db-diag" aria-label="Direct model vs agency">
        <div class="db-diag__head"><span>HOW WE OPERATE</span><span>FOUNDER-LED</span></div>
        <div class="db-diag-rows">
          <div class="db-diag-row is-active"><span>Who joins your calls</span><em>Sharvil More directly</em></div>
          <div class="db-diag-row"><span>Where code lives</span><em>Your GitHub &amp; cloud</em></div>
          <div class="db-diag-row"><span>How risk is handled</span><em>NDA + least privilege</em></div>
          <div class="db-diag-row"><span>Languages supported</span><em>English · Hindi · Marathi</em></div>
        </div>
        <p class="db-diag__note">Dynasty Business Park, Andheri East, Mumbai 400059 · Remote globally.</p>
      </aside>
    </div>
  </div>
</section>

<section class="db-section db-section--white">
  <div class="db-container">
    <div class="db-grid-2">
      <article class="db-card">
        <span class="db-rule-label">Direct model</span>
        <h3 class="db-h3">What working with DeveloperBee looks like</h3>
        <ul class="db-clean-list">
          <li>Direct communication with the architect who builds and tests the work.</li>
          <li>Honest pushback if plain rules beat custom AI for your workflow.</li>
          <li>Fixed 40/30/30 milestones and clean repo handover.</li>
        </ul>
      </article>
      <article class="db-card">
        <span class="db-rule-label">Reference standards</span>
        <h3 class="db-h3">Frameworks we align technical work to</h3>
        <ul class="db-clean-list">
          <li>OWASP LLM Top 10 (2025) &amp; NIST AI RMF 1.0</li>
          <li>India DPDP Act 2023 practical security safeguards</li>
          <li>ISO/IEC 30141, MQTT Sparkplug B, W3C VCDM 2.0</li>
        </ul>
        <p class="db-small" style="margin:12px 0 0;">We build technical controls alongside your legal/compliance teams—never falsely claiming third-party certifications.</p>
      </article>
    </div>
  </div>
</section>

${renderClosingCta({ kicker: 'Direct access', headline: 'Talk to the person doing the work.', sub: 'Book a free 30-minute workflow or AI security review directly with Sharvil More.' })}
`
  };
}

export function buildSharvil() {
  return {
    out: 'sharvil.html',
    title: 'Sharvil More — Founder & Lead Architect | DeveloperBee',
    description: 'Meet Sharvil More, founder of DeveloperBee. B.Tech CSE (Cyber Security, Blockchain, IoT) and IIT Madras Data Science diploma. Builds and audits AI systems directly.',
    canonicalPath: '/sharvil',
    mdPath: '/sharvil.md',
    activeKey: 'about',
    prefix: '',
    body: `
<section class="db-hero">
  <div class="db-container">
    <div class="db-hero__grid">
      <div>
        <span class="db-eyebrow">Founder &amp; Lead Architect</span>
        <h1 class="db-h1">The engineer you <span class="db-accent">actually meet.</span></h1>
        <p class="db-lead">I'm Sharvil More. I run DeveloperBee from Mumbai—testing AI chatbots and MCP tools for data leaks, mapping broken workflows, and building clean software clients own outright.</p>
        <div class="db-cta-row">
          <a class="db-btn db-btn--primary db-btn--lg" href="${CAL_30}" target="_blank" rel="noopener">Book 30-min call with me →</a>
          <a class="db-btn db-btn--wa db-btn--lg" href="${WA_REVIEW}" target="_blank" rel="noopener">WhatsApp directly</a>
        </div>
        <p class="db-reassure"><span>B.Tech CSE (Cyber Security, Blockchain, IoT)</span><span>IIT Madras Data Science</span></p>
      </div>
      <div class="db-card" style="padding:14px;max-width:380px;justify-self:center;width:100%;">
        <div style="border-radius:14px;overflow:hidden;aspect-ratio:4/4.2;background:var(--db-bg-alt);">
          <img src="static/sharvil-photo.webp" alt="Sharvil More, Founder of DeveloperBee" width="360" height="380" style="width:100%;height:100%;object-fit:cover;object-position:top;" />
        </div>
        <div style="padding:14px 6px 4px;">
          <strong style="display:block;font-size:1.05rem;">Sharvil More</strong>
          <span class="db-small">Founder · Andheri East, Mumbai (serving globally)</span>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="db-section db-section--white">
  <div class="db-container">
    <div class="db-grid-3">
      <article class="db-card">
        <span class="db-badge db-badge--lab" style="margin-bottom:10px;">Security focus</span>
        <h3 class="db-h3">Break before launch</h3>
        <p class="db-small" style="margin:0;">Prompt-injection red teaming, MCP RBAC scoping, DPDP PII masking, and staging verification traces.</p>
      </article>
      <article class="db-card">
        <span class="db-badge" style="margin-bottom:10px;">Engineering focus</span>
        <h3 class="db-h3">Simplest reliable fix</h3>
        <p class="db-small" style="margin:0;">Python, TypeScript, Next.js, SQL ETL, MQTT edge pipelines, and rule-first workflow automation.</p>
      </article>
      <article class="db-card">
        <span class="db-badge db-badge--live" style="margin-bottom:10px;">Accountability</span>
        <h3 class="db-h3">Zero handoff layers</h3>
        <p class="db-small" style="margin:0;">Every call, scope note, pull request, and handover walkthrough runs directly through me.</p>
      </article>
    </div>
  </div>
</section>

<section class="db-section db-section--alt">
  <div class="db-container">
    <span class="db-rule-label">Selected labs &amp; client sites</span>
    <h2 class="db-h2" style="margin-bottom:24px;">Work you can inspect right now</h2>
    <div class="db-grid-3">
      ${[...LIVE_CLIENTS.slice(0, 3).map((c) => ({ name: c.name, status: c.tag, desc: c.desc, href: c.url, ext: true })), ...LAB_BUILDS.slice(0, 3).map((l) => ({ ...l, ext: false }))].map((x) => `
      <article class="db-card">
        <span class="db-badge ${x.ext ? 'db-badge--live' : 'db-badge--lab'}" style="margin-bottom:10px;">${x.status}</span>
        <h3 class="db-h3">${x.name}</h3>
        <p class="db-small" style="margin:0;">${x.desc}</p>
        <a class="db-card__link" href="${x.href}"${x.ext ? ' target="_blank" rel="noopener noreferrer"' : ''}>Open →</a>
      </article>`).join('')}
    </div>
  </div>
</section>

${renderClosingCta({ kicker: 'Direct conversation', headline: 'Skip the agency deck.', sub: 'Send two lines about what you are building or auditing—I reply personally.' })}
`
  };
}

export function buildBlog(rootDir) {
  const blogsDir = path.join(rootDir, 'blogs');
  let posts = [];
  if (fs.existsSync(blogsDir)) {
    const files = fs.readdirSync(blogsDir).filter((f) => f.endsWith('.html'));
    const priority = [
      'why-you-cannot-prompt-an-llm-to-be-secure.html',
      'zero-trust-security-remote-teams.html',
      'agbom-agent-bill-of-materials-compliance.html',
      'autonomous-offensive-ai-vs-static-defenses.html',
      'website-security-checklist-for-2025.html',
      'why-your-business-needs-automation.html',
      'why-businesses-should-invest-in-ai-chatbots.html',
      'what-is-a-crm-why-your-business-needs-one.html',
      'website-development-cost-mumbai-2026.html',
      'why-every-business-must-have-a-modern-website-in-2025.html',
      'custom-dashboards-save-time.html',
      'big-data-for-small-business.html'
    ];
    const ordered = [...priority.filter((p) => files.includes(p)), ...files.filter((f) => !priority.includes(f))].slice(0, 15);
    const thumbPool = [
      'static/editorial/guardrail-prism.webp',
      'static/editorial/mcp-boundary.webp',
      'static/editorial/workflow-clarity.webp',
      'static/editorial/data-bi.webp',
      'static/editorial/edge-iot.webp',
      'static/editorial/blockchain-provenance.webp'
    ];
    posts = ordered.map((file, idx) => {
      const html = fs.readFileSync(path.join(blogsDir, file), 'utf8');
      const rawTitle = (html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || file.replace('.html', '').replace(/-/g, ' ');
      const title = rawTitle.replace(/\s*\|\s*DeveloperBee.*$/i, '').replace(/&#x27;/g, "'").replace(/&amp;/g, '&').trim();
      const descMatch = html.match(/name="description"\s+content="([^"]*)"/i) || html.match(/content="([^"]*)"\s+name="description"/i);
      const desc = (descMatch ? descMatch[1] : '').replace(/&#x27;/g, "'").replace(/&amp;/g, '&').trim();
      const slug = file.replace(/\.html$/, '');
      let cat = 'workflows';
      let catLabel = 'Workflows';
      if (/secur|prompt|zero-trust|agbom|offensive|cyber|audit|dpdp/i.test(slug)) { cat = 'security'; catLabel = 'AI Security'; }
      else if (/crm|chatbot|agent|automation/i.test(slug)) { cat = 'agents'; catLabel = 'MCP & Agents'; }
      else if (/data|dashboard|bi|cost|web|seo/i.test(slug)) { cat = 'systems'; catLabel = 'Systems & BI'; }
      return { title, desc, href: `/blogs/${slug}`, cat, catLabel, img: thumbPool[idx % thumbPool.length] };
    });
  }

  return {
    out: 'blog.html',
    title: 'Field Notes — AI Security, Agents & Workflow Guides | DeveloperBee',
    description: 'Practical engineering notes on prompt injection, MCP guardrails, workflow automation, CRM pipelines, and web costs from DeveloperBee.',
    canonicalPath: '/blog',
    mdPath: '/blog.md',
    activeKey: 'blog',
    prefix: '',
    body: `
<section class="db-hero">
  <div class="db-container db-hero__center">
    <span class="db-eyebrow">Field notes</span>
    <h1 class="db-h1">Notes from <span class="db-accent">building and breaking AI.</span></h1>
    <p class="db-lead">Practical write-ups on guardrails, prompt injection, automation tradeoffs, and what actually fails after launch.</p>
    <div class="db-tabs" data-db-filter-bar role="group" aria-label="Filter articles">
      <button type="button" class="db-tab is-active" data-filter="all">All</button>
      <button type="button" class="db-tab" data-filter="security">AI Security</button>
      <button type="button" class="db-tab" data-filter="agents">MCP &amp; Agents</button>
      <button type="button" class="db-tab" data-filter="workflows">Workflows</button>
      <button type="button" class="db-tab" data-filter="systems">Systems &amp; BI</button>
    </div>
  </div>
</section>

<section class="db-section db-section--white">
  <div class="db-container">
    <div class="db-grid-3" data-db-stagger>
      ${posts.map((p) => `
      <article class="db-card" data-filter-cat="${p.cat}" style="display:flex;flex-direction:column;">
        <div class="db-media-frame" style="margin-bottom:16px;">
          <img src="${p.img}" alt="${p.catLabel} illustration" width="480" height="270" loading="lazy" />
        </div>
        <span class="db-badge ${p.cat === 'security' ? 'db-badge--lab' : ''}" style="align-self:flex-start;margin-bottom:8px;">${p.catLabel}</span>
        <h2 class="db-h3" style="font-size:1.06rem;">${p.title}</h2>
        <p class="db-small" style="margin:0;flex:1;">${p.desc.slice(0, 140)}${p.desc.length > 140 ? '…' : ''}</p>
        <a class="db-card__link" href="${p.href}">Read note →</a>
      </article>`).join('')}
    </div>
  </div>
</section>

${renderClosingCta({ kicker: 'Facing one of these?', headline: 'Skip reading and trace your own case.', sub: 'Bring one risky AI flow or broken handoff for a free 30-minute review directly with Sharvil More.' })}
`
  };
}

export function buildLinkInBio() {
  return {
    out: 'link-in-bio.html',
    title: 'DeveloperBee Links — Start With One Workflow or Safety Sprint',
    description: 'Free 30-minute One Workflow Check, fixed ₹55k/$650 14-Day AI Safety Sprint, direct WhatsApp to Sharvil More, live builds, and pricing.',
    canonicalPath: '/link-in-bio',
    activeKey: 'home',
    prefix: '',
    body: `
<section class="db-section db-section--compact" style="min-height:calc(100vh - 180px);">
  <div class="db-container" style="max-width:480px;">
    <div class="db-card db-card--dark" style="text-align:center;border-top:3px solid var(--db-amber);margin-bottom:18px;">
      <img src="static/Design.webp" alt="DeveloperBee" width="56" height="56" style="margin:0 auto 12px;border-radius:12px;border:1px solid #2b3f5c;" />
      <h1 style="font-size:1.35rem;margin:0 0 6px;color:#fff;">DeveloperBee</h1>
      <p class="db-mono" style="font-size:0.74rem;color:#7cd4d0;margin:0 0 10px;">AI Security &amp; Guarded Workflows · Mumbai</p>
      <p class="db-small" style="color:#cbd5e1;margin:0;">Direct with Sharvil More. Honest diagnosis before you buy AI or ship unguarded tools.</p>
    </div>

    <div style="display:flex;flex-direction:column;gap:10px;">
      <a class="db-btn db-btn--amber db-btn--lg" style="justify-content:space-between;border-radius:14px;padding:16px 18px;" href="/one-workflow-check?utm_source=ig&utm_medium=social&utm_content=link_in_bio">
        <span style="text-align:left;"><strong>Fix 1 messy workflow (Free)</strong><small style="display:block;font-weight:500;opacity:0.86;margin-top:2px;">30-min call · Honest fix-or-leave verdict</small></span>
        <span>→</span>
      </a>
      <a class="db-btn db-btn--primary db-btn--lg" style="justify-content:space-between;border-radius:14px;padding:16px 18px;" href="/ai-safety-sprint?utm_source=ig&utm_medium=social&utm_content=link_in_bio">
        <span style="text-align:left;"><strong>Leak-test your AI in 14 days</strong><small style="display:block;font-weight:400;opacity:0.82;margin-top:2px;">Fixed ₹55,000 / $650 · OWASP LLM 2025</small></span>
        <span>→</span>
      </a>
      <a class="db-btn db-btn--wa db-btn--lg" style="justify-content:space-between;border-radius:14px;padding:16px 18px;" href="${WA_BASE}?text=${encodeURIComponent('Hi Sharvil, I came from Instagram. The one thing I want help with is: ')}" target="_blank" rel="noopener">
        <span style="text-align:left;"><strong>WhatsApp Sharvil 2 lines</strong><small style="display:block;font-weight:400;opacity:0.9;margin-top:2px;">+91 7021975373 · Direct, no sales rep</small></span>
        <span>→</span>
      </a>
      <a class="db-card" style="padding:14px 18px;text-decoration:none;display:flex;justify-content:space-between;align-items:center;" href="/projects/mcp-attack-lab"><span><strong>MCP Attack Lab</strong><small class="db-small" style="display:block;">Interactive prompt-injection sandbox</small></span><span class="db-mono">→</span></a>
      <a class="db-card" style="padding:14px 18px;text-decoration:none;display:flex;justify-content:space-between;align-items:center;" href="/portfolio"><span><strong>Live builds &amp; labs</strong><small class="db-small" style="display:block;">5 client sites + open R&amp;D</small></span><span class="db-mono">→</span></a>
      <a class="db-card" style="padding:14px 18px;text-decoration:none;display:flex;justify-content:space-between;align-items:center;" href="/pricing"><span><strong>Fixed INR / USD pricing</strong><small class="db-small" style="display:block;">40/30/30 milestones · 100% IP</small></span><span class="db-mono">→</span></a>
      <a class="db-card" style="padding:14px 18px;text-decoration:none;display:flex;justify-content:space-between;align-items:center;" href="/sharvil"><span><strong>Founder — Sharvil More</strong><small class="db-small" style="display:block;">Background, stack &amp; direct contact</small></span><span class="db-mono">→</span></a>
    </div>
  </div>
</section>
`
  };
}
