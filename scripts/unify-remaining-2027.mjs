/* ==========================================================================
   Site-Wide Unifier: Brings ALL remaining HTML pages (services/*, projects/*,
   blogs/*, regions/*, geo/*, legal & 404) onto core-2027.css + compat-2027.css
   + motion-2027.js + unified header, mega-menu, closing CTA & footer.
   Preserves 100% of every page's unique <main> content, SEO meta & JSON-LD.
   ========================================================================== */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderHeader, renderFooter, renderClosingCta, CAL_30, CAL_NDA } from './build-2027-layout.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

const SKIP_REBUILT = new Set([
  'index.html', 'one-workflow-check.html', 'ai-safety-sprint.html', 'contact.html',
  'portfolio.html', 'pricing.html', 'about.html', 'sharvil.html', 'blog.html', 'link-in-bio.html',
  'services/index.html', 'services/cybersecurity-ai-audit.html', 'services/agentic-ai-automation.html',
  'services/ai-operating-systems.html', 'services/data-analytics-bi.html', 'services/iot-edge-ai.html',
  'services/blockchain-solutions.html', 'services/web-apps-geo.html',
  'c9b630725d8c52ad.html'
]);

function walkHtml(dir, relPrefix = '') {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = relPrefix ? `${relPrefix}/${ent.name}` : ent.name;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      out.push(...walkHtml(full, rel));
    } else if (ent.name.endsWith('.html')) {
      out.push(rel.replace(/\\/g, '/'));
    }
  }
  return out;
}

const targets = [
  ...fs.readdirSync(root).filter((f) => f.endsWith('.html')),
  ...walkHtml(path.join(root, 'services'), 'services'),
  ...walkHtml(path.join(root, 'projects'), 'projects'),
  ...walkHtml(path.join(root, 'blogs'), 'blogs'),
  ...walkHtml(path.join(root, 'regions'), 'regions'),
  ...walkHtml(path.join(root, 'geo'), 'geo')
].filter((rel) => !SKIP_REBUILT.has(rel));

function metaFor(rel) {
  const depth = rel.split('/').length - 1;
  const prefix = '../'.repeat(depth);
  if (rel.startsWith('blogs/')) {
    return {
      prefix,
      activeKey: 'blog',
      cta: renderClosingCta({ kicker: 'Seeing this in your stack?', headline: 'Check one workflow before you build.', sub: 'Free 30-minute diagnostic call directly with Sharvil More. Honest answer either way.' })
    };
  }
  if (rel.startsWith('projects/')) {
    const isSec = /attack|fraud|guard|workspace|cyber|forensic|security/i.test(rel);
    return {
      prefix,
      activeKey: 'portfolio',
      cta: renderClosingCta({
        kicker: isSec ? 'Test your own AI safely' : 'Want a similar architecture?',
        headline: isSec ? 'Leak-test your AI & MCP tools in 14 days.' : 'Start with one workflow, not a full build.',
        sub: isSec ? 'Fixed INR 55,000 / USD 650 sprint with mutual NDA, trace logs, and merge-ready patch PRs.' : 'Bring one messy workflow on a free 30-minute call. Honest fix-or-leave verdict.',
        primaryLabel: isSec ? 'Book NDA call →' : 'Book free 30-min review →',
        primaryHref: isSec ? CAL_NDA : CAL_30
      })
    };
  }
  if (rel.startsWith('services/')) {
    return {
      prefix,
      activeKey: 'services',
      cta: renderClosingCta({ kicker: 'Start simply', headline: 'Check one workflow before scoping a build.', sub: 'Free 30-minute review directly with Sharvil More. Written scope and 40/30/30 milestones if it earns a build.' })
    };
  }
  if (rel.startsWith('regions/') || rel.startsWith('geo/')) {
    return {
      prefix,
      activeKey: 'services',
      cta: renderClosingCta({ kicker: 'Remote & Mumbai direct', headline: 'Bring one risky AI flow or broken process.', sub: 'Free 30-minute review directly with Sharvil More. Serving India, US, UK, Singapore, and UAE.' })
    };
  }
  return {
    prefix,
    activeKey: 'home',
    cta: renderClosingCta({ kicker: 'Direct with Sharvil More', headline: 'Have a question before getting started?', sub: 'Book a free 30-minute review or send two lines on WhatsApp.' })
  };
}

function stripAggregateRating(html) {
  return html.replace(/,?\s*"aggregateRating"\s*:\s*\{[^{}]*\}/g, '');
}

let updated = 0;
let skipped = 0;
for (const rel of targets) {
  const full = path.join(root, rel);
  let html = fs.readFileSync(full, 'utf8');
  if (!/<header[\s>]/i.test(html) || !/<footer[\s>]/i.test(html)) {
    console.log('SKIP (no header/footer):', rel);
    skipped++;
    continue;
  }

  const { prefix, activeKey, cta } = metaFor(rel);

  // Clean out legacy theme CSS/JS that fight the unified 2027 shell
  html = html.replace(/<link[^>]*href="[^"]*(?:site-theme-2027|beebot|bee-assistant|aos(?:\.min)?)[^"]*\.css[^"]*"[^>]*>\s*/gi, '');
  html = html.replace(/<script[^>]*src="[^"]*(?:site-theme-2027|header|beebot|bee-assistant|aos(?:\.min)?)[^"]*\.js[^"]*"[^>]*><\/script>\s*/gi, '');
  html = html.replace(/<link[^>]*href="https:\/\/fonts\.googleapis\.com\/css2\?family=(?:Montserrat|Playfair)[^"]*"[^>]*>\s*/gi, '');
  // Remove previous injected 2027 block if re-running script idempotently
  html = html.replace(/<!-- DB2027_START -->[\s\S]*?<!-- DB2027_END -->\s*/g, '');
  html = html.replace(/<!-- DB2027_CTA_START -->[\s\S]*?<!-- DB2027_CTA_END -->\s*/g, '');
  html = html.replace(/<div class="db-mobile-drawer"[\s\S]*?<\/div>\s*/i, '');
  html = stripAggregateRating(html);

  // Inject fonts + core-2027.css + compat-2027.css right before </head>
  const headInject = `<!-- DB2027_START -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="${prefix}static/core-2027.css?v=2027a" />
  <link rel="stylesheet" href="${prefix}static/compat-2027.css?v=2027a" />
  <!-- DB2027_END -->\n`;
  html = html.replace(/<\/head>/i, headInject + '</head>');

  // Replace first <header>...</header> with unified header + mobile drawer
  const headerHtml = renderHeader(activeKey, prefix);
  html = html.replace(/<header\b[\s\S]*?<\/header>/i, () => headerHtml);

  // Replace last <footer>...</footer> with contextual CTA banner + unified footer
  const lastFooterIdx = html.toLowerCase().lastIndexOf('<footer');
  if (lastFooterIdx !== -1) {
    const closeIdx = html.toLowerCase().indexOf('</footer>', lastFooterIdx);
    if (closeIdx !== -1) {
      const replacement = (rel === '404.html' ? '' : `<!-- DB2027_CTA_START -->\n${cta}\n<!-- DB2027_CTA_END -->\n`) + renderFooter();
      html = html.slice(0, lastFooterIdx) + replacement + html.slice(closeIdx + '</footer>'.length);
    }
  }

  // Inject motion-2027.js right before </body> (idempotent)
  html = html.replace(/<script[^>]*motion-2027\.js[^>]*><\/script>\s*/gi, '');
  html = html.replace(/<\/body>/i, `  <script defer src="${prefix}static/motion-2027.js?v=2027a"></script>\n</body>`);

  fs.writeFileSync(full, html, 'utf8');
  updated++;
}

console.log(`UNIFIED: ${updated} pages | SKIPPED: ${skipped}`);
