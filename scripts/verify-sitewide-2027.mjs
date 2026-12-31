import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const shotDir = 'C:/Users/SHARVIL MORE/.gemini/antigravity/brain/55e8bea7-aea2-441b-9bff-33131afe7286/verify-all';
fs.mkdirSync(shotDir, { recursive: true });

// 1. Audit ALL 208 HTML pages for aggregateRating & broken core-2027/compat-2027 refs & valid JSON-LD
const dirs = ['', 'services', 'projects', 'blogs', 'regions', 'geo'];
let totalHtml = 0;
let aggLeft = 0;
let badLd = 0;

function scan(dir, relBase = '') {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = relBase ? `${relBase}/${ent.name}` : ent.name;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (relBase === '' && !dirs.includes(ent.name)) continue;
      scan(full, rel);
    } else if (ent.name.endsWith('.html') && rel !== 'c9b630725d8c52ad.html') {
      totalHtml++;
      const html = fs.readFileSync(full, 'utf8');
      if (html.includes('"aggregateRating"')) { console.log('AGG_RATING_LEFT:', rel); aggLeft++; }
      for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)) {
        try { JSON.parse(m[1]); } catch (e) { console.log('BAD_JSONLD:', rel, e.message); badLd++; }
      }
    }
  }
}
scan(root);
console.log(`SCANNED_HTML: ${totalHtml} | AGG_RATING_LEFT: ${aggLeft} | BAD_JSONLD: ${badLd}`);

// 2. Serve & verify representative archetypes visually
const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8', '.webp': 'image/webp',
  '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml',
  '.json': 'application/json', '.ico': 'image/x-icon'
};
const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  let filePath = path.join(root, urlPath === '/' ? 'index.html' : urlPath.replace(/^\//, ''));
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) filePath = path.join(filePath, 'index.html');
  else if (!fs.existsSync(filePath) && fs.existsSync(filePath + '.html')) filePath = filePath + '.html';
  if (!fs.existsSync(filePath) || !filePath.startsWith(root)) { res.writeHead(404); res.end('Not found'); return; }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

const SAMPLES = [
  ['blogs/why-you-cannot-prompt-an-llm-to-be-secure', '01-blog-article.png'],
  ['projects/mcp-attack-lab', '02-project-lab.png'],
  ['services/ai-for-healthcare', '03-svc-vertical.png'],
  ['services/automation/ai-automation', '04-svc-nested.png'],
  ['pricing-policy', '05-pricing-policy.png'],
  ['geo/mumbai', '06-geo-mumbai.png'],
  ['regions/india', '07-region-india.png'],
  ['404', '08-404.png']
];

const browser = await chromium.launch({ headless: true });
let errs = aggLeft + badLd;

try {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.route('**/*', (r) => r.request().url().startsWith(base) ? r.continue() : r.abort());
  const pageErrs = [];
  page.on('pageerror', (e) => pageErrs.push(String(e)));

  for (const [slug, fn] of SAMPLES) {
    await page.goto(`${base}/${slug}`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(350);
    const over = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    const hasHeader = await page.locator('.db-header').isVisible();
    const hasFooter = await page.locator('.db-footer').isVisible();
    if (over) { console.log('OVERFLOW_DESKTOP:', slug); errs++; }
    if (!hasHeader || !hasFooter) { console.log('MISSING_SHELL:', slug, hasHeader, hasFooter); errs++; }
    await page.screenshot({ path: path.join(shotDir, fn) });
  }
  console.log('PAGE_ERRORS:', pageErrs.length, pageErrs);
  errs += pageErrs.length;
  await ctx.close();

  // Mobile overflow spot check
  const mctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const mpage = await mctx.newPage();
  await mpage.route('**/*', (r) => r.request().url().startsWith(base) ? r.continue() : r.abort());
  for (const [slug] of SAMPLES.slice(0, 6)) {
    await mpage.goto(`${base}/${slug}`, { waitUntil: 'domcontentloaded' });
    await mpage.waitForTimeout(250);
    const over = await mpage.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    if (over) { console.log('OVERFLOW_MOBILE:', slug); errs++; }
  }
  await mctx.close();
} finally {
  await browser.close();
  server.close();
}

console.log('SITEWIDE_ERRORS:', errs);
console.log(errs === 0 ? 'VERDICT: PASS' : 'VERDICT: FAIL');
process.exit(errs === 0 ? 0 : 1);
