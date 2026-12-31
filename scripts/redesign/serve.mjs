// Local preview server for the redesign (static files + /api/* via worker.js).
// Usage: node scripts/redesign/serve.mjs [port]   (default 8765)
// Import: const { startServer } = await import('./serve.mjs'); const s = await startServer(8765);
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import handler from 'serve-handler';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

let workerMod = null;
async function loadWorker() {
  if (workerMod) return workerMod;
  const tmpDir = path.join(ROOT, 'out');
  fs.mkdirSync(tmpDir, { recursive: true });
  const tmp = path.join(tmpDir, `.worker-local-${Date.now()}.mjs`);
  fs.writeFileSync(tmp, fs.readFileSync(path.join(ROOT, 'worker.js'), 'utf8'));
  workerMod = await import(pathToFileURL(tmp).href);
  return workerMod;
}

async function handleApi(req, res) {
  const chunks = [];
  for await (const c of req) chunks.push(c);
  const body = Buffer.concat(chunks);
  const mod = await loadWorker();
  const url = `http://localhost${req.url}`;
  const request = new Request(url, {
    method: req.method,
    headers: { ...req.headers, 'cf-connecting-ip': req.socket.remoteAddress || 'local' },
    body: ['GET', 'HEAD'].includes(req.method) ? undefined : body,
  });
  const env = {
    // GEMINI_API_KEY intentionally absent locally: endpoint must fall back safely.
    GEMINI_API_KEY: process.env.GEMINI_API_KEY_LOCAL_TEST || undefined,
    ASSETS: { fetch: async () => new Response('Not found', { status: 404 }) },
  };
  const resp = await mod.default.fetch(request, env);
  res.writeHead(resp.status, Object.fromEntries(resp.headers));
  res.end(Buffer.from(await resp.arrayBuffer()));
}

export function startServer(port = 8765) {
  const server = http.createServer(async (req, res) => {
    try {
      if (req.url.startsWith('/api/')) return await handleApi(req, res);
      return await handler(req, res, {
        public: ROOT,
        cleanUrls: true,
        directoryListing: false,
        headers: [{ source: '**/*.glb', headers: [{ key: 'Content-Type', value: 'model/gltf-binary' }] }],
      });
    } catch (e) {
      res.writeHead(500);
      res.end(String(e && e.stack || e));
    }
  });
  return new Promise((resolve) => server.listen(port, () => resolve(server)));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.argv[2] || 8765);
  startServer(port).then(() => console.log(`serving ${ROOT} on http://localhost:${port}`));
}
