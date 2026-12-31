/* ==========================================================================
   Surgical In-Place Strategy Polish (Zero Layout Damage, Zero Redesign)
   - Sharpens generic H1/H2/subheadlines into diagnostic anti-hype ideology
   - Fixes truthful claims (50+ systems -> 5 live client builds + labs)
   - Adds 1 framed 3D glass studio visual strip under each core service hero
   - Preserves 100% of existing layouts, 3D bee, header, footer & scripts
   ========================================================================== */

import fs from 'node:fs';
import path from 'node:path';

const root = 'c:/work/2027bee';

function editFile(rel, fn) {
  const full = path.join(root, rel);
  const before = fs.readFileSync(full, 'utf8');
  const after = fn(before);
  if (after === before) {
    console.log('UNCHANGED:', rel);
    return;
  }
  fs.writeFileSync(full, after, 'utf8');
  console.log('UPDATED:  ', rel);
}

// 1. index.html — sharpen 6 generic H2s ONLY (H1, hero, 3D bee, layout 100% untouched!)
editFile('index.html', (h) => {
  const swaps = [
    ['AI security and secure AI builds', 'Security first. Build only what earns its cost.'],
    ['What happens in your free review', 'Bring one problem. Leave with an honest verdict.'],
    ['Five steps from audit to launch', 'From honest diagnosis to code inside your repo.'],
    ['Published pricing and milestone planner', 'Fixed scope, fixed price, before day one.'],
    ['Six questions clients ask before signing', 'Answers before you commit a rupee or dollar.'],
    ['Book your free AI security review', 'Start with one risky flow, not a retainer.']
  ];
  for (const [oldTxt, newTxt] of swaps) {
    h = h.replace(new RegExp(`(<h2[^>]*>\\s*)${oldTxt.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(\\s*</h2>)`), `$1${newTxt}$2`);
  }
  return h;
});

// 2. about.html — diagnostic H1 + truthful claim (fix "50+ systems delivered")
editFile('about.html', (h) => h
  .replace('Engineering Secure AI, Cyber &amp; Edge Systems', 'Built like an engineering practice, not a pitch agency.')
  .replace('50+ systems delivered', '5 live client builds + open AI security labs')
);

// 3. contact.html — diagnostic H1
editFile('contact.html', (h) => h
  .replace('Contact DeveloperBee: Start Your AI, Security &amp; Web Build', 'Start with the problem that needs to change.')
);

// 4. pricing.html — diagnostic H1
editFile('pricing.html', (h) => h
  .replace('Engineering &amp; Launchpad Pricing', 'Fixed scope, fixed price, in writing before day one.')
);

// 5. portfolio.html — diagnostic H1 + truthful subhead (fix "12 delivered software builds")
editFile('portfolio.html', (h) => h
  .replace('Agent Harness, MCP &amp; Software Case Studies', 'See the work in the context it had to survive.')
  .replace('Secure MCP harnesses for Indian SMB finance and 12 delivered software builds.', '5 live client deployments separated cleanly from open AI security labs and reference demos.')
);

// 6. services/index.html — align mismatched H1
editFile('services/index.html', (h) => h
  .replace('AI Operating Systems for Business', 'Fix the workflow, risk, or system costing you control.')
  .replace(/We do not build generic websites\.\s*An AI Operating System is custom business software[^<]*/i,
    'Every project starts with plain diagnosis—plain rules where deterministic works, scoped AI where context matters, and security built outside the model.')
);

// 7. All 7 core services/*.html — sharper diagnostic H1 + 1 clean 3D glass studio visual strip right after hero </section>
const svcConfig = [
  {
    file: 'services/cybersecurity-ai-audit.html',
    oldH1: /<h1[^>]*>AI &amp; Agentic<br\/>\s*Cybersecurity<\/h1>/,
    newH1: '<h1>Prove the real attack paths before someone leaks data.</h1>',
    img: '../static/editorial/guardrail-prism.webp',
    alt: 'Teal crystal guardrail deflecting a warm amber prompt-injection ray',
    kicker: 'DIAGNOSTIC PRINCIPLE · TRUST BOUNDARY',
    title: 'System prompts are not security walls.',
    desc: 'Controls sit outside the model: untrusted PDFs and chats pass through input delimiters, SHA-256 tool-manifest pinning, least-privilege RBAC, and pre-LLM PII redaction before touching CRM or ERP data.',
    note: 'Honest disqualifier: we do not issue rubber-stamp certification PDFs without merge-ready technical fixes.'
  },
  {
    file: 'services/agentic-ai-automation.html',
    oldH1: /<h1[^>]*>[\s\S]*?<\/h1>/,
    newH1: '<h1>Agents help only when the next action depends on context.</h1>',
    img: '../static/editorial/mcp-boundary.webp',
    alt: 'Three matte porcelain systems bridged by teal glass slabs and an amber approval key',
    kicker: 'DIAGNOSTIC PRINCIPLE · RULE VS AGENT',
    title: 'Many steps is not the test.',
    desc: 'Deterministic tasks stay fast, predictable ordinary automation. Scoped MCP agents handle only the steps requiring approved context—pausing at a human approval key before any write action.',
    note: 'Honest disqualifier: if a 20-line webhook solves your bottleneck, we tell you not to buy an agent.'
  },
  {
    file: 'services/ai-operating-systems.html',
    oldH1: /<h1[^>]*>[\s\S]*?<\/h1>/,
    newH1: '<h1>Fix the handoffs crossing three systems and a person.</h1>',
    img: '../static/editorial/workflow-clarity.webp',
    alt: 'Clear optical glass cube routing smoothly away from clustered noise',
    kicker: 'DIAGNOSTIC PRINCIPLE · HANDOFFS, NOT TASKS',
    title: 'Most back-office work is not slow. It is waiting.',
    desc: 'When one record gets re-keyed from inbox to ops sheet to ledger, the delay and errors live in the handoff. We automate the handoff cleanly while keeping people in charge of exceptions.',
    note: 'Honest disqualifier: no big-bang ERP rewrites that freeze your live team.'
  },
  {
    file: 'services/data-analytics-bi.html',
    oldH1: /<h1[^>]*>[\s\S]*?<\/h1>/,
    newH1: '<h1>Stop rebuilding the same report in Excel every week.</h1>',
    img: '../static/editorial/data-bi.webp',
    alt: 'Four matte ivory data blocks focusing through a teal glass lens into one clean amber beam',
    kicker: 'DIAGNOSTIC PRINCIPLE · ONE TRUSTED VIEW',
    title: 'Clean lineage before fancy charts.',
    desc: 'We merge CRM, SQL, and accounting exports into documented pipelines with sanity checks, feeding one calm dashboard your whole team trusts on Monday morning.',
    note: 'Honest disqualifier: no vanity dashboards stacked with 30 unreadable charts.'
  },
  {
    file: 'services/iot-edge-ai.html',
    oldH1: /<h1[^>]*>[\s\S]*?<\/h1>/,
    newH1: '<h1>Run local edge intelligence where uptime matters.</h1>',
    img: '../static/editorial/edge-iot.webp',
    alt: 'Matte navy edge hardware gateway sheltered by a translucent teal glass arch',
    kicker: 'DIAGNOSTIC PRINCIPLE · LOCAL-FIRST OT',
    title: 'Plant logic should survive dropped internet.',
    desc: 'On-gateway anomaly models run locally with encrypted MQTT Sparkplug B telemetry and strict device identity—built for clean handover inside your infrastructure.',
    note: 'Honest disqualifier: start with one pilot line before scaling across plants.'
  },
  {
    file: 'services/blockchain-solutions.html',
    oldH1: /<h1[^>]*>[\s\S]*?<\/h1>/,
    newH1: '<h1>Tamper-evident proof without putting client data on-chain.</h1>',
    img: '../static/editorial/blockchain-provenance.webp',
    alt: 'Interlocking porcelain blocks sealed by teal glass hash plates and an amber verification cube',
    kicker: 'DIAGNOSTIC PRINCIPLE · ZERO PII ON-CHAIN',
    title: 'Hash proofs on-chain, private records off-chain.',
    desc: 'When multiple parties need verifiable provenance, we anchor cryptographic proofs and multi-sig governance rules while keeping sensitive personal and financial records encrypted off-chain.',
    note: 'Honest disqualifier: if a standard Postgres audit log solves your problem, skip blockchain.'
  },
  {
    file: 'services/web-apps-geo.html',
    oldH1: /<h1[^>]*>[\s\S]*?<\/h1>/,
    newH1: '<h1>Fast websites and apps built for buyers, not bloat.</h1>',
    img: '../static/editorial/workflow-clarity.webp',
    alt: 'Minimalist glass routing block on warm porcelain',
    kicker: 'DIAGNOSTIC PRINCIPLE · CLARITY & SPEED',
    title: 'Say what you fix in 5 seconds.',
    desc: 'Lean responsive architecture, structured Schema.org & GEO readiness for Google and AI answers, direct WhatsApp/booking routing, and 100% source-code ownership.',
    note: 'Honest disqualifier: no animation-heavy template bloat that stalls mobile visitors.'
  }
];

for (const s of svcConfig) {
  editFile(s.file, (h) => {
    let out = h.replace(s.oldH1, s.newH1);
    if (!out.includes('polish-glass-strip')) {
      const strip = `\n<div class="polish-glass-strip" data-polish-reveal="1">
  <figure class="polish-glass-card" style="margin:0;">
    <div class="polish-glass-media">
      <img src="${s.img}" alt="${s.alt}" width="640" height="360" loading="lazy" />
    </div>
    <figcaption class="polish-glass-copy">
      <span class="polish-glass-kicker">${s.kicker}</span>
      <h2>${s.title}</h2>
      <p>${s.desc}</p>
      <p class="polish-glass-note">${s.note}</p>
    </figcaption>
  </figure>
</div>\n`;
      // Insert right after the first </section> (immediately below the existing service hero)
      const idx = out.indexOf('</section>');
      if (idx !== -1) {
        out = out.slice(0, idx + '</section>'.length) + strip + out.slice(idx + '</section>'.length);
      }
    }
    return out;
  });
}
