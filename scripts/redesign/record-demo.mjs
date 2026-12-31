// Records desktop (1366x768) and mobile (390x844) walkthrough videos of the redesigned index page.
// Saves to docs/verification/recording-desktop-1366x768.webm and recording-mobile-390x844.webm
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { startServer } from './serve.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const outDir = path.join(ROOT, 'docs', 'verification');
fs.mkdirSync(outDir, { recursive: true });

const server = await startServer(8778);
const browser = await chromium.launch();

async function recordWalkthrough(name, viewport, isMobile) {
  const tmpDir = path.join(outDir, `_vid_${name}`);
  fs.mkdirSync(tmpDir, { recursive: true });
  const ctx = await browser.newContext({
    viewport,
    isMobile,
    hasTouch: isMobile,
    recordVideo: { dir: tmpDir, size: viewport },
  });
  const page = await ctx.newPage();
  await page.route(/^https?:\/\/(?!localhost)/, (route) => route.abort('internetdisconnected'));
  await page.goto('http://localhost:8778/', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForTimeout(1600);

  // Hover a hex cell on desktop to show 3D bee interaction
  if (!isMobile) {
    const hex = page.locator('.rd-hex').first();
    if (await hex.count()) {
      await hex.hover();
      await page.waitForTimeout(700);
    }
  }

  // Smooth scroll through key sections
  for (const id of ['#attack-demo', '#sample-report', '#services', '#founder', '#tsShowcaseDeck', '#reels-studio', '#roi-calculator', '#faq', '#contact-form']) {
    const el = page.locator(id).first();
    if (await el.count()) {
      await el.scrollIntoViewIfNeeded();
      await page.waitForTimeout(550);
    }
  }

  // Scroll back to top and open Bee assistant briefly
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
  const dockBtn = page.locator('#beeDockBtn');
  if (await dockBtn.count()) {
    await dockBtn.click();
    await page.waitForTimeout(700);
    const chip = page.locator('.bee-chip', { hasText: 'Security check' }).first();
    if (await chip.count()) {
      await chip.click();
      await page.waitForTimeout(800);
    }
  }

  const videoPath = await page.video().path();
  await ctx.close();
  const dest = path.join(outDir, `recording-${name}.webm`);
  fs.copyFileSync(videoPath, dest);
  fs.rmSync(tmpDir, { recursive: true, force: true });
  const stat = fs.statSync(dest);
  console.log(`Saved ${dest} (${Math.round(stat.size / 1024)} KB)`);
}

try {
  await recordWalkthrough('desktop-1366x768', { width: 1366, height: 768 }, false);
  await recordWalkthrough('mobile-390x844', { width: 390, height: 844 }, true);
} finally {
  await browser.close();
  server.close();
}
