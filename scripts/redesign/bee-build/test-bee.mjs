// Playwright verification for static/bee3d/bee-hero.js on port 8772.
// Saves screenshots to docs/shots/bee3d/ at 360x800 and 1366x768,
// checks poster-first loading, WebGL canvas mount, DBBee API, hex hover, flyTo/dock,
// reduced-motion fallback, and zero console/page errors.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { startServer } from '../serve.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const SHOTS_DIR = path.join(ROOT, 'docs', 'shots', 'bee3d');
fs.mkdirSync(SHOTS_DIR, { recursive: true });

const PORT = 8772;
const server = await startServer(PORT);
const browser = await chromium.launch({
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
});

const report = {
  when: new Date().toISOString(),
  port: PORT,
  targetPath: null,
  runs: {},
};

try {
  // Check whether index.html already has #beeStage; if not, test on stage.html
  const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const useIndex = /id=["']beeStage["']/.test(indexHtml);
  const targetPath = useIndex ? '/' : '/scripts/redesign/bee-build/stage.html';
  report.targetPath = targetPath;

  // 1. Check all 5 required viewports (full WebGL + overlap check against .rd-hex-cells)
  for (const [label, width, height] of [
    ['1366x768', 1366, 768],
    ['360x800', 360, 800],
    ['390x844', 390, 844],
    ['768x1024', 768, 1024],
    ['1920x1080', 1920, 1080],
  ]) {
    const ctx = await browser.newContext({
      viewport: { width, height },
      deviceScaleFactor: 1,
      reducedMotion: 'no-preference',
    });
    const page = await ctx.newPage();
    const consoleErrors = [];
    const pageErrors = [];
    page.on('console', (m) => {
      if (m.type() === 'error' && !m.text().includes('ERR_INTERNET_DISCONNECTED')) {
        consoleErrors.push(m.text());
      }
    });
    page.on('pageerror', (e) => pageErrors.push(String(e)));
    await page.route(/^https?:\/\/(?!localhost)/, (r) => r.abort('internetdisconnected'));

    await page.goto(`http://localhost:${PORT}${targetPath}`, { waitUntil: 'domcontentloaded' });

    // Confirm poster is present immediately before WebGL mounts
    const posterBefore = await page.evaluate(() => {
      const img = document.querySelector('#beeStage .rd-bee-fallback, [data-bee-stage] .rd-bee-fallback');
      return !!(img && img.getAttribute('src')?.includes('bee-hero-poster.webp'));
    });

    // Wait for lazy 3D mount
    const readyVal = await page.evaluate(() => window.DBBee ? window.DBBee.ready : false);
    await page.waitForTimeout(450);

    const canvasInfo = await page.evaluate(() => {
      const c = document.querySelector('#beeStage canvas.rd-bee-canvas, canvas.rd-bee-canvas');
      const nav = document.querySelector('#beeStage .rd-hex-cells, .rd-hex-cells');
      if (!c) return null;
      const r = c.getBoundingClientRect();
      const nr = nav ? nav.getBoundingClientRect() : null;
      return {
        width: Math.round(r.width),
        height: Math.round(r.height),
        opacity: getComputedStyle(c).opacity,
        canvasBottom: Math.round(r.bottom),
        hexNavTop: nr ? Math.round(nr.top) : null,
        gapPx: nr ? Math.round(nr.top - r.bottom) : null,
        overlapsHex: nr ? r.bottom > nr.top + 1 : false,
      };
    });

    if (label === '1366x768' || label === '360x800' || label === '768x1024') {
      const shotIdle = path.join(SHOTS_DIR, `${label}-webgl-idle.png`);
      await page.screenshot({ path: shotIdle });
      if (label === '360x800') {
        const stageEl = page.locator('#beeStage');
        await stageEl.scrollIntoViewIfNeeded();
        await page.waitForTimeout(250);
        await stageEl.screenshot({ path: path.join(SHOTS_DIR, '360x800-bee-stage.png') });
      }
    }

    // Hover a hex cell + test state API
    const hex = page.locator('.rd-hex-cells .rd-hex').first();
    let hoverState = null;
    if (await hex.count()) {
      await hex.hover();
      await page.waitForTimeout(350);
      hoverState = await page.evaluate(() => window.DBBee?.getState?.());
    }

    // Test flyTo + dock on desktop
    let flyOk = false;
    let dockOk = false;
    if (label === '1366x768') {
      await page.evaluate(() => window.DBBee.setState('thinking'));
      await page.waitForTimeout(250);
      const shotHover = path.join(SHOTS_DIR, `${label}-hover-state.png`);
      await page.screenshot({ path: shotHover });

      // Test bee:fly event / flyTo external section
      const hasTarget = await page.evaluate(() => !!document.querySelector('#attack-lab, main section:nth-of-type(2)'));
      if (hasTarget) {
        flyOk = await page.evaluate(async () => {
          const el = document.querySelector('#attack-lab') || document.querySelector('main section:nth-of-type(2)');
          el.scrollIntoView({ behavior: 'instant' });
          return await window.DBBee.flyTo(el);
        });
        await page.waitForTimeout(200);
        await page.screenshot({ path: path.join(SHOTS_DIR, `${label}-flyto-landed.png`) });

        await page.evaluate(() => window.scrollTo(0, 0));
        dockOk = await page.evaluate(() => window.DBBee.dock());
        await page.waitForTimeout(200);
      }
    }

    report.runs[label] = {
      posterBefore,
      ready: readyVal,
      canvasInfo,
      hoverState,
      flyOk,
      dockOk,
      consoleErrors,
      pageErrors,
    };
    await ctx.close();
  }

  // 2. Reduced-motion check (must skip WebGL and keep poster visible)
  const rmCtx = await browser.newContext({
    viewport: { width: 1366, height: 768 },
    reducedMotion: 'reduce',
  });
  const rmPage = await rmCtx.newPage();
  const rmErrors = [];
  rmPage.on('console', (m) => {
    if (m.type() === 'error' && !m.text().includes('ERR_INTERNET_DISCONNECTED')) {
      rmErrors.push(m.text());
    }
  });
  rmPage.on('pageerror', (e) => rmErrors.push(String(e)));
  await rmPage.route(/^https?:\/\/(?!localhost)/, (r) => r.abort('internetdisconnected'));
  await rmPage.goto(`http://localhost:${PORT}${targetPath}`, { waitUntil: 'domcontentloaded' });
  const rmReady = await rmPage.evaluate(() => window.DBBee ? window.DBBee.ready : null);
  await rmPage.waitForTimeout(300);
  const rmCanvasCount = await rmPage.locator('canvas.rd-bee-canvas').count();
  await rmPage.screenshot({ path: path.join(SHOTS_DIR, '1366x768-reduced-motion-poster.png') });
  report.runs['reduced-motion'] = { ready: rmReady, canvasCount: rmCanvasCount, errors: rmErrors };
  await rmCtx.close();

  fs.writeFileSync(path.join(SHOTS_DIR, 'report.json'), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));

  const anyErr = Object.values(report.runs).some((r) =>
    (r.consoleErrors && r.consoleErrors.length) ||
    (r.pageErrors && r.pageErrors.length) ||
    (r.errors && r.errors.length)
  );
  if (anyErr) process.exitCode = 1;
} finally {
  await browser.close();
  server.close();
}
