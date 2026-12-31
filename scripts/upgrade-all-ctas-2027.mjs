/* ==========================================================================
   Site-Wide Non-Destructive CTA & Visual Polish (scripts/upgrade-all-ctas-2027.mjs)
   - Preserves 100% of every page's core layout, CSS, header & footer
   - Replaces generic "Book Audit" / "Contact Us" / "Learn More" body CTAs
   - Adds a contextual WhatsApp-first + secondary conversion band before </main>
     across all pages that lack one (skips index, contact, link-in-bio, 404)
   - Adds 3D glass studio visual strips to the 4 industry vertical service pages
   - Idempotent: safe to re-run
   ========================================================================== */

import fs from 'node:fs';
import path from 'node:path';

const root = 'c:/work/2027bee';
const WA = 'https://wa.me/917021975373';
const CAL30 = 'https://cal.com/developerbee/30min';
const CALNDA = 'https://cal.com/developerbee/secret';

const SKIP_CTA_BAND = new Set([
  'index.html',
  'contact.html',
  'link-in-bio.html',
  '404.html',
  'c9b630725d8c52ad.html'
]);

const dirs = ['', 'services', 'projects', 'blogs', 'regions', 'geo'];

function walk(d, relBase = '') {
  const out = [];
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const rel = relBase ? `${relBase}/${e.name}` : e.name;
    const full = path.join(d, e.name);
    if (e.isDirectory()) {
      if (relBase === '' && !dirs.includes(e.name)) continue;
      out.push(...walk(full, rel));
    } else if (e.name.endsWith('.html') && rel !== 'c9b630725d8c52ad.html') {
      out.push(rel);
    }
  }
  return out;
}

function getTitleLabel(html, rel) {
  const raw = (html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || rel;
  return raw.replace(/\s*\|\s*DeveloperBee.*$/i, '').replace(/&amp;/g, '&').replace(/&#x27;/g, "'").trim().slice(0, 60);
}

function buildCtaBand(rel, html) {
  const label = getTitleLabel(html, rel);
  let kicker = 'DIRECT WITH SHARVIL MORE';
  let heading = 'Check one workflow before you spend a rupee.';
  let desc = 'Send two lines on WhatsApp or book a free 30-minute call. Honest verdict: fix it with AI, use a simpler rule, or leave it alone.';
  let waMsg = `Hi Sharvil, I was reading "${label}" — I'd like a free 30-minute check for our setup.`;
  let secLabel = 'Book 30-min call →';
  let secHref = CAL30;

  if (rel.startsWith('blogs/')) {
    const isSec = /secur|prompt|zero-trust|agbom|offensive|dpdp|cyber|leak|shadow|injection|rag|vibe|crypto|pqc/i.test(rel);
    kicker = isSec ? 'SEEING THIS RISK IN YOUR AI?' : 'FACING THIS BOTTLENECK?';
    heading = isSec ? 'Test your AI before a real user or attacker does.' : 'Skip the guesswork. Show us the one messy workflow.';
    desc = isSec
      ? 'WhatsApp Sharvil 2 lines about your chatbot, RAG, or MCP tool—or book a confidential NDA call for the fixed 14-Day AI Safety Sprint (₹55,000 / $650).'
      : 'WhatsApp Sharvil 2 lines about the process slowing your team down. No spec doc needed—we tell you plainly whether AI or a simpler rule fixes it.';
    waMsg = isSec
      ? `Hi Sharvil, I read "${label}" and want to check our AI/chatbot for data leaks.`
      : `Hi Sharvil, I read "${label}" and want help fixing one messy workflow.`;
    secLabel = isSec ? '14-Day Safety Sprint →' : 'Free One Workflow Check →';
    secHref = isSec ? '/ai-safety-sprint' : '/one-workflow-check';
  } else if (rel.startsWith('projects/')) {
    const isSec = /attack|fraud|guard|workspace|cyber|forensic|security|audit/i.test(rel);
    kicker = isSec ? 'SECURITY LAB → YOUR STACK' : 'REFERENCE BUILD → YOUR WORKFLOW';
    heading = isSec ? 'Want your own AI leak-tested the same way?' : 'Want something like this—scoped only to what you need?';
    desc = isSec
      ? 'Fixed INR 55,000 / USD 650 14-Day AI Safety Sprint: prompt-injection probes, MCP RBAC diffs, DPDP PII masking, and merge-ready patch PRs.'
      : 'Start with a free 30-minute walkthrough mapped to your own tools. Written scope, 40/30/30 milestones, and 100% client GitHub & IP ownership.';
    waMsg = `Hi Sharvil, I checked "${label}" on your site and want to ask about a similar setup.`;
    secLabel = isSec ? 'Book NDA call →' : 'See fixed pricing →';
    secHref = isSec ? CALNDA : '/pricing';
  } else if (rel.startsWith('services/')) {
    const isSec = /cyber|security/i.test(rel);
    kicker = isSec ? 'OWASP LLM 2025 · NDA FIRST' : 'HONEST DIAGNOSIS FIRST';
    heading = isSec ? 'Prove your real attack paths in 14 days.' : 'Not sure if you need AI, plain rules, or nothing at all?';
    desc = isSec
      ? 'Start on WhatsApp or book a confidential NDA briefing. Fixed INR 55,000 / USD 650 starting scope with merge-ready fixes.'
      : 'Bring one real workflow on a free 30-minute check. If a simple rule solves it better than custom AI, we tell you straight out.';
    waMsg = `Hi Sharvil, I'm looking at "${label}" and want an honest check on our use case.`;
    secLabel = isSec ? 'Book NDA call →' : 'One Workflow Check (Free) →';
    secHref = isSec ? CALNDA : '/one-workflow-check';
  } else if (rel.startsWith('geo/') || rel.startsWith('regions/')) {
    kicker = 'FOUNDER-LED · NO AGENCY HANDOFF';
    heading = 'Direct engineering help—not a sales call.';
    desc = 'Message Sharvil More directly on WhatsApp or book 30 minutes. Serving India, US, UK, Singapore, and UAE on fixed INR/USD milestones.';
    waMsg = `Hi Sharvil, I found "${label}" and want to discuss a quick AI security or workflow check.`;
    secLabel = 'Book 30-min call →';
    secHref = CAL30;
  } else if (rel === 'ai-safety-sprint.html') {
    kicker = 'CONFIDENTIAL & FIXED SCOPE';
    heading = 'Start with a signed NDA, not an open repo.';
    desc = 'WhatsApp Sharvil directly with 2 lines about your chatbot or MCP stack, or pick a private NDA call slot.';
    waMsg = "Hi Sharvil, I'm interested in the 14-Day AI Safety Sprint (₹55,000 / $650).";
    secLabel = 'Book NDA call →';
    secHref = CALNDA;
  } else if (rel === 'pricing.html' || rel === 'pricing-policy.html') {
    kicker = 'EXACT QUOTE IN WRITING';
    heading = 'Need a fixed INR or USD figure for your stack?';
    desc = 'Send 2 lines on WhatsApp or show one workflow live. No hourly padding, 40/30/30 milestones, 100% client IP.';
    waMsg = 'Hi Sharvil, I checked pricing and want a fixed quote for one workflow / AI check.';
    secLabel = 'One Workflow Check (Free) →';
    secHref = '/one-workflow-check';
  }

  const waHref = `${WA}?text=${encodeURIComponent(waMsg)}`;
  return `\n<!-- POLISH_CTA_START -->
<section class="polish-cta-band" aria-label="Next step">
  <div class="polish-cta-card">
    <div class="polish-cta-copy">
      <span class="polish-cta-kicker">${kicker}</span>
      <h2>${heading}</h2>
      <p>${desc}</p>
    </div>
    <div class="polish-cta-actions">
      <a class="polish-cta-btn polish-cta-btn--wa" href="${waHref}" target="_blank" rel="noopener">WhatsApp Sharvil →</a>
      <a class="polish-cta-btn polish-cta-btn--ghost" href="${secHref}"${secHref.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${secLabel}</a>
    </div>
    <p class="polish-cta-trust">
      <span>No spec doc needed</span>
      <span>Sharvil replies personally</span>
      <span>Mutual NDA on request</span>
      <span>100% client IP ownership</span>
    </p>
  </div>
</section>
<!-- POLISH_CTA_END -->\n`;
}

// 4 industry vertical pages: add cohesive 3D glass visual strip (zero layout break)
const VERTICAL_STRIPS = {
  'services/ai-for-construction.html': {
    img: '../static/editorial/workflow-clarity.webp',
    alt: 'Minimalist glass routing cube cleanly separating site data from clutter',
    kicker: 'DIAGNOSTIC PRINCIPLE · SITE TO LEDGER',
    title: 'Fix the field-to-office handoff first.',
    desc: 'Site photos, BOQ sheets, vendor invoices, and WhatsApp updates stall between tools. Map the single bottleneck before adding an AI dashboard.',
    note: 'Honest disqualifier: we do not recommend replacing working Tally/ERP processes overnight.'
  },
  'services/ai-for-healthcare.html': {
    img: '../static/editorial/guardrail-prism.webp',
    alt: 'Teal crystal glass guardrail deflecting an amber beam',
    kicker: 'DIAGNOSTIC PRINCIPLE · PRIVACY FIRST',
    title: 'Patient data stays guarded outside the model.',
    desc: 'Appointment bots and intake triage must mask personal identifiers, enforce strict access scopes, and route clinical questions straight to staff.',
    note: 'Honest disqualifier: AI handles intake and scheduling—never autonomous clinical diagnosis.'
  },
  'services/ai-for-real-estate.html': {
    img: '../static/editorial/mcp-boundary.webp',
    alt: 'Three porcelain systems bridged by teal glass routing slabs and amber key',
    kicker: 'DIAGNOSTIC PRINCIPLE · ZERO MISSED LEADS',
    title: 'Instant replies locked to approved pricing.',
    desc: 'Late-night WhatsApp property inquiries route straight into your CRM with approved floor-plan answers and site-visit booking—zero invented discounts.',
    note: 'Honest disqualifier: discounts and payment commitments always pause for human approval.'
  },
  'services/ai-for-retail.html': {
    img: '../static/editorial/data-bi.webp',
    alt: 'Four matte ivory blocks focusing through a teal glass lens into one clean amber beam',
    kicker: 'DIAGNOSTIC PRINCIPLE · ONE TRUSTED VIEW',
    title: 'Unify orders, stock, and repeat follow-ups.',
    desc: 'Connect POS/storefront orders, inventory sheets, and WhatsApp repeat reminders into one clean pipeline instead of weekly manual CSV merges.',
    note: 'Honest disqualifier: if a simple sheet rule solves reorder alerts, skip custom ML.'
  }
};

const files = walk(root);
let updated = 0;
let ctaTextFixed = 0;
let stripsAdded = 0;

for (const rel of files) {
  const full = path.join(root, rel);
  let html = fs.readFileSync(full, 'utf8');
  const orig = html;

  // 1. Clean generic CTA labels inside <main> ONLY (never touch header/footer structure)
  const mainMatch = html.match(/<main\b[\s\S]*?<\/main>/i);
  if (mainMatch) {
    let main = mainMatch[0];
    // Strip old polish band before re-applying idempotently
    main = main.replace(/\n?<!-- POLISH_CTA_START -->[\s\S]*?<!-- POLISH_CTA_END -->\n?/g, '');

    const beforeMain = main;
    main = main
      .replace(/(<a\b[^>]*>)(\s*)Contact Us(\s*<\/a>)/gi, '$1$2Free 30-Min Check →$3')
      .replace(/(<a\b[^>]*>)(\s*)Learn More(\s*<\/a>)/gi, '$1$2Inspect Scope →$3')
      .replace(/(<a\b[^>]*>)(\s*)Book Audit(\s*<\/a>)/gi, '$1$2Free 30-Min Check$3')
      .replace(/(<button\b[^>]*type="submit"[^>]*>)(\s*)Submit(\s*<\/button>)/gi, '$1$2Send 2-line brief →$3');
    if (main !== beforeMain) ctaTextFixed++;

    // 2. Add 3D glass strip on the 4 industry vertical service pages
    const vs = VERTICAL_STRIPS[rel];
    if (vs && !main.includes('polish-glass-strip')) {
      const strip = `\n<div class="polish-glass-strip" data-polish-reveal="1">
  <figure class="polish-glass-card" style="margin:0;">
    <div class="polish-glass-media">
      <img src="${vs.img}" alt="${vs.alt}" width="640" height="360" loading="lazy" />
    </div>
    <figcaption class="polish-glass-copy">
      <span class="polish-glass-kicker">${vs.kicker}</span>
      <h2>${vs.title}</h2>
      <p>${vs.desc}</p>
      <p class="polish-glass-note">${vs.note}</p>
    </figcaption>
  </figure>
</div>\n`;
      const endSec = main.indexOf('</section>');
      if (endSec !== -1) {
        main = main.slice(0, endSec + '</section>'.length) + strip + main.slice(endSec + '</section>'.length);
        stripsAdded++;
      }
    }

    // 3. Insert contextual WhatsApp + secondary CTA band right before </main>
    if (!SKIP_CTA_BAND.has(rel)) {
      const band = buildCtaBand(rel, html);
      main = main.replace(/<\/main>/i, band + '</main>');
    }

    html = html.replace(mainMatch[0], () => main);
  }

  if (html !== orig) {
    fs.writeFileSync(full, html, 'utf8');
    updated++;
  }
}

console.log(`SCANNED=${files.length} UPDATED=${updated} GENERIC_CTA_FIXED=${ctaTextFixed} VERTICAL_STRIPS_ADDED=${stripsAdded}`);
