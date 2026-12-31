// Screenshot + QA probe for the index page at the 5 required viewports.
// Starts its own local server (sandbox: server must live in the same command).
// Usage: node scripts/redesign/shoot.mjs --label before [--sizes 360x800,1366x768] [--full] [--reduced]
// Output: docs/shots/<label>/<WxH>/NN-<section>.png and docs/shots/<label>/report.json
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { startServer } from './serve.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const args = process.argv.slice(2);
const arg = (k, d) => { const i = args.indexOf(`--${k}`); return i >= 0 ? (args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : true) : d; };
const label = arg('label', 'adhoc');
const sizes = String(arg('sizes', '360x800,390x844,768x1024,1366x768,1920x1080')).split(',');
const full = !!arg('full', false);
const reduced = !!arg('reduced', false);
const port = Number(arg('port', 8765));
const urlPath = arg('path', '/');
const outDir = path.join(ROOT, 'docs', 'shots', label);
fs.mkdirSync(outDir, { recursive: true });

const server = await startServer(port);
const browser = await chromium.launch();
const report = { label, when: new Date().toISOString(), sizes: {} };

try {
  for (const s of sizes) {
    const [w, h] = s.split('x').map(Number);
    const ctx = await browser.newContext({
      viewport: { width: w, height: h },
      deviceScaleFactor: 1,
      isMobile: w < 800,
      hasTouch: w < 800,
      reducedMotion: reduced ? 'reduce' : 'no-preference',
    });
    const page = await ctx.newPage();
    const r = { consoleErrors: [], pageErrors: [], failedRequests: [], sections: [] };
    page.on('console', (m) => { if (m.type() === 'error') r.consoleErrors.push(m.text().slice(0, 300)); });
    page.on('pageerror', (e) => r.pageErrors.push(String(e).slice(0, 300)));
    page.on('requestfailed', (q) => {
      const u = q.url();
      r.failedRequests.push(`${u.slice(0, 160)} :: ${q.failure()?.errorText}`);
    });
    // External analytics/CDN are unreachable in the offline sandbox: abort them fast, record separately.
    await page.route(/^https?:\/\/(?!localhost)/, (route) => route.abort('internetdisconnected'));

    const sizeDir = path.join(outDir, s);
    fs.mkdirSync(sizeDir, { recursive: true });
    const t0 = Date.now();
    await page.goto(`http://localhost:${port}${urlPath}`, { waitUntil: 'domcontentloaded', timeout: 30000 });
    r.domContentLoadedMs = Date.now() - t0;
    await page.waitForTimeout(1500);
    await page.screenshot({ path: path.join(sizeDir, '00-first-screen.png') });

    // Scroll through to trigger lazy content and reveals.
    const total = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < total; y += Math.round(h * 0.8)) {
      await page.evaluate((yy) => window.scrollTo(0, yy), y);
      await page.waitForTimeout(120);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(400);

    r.metrics = await page.evaluate(() => {
      const vw = document.documentElement.clientWidth;
      const overflowX = document.documentElement.scrollWidth > vw + 1;
      const wide = [];
      const small = [];
      const taps = [];
      for (const el of document.querySelectorAll('body *')) {
        const cs = getComputedStyle(el);
        if (cs.display === 'none' || cs.visibility === 'hidden') continue;
        const b = el.getBoundingClientRect();
        if (b.width === 0 || b.height === 0) continue;
        if (b.right > vw + 1 && cs.position !== 'fixed' && wide.length < 15) {
          // ignore elements clipped by an overflow:hidden ancestor
          let p = el.parentElement, clipped = false;
          while (p && p !== document.body) { const pc = getComputedStyle(p); if (/(hidden|clip|auto|scroll)/.test(pc.overflowX)) { clipped = true; break; } p = p.parentElement; }
          if (!clipped) wide.push(`${el.tagName.toLowerCase()}.${String(el.className).slice(0, 40)} right=${Math.round(b.right)}`);
        }
        const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 2);
        if (hasText && parseFloat(cs.fontSize) < 14 && small.length < 25) small.push(`${el.tagName.toLowerCase()}.${String(el.className).slice(0, 30)} ${cs.fontSize} "${el.textContent.trim().slice(0, 30)}"`);
        if ((el.matches('a[href],button,[role=button],input,select,textarea,summary')) && (b.width < 44 || b.height < 44) && taps.length < 40 && cs.position !== 'absolute') taps.push(`${el.tagName.toLowerCase()} ${Math.round(b.width)}x${Math.round(b.height)} "${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 28)}"`);
      }
      return { viewportWidth: vw, scrollWidth: document.documentElement.scrollWidth, overflowX, wideElements: wide, smallText: small, smallTapTargets: taps, pageHeight: document.documentElement.scrollHeight };
    });

    const blocks = await page.$$('header#mainHeader, main > section, main > div > section, footer');
    let i = 1;
    for (const el of blocks) {
      const id = await el.evaluate((e) => e.id || e.getAttribute('aria-labelledby') || e.getAttribute('aria-label') || e.className.split(' ')[0] || e.tagName.toLowerCase());
      const safe = String(id).toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40);
      const name = `${String(i).padStart(2, '0')}-${safe}.png`;
      try {
        await el.scrollIntoViewIfNeeded();
        await page.waitForTimeout(350);
        const box = await el.boundingBox();
        if (box && box.height > 0) {
          if (box.height > 3000) {
            await page.screenshot({ path: path.join(sizeDir, name), clip: { x: 0, y: box.y + (await page.evaluate(() => window.scrollY)), width: w, height: 3000 }, fullPage: true });
          } else {
            await el.screenshot({ path: path.join(sizeDir, name) });
          }
          r.sections.push({ file: `${s}/${name}`, id, height: Math.round(box.height) });
        }
      } catch (e) {
        r.sections.push({ file: null, id, error: String(e).slice(0, 160) });
      }
      i += 1;
    }
    if (full) await page.screenshot({ path: path.join(sizeDir, 'full.png'), fullPage: true });
    report.sizes[s] = r;
    await ctx.close();
    console.log(`${s}: ${r.sections.length} sections, overflowX=${r.metrics.overflowX}, consoleErrors=${r.consoleErrors.length}, pageErrors=${r.pageErrors.length}, smallText=${r.metrics.smallText.length}, smallTaps=${r.metrics.smallTapTargets.length}`);
  }
} finally {
  fs.writeFileSync(path.join(outDir, 'report.json'), JSON.stringify(report, null, 2));
  await browser.close();
  server.close();
}
