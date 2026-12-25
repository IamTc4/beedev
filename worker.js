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
  { name: 'IntelliOps', sector: 'real-estate', summary: 'Real Estate & Construction AI Operating System combining accounts ledger, RERA compliance, lead CRM, and GPS site telemetry.', url: 'https://developerbee.online/projects/intelliops' },
  { name: 'LexAI', sector: 'legal', summary: 'AI Contract Intelligence OS for CA and law firms with structured 45-second agreement review across risk categories.', url: 'https://developerbee.online/projects/lexai' },
  { name: 'FraudShield', sector: 'security', summary: 'Automated vulnerability scanner and DPDP/RBI/CERT-In risk compliance reporting.', url: 'https://developerbee.online/projects/fraudshield' },
  { name: 'BizBot', sector: 'sales', summary: 'Outbound Hinglish Voice AI lead-qualification system with CRM handoff.', url: 'https://developerbee.online/projects/bizbot' },
  { name: 'HealthOps', sector: 'healthcare', summary: 'Clinical scheduling, AI receptionist, and patient flow operating system.', url: 'https://developerbee.online/projects/healthops' },
  { name: 'HireIQ', sector: 'hr', summary: 'Automated AI resume screening and structured candidate evaluation OS.', url: 'https://developerbee.online/projects/hireiq' },
];

const BOOKING_CONTACT = {
  company: 'DeveloperBee',
  founder: 'Sharvil More (B.Tech CSE — Cyber Security, Blockchain, IoT; Diploma in Data Science)',
  location: 'Dynasty Business Park, Andheri East, Mumbai 400059, India',
  regionsServed: ['India', 'US', 'UK', 'Singapore'],
  email: 'hello@developerbee.online',
  phone: '+91 7021975373',
  whatsapp: 'https://wa.me/917021975373',
  bookingRoutes: {
    aiAndArchitectureAudit30Min: 'https://cal.com/developerbee/30min',
    confidentialNdaBriefing: 'https://cal.com/developerbee/secret',
    webAndGeoDiscovery15Min: 'https://cal.com/developerbee/15min',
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
