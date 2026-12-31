// Idempotent rollout of the unified DeveloperBee 2027 theme (3d deessign header/footer,
// NeexkartX warm-porcelain design system, pure-black focal accents, Hold-to-Book Bee,
// WebMCP, and Domain Reference Model cards) across all 200 remaining HTML pages.
// Skips index.html (already upgraded) and verification token files.

import fs from 'node:fs';
import path from 'node:path';

const ROOT = 'c:\\work\\2027bee';
const SKIP_DIRS = new Set([
  'node_modules', '.git', '.wrangler', '.agents', '.github', '.hallmark',
  'reels-studio', 'temp_doc', 'out', 'docs', 'prd', 'scripts', 'assets', 'static'
]);
const SKIP_FILES = new Set(['index.html', 'c9b630725d8c52ad.html']);

function makeHeader(prefix) {
  return `<header class="island-header nx-header" id="mainHeader">
        <a href="/" class="nx-brand" aria-label="DeveloperBee Home">
            <img alt="DeveloperBee Logo" loading="eager" fetchpriority="high" src="${prefix}static/Design.webp" width="38" height="38" />
            <span class="nx-brand-text">
                <strong>DeveloperBee</strong>
                <small>ENGINEERING</small>
            </span>
        </a>
        <button type="button" aria-label="Menu" class="hamburger" id="navToggle" tabindex="0"><span></span><span></span><span></span></button>
        <nav aria-label="Primary navigation">
            <ul class="island-nav" id="headerNav">
                <li><a href="/">Home</a></li>
                <li tabindex="0">
                    <a href="/services/">Services</a>
                    <div class="services-dropdown">
                        <a href="/services/ai-operating-systems">AI Operating Systems</a>
                        <a href="/services/agentic-ai-automation">Agentic AI &amp; Automation</a>
                        <a href="/services/data-analytics-bi">Data Analytics &amp; BI</a>
                        <a href="/services/cybersecurity-ai-audit">Cybersecurity &amp; AI Audit</a>
                        <a href="/services/iot-edge-ai">IoT &amp; Edge AI</a>
                        <a href="/services/blockchain-solutions">Blockchain Solutions</a>
                        <a href="/services/web-apps-geo">Web, Apps &amp; GEO</a>
                    </div>
                </li>
                <li><a href="/portfolio">Portfolio</a></li>
                <li><a href="/pricing">Pricing</a></li>
                <li><a href="/about">About</a></li>
                <li><a class="nav-link" href="/blog">Blog</a></li>
                <li class="mobile-nav-cta"><a href="/#contact-form">Book Audit</a></li>
            </ul>
        </nav>
        <div class="island-action">
            <a class="nav-contact-btn" href="/#contact-form">Book Audit</a>
        </div>
    </header>`;
}

const FOOTER_HTML = `<footer class="main-footer ts-footer">
        <div class="footer-content">
            <div class="footer-top">
                <div class="footer-brand">
                    <h3 class="ts-hero-heading">Build Secure AI</h3>
                    <p class="footer-brand-tagline">Secure AI Agents, Agentic Cybersecurity, Edge IoT &amp; Blockchain Engineering Studio.</p>
                    <div class="ts-cmd-box">
                        <span>hello@developerbee.online</span>
                        <button type="button" class="ts-cmd-copy" aria-label="Copy email address" title="Copy email" onclick="navigator.clipboard?.writeText('hello@developerbee.online');this.textContent='✓';setTimeout(()=>this.textContent='⧉',1400);">⧉</button>
                    </div>
                </div>
                <div class="footer-links">
                    <h4>Systems &amp; Services</h4>
                    <ul>
                        <li><a href="/services/ai-operating-systems">AI Operating Systems</a></li>
                        <li><a href="/services/agentic-ai-automation">Autonomous AI Agents &amp; MCP</a></li>
                        <li><a href="/services/cybersecurity-ai-audit">AI &amp; Agentic Cybersecurity</a></li>
                        <li><a href="/services/iot-edge-ai">Edge AI + IoT Systems</a></li>
                        <li><a href="/services/blockchain-solutions">Blockchain Provenance</a></li>
                        <li><a href="/services/data-analytics-bi">Data Analytics &amp; BI</a></li>
                        <li><a href="/services/web-apps-geo">Web, Apps &amp; GEO</a></li>
                    </ul>
                </div>
                <div class="footer-links">
                    <h4>Company &amp; Legal</h4>
                    <ul>
                        <li><a href="/">Home</a></li>
                        <li><a href="/portfolio">Portfolio</a></li>
                        <li><a href="/about">About Us</a></li>
                        <li><a href="/pricing">Pricing</a></li>
                        <li><a href="/blog">Blog</a></li>
                        <li><a href="/pricing-policy">Milestone &amp; Refund Policy</a></li>
                        <li><a href="/privacy-policy">Privacy Policy</a></li>
                        <li><a href="/terms">Terms of Service</a></li>
                        <li><a href="/developerbee-profile.pdf" target="_blank" rel="noopener">Company Profile</a></li>
                    </ul>
                </div>
                <div class="footer-links">
                    <h4>Locations</h4>
                    <ul>
                        <li><a href="/geo/mumbai">Mumbai (HQ)</a></li>
                        <li><a href="/geo/andheri">Andheri East</a></li>
                        <li><a href="/geo/bandra">Bandra West</a></li>
                        <li><a href="/projects/mcp-attack-lab">MCP Attack Lab</a></li>
                        <li><a href="/projects/private-agent-workspace">Private Agent Workspace</a></li>
                    </ul>
                </div>
                <div class="footer-contact">
                    <h4>Direct Contact</h4>
                    <p><a class="contact-email" href="mailto:hello@developerbee.online">hello@developerbee.online</a></p>
                    <p><a href="tel:+917021975373">+91 7021975373</a></p>
                    <p>Dynasty Business Park, Andheri East, Mumbai 400059</p>
                    <p><a href="https://cal.com/developerbee/30min" target="_blank" rel="noopener">Confidential NDA Briefing →</a></p>
                </div>
            </div>
            <div class="footer-bottom">
                <p class="footer-copyright">© 2026 DeveloperBee · Fixed Milestones · 100% Client IP Ownership.</p>
                <div class="footer-social social-links">
                    <a aria-label="LinkedIn" href="https://www.linkedin.com/company/developerbee" rel="noopener noreferrer" target="_blank"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V23h-4V8zm7.5 0h3.8v2.05h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V23h-4v-7.7c0-1.84-.03-4.2-2.56-4.2-2.56 0-2.95 2-2.95 4.07V23h-4V8z"/></svg> LinkedIn</a>
                    <a aria-label="GitHub" href="https://github.com/developerbee" rel="noopener noreferrer" target="_blank"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14 0 1.54-.01 2.79-.01 3.17 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg> GitHub</a>
                    <a aria-label="Twitter" href="https://twitter.com/developerbeex" rel="noopener noreferrer" target="_blank"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg> X / Twitter</a>
                    <a aria-label="Instagram" href="https://www.instagram.com/developerbee/" rel="noopener noreferrer" target="_blank"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg> Instagram</a>
                    <a aria-label="Facebook" href="https://www.facebook.com/developerbee" rel="noopener noreferrer" target="_blank"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22.675 0h-21.35C.597 0 0 .597 0 1.325v21.351C0 23.403.597 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.597 1.323-1.324V1.325C24 .597 23.403 0 22.675 0z"/></svg> Facebook</a>
                </div>
            </div>
        </div>
        <div class="ts-footer-wordmark" aria-hidden="true">DeveloperBee</div>
    </footer>`;

function replaceTopLevelHeader(html, newHeader) {
  // Replace only the site navigation header (before <main or first match not inside <article)
  const mainIdx = html.search(/<main\b/i);
  const searchRegion = mainIdx > 0 ? html.slice(0, mainIdx) : html.slice(0, 25000);
  const m = searchRegion.match(/<header\b[^>]*>[\s\S]*?<\/header>/i);
  if (!m) return { html, replaced: false };
  const idx = searchRegion.indexOf(m[0]);
  return {
    html: html.slice(0, idx) + newHeader + html.slice(idx + m[0].length),
    replaced: true
  };
}

function replacePageFooter(html, newFooter) {
  // Replace the LAST top-level <footer ...>...</footer> (after </main> if present)
  const afterMain = html.toLowerCase().lastIndexOf('</main>');
  const startFrom = afterMain > -1 ? afterMain : Math.max(0, html.length - 12000);
  const tail = html.slice(startFrom);
  const m = tail.match(/<footer\b[^>]*>[\s\S]*?<\/footer>/i);
  if (!m) return { html, replaced: false };
  const relIdx = tail.indexOf(m[0]);
  const absIdx = startFrom + relIdx;
  return {
    html: html.slice(0, absIdx) + newFooter + html.slice(absIdx + m[0].length),
    replaced: true
  };
}

function walk(dir, depth, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.isDirectory()) {
      if (depth === 0 && SKIP_DIRS.has(ent.name)) continue;
      walk(path.join(dir, ent.name), depth + 1, out);
    } else if (ent.name.endsWith('.html')) {
      const full = path.join(dir, ent.name);
      const rel = path.relative(ROOT, full).replace(/\\/g, '/');
      if (SKIP_FILES.has(rel)) continue;
      out.push({ full, rel, depth: rel.split('/').length - 1 });
    }
  }
  return out;
}

const files = walk(ROOT, 0);
let updated = 0, headersReplaced = 0, footersReplaced = 0, skippedNoBody = 0;

for (const { full, rel, depth } of files) {
  let html = fs.readFileSync(full, 'utf8');
  if (!/<\/head>/i.test(html) || !/<\/body>/i.test(html)) {
    skippedNoBody++;
    continue;
  }
  const prefix = depth === 0 ? '' : '../'.repeat(depth);
  let changed = false;

  // 1. Replace site header with exact 3d deessign header
  if (!html.includes('island-header nx-header')) {
    const res = replaceTopLevelHeader(html, makeHeader(prefix));
    if (res.replaced) { html = res.html; headersReplaced++; changed = true; }
  }

  // 2. Replace page footer with exact 3d deessign footer
  if (!html.includes('main-footer ts-footer')) {
    const res = replacePageFooter(html, FOOTER_HTML);
    if (res.replaced) { html = res.html; footersReplaced++; changed = true; }
  }

  // 3. Inject unified site-theme-2027.css right before </head>
  if (!html.includes('site-theme-2027.css')) {
    const cssTag = `\n<link rel="stylesheet" href="${prefix}static/site-theme-2027.css" />\n`;
    html = html.replace(/<\/head>/i, `${cssTag}</head>`);
    changed = true;
  }

  // 4. Remove duplicate legacy beebot.js so only waving 3D Bee renders
  if (/beebot\.js/i.test(html)) {
    html = html.replace(/<script\b[^>]*beebot\.js[^>]*>\s*<\/script>\s*/gi, '');
    changed = true;
  }

  // 5. Ensure bee-assistant.js, webmcp.js, and site-theme-2027.js load before </body>
  const scriptsToAdd = [];
  if (!html.includes('bee-assistant.js')) {
    scriptsToAdd.push(`<script defer src="${prefix}static/bee-assistant.js"></script>`);
  }
  if (!html.includes('webmcp.js')) {
    scriptsToAdd.push(`<script defer src="${prefix}static/webmcp.js"></script>`);
  }
  if (!html.includes('site-theme-2027.js')) {
    scriptsToAdd.push(`<script defer src="${prefix}static/site-theme-2027.js"></script>`);
  }
  if (scriptsToAdd.length) {
    html = html.replace(/<\/body>/i, `\n${scriptsToAdd.join('\n')}\n</body>`);
    changed = true;
  }

  if (changed) {
    fs.writeFileSync(full, html, 'utf8');
    updated++;
  }
}

console.log(JSON.stringify({ totalFound: files.length, updated, headersReplaced, footersReplaced, skippedNoBody }));
