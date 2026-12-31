// Builds static/bee3d/bee.glb and renders poster, avatars, and og-bee.png via headless Chromium.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { startServer } from '../serve.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const OUT_DIR = path.join(ROOT, 'static', 'bee3d');
fs.mkdirSync(OUT_DIR, { recursive: true });

function writeDataUrl(filePath, dataUrl) {
  const base64 = dataUrl.split(',')[1];
  const buf = Buffer.from(base64, 'base64');
  fs.writeFileSync(filePath, buf);
  return buf.length;
}

const PORT = 8772;
const server = await startServer(PORT);
const browser = await chromium.launch({
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
});

try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(String(e)));

  await page.goto(`http://localhost:${PORT}/scripts/redesign/bee-build/build.html`, {
    waitUntil: 'domcontentloaded',
  });
  await page.waitForFunction(() => window.__BEE_BUILD_READY__ === true, null, { timeout: 15000 });

  // 1. Export GLB
  const glb = await page.evaluate(() => window.__BEE_BUILD__.exportGLB());
  const glbPath = path.join(OUT_DIR, 'bee.glb');
  fs.writeFileSync(glbPath, Buffer.from(glb.base64, 'base64'));

  // 2. Render Hero Poster (900x900 transparent webp)
  const posterUrl = await page.evaluate(() => window.__BEE_BUILD__.renderHeroPoster());
  const posterBytes = writeDataUrl(path.join(OUT_DIR, 'bee-hero-poster.webp'), posterUrl);

  // 3. Render Avatars (64, 128, 256 transparent webp)
  const av64 = writeDataUrl(
    path.join(OUT_DIR, 'bee-avatar-64.webp'),
    await page.evaluate(() => window.__BEE_BUILD__.renderAvatar(64))
  );
  const av128 = writeDataUrl(
    path.join(OUT_DIR, 'bee-avatar-128.webp'),
    await page.evaluate(() => window.__BEE_BUILD__.renderAvatar(128))
  );
  const av256 = writeDataUrl(
    path.join(OUT_DIR, 'bee-avatar-256.webp'),
    await page.evaluate(() => window.__BEE_BUILD__.renderAvatar(256))
  );

  // 4. Render OG image (1200x630 PNG)
  const ogUrl = await page.evaluate(() => window.__BEE_BUILD__.renderOG());
  const ogBytes = writeDataUrl(path.join(OUT_DIR, 'og-bee.png'), ogUrl);

  console.log(JSON.stringify({
    errors,
    outputs: {
      'static/bee3d/bee.glb': glb.byteLength,
      'static/bee3d/bee-hero-poster.webp': posterBytes,
      'static/bee3d/bee-avatar-64.webp': av64,
      'static/bee3d/bee-avatar-128.webp': av128,
      'static/bee3d/bee-avatar-256.webp': av256,
      'static/bee3d/og-bee.png': ogBytes,
    },
  }, null, 2));

  if (errors.length > 0) {
    process.exitCode = 1;
  }
} finally {
  await browser.close();
  server.close();
}
