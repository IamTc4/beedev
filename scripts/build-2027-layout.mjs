/* ==========================================================================
   Shared Layout, Head, Header, Footer & Helpers for DeveloperBee 2027 Build
   Zero !important soup · Single CSS/JS system · Strictly verified schema
   ========================================================================== */

export const SITE = 'https://developerbee.online';
export const CAL_30 = 'https://cal.com/developerbee/30min';
export const CAL_15 = 'https://cal.com/developerbee/15min';
export const CAL_NDA = 'https://cal.com/developerbee/secret';
export const WA_BASE = 'https://wa.me/917021975373';
export const WA_REVIEW = `${WA_BASE}?text=${encodeURIComponent("Hi Sharvil, I'd like to book the free 30-minute workflow & AI security review.")}`;
export const WA_ICON_SVG = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`;
export const BURGER_SVG = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>`;
export const CHEV_SVG = `<svg class="db-nav__chev" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6l4 4 4-4"/></svg>`;

export function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function orgSchema() {
  return {
    '@type': 'Organization',
    '@id': `${SITE}/#organization`,
    name: 'DeveloperBee',
    url: `${SITE}/`,
    logo: { '@type': 'ImageObject', url: `${SITE}/static/Design.webp` },
    founder: { '@id': `${SITE}/sharvil#person` },
    description: 'Founder-led AI security consulting and guarded workflow engineering practice in Mumbai, serving India, US, UK, Singapore, and UAE.',
    email: 'hello@developerbee.online',
    telephone: '+91-702-197-5373',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Dynasty Business Park, Andheri East',
      addressLocality: 'Mumbai',
      addressRegion: 'MH',
      postalCode: '400059',
      addressCountry: 'IN'
    },
    sameAs: [
      'https://www.linkedin.com/company/developerbee',
      'https://github.com/developerbee',
      'https://www.instagram.com/developerbee/',
      'https://twitter.com/developerbeex',
      'https://www.crunchbase.com/organization/developerbee'
    ]
  };
}

export function personSchema() {
  return {
    '@type': 'Person',
    '@id': `${SITE}/sharvil#person`,
    name: 'Sharvil More',
    url: `${SITE}/sharvil`,
    image: `${SITE}/static/sharvil-photo.webp`,
    jobTitle: 'Founder & Lead Architect',
    description: 'B.Tech CSE (Cyber Security, Blockchain, IoT) and IIT Madras Data Science diploma. Builds and audits AI agents, MCP tools, and secure business software.',
    worksFor: { '@id': `${SITE}/#organization` }
  };
}

export function renderHeader(activeKey = 'home', prefix = '') {
  const cur = (k) => (activeKey === k ? ' aria-current="page"' : '');
  return `<header class="db-header" id="dbHeader">
  <div class="db-header__inner">
    <a href="/" class="db-brand" aria-label="DeveloperBee Home">
      <img src="${prefix}static/Design.webp" alt="DeveloperBee" width="30" height="30" loading="eager" fetchpriority="high" />
      <span class="db-brand__name">DeveloperBee</span>
    </a>
    <nav aria-label="Primary navigation">
      <ul class="db-nav">
        <li class="db-nav__item"><a class="db-nav__link" href="/"${cur('home')}>Home</a></li>
        <li class="db-nav__item">
          <a class="db-nav__link" href="/services/"${cur('services')}>Services ${CHEV_SVG}</a>
          <div class="db-mega" role="menu">
            <a class="db-mega__link" href="/services/cybersecurity-ai-audit">
              <strong>AI &amp; Agentic Security</strong>
              <span>Prompt-injection audits, MCP RBAC &amp; DPDP guardrails</span>
            </a>
            <a class="db-mega__link" href="/services/agentic-ai-automation">
              <strong>AI Agents &amp; MCP</strong>
              <span>Scoped WhatsApp, CRM &amp; ERP workflows with approvals</span>
            </a>
            <a class="db-mega__link" href="/services/ai-operating-systems">
              <strong>AI Operating Systems</strong>
              <span>Multi-agent internal ops when plain rules aren't enough</span>
            </a>
            <a class="db-mega__link" href="/services/data-analytics-bi">
              <strong>Data Analytics &amp; BI</strong>
              <span>Unified SQL/Tally ETL pipelines &amp; live KPI views</span>
            </a>
            <a class="db-mega__link" href="/services/iot-edge-ai">
              <strong>IoT &amp; Edge AI</strong>
              <span>Local gateway ML &amp; encrypted OT telemetry</span>
            </a>
            <a class="db-mega__link" href="/services/blockchain-solutions">
              <strong>Blockchain Provenance</strong>
              <span>Off-chain PII, tamper-evident hash trails &amp; governance</span>
            </a>
            <a class="db-mega__link" href="/services/web-apps-geo">
              <strong>Web, Apps &amp; GEO</strong>
              <span>Fast static/Next.js builds &amp; AI-search readiness</span>
            </a>
            <a class="db-mega__link" href="/ai-safety-sprint">
              <strong>14-Day AI Safety Sprint</strong>
              <span>Fixed INR 55,000 / USD 650 red-team &amp; patch PRs</span>
            </a>
            <a class="db-mega__foot" href="/one-workflow-check">
              <span>Unsure where to start? Bring one messy workflow (Free 30-min check)</span>
              <span>→</span>
            </a>
          </div>
        </li>
        <li class="db-nav__item"><a class="db-nav__link" href="/portfolio"${cur('portfolio')}>Proof</a></li>
        <li class="db-nav__item"><a class="db-nav__link" href="/pricing"${cur('pricing')}>Pricing</a></li>
        <li class="db-nav__item"><a class="db-nav__link" href="/about"${cur('about')}>About</a></li>
        <li class="db-nav__item"><a class="db-nav__link" href="/blog"${cur('blog')}>Blog</a></li>
      </ul>
    </nav>
    <div class="db-header__actions">
      <a class="db-wa-icon" href="${WA_REVIEW}" target="_blank" rel="noopener" aria-label="Message Sharvil on WhatsApp">${WA_ICON_SVG}</a>
      <a class="db-btn db-btn--primary db-btn--sm db-btn--nav" href="${CAL_30}" target="_blank" rel="noopener">Book 30-Min Review</a>
      <button type="button" class="db-burger" id="dbBurger" aria-label="Open menu" aria-expanded="false" aria-controls="dbMobileDrawer">${BURGER_SVG}</button>
    </div>
  </div>
</header>
<div class="db-mobile-drawer" id="dbMobileDrawer" aria-label="Mobile navigation">
  <a href="/">Home</a>
  <a href="/one-workflow-check">One Workflow Check (Free)</a>
  <a href="/ai-safety-sprint">14-Day AI Safety Sprint</a>
  <a href="/services/">All Services</a>
  <a class="db-mobile-sub" href="/services/cybersecurity-ai-audit">AI &amp; Agentic Security</a>
  <a class="db-mobile-sub" href="/services/agentic-ai-automation">AI Agents &amp; MCP</a>
  <a class="db-mobile-sub" href="/services/ai-operating-systems">AI Operating Systems</a>
  <a class="db-mobile-sub" href="/services/data-analytics-bi">Data Analytics &amp; BI</a>
  <a class="db-mobile-sub" href="/services/iot-edge-ai">IoT &amp; Edge AI</a>
  <a class="db-mobile-sub" href="/services/blockchain-solutions">Blockchain Provenance</a>
  <a class="db-mobile-sub" href="/services/web-apps-geo">Web, Apps &amp; GEO</a>
  <a href="/portfolio">Proof &amp; Case Studies</a>
  <a href="/pricing">Pricing</a>
  <a href="/about">About</a>
  <a href="/sharvil">Founder — Sharvil More</a>
  <a href="/blog">Field Notes (Blog)</a>
  <a href="/contact">Contact</a>
  <div class="db-mobile-drawer__ctas">
    <a class="db-btn db-btn--primary db-btn--lg" href="${CAL_30}" target="_blank" rel="noopener">Book free 30-min review →</a>
    <a class="db-btn db-btn--wa db-btn--lg" href="${WA_REVIEW}" target="_blank" rel="noopener">WhatsApp Sharvil</a>
  </div>
</div>`;
}

export function renderFooter() {
  return `<footer class="db-footer">
  <div class="db-container">
    <div class="db-footer__grid">
      <div class="db-footer__brand">
        <strong>DeveloperBee</strong>
        <p>Founder-led AI security consulting and guarded workflow engineering from Mumbai, serving growing teams across India, US, UK, Singapore, and UAE.</p>
        <p class="db-mono" style="font-size:0.78rem;color:#cbd5e1;margin:0;">hello@developerbee.online<br/>+91 7021975373 · Andheri East, Mumbai 400059</p>
      </div>
      <div>
        <h4>Start Here</h4>
        <ul>
          <li><a href="/one-workflow-check">One Workflow Check (Free)</a></li>
          <li><a href="/ai-safety-sprint">14-Day AI Safety Sprint</a></li>
          <li><a href="${CAL_30}" target="_blank" rel="noopener">Book 30-Min Review</a></li>
          <li><a href="${CAL_NDA}" target="_blank" rel="noopener">Confidential NDA Call</a></li>
        </ul>
      </div>
      <div>
        <h4>Capabilities</h4>
        <ul>
          <li><a href="/services/cybersecurity-ai-audit">AI &amp; Agentic Security</a></li>
          <li><a href="/services/agentic-ai-automation">AI Agents &amp; MCP</a></li>
          <li><a href="/services/ai-operating-systems">AI Operating Systems</a></li>
          <li><a href="/services/data-analytics-bi">Data Analytics &amp; BI</a></li>
          <li><a href="/services/iot-edge-ai">IoT &amp; Edge AI</a></li>
          <li><a href="/services/blockchain-solutions">Blockchain Provenance</a></li>
          <li><a href="/services/web-apps-geo">Web, Apps &amp; GEO</a></li>
        </ul>
      </div>
      <div>
        <h4>Proof &amp; Guides</h4>
        <ul>
          <li><a href="/portfolio">Live Builds &amp; Labs</a></li>
          <li><a href="/projects/mcp-attack-lab">MCP Attack Lab</a></li>
          <li><a href="/pricing">Fixed INR / USD Pricing</a></li>
          <li><a href="/pricing-policy">Pricing &amp; Refund Policy</a></li>
          <li><a href="/blog">Field Notes (Blog)</a></li>
        </ul>
      </div>
      <div>
        <h4>Practice</h4>
        <ul>
          <li><a href="/about">About DeveloperBee</a></li>
          <li><a href="/sharvil">Sharvil More (Founder)</a></li>
          <li><a href="/contact">Contact</a></li>
          <li><a href="/privacy-policy">Privacy Policy</a></li>
          <li><a href="/terms">Terms</a></li>
        </ul>
      </div>
    </div>
    <div class="db-footer__bottom">
      <span>© 2026–2027 DeveloperBee · 100% client GitHub &amp; IP ownership · Mutual NDA on request</span>
      <span>
        <a href="https://www.linkedin.com/company/developerbee" target="_blank" rel="noopener noreferrer">LinkedIn</a> ·
        <a href="https://github.com/developerbee" target="_blank" rel="noopener noreferrer">GitHub</a> ·
        <a href="https://www.instagram.com/developerbee/" target="_blank" rel="noopener noreferrer">Instagram</a> ·
        <a href="https://twitter.com/developerbeex" target="_blank" rel="noopener noreferrer">X</a>
      </span>
    </div>
  </div>
</footer>`;
}

export function renderFaqList(items) {
  return `<div class="db-faq-list">
${items.map((item, i) => `  <details class="db-faq-item"${i === 0 ? ' open' : ''}>
    <summary><span><span class="db-faq-num">${String(i + 1).padStart(2, '0')}</span>${item.q}</span><span class="db-faq-plus" aria-hidden="true">+</span></summary>
    <div class="db-faq-body">${item.a}</div>
  </details>`).join('\n')}
</div>`;
}

export function renderPage({
  title,
  description,
  canonicalPath,
  mdPath,
  activeKey = 'home',
  prefix = '',
  ogImage = `${SITE}/static/editorial/guardrail-prism.jpg`,
  extraHead = '',
  extraSchema = [],
  body,
  useGsap = false
}) {
  const canonical = `${SITE}${canonicalPath}`;
  const graph = [orgSchema(), personSchema(), ...extraSchema];
  const jsonLd = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2);

  return `<!DOCTYPE html>
<html lang="en-IN">
<head>
  <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-WN6VDWPT"></script>
  <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-T7J64VZF"></script>
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-9V3RD6G987"></script>
  <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-9V3RD6G987');</script>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <meta name="author" content="Sharvil More, DeveloperBee" />
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
  <meta name="geo.region" content="IN-MH" />
  <meta name="geo.placename" content="Mumbai" />
  <meta name="theme-color" content="#0b1221" />
  <link rel="canonical" href="${canonical}" />
  <link rel="alternate" hreflang="en-IN" href="${canonical}" />
  <link rel="alternate" hreflang="x-default" href="${canonical}" />
  ${mdPath ? `<link rel="alternate" type="text/markdown" href="${mdPath}" />` : ''}
  <link rel="icon" type="image/webp" href="${prefix}static/Design.webp" />
  <link rel="apple-touch-icon" href="${prefix}static/Design.webp" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:image" content="${ogImage}" />
  <meta property="og:site_name" content="DeveloperBee" />
  <meta property="og:locale" content="en_IN" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <meta name="twitter:image" content="${ogImage}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="${prefix}static/core-2027.css?v=2027a" />
  ${extraHead}
  <script type="application/ld+json">
${jsonLd}
  </script>
</head>
<body>
  <a class="db-skip" href="#main-content">Skip to main content</a>
  ${renderHeader(activeKey, prefix)}
  <main id="main-content">
${body}
  </main>
  ${renderFooter()}
  ${useGsap ? `<script defer src="${prefix}static/vendor/gsap.min.js"></script>` : ''}
  <script defer src="${prefix}static/motion-2027.js?v=2027a"></script>
</body>
</html>
`;
}

export function renderClosingCta({ kicker = 'Start simply', headline, sub, primaryLabel = 'Book free 30-min review →', primaryHref = CAL_30, secondaryLabel = 'WhatsApp 2 lines', secondaryHref = WA_REVIEW }) {
  return `<section class="db-section db-section--alt">
  <div class="db-container">
    <div class="db-banner db-banner--dark" data-db-reveal>
      <div>
        <span class="db-rule-label" style="color:#7cd4d0;">${kicker}</span>
        <h3 style="font-size:clamp(1.45rem,2.6vw,2rem);letter-spacing:-0.025em;margin:0 0 8px;">${headline}</h3>
        <p style="max-width:56ch;font-size:0.96rem;line-height:1.58;">${sub}</p>
      </div>
      <div class="db-cta-row">
        <a class="db-btn db-btn--amber db-btn--lg" href="${primaryHref}"${primaryHref.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${primaryLabel}</a>
        <a class="db-btn db-btn--ghost-dark db-btn--lg" href="${secondaryHref}"${secondaryHref.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${secondaryLabel}</a>
      </div>
    </div>
  </div>
</section>`;
}
