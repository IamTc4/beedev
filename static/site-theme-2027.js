/* DeveloperBee Site-Wide Theme Script 2027 (site-theme-2027.js)
 * Powers on ALL 200+ subpages:
 * - Capsule header scroll state & mobile drawer toggle
 * - Domain-specific pure-black macOS Reference Model card on services/ pillar pages
 * - Contextual WhatsApp / Email / Cal.com CTA strip right above footer
 * - Sticky bottom-center Quick-Contact Dock (auto-hides over footer)
 * - Subtle Jarvis hover tips for the waving 3D Bee launcher
 */
(function () {
  'use strict';

  function initHeader() {
    var hdr = document.getElementById('mainHeader');
    var toggle = document.getElementById('navToggle');
    var nav = document.getElementById('headerNav');
    if (hdr) {
      var sync = function () {
        hdr.classList.toggle('scrolled', (window.scrollY || 0) > 24);
      };
      window.addEventListener('scroll', sync, { passive: true });
      sync();
    }
    if (toggle && nav && !toggle.dataset.p27Bound) {
      toggle.dataset.p27Bound = '1';
      toggle.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      document.addEventListener('click', function (e) {
        if (nav.classList.contains('open') && !nav.contains(e.target) && !toggle.contains(e.target)) {
          nav.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
        }
      });
    }
  }

  var DOMAIN_REFS = {
    'cybersecurity-ai-audit': {
      kicker: 'Domain Reference Standard · Cybersecurity & AI',
      title: 'OWASP LLM Top 10 (2025) + NIST AI RMF 1.0',
      sub: 'Every AI security audit maps directly to these four verifiable control layers before shipping remediation patches.',
      windowTitle: 'OWASP LLM Top 10 (2025) + NIST AI RMF 1.0',
      code:
        '<span class="p27-ref-method">POST</span> /v1/security/audit\n' +
        '{\n' +
        '  <span class="p27-ref-key">"standards"</span>: [<span class="p27-ref-str">"OWASP-LLM-2025"</span>, <span class="p27-ref-str">"NIST-AI-RMF-1.0"</span>],\n' +
        '  <span class="p27-ref-key">"controls"</span>: [<span class="p27-ref-str">"prompt_injection_filter"</span>, <span class="p27-ref-str">"scoped_rbac"</span>, <span class="p27-ref-str">"dpdp_pii_redact"</span>],\n' +
        '  <span class="p27-ref-key">"trace"</span>: <span class="p27-ref-str">"audit_ready_signed_log"</span>\n' +
        '}',
      checks: ['Prompt-injection filter', 'Scoped RBAC tokens', 'PII redaction (DPDP)', 'Audit-ready traces']
    },
    'blockchain-solutions': {
      kicker: 'Domain Reference Standard · Blockchain',
      title: 'W3C VCDM 2.0 + ERC-4337 + ISO 20022',
      sub: 'Tamper-evident provenance and smart-account governance designed for enterprise ERP bridges and zero PII on-chain.',
      windowTitle: 'W3C VCDM 2.0 + ERC-4337 + ISO 20022',
      code:
        '<span class="p27-ref-method">POST</span> /v1/provenance/anchor\n' +
        '{\n' +
        '  <span class="p27-ref-key">"standards"</span>: [<span class="p27-ref-str">"W3C-VCDM-2.0"</span>, <span class="p27-ref-str">"ERC-4337"</span>, <span class="p27-ref-str">"ISO-20022"</span>],\n' +
        '  <span class="p27-ref-key">"governance"</span>: <span class="p27-ref-str">"multisig_session_keys"</span>,\n' +
        '  <span class="p27-ref-key">"bridge"</span>: <span class="p27-ref-str">"erp_iso20022"</span>\n' +
        '}',
      checks: ['Verifiable credentials', 'Multi-sig governance', 'Session-key limits', 'ERP ISO 20022 bridge']
    },
    'iot-edge-ai': {
      kicker: 'Domain Reference Standard · IoT & Edge AI',
      title: 'ISO/IEC 30141 + MQTT Sparkplug B',
      sub: 'Industrial gateway telemetry with deterministic health signaling, local inference, and signed OTA commands.',
      windowTitle: 'ISO/IEC 30141 + MQTT Sparkplug B',
      code:
        '<span class="p27-ref-method">POST</span> /spBv1.0/plant-a/DDATA/gw-01\n' +
        '{\n' +
        '  <span class="p27-ref-key">"standards"</span>: [<span class="p27-ref-str">"ISO-IEC-30141"</span>, <span class="p27-ref-str">"MQTT-Sparkplug-B"</span>],\n' +
        '  <span class="p27-ref-key">"mode"</span>: <span class="p27-ref-str">"report_by_exception"</span>,\n' +
        '  <span class="p27-ref-key">"dcmd"</span>: <span class="p27-ref-str">"ed25519_signed_update"</span>\n' +
        '}',
      checks: ['Birth/death health', 'Local edge inference', 'Report-by-exception', 'Signed DCMD updates']
    },
    'data-analytics-bi': {
      kicker: 'Domain Reference Standard · Data Science',
      title: 'CRISP-ML(Q) + OpenLineage Spec',
      sub: 'Reproducible ML and BI pipelines with dataset versioning, quality facets, drift gates, and model audit lineage.',
      windowTitle: 'CRISP-ML(Q) + OpenLineage Spec',
      code:
        '<span class="p27-ref-method">POST</span> /v1/lineage/run\n' +
        '{\n' +
        '  <span class="p27-ref-key">"standards"</span>: [<span class="p27-ref-str">"CRISP-ML(Q)"</span>, <span class="p27-ref-str">"OpenLineage"</span>],\n' +
        '  <span class="p27-ref-key">"facets"</span>: [<span class="p27-ref-str">"dataset_version"</span>, <span class="p27-ref-str">"data_quality"</span>],\n' +
        '  <span class="p27-ref-key">"gate"</span>: <span class="p27-ref-str">"drift_promotion_check"</span>\n' +
        '}',
      checks: ['Dataset versioning', 'Data quality facets', 'Drift promotion gate', 'Model audit lineage']
    },
    'agentic-ai-automation': {
      kicker: 'Domain Reference Model · Agentic AI & MCP',
      title: 'OWASP Agentic Top 10 (ASI01–ASI10) & Scoped MCP',
      sub: 'Safe autonomous workflows with human approval checkpoints before money, emails, or DB writes move.',
      windowTitle: 'Scoped MCP Tool Policy',
      code:
        '<span class="p27-ref-method">POST</span> /v1/mcp/invoke\n' +
        '{\n' +
        '  <span class="p27-ref-key">"tool"</span>: <span class="p27-ref-str">"whatsapp_reply_draft"</span>,\n' +
        '  <span class="p27-ref-key">"scope"</span>: <span class="p27-ref-str">"read:catalog,write:draft"</span>,\n' +
        '  <span class="p27-ref-key">"hitl_required"</span>: <span class="p27-ref-str">"external_send"</span>\n' +
        '}',
      checks: ['Read/write separation', 'Pinned tool schemas', 'Human approval gates', 'Full action audit log']
    }
  };

  function injectDomainRefCard() {
    var path = (window.location.pathname || '').toLowerCase();
    var matchedKey = Object.keys(DOMAIN_REFS).find(function (k) { return path.indexOf(k) !== -1; });
    if (!matchedKey || document.querySelector('.p27-sub-ref-wrap')) return;
    var spec = DOMAIN_REFS[matchedKey];
    var footer = document.querySelector('footer.main-footer');
    if (!footer) return;
    var wrap = document.createElement('section');
    wrap.className = 'p27-sub-ref-wrap p27-fade-in';
    wrap.setAttribute('aria-label', spec.kicker);
    wrap.innerHTML =
      '<div class="p27-sub-ref-head">' +
        '<span class="p27-sub-ref-kicker">' + spec.kicker + '</span>' +
        '<h2>' + spec.title + '</h2>' +
        '<p>' + spec.sub + '</p>' +
      '</div>' +
      '<div class="p27-ref-window">' +
        '<div class="p27-ref-bar"><span class="p27-ref-dots"><i></i><i></i><i></i></span><span class="p27-ref-title">' + spec.windowTitle + '</span></div>' +
        '<pre class="p27-ref-body"><code>' + spec.code + '</code></pre>' +
        '<div class="p27-ref-checks">' + spec.checks.map(function (c) { return '<span>' + c + '</span>'; }).join('') + '</div>' +
      '</div>';
    footer.parentNode.insertBefore(wrap, footer);
  }

  function injectCTAsAndDock() {
    var footer = document.querySelector('footer.main-footer');
    if (footer && !document.querySelector('.p27-cta-strip')) {
      var strip = document.createElement('section');
      strip.className = 'p27-cta-strip p27-fade-in';
      strip.setAttribute('aria-label', 'Direct consultation');
      strip.innerHTML =
        '<div><strong>No finished brief needed — bring one broken workflow or AI tool.</strong><span>Two honest outcomes with Sharvil More: fix it or leave it alone. Mutual NDA available.</span></div>' +
        '<div class="p27-cta-strip-actions">' +
          '<a class="p27-qbtn p27-qbtn--cal" href="/one-workflow-check">Fix 1 Workflow (Free)</a>' +
          '<a class="p27-qbtn p27-qbtn--wa" href="https://wa.me/917021975373?text=Hi%20Sharvil%2C%20I%27d%20like%20to%20do%20the%20free%20One%20Workflow%20Check." target="_blank" rel="noopener">WhatsApp 2 lines</a>' +
          '<a class="p27-qbtn p27-qbtn--mail" href="/ai-safety-sprint">14-Day Safety Sprint</a>' +
        '</div>';
      footer.parentNode.insertBefore(strip, footer);
    }

    if (!document.getElementById('p27StickyDock')) {
      var dock = document.createElement('nav');
      dock.id = 'p27StickyDock';
      dock.className = 'p27-sticky-dock';
      dock.setAttribute('aria-label', 'Quick contact actions');
      dock.innerHTML =
        '<a class="p27-dock-btn p27-dock-btn--wa" href="https://wa.me/917021975373?text=Hi%20Sharvil%2C%20I%27d%20like%20a%20quick%20AI%20security%20or%20build%20review." target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2z"/></svg><span>WhatsApp</span></a>' +
        '<a class="p27-dock-btn" href="mailto:hello@developerbee.online?subject=AI%20Security%20Inquiry"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg><span>Email</span></a>' +
        '<a class="p27-dock-btn p27-dock-btn--cal" href="https://cal.com/developerbee/30min" target="_blank" rel="noopener"><span>Book 30m</span></a>';
      document.body.appendChild(dock);
      var onScroll = function () {
        dock.classList.toggle('is-visible', (window.scrollY || 0) > 420);
        if (footer) {
          var fb = footer.getBoundingClientRect();
          dock.classList.toggle('is-over-footer', fb.top < window.innerHeight - 160);
        }
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }
  }

  function fixDarkSurfaceContrast() {
    var nodes = document.querySelectorAll('main section, main article, main div, main aside, main figure, main li');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.closest('footer.ts-footer') || el.closest('#beeQuickBook') || el.closest('#beePanel') || el.closest('.p27-ref-window') || el.closest('.p27-sticky-dock') || el.closest('.pseo-enrichment') || el.closest('.ax-compare-wrap') || el.closest('.ax-def-wrap')) {
        el.removeAttribute('data-p27-dark');
        continue;
      }
      var bg = getComputedStyle(el).backgroundColor;
      if (!bg || bg === 'transparent') continue;
      var lum = null;
      var m = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
      if (m) {
        var a = m[4] === undefined ? 1 : parseFloat(m[4]);
        if (a < 0.72) continue;
        lum = (0.2126 * parseInt(m[1], 10) + 0.7152 * parseInt(m[2], 10) + 0.0722 * parseInt(m[3], 10)) / 255;
      } else {
        var om = bg.match(/oklch\(\s*([\d.]+)(%?)\s+[\d.]+\s+[\d.]+(?:\s*\/\s*([\d.]+))?\s*\)/i);
        if (om) {
          var oa = om[3] === undefined ? 1 : parseFloat(om[3]);
          if (oa < 0.72) continue;
          var ol = parseFloat(om[1]) / (om[2] === '%' ? 100 : 1);
          // Perceptual lightness L < 0.45 in OKLCH behaves as dark surface
          lum = ol < 0.45 ? 0.05 : 0.9;
        }
      }
      if (lum !== null && lum < 0.16) {
        el.setAttribute('data-p27-dark', '1');
      }
    }
  }

  function init() {
    initHeader();
    injectDomainRefCard();
    injectCTAsAndDock();
    fixDarkSurfaceContrast();
    setTimeout(fixDarkSurfaceContrast, 400);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
