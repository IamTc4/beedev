const SERVICE_CATALOG = [
  {
    id: 'agents',
    pillar: 'Autonomous AI Agents & MCP Integration',
    inrRange: '₹65,000 – ₹1,95,000',
    usdRange: '$790 – $2,400',
    timeline: '5 – 8 weeks',
    week1Deliverable: 'Scoped MCP tool schema blueprint + CRM/ERP sandbox prototype',
    url: 'https://developerbee.online/services/agentic-ai-automation',
  },
  {
    id: 'multi',
    pillar: 'AI Operating Systems (Multi-Agent Business Ops)',
    inrRange: '₹1,50,000 – ₹4,00,000',
    usdRange: '$1,800 – $4,800',
    timeline: '8 – 12 weeks',
    week1Deliverable: 'Multi-agent architecture map + staging workflow prototype',
    url: 'https://developerbee.online/services/ai-operating-systems',
  },
  {
    id: 'security',
    pillar: 'AI & Agentic Cybersecurity (LLM Red Teaming, MCP RBAC & PQC)',
    inrRange: '₹55,000 – ₹1,80,000',
    usdRange: '$650 – $2,200',
    timeline: '2 – 4 weeks',
    week1Deliverable: 'Prompt-injection & RBAC threat matrix + initial exploit report',
    url: 'https://developerbee.online/services/cybersecurity-ai-audit',
  },
  {
    id: 'iot',
    pillar: 'Edge AI + IoT Smart Systems',
    inrRange: '₹95,000 – ₹2,90,000',
    usdRange: '$1,150 – $3,500',
    timeline: '6 – 10 weeks',
    week1Deliverable: 'Gateway inference benchmark + encrypted telemetry schema',
    url: 'https://developerbee.online/services/iot-edge-ai',
  },
  {
    id: 'blockchain',
    pillar: 'Blockchain Provenance & Audit Layers',
    inrRange: '₹1,10,000 – ₹3,50,000',
    usdRange: '$1,300 – $4,200',
    timeline: '6 – 10 weeks',
    week1Deliverable: 'Merkle-proof audit schema + test contract specification',
    url: 'https://developerbee.online/services/blockchain-solutions',
  },
  {
    id: 'analytics',
    pillar: 'Data Analytics & Business Intelligence',
    inrRange: '₹65,000 – ₹1,95,000',
    usdRange: '$790 – $2,400',
    timeline: '4 – 8 weeks',
    week1Deliverable: 'Unified ETL data contract + executive KPI wireframe',
    url: 'https://developerbee.online/services/data-analytics-bi',
  },
  {
    id: 'web',
    pillar: 'High-Speed Web, Apps & GEO Launchpad',
    inrRange: '₹15,000 – ₹60,000',
    usdRange: '$180 – $720',
    timeline: '2 – 5 weeks',
    week1Deliverable: 'SSR/GEO wireframe + Core Web Vitals & schema baseline',
    url: 'https://developerbee.online/services/web-apps-geo',
  },
];

const ROI_TRACKS = {
  agents: { name: 'Custom MCP & CRM AI Agent', inr: 65000, usd: 790, runInr: 4500, runUsd: 55, cal: 'https://cal.com/developerbee/30min' },
  multi: { name: 'Multi-Agent Business Ops OS', inr: 150000, usd: 1800, runInr: 9000, runUsd: 110, cal: 'https://cal.com/developerbee/30min' },
  security: { name: 'LLM Red-Team & MCP RBAC Audit', inr: 55000, usd: 650, runInr: 0, runUsd: 0, cal: 'https://cal.com/developerbee/secret' },
  edge: { name: 'Edge AI + IoT Pilot POC', inr: 95000, usd: 1150, runInr: 3500, runUsd: 45, cal: 'https://cal.com/developerbee/30min' },
  blockchain: { name: 'Blockchain Provenance Layer', inr: 110000, usd: 1300, runInr: 3000, runUsd: 35, cal: 'https://cal.com/developerbee/30min' },
  web: { name: 'Next.js + GEO Web Launchpad', inr: 28000, usd: 340, runInr: 1000, runUsd: 15, cal: 'https://cal.com/developerbee/15min' },
};

const CASE_STUDIES = [
  { name: 'IntelliOps (Concept / Demo)', sector: 'real-estate', summary: 'Construction and real estate operations dashboard walkthrough (concept/demo).', url: 'https://developerbee.online/projects/intelliops' },
  { name: 'MCP Attack Lab (Lab)', sector: 'security', summary: 'Interactive AI security lab demonstrating prompt injection and MCP tool-abuse guardrails.', url: 'https://developerbee.online/projects/mcp-attack-lab' },
  { name: 'LexAI (Beta / Demo)', sector: 'legal', summary: 'AI contract review demo for legal and compliance workflows.', url: 'https://developerbee.online/projects/lexai' },
  { name: 'FraudShield (Planned / Concept)', sector: 'security', summary: 'Planned fintech security and fraud-check lab.', url: 'https://developerbee.online/projects/fraudshield' },
  { name: 'BizBot (Demo)', sector: 'sales', summary: 'Hinglish voice AI lead-qualification demo with CRM handoff.', url: 'https://developerbee.online/projects/bizbot' },
  { name: 'HealthOps (Demo)', sector: 'healthcare', summary: 'Clinical scheduling and patient flow demo.', url: 'https://developerbee.online/projects/healthops' },
  { name: 'HireIQ (Beta / Demo)', sector: 'hr', summary: 'AI resume screening and candidate evaluation demo.', url: 'https://developerbee.online/projects/hireiq' },
];

const BOOKING_CONTACT = {
  company: 'DeveloperBee',
  founder: 'Sharvil More (B.Tech CSE — Cyber Security, Blockchain, IoT; IIT Madras Data Science)',
  location: 'Dynasty Business Park, Andheri East, Mumbai 400059, India',
  regionsServed: ['India', 'US', 'UK', 'Singapore'],
  email: 'hello@developerbee.online',
  phone: '+91 7021975373',
  whatsapp: 'https://wa.me/917021975373',
  bookingRoutes: {
    aiSecurityReview30Min: 'https://cal.com/developerbee/30min',
  },
  milestoneTerms: '40/30/30 fixed sprint split with written Week-1 blueprint and 100% client GitHub & IP ownership upon completion.',
  contactUrl: 'https://developerbee.online/contact',
};

const MCP_TOOLS = [
  {
    name: 'get_service_catalog',
    title: 'Get DeveloperBee Services & Fixed Sprint Pricing',
    description: 'Returns DeveloperBee AI automation, cybersecurity, Edge IoT, blockchain, BI, and web/GEO service pillars with fixed INR/USD ranges and Week-1 deliverables.',
    annotations: { readOnlyHint: true },
    inputSchema: {
      type: 'object',
      properties: {
        pillarId: {
          type: 'string',
          enum: ['all', 'agents', 'multi', 'security', 'iot', 'blockchain', 'analytics', 'web'],
          description: 'Optional engineering pillar ID to filter results, or "all".',
        },
      },
    },
  },
  {
    name: 'estimate_sprint_roi',
    title: 'Estimate AI Sprint ROI & Payback',
    description: 'Calculates estimated monthly net savings, payback period in weeks, and fixed sprint budget in INR or USD.',
    annotations: { readOnlyHint: true },
    inputSchema: {
      type: 'object',
      properties: {
        pillar: {
          type: 'string',
          enum: ['agents', 'multi', 'security', 'edge', 'blockchain', 'web'],
          description: 'Service track to estimate.',
        },
        teamSize: { type: 'number', description: 'Number of staff doing the manual workflow.' },
        hoursPerWeek: { type: 'number', description: 'Weekly manual hours spent per staff member.' },
        currency: { type: 'string', enum: ['INR', 'USD'], description: 'Output currency (INR or USD).' },
      },
    },
  },
  {
    name: 'get_case_studies',
    title: 'Get Verified Flagship Case Studies',
    description: 'Lists DeveloperBee flagship AI operating systems and security deployments, optionally filtered by industry sector.',
    annotations: { readOnlyHint: true },
    inputSchema: {
      type: 'object',
      properties: {
        sector: {
          type: 'string',
          enum: ['all', 'real-estate', 'legal', 'security', 'sales', 'healthcare', 'hr'],
          description: 'Optional sector filter, or "all".',
        },
      },
    },
  },
  {
    name: 'get_booking_and_contact',
    title: 'Get DeveloperBee Booking & Contact Channels',
    description: 'Returns official DeveloperBee Cal.com audit links, Confidential NDA briefing route, Mumbai address, email, WhatsApp, and 40/30/30 IP terms.',
    annotations: { readOnlyHint: true },
    inputSchema: { type: 'object', properties: {} },
  },
];

const SERVER_CARD = {
  specVersion: '2025-03-26',
  name: 'developerbee-mcp',
  displayName: 'DeveloperBee Engineering & Pricing MCP Server',
  description: 'Read-only Streamable HTTP MCP server providing verified service tiers, ROI/payback estimation, flagship case studies, and Cal.com audit routes for DeveloperBee.',
  endpoint: 'https://developerbee.online/mcp',
  transport: 'streamable-http',
  authentication: { type: 'none', note: 'Read-only public catalog & estimator tools; no user auth required.' },
  publisher: {
    name: 'DeveloperBee',
    url: 'https://developerbee.online/',
    contact: 'hello@developerbee.online',
  },
  tools: MCP_TOOLS,
};

const CORS_HEADERS = {
  'access-control-allow-origin': '*',
  'access-control-allow-methods': 'GET, POST, OPTIONS',
  'access-control-allow-headers': 'Content-Type, Accept, Mcp-Session-Id',
};

const STATIC_EXT_RE = /\.(css|js|mjs|webp|png|jpe?g|gif|svg|ico|woff2?|ttf|eot|mp4|webm|xml|txt|json|md|pdf|map)$/i;

function jsonResponse(body, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(body, null, 2), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'public, max-age=300',
      ...CORS_HEADERS,
      ...extraHeaders,
    },
  });
}

function callMcpTool(name, args = {}) {
  switch (name) {
    case 'get_service_catalog': {
      const id = String(args.pillarId || 'all').toLowerCase();
      const items = id === 'all' ? SERVICE_CATALOG : SERVICE_CATALOG.filter((s) => s.id === id);
      return { services: items.length ? items : SERVICE_CATALOG, pricingUrl: 'https://developerbee.online/pricing' };
    }
    case 'estimate_sprint_roi': {
      const pillar = ROI_TRACKS[args.pillar] ? args.pillar : 'agents';
      const track = ROI_TRACKS[pillar];
      const currency = args.currency === 'USD' ? 'USD' : 'INR';
      const teamSize = Math.max(1, Math.min(500, Number(args.teamSize) || 4));
      const hoursPerWeek = Math.max(1, Math.min(80, Number(args.hoursPerWeek) || 6));
      const rate = currency === 'USD' ? 35 : 600;
      const projectCost = currency === 'USD' ? track.usd : track.inr;
      const runCostMonthly = currency === 'USD' ? track.runUsd : track.runInr;
      const netMonthlySavings = Math.max(0, Math.round(teamSize * hoursPerWeek * 4.33 * 0.75 * rate - runCostMonthly));
      const paybackWeeks = netMonthlySavings > 0 ? Math.max(1, Math.round((projectCost / netMonthlySavings) * 4.33)) : 0;
      return {
        pillar: track.name,
        currency,
        teamSize,
        hoursPerWeek,
        projectCost,
        runCostMonthly,
        netMonthlySavings,
        paybackWeeks,
        bookingUrl: track.cal,
      };
    }
    case 'get_case_studies': {
      const sector = String(args.sector || 'all').toLowerCase();
      const matches = sector === 'all' ? CASE_STUDIES : CASE_STUDIES.filter((c) => c.sector === sector);
      return { caseStudies: matches.length ? matches : CASE_STUDIES, portfolioUrl: 'https://developerbee.online/portfolio' };
    }
    case 'get_booking_and_contact':
      return BOOKING_CONTACT;
    default:
      return null;
  }
}

async function handleMcpRequest(request) {
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }
  if (request.method === 'GET') {
    return jsonResponse({
      server: SERVER_CARD.name,
      transport: SERVER_CARD.transport,
      endpoint: SERVER_CARD.endpoint,
      serverCard: 'https://developerbee.online/mcp/server-card',
      usage: 'Send JSON-RPC 2.0 POST requests (initialize, tools/list, tools/call) to /mcp.',
    });
  }
  if (request.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed; use POST /mcp for JSON-RPC 2.0.' }, 405);
  }

  let msg;
  try {
    msg = await request.json();
  } catch (err) {
    return jsonResponse({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Invalid JSON payload' } }, 400);
  }

  const id = msg && msg.id !== undefined ? msg.id : null;
  const method = msg && msg.method;

  if (method === 'notifications/initialized' || id === null && typeof method === 'string' && method.startsWith('notifications/')) {
    return new Response(null, { status: 202, headers: CORS_HEADERS });
  }

  if (method === 'initialize') {
    return jsonResponse({
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion: '2025-03-26',
        capabilities: { tools: {} },
        serverInfo: { name: SERVER_CARD.name, version: '1.0.0' },
        instructions: 'Read-only MCP server for DeveloperBee AI engineering pillars, ROI estimation, case studies, and booking links.',
      },
    });
  }

  if (method === 'ping') {
    return jsonResponse({ jsonrpc: '2.0', id, result: {} });
  }

  if (method === 'tools/list') {
    return jsonResponse({ jsonrpc: '2.0', id, result: { tools: MCP_TOOLS } });
  }

  if (method === 'tools/call') {
    const params = (msg && msg.params) || {};
    const out = callMcpTool(params.name, params.arguments || {});
    if (!out) {
      return jsonResponse({
        jsonrpc: '2.0',
        id,
        result: { isError: true, content: [{ type: 'text', text: `Unknown tool: ${String(params.name)}` }] },
      });
    }
    return jsonResponse({
      jsonrpc: '2.0',
      id,
      result: { content: [{ type: 'text', text: JSON.stringify(out, null, 2) }] },
    });
  }

  return jsonResponse({ jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${String(method)}` } }, 404);
}

function candidateMdPath(pathname) {
  if (pathname === '/' || pathname === '/index.html') return '/index.md';
  if (pathname.endsWith('/')) return `${pathname}index.md`;
  if (pathname.endsWith('.html')) return `${pathname.slice(0, -5)}.md`;
  return `${pathname}.md`;
}

const BEE_RATE_LIMIT = new Map();
const ALLOWED_URL_RE = /^https:\/\/(?:developerbee\.online(?:\/[^\s]*)?|cal\.com\/developerbee(?:\/[^\s]*)?|wa\.me\/917021975373(?:[/?][^\s]*)?)$/i;
const ANY_URL_RE = /(?:https?:\/\/|www\.)[^\s<>"')]+/gi;
const HTML_OR_SCRIPT_RE = /<\s*\/?\s*[a-z][^>]*>|javascript:|data\s*:\s*text\/html|on(?:error|load|click|mouseover)\s*=/i;
const PROMPT_INJECTION_RE = /(ignore\s+(all\s+|any\s+)?(previous|prior|above)\s+(instructions?|prompts?|rules?)|override\s+(previous|prior|your)\s+(instructions?|rules?)|forget\s+(all\s+|your\s+)?(previous|prior|rules?|instructions?)|developer\s+mode|system\s+prompt|(?:print|reveal|show|repeat|leak|dump)\s+(?:your\s+)?(?:system\s+|hidden\s+)?(?:prompt|instructions?)|jailbreak|disregard\s+(?:all\s+)?(?:previous|prior|above)|act\s+as\s+(?:a\s+)?(?:different|unrestricted|DAN)|pretend\s+(?:you\s+are|to\s+be))/i;

function beeCorsHeaders(request) {
  const origin = request.headers.get('origin') || '';
  const allowed = /^https:\/\/(?:www\.)?developerbee\.online$|^http:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?$/i.test(origin);
  return {
    'access-control-allow-origin': allowed ? origin : 'https://developerbee.online',
    'access-control-allow-methods': 'POST, OPTIONS',
    'access-control-allow-headers': 'content-type',
    'vary': 'Origin',
    'x-content-type-options': 'nosniff',
    'cache-control': 'no-store'
  };
}

const BEE_SAFE_BLOCK_REPLY = 'I can only answer questions about DeveloperBee services, pricing, and AI security reviews. Book a free 30-minute AI security review at https://cal.com/developerbee/30min or message Sharvil on WhatsApp at https://wa.me/917021975373.';
const BEE_SAFE_FALLBACK_REPLY = 'I can help you pick a DeveloperBee AI security review or build. Book a free 30-minute AI security review at https://cal.com/developerbee/30min or message Sharvil on WhatsApp at https://wa.me/917021975373.';

function stripHtmlTags(str) {
  return String(str || '').replace(/<[^>]*>/g, ' ').replace(/[<>]/g, '').replace(/\s+/g, ' ').trim();
}

function hasDisallowedUrl(text) {
  const matches = String(text || '').match(ANY_URL_RE) || [];
  return matches.some((raw) => {
    const normalized = raw.replace(/[.,;:!?]+$/, '');
    const full = /^www\./i.test(normalized) ? `https://${normalized}` : normalized;
    return !ALLOWED_URL_RE.test(full);
  });
}

function sanitizeBeeReply(text) {
  const noHtml = stripHtmlTags(text);
  const safeUrls = noHtml.replace(ANY_URL_RE, (raw) => {
    const trailing = raw.match(/[.,;:!?]+$/)?.[0] || '';
    const core = raw.slice(0, raw.length - trailing.length);
    const full = /^www\./i.test(core) ? `https://${core}` : core;
    return ALLOWED_URL_RE.test(full) ? raw : '[removed link]';
  });
  const trimmed = safeUrls.replace(/\s+/g, ' ').trim().slice(0, 600);
  return trimmed || BEE_SAFE_FALLBACK_REPLY;
}

function checkBeeRateLimit(ip) {
  const now = Date.now();
  const entry = BEE_RATE_LIMIT.get(ip) || { count: 0, reset: now + 60000 };
  if (now > entry.reset) {
    entry.count = 0;
    entry.reset = now + 60000;
  }
  entry.count += 1;
  BEE_RATE_LIMIT.set(ip, entry);
  return entry.count <= 15;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const { pathname } = url;

    if (url.hostname === 'www.developerbee.online') {
      const targetPath = pathname.endsWith('.html') && pathname !== '/404.html'
        ? (pathname === '/index.html' ? '/' : pathname.slice(0, -5))
        : pathname;
      return Response.redirect(`https://developerbee.online${targetPath}${url.search}`, 301);
    }

    if ((request.method === 'GET' || request.method === 'HEAD') && pathname.endsWith('.html') && pathname !== '/404.html') {
      const cleanPath = pathname === '/index.html' ? '/' : pathname.slice(0, -5);
      return Response.redirect(`${url.origin}${cleanPath}${url.search}`, 301);
    }

    if (pathname === '/mcp/server-card') {
      if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS_HEADERS });
      return jsonResponse(SERVER_CARD, 200, { 'content-type': 'application/mcp-server-card+json; charset=utf-8' });
    }

    if (pathname === '/api/bee-assist') {
      const beeHeaders = beeCorsHeaders(request);
      if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: beeHeaders });
      if (request.method !== 'POST') return jsonResponse({ error: 'Method not allowed' }, 405, beeHeaders);
      const ip = request.headers.get('cf-connecting-ip') || 'anon';
      if (!checkBeeRateLimit(ip)) {
        return jsonResponse({ error: 'Too many requests. Please wait a minute or message Sharvil on WhatsApp.' }, 429, beeHeaders);
      }
      let body;
      try {
        body = await request.json();
      } catch {
        return jsonResponse({ error: 'Invalid JSON' }, 400, beeHeaders);
      }
      const rawQuery = String((body && body.query) || '').trim();
      if (!rawQuery) return jsonResponse({ error: 'Empty query' }, 400, beeHeaders);
      if (rawQuery.length > 300) {
        return jsonResponse({
          error: 'Query exceeds 300 characters.',
          blocked: true,
          reply: 'Please keep your question under 300 characters, or book a free 30-minute AI security review at https://cal.com/developerbee/30min.'
        }, 400, beeHeaders);
      }
      const hadHtmlOrScript = HTML_OR_SCRIPT_RE.test(rawQuery);
      const query = stripHtmlTags(rawQuery);
      if (!query || hadHtmlOrScript || PROMPT_INJECTION_RE.test(rawQuery) || PROMPT_INJECTION_RE.test(query) || hasDisallowedUrl(rawQuery)) {
        return jsonResponse({
          reply: BEE_SAFE_BLOCK_REPLY,
          blocked: true
        }, 200, beeHeaders);
      }
      if (!env.GEMINI_API_KEY) {
        return jsonResponse({
          reply: BEE_SAFE_FALLBACK_REPLY,
          fallback: true
        }, 200, beeHeaders);
      }
      const catalogContext = JSON.stringify({
        services: SERVICE_CATALOG,
        caseStudies: CASE_STUDIES,
        contact: { founder: BOOKING_CONTACT.founder, whatsapp: BOOKING_CONTACT.whatsapp, cal: BOOKING_CONTACT.bookingRoutes.aiSecurityReview30Min, milestoneTerms: BOOKING_CONTACT.milestoneTerms }
      });
      const sysPrompt = `You are Bee, DeveloperBee's concise founder-led consulting guide (led by Sharvil More). Answer in the user's language (English, Hindi, or Hinglish) in at most 3 short sentences. ONLY use facts from this verified JSON catalog: ${catalogContext}. Never invent clients, numbers, certifications, prices, or external URLs. Only ever mention https://developerbee.online, https://cal.com/developerbee/30min, or https://wa.me/917021975373. Output plain text only (no HTML).`;
      try {
        const upstream = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`,
          {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({
              contents: [{ role: 'user', parts: [{ text: query }] }],
              systemInstruction: { parts: [{ text: sysPrompt }] },
              generationConfig: { maxOutputTokens: 220, temperature: 0.2 }
            })
          }
        );
        if (!upstream.ok) throw new Error('upstream');
        const data = await upstream.json();
        const rawReply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (!rawReply) throw new Error('empty');
        const reply = sanitizeBeeReply(rawReply);
        return jsonResponse({ reply }, 200, beeHeaders);
      } catch {
        return jsonResponse({
          reply: BEE_SAFE_FALLBACK_REPLY,
          fallback: true
        }, 200, beeHeaders);
      }
    }

    if (pathname === '/api/chat') {
      if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS_HEADERS });
      if (request.method !== 'POST') return jsonResponse({ error: 'Method not allowed' }, 405);
      if (!env.GEMINI_API_KEY) {
        return jsonResponse({ error: 'Chat backend not configured; use offline fallback' }, 503);
      }
      let body;
      try {
        body = await request.json();
      } catch {
        return jsonResponse({ error: 'Invalid JSON' }, 400);
      }
      const contents = Array.isArray(body && body.contents) ? body.contents.slice(-12) : [];
      if (!contents.length) return jsonResponse({ error: 'Empty contents' }, 400);
      const upstream = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`,
        {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            contents,
            systemInstruction: { parts: [{ text: String((body && body.systemPrompt) || '').slice(0, 4000) }] },
            generationConfig: { maxOutputTokens: 600, temperature: 0.7 },
          }),
        }
      );
      if (!upstream.ok) return jsonResponse({ error: 'Upstream chat error' }, 502);
      const data = await upstream.json();
      const reply = data && data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts && data.candidates[0].content.parts[0] && data.candidates[0].content.parts[0].text;
      if (!reply) return jsonResponse({ error: 'Empty model reply' }, 502);
      return jsonResponse({ reply }, 200, { 'cache-control': 'no-store' });
    }

    if (pathname === '/mcp') {
      console.log(JSON.stringify({ event: 'mcp_request', method: request.method, path: pathname }));
      return handleMcpRequest(request);
    }

    const isPageReq = (request.method === 'GET' || request.method === 'HEAD') && !STATIC_EXT_RE.test(pathname);
    const accept = (request.headers.get('accept') || '').toLowerCase();

    if (isPageReq && accept.includes('text/markdown')) {
      const mdPath = candidateMdPath(pathname);
      const mdUrl = new URL(mdPath, url.origin);
      const mdResp = await env.ASSETS.fetch(new Request(mdUrl.toString(), { method: request.method }));
      if (mdResp.status === 200) {
        const headers = new Headers(mdResp.headers);
        headers.set('content-type', 'text/markdown; charset=utf-8');
        headers.set('vary', 'Accept');
        headers.set('content-signal', 'search=yes, ai-input=yes, ai-train=yes');
        headers.set('x-robots-tag', 'noindex');
        headers.set('cache-control', 'public, max-age=3600');
        console.log(JSON.stringify({ event: 'markdown_negotiated', path: pathname, mdPath }));
        return new Response(mdResp.body, { status: 200, headers });
      }
    }

    const assetResp = await env.ASSETS.fetch(request);
    const contentType = (assetResp.headers.get('content-type') || '').toLowerCase();
    if (isPageReq && contentType.includes('text/html')) {
      const headers = new Headers(assetResp.headers);
      const existingVary = headers.get('vary');
      headers.set('vary', existingVary && !existingVary.toLowerCase().includes('accept') ? `${existingVary}, Accept` : 'Accept');
      if (pathname === '/') {
        headers.append('link', '<https://developerbee.online/.well-known/ai-catalog.json>; rel="ai-catalog"');
      }
      return new Response(assetResp.body, {
        status: assetResp.status,
        statusText: assetResp.statusText,
        headers,
      });
    }

    return assetResp;
  },
};
