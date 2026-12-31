import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const shotDir = 'C:/Users/SHARVIL MORE/.gemini/antigravity/brain/55e8bea7-aea2-441b-9bff-33131afe7286/verify';
fs.mkdirSync(shotDir, { recursive: true });

const PAGES = [
  'index.html', 'one-workflow-check.html', 'ai-safety-sprint.html', 'contact.html',
  'services/index.html', 'services/cybersecurity-ai-audit.html', 'services/agentic-ai-automation.html',
  'services/ai-operating-systems.html', 'services/data-analytics-bi.html', 'services/iot-edge-ai.html',
  'services/blockchain-solutions.html', 'services/web-apps-geo.html',
  'portfolio.html', 'pricing.html', 'about.html', 'sharvil.html', 'blog.html', 'link-in-bio.html'
];

// 1. Static audit
let staticErrors = 0;
for (const p of PAGES) {
  const html = fs.readFileSync(path.join(root, p), 'utf8');
  const dir = path.dirname(path.join(root, p));
  const jm = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (!jm) { console.log('NO_JSONLD', p); staticErrors++; }
  else {
    try { JSON.parse(jm[1]); } catch (e) { console.log('BAD_JSONLD', p, e.message); staticErrors++; }
    if (jm[1].includes('aggregateRating')) { console.log('FORBIDDEN_AGG_RATING', p); staticErrors++; }
  }
  const h1Count = (html.match(/<h1\b/gi) || []).length;
  if (h1Count !== 1) { console.log('H1_COUNT', p, h1Count); staticErrors++; }
  if (/12\+\s*Systems|138\s*ms|70%\s*Lower|140\s*ms|SOC\s*2\s*&|aggregateRating/i.test(html)) {
    console.log('UNTRUTHFUL_CLAIM', p); staticErrors++;
  }
  for (const m of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    const ref = m[1].split('?')[0].split('#')[0];
    if (!ref || /^(https?:|mailto:|tel:|data:)/.test(ref)) continue;
    let target;
    if (ref.startsWith('/')) {
      const clean = ref === '/' ? 'index.html' : ref.replace(/^\//, '');
      target = path.join(root, clean);
      if (fs.existsSync(target) && fs.statSync(target).isDirectory()) target = path.join(target, 'index.html');
      else if (!fs.existsSync(target) && fs.existsSync(target + '.html')) target = target + '.html';
    } else {
      target = path.resolve(dir, ref);
    }
    if (!fs.existsSync(target)) {
      console.log('MISSING_REF', p, '->', ref);
      staticErrors++;
    }
  }
}
console.log('STATIC_ERRORS:', staticErrors);

// 2. Local server mimicking clean Worker URLs
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
  '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  let filePath = path.join(root, urlPath === '/' ? 'index.html' : urlPath.replace(/^\//, ''));
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) filePath = path.join(filePath, 'index.html');
  else if (!fs.existsSync(filePath) && fs.existsSync(filePath + '.html')) filePath = filePath + '.html';
  if (!fs.existsSync(filePath) || !filePath.startsWith(root)) {
    res.writeHead(404); res.end('Not found'); return;
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const port = server.address().port;
const base = `http://127.0.0.1:${port}`;

let runtimeErrors = 0;
const browser = await chromium.launch({ headless: true });

try {
  // Desktop context (abort external network requests cleanly so tests are fast & offline-safe)
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.route('**/*', (route) => {
    const u = route.request().url();
    if (u.startsWith(base)) return route.continue();
    return route.abort();
  });

  const consoleErrs = [];
  const pageErrs = [];
  const failedLocal = [];
  page.on('console', (m) => { if (m.type() === 'error') consoleErrs.push(m.text()); });
  page.on('pageerror', (e) => pageErrs.push(String(e)));
  page.on('response', (r) => {
    if (r.url().startsWith(base) && r.status() >= 400) failedLocal.push(`${r.status()} ${r.url()}`);
  });

  // Check every single page for overflow & clean load
  for (const p of PAGES) {
    const url = p === 'index.html' ? `${base}/` : `${base}/${p.replace(/\.html$/, '')}`;
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(180);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    const imgsBroken = await page.evaluate(() =>
      Array.from(document.querySelectorAll('img')).filter((img) => img.complete && img.naturalWidth === 0).map((i) => i.src)
    );
    if (overflow) { console.log('DESKTOP_OVERFLOW', p); runtimeErrors++; }
    if (imgsBroken.length) { console.log('BROKEN_IMG', p, imgsBroken); runtimeErrors++; }
  }

  // Capture desktop screenshots of key pages & scroll positions
  await page.goto(`${base}/`, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(650);
  await page.screenshot({ path: path.join(shotDir, '01-home-hero.png') });

  // Test interactive Attack Lab Simulator
  await page.locator('[data-sim-preset="poison"]').click();
  await page.locator('[data-sim-mode="unguarded"]').click();
  const simTrace = await page.locator('#dbSimTrace').innerText();
  if (!simTrace.includes('ENV_API_KEY')) { console.log('SIM_FAIL'); runtimeErrors++; }
  await page.locator('[data-sim-mode="guarded"]').click();
  await page.evaluate(() => document.querySelector('#attack-demo').scrollIntoView());
  await page.waitForTimeout(550);
  await page.screenshot({ path: path.join(shotDir, '02-home-attack-lab.png') });

  await page.evaluate(() => document.querySelector('#services').scrollIntoView());
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(shotDir, '03-home-services.png') });

  // Test Proof Deck tabs
  await page.evaluate(() => document.querySelector('#proof').scrollIntoView());
  await page.waitForTimeout(500);
  await page.locator('[data-tab-target="reviews"]').click();
  await page.waitForTimeout(200);
  const revVis = await page.locator('[data-tab-panel="reviews"]').isVisible();
  if (!revVis) { console.log('PROOF_TAB_FAIL'); runtimeErrors++; }

  // Scroll footer
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(550);
  await page.screenshot({ path: path.join(shotDir, '04-home-footer.png') });

  // Subpage shots
  for (const [slug, fn] of [
    ['one-workflow-check', '05-one-workflow-check.png'],
    ['ai-safety-sprint', '06-ai-safety-sprint.png'],
    ['services/agentic-ai-automation', '07-svc-agents.png'],
    ['contact', '08-contact.png'],
    ['blog', '09-blog.png']
  ]) {
    await page.goto(`${base}/${slug}`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(shotDir, fn) });
  }

  // Test contact form prepares WhatsApp & Email draft with zero console error
  await page.goto(`${base}/contact`, { waitUntil: 'domcontentloaded' });
  await page.fill('#f-name', 'Test Buyer');
  await page.fill('#f-email', 'buyer@example.com');
  await page.fill('#f-brief', 'We want to check our WhatsApp lead routing workflow.');
  await page.click('#dbContactForm button[type="submit"]');
  await page.waitForTimeout(150);
  const formStatus = await page.locator('#dbFormStatus').innerText();
  if (!formStatus.includes('WhatsApp')) { console.log('FORM_FAIL', formStatus); runtimeErrors++; }

  // Test pricing currency toggle
  await page.goto(`${base}/pricing`, { waitUntil: 'domcontentloaded' });
  await page.click('[data-db-currency="USD"]');
  const usdCheck = await page.locator('[data-inr="₹55,000+"]').innerText();
  if (usdCheck !== '$650+') { console.log('CURRENCY_FAIL', usdCheck); runtimeErrors++; }

  // Test blog filter
  await page.goto(`${base}/blog`, { waitUntil: 'domcontentloaded' });
  await page.click('[data-filter="security"]');
  const visibleCards = await page.locator('[data-filter-cat]:visible').count();
  if (visibleCards < 3) { console.log('BLOG_FILTER_FAIL', visibleCards); runtimeErrors++; }

  // Filter out expected offline aborted external font/GTM console errors
  const realConsoleErrs = consoleErrs.filter((t) => !/ERR_FAILED|Failed to load resource/.test(t));
  console.log('REAL_CONSOLE_ERRORS:', realConsoleErrs.length, realConsoleErrs);
  console.log('PAGE_ERRORS:', pageErrs.length, pageErrs);
  console.log('FAILED_LOCAL:', failedLocal.length, failedLocal);
  runtimeErrors += realConsoleErrs.length + pageErrs.length + failedLocal.length;

  await ctx.close();

  // Mobile context (390x844)
  const mctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const mpage = await mctx.newPage();
  await mpage.route('**/*', (route) => route.request().url().startsWith(base) ? route.continue() : route.abort());
  for (const p of ['index.html', 'one-workflow-check.html', 'ai-safety-sprint.html', 'contact.html', 'pricing.html', 'services/index.html', 'services/cybersecurity-ai-audit.html', 'blog.html']) {
    const url = p === 'index.html' ? `${base}/` : `${base}/${p.replace(/\.html$/, '')}`;
    await mpage.goto(url, { waitUntil: 'domcontentloaded' });
    await mpage.waitForTimeout(250);
    const over = await mpage.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    if (over) { console.log('MOBILE_OVERFLOW', p); runtimeErrors++; }
  }
  await mpage.goto(`${base}/`, { waitUntil: 'domcontentloaded' });
  await mpage.waitForTimeout(500);
  await mpage.screenshot({ path: path.join(shotDir, '10-mobile-home.png') });
  await mpage.click('#dbBurger');
  await mpage.waitForTimeout(150);
  const drawerOpen = await mpage.locator('#dbMobileDrawer.is-open').isVisible();
  if (!drawerOpen) { console.log('MOBILE_DRAWER_FAIL'); runtimeErrors++; }
  await mctx.close();

  // Reduced motion context
  const rctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const rpage = await rctx.newPage();
  await rpage.route('**/*', (route) => route.request().url().startsWith(base) ? route.continue() : route.abort());
  await rpage.goto(`${base}/`, { waitUntil: 'domcontentloaded' });
  await rpage.waitForTimeout(250);
  const hiddenCount = await rpage.evaluate(() =>
    Array.from(document.querySelectorAll('[data-db-reveal]')).filter((el) => getComputedStyle(el).opacity === '0').length
  );
  if (hiddenCount > 0) { console.log('REDUCED_MOTION_HIDDEN', hiddenCount); runtimeErrors++; }
  console.log('REDUCED_MOTION_HIDDEN_COUNT:', hiddenCount);
  await rctx.close();

} finally {
  await browser.close();
  server.close();
}

console.log('TOTAL_ERRORS:', staticErrors + runtimeErrors);
console.log(staticErrors + runtimeErrors === 0 ? 'VERDICT: PASS' : 'VERDICT: FAIL');
process.exit(staticErrors + runtimeErrors === 0 ? 0 : 1);
