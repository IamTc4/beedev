/* ==========================================================================
   Runner: Generates all 18 unified DeveloperBee 2027 pages cleanly
   Usage: node scripts/build-2027.mjs
   ========================================================================== */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderPage } from './build-2027-layout.mjs';
import { buildIndex, buildOneWorkflowCheck, buildAiSafetySprint, buildContact } from './build-2027-pages.mjs';
import { buildServicesHub, buildPortfolio, buildPricing, buildAbout, buildSharvil, buildBlog, buildLinkInBio } from './build-2027-hubs.mjs';
import { buildAllServices } from './build-2027-services.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const pages = [
  buildIndex(),
  buildOneWorkflowCheck(),
  buildAiSafetySprint(),
  buildContact(),
  buildServicesHub(),
  ...buildAllServices(),
  buildPortfolio(),
  buildPricing(),
  buildAbout(),
  buildSharvil(),
  buildBlog(rootDir),
  buildLinkInBio()
];

for (const cfg of pages) {
  const outPath = path.join(rootDir, cfg.out);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  const html = renderPage(cfg);
  fs.writeFileSync(outPath, html, 'utf8');
  console.log(`BUILT ${cfg.out.padEnd(36)} ${(Buffer.byteLength(html, 'utf8') / 1024).toFixed(1).padStart(6)} KB`);
}
console.log(`\nDONE: ${pages.length} unified pages written cleanly.`);
