/* DeveloperBee WebMCP Imperative Tool Registration (AAO / Agentic Browsing)
 * Registers on document.modelContext when supported, falling back to legacy
 * navigator.modelContext only if document.modelContext is unavailable.
 * Never auto-submits forms or transmits personal data without human action.
 */
(function () {
  'use strict';

  var mc = (typeof document !== 'undefined' && document.modelContext && typeof document.modelContext.registerTool === 'function')
    ? document.modelContext
    : (typeof navigator !== 'undefined' && navigator.modelContext && typeof navigator.modelContext.registerTool === 'function')
      ? navigator.modelContext
      : null;

  if (!mc) return;

  var SERVICES = [
    { id: 'security', name: 'AI & Agentic Cybersecurity', inr: 'INR 55,000-1,80,000', usd: 'USD 650-2,200', timeline: '2-4 weeks', url: 'https://developerbee.online/services/cybersecurity-ai-audit' },
    { id: 'agents', name: 'Autonomous AI Agents & MCP Integration', inr: 'INR 65,000-1,95,000', usd: 'USD 790-2,400', timeline: '5-8 weeks', url: 'https://developerbee.online/services/agentic-ai-automation' },
    { id: 'multi', name: 'AI Operating Systems', inr: 'INR 1,50,000-4,00,000', usd: 'USD 1,800-4,800', timeline: '8-12 weeks', url: 'https://developerbee.online/services/ai-operating-systems' },
    { id: 'iot', name: 'Edge AI + IoT Smart Systems', inr: 'INR 95,000-2,90,000', usd: 'USD 1,150-3,500', timeline: '6-10 weeks', url: 'https://developerbee.online/services/iot-edge-ai' },
    { id: 'blockchain', name: 'Blockchain Provenance & Trust Layers', inr: 'INR 1,10,000-3,50,000', usd: 'USD 1,300-4,200', timeline: '6-10 weeks', url: 'https://developerbee.online/services/blockchain-solutions' },
    { id: 'analytics', name: 'Data Analytics & Live BI', inr: 'INR 65,000-1,95,000', usd: 'USD 790-2,400', timeline: '4-8 weeks', url: 'https://developerbee.online/services/data-analytics-bi' },
    { id: 'web', name: 'High-Speed Web, Apps & GEO Launchpad', inr: 'INR 15,000-60,000', usd: 'USD 180-720', timeline: '2-5 weeks', url: 'https://developerbee.online/services/web-apps-geo' }
  ];

  var ROI_BASE = {
    security: { inr: 55000, usd: 650, runInr: 0, runUsd: 0 },
    agents: { inr: 65000, usd: 790, runInr: 4500, runUsd: 55 },
    multi: { inr: 150000, usd: 1800, runInr: 9000, runUsd: 110 },
    iot: { inr: 95000, usd: 1150, runInr: 3500, runUsd: 45 },
    blockchain: { inr: 110000, usd: 1300, runInr: 3000, runUsd: 35 },
    web: { inr: 28000, usd: 340, runInr: 1000, runUsd: 15 }
  };

  function safeRegister(def) {
    try {
      mc.registerTool(def);
    } catch (_) {}
  }

  safeRegister({
    name: 'lookup_developerbee_services',
    description: 'Read-only lookup of DeveloperBee AI security consulting, MCP agent, IoT, blockchain, BI, and web engineering services with fixed INR/USD milestone bands.',
    inputSchema: {
      type: 'object',
      properties: {
        pillarId: { type: 'string', enum: ['all', 'security', 'agents', 'multi', 'iot', 'blockchain', 'analytics', 'web'] }
      }
    },
    annotations: { readOnlyHint: true },
    execute: function (args) {
      var id = String((args && args.pillarId) || 'all').toLowerCase();
      var matches = id === 'all' ? SERVICES : SERVICES.filter(function (s) { return s.id === id; });
      return { services: matches.length ? matches : SERVICES, bookingUrl: 'https://cal.com/developerbee/30min' };
    }
  });

  safeRegister({
    name: 'estimate_ai_sprint_roi',
    description: 'Read-only ROI estimator calculating monthly net savings and payback weeks for a DeveloperBee fixed-milestone sprint.',
    inputSchema: {
      type: 'object',
      properties: {
        pillar: { type: 'string', enum: ['security', 'agents', 'multi', 'iot', 'blockchain', 'web'] },
        teamSize: { type: 'number' },
        hoursPerWeek: { type: 'number' },
        currency: { type: 'string', enum: ['INR', 'USD'] }
      }
    },
    annotations: { readOnlyHint: true },
    execute: function (args) {
      var pillar = (args && ROI_BASE[args.pillar]) ? args.pillar : 'agents';
      var t = ROI_BASE[pillar];
      var currency = (args && args.currency === 'USD') ? 'USD' : 'INR';
      var teamSize = Math.max(1, Math.min(500, Number(args && args.teamSize) || 4));
      var hoursPerWeek = Math.max(1, Math.min(80, Number(args && args.hoursPerWeek) || 6));
      var rate = currency === 'USD' ? 35 : 600;
      var cost = currency === 'USD' ? t.usd : t.inr;
      var run = currency === 'USD' ? t.runUsd : t.runInr;
      var netMonthly = Math.max(0, Math.round(teamSize * hoursPerWeek * 4.33 * 0.75 * rate - run));
      var paybackWeeks = netMonthly > 0 ? Math.max(1, Math.round((cost / netMonthly) * 4.33)) : 0;
      return { pillar: pillar, currency: currency, projectCost: cost, netMonthlySavings: netMonthly, paybackWeeks: paybackWeeks };
    }
  });

  safeRegister({
    name: 'open_appointment_booking',
    description: 'Opens DeveloperBee quick-booking options for a free 30-minute AI security review so the human visitor can confirm their preferred slot on Cal.com, WhatsApp, or Email. Never auto-books or submits personal data.',
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: false },
    execute: function () {
      if (window.DBBee && typeof window.DBBee.openQuickBook === 'function') {
        window.DBBee.openQuickBook('webmcp');
      }
      return {
        status: 'awaiting_user_confirmation',
        calUrl: 'https://cal.com/developerbee/30min',
        whatsappUrl: 'https://wa.me/917021975373',
        email: 'hello@developerbee.online'
      };
    }
  });
})();
