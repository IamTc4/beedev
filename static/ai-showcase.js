(function () {
  var boxes = document.querySelectorAll('.ax-showcase-box');
  if (!boxes.length) return;

  var scenarios = {
    intake: {
      prompt: 'Event: New inbound lead / ERP sync trigger -> Scoped AI Router',
      steps: [
        ['1. Context Match & Intent Triage (SLM)', '42ms · Passed'],
        ['2. MCP Read Scope + PII Redaction Check', '19ms · Zero Leak'],
        ['3. CRM / Webhook Execution + Audit Log', '88ms · Logged']
      ],
      metric: 'Sample Run · Latency: 149ms · Est. Cost: ₹0.28 / run'
    },
    security: {
      prompt: 'Probe: Adversarial instruction in uploaded PDF -> Security Firewall',
      steps: [
        ['1. Input Sanitization & Prompt Pattern Scan', '14ms · Flagged'],
        ['2. RBAC Policy Gate (Write Access Blocked)', '9ms · Enforced'],
        ['3. Human Review Alert + Immutable Trace', '22ms · Safe']
      ],
      metric: 'Sample Probe · 0 Unauthorized Writes · DPDP Ready'
    },
    analytics: {
      prompt: 'Query: Live margin variance & SLA bottlenecks across records',
      steps: [
        ['1. Read-Only Tally / SQL Snapshot Query', '64ms · Synced'],
        ['2. Anomaly Detection & Exception Tagging', '51ms · 2 Alerts'],
        ['3. Structured Executive Brief to Dashboard', '18ms · Cached']
      ],
      metric: 'Sample Run · 94% Token Cache Hit · Instant Brief'
    }
  };

  boxes.forEach(function (box, idx) {
    var tabs = box.querySelectorAll('.ax-sim-tab');
    var promptEl = box.querySelector('.ax-sim-prompt-line');
    var traceItems = box.querySelectorAll('.ax-sim-trace li');
    var metricEl = box.querySelector('.ax-sim-metric');
    var runBtn = box.querySelector('.ax-sim-run-btn');
    var activeMode = 'intake';

    function renderMode(mode, highlightStep) {
      var data = scenarios[mode] || scenarios.intake;
      activeMode = mode;
      tabs.forEach(function (t) {
        t.setAttribute('aria-selected', t.getAttribute('data-mode') === mode ? 'true' : 'false');
      });
      if (promptEl) promptEl.textContent = data.prompt;
      traceItems.forEach(function (li, i) {
        var pair = data.steps[i] || ['Step ' + (i + 1), 'Done'];
        li.innerHTML = '<span>' + pair[0] + '</span><span class="ax-sim-badge">' + pair[1] + '</span>';
        li.classList.toggle('is-active', highlightStep === i || highlightStep === -1);
      });
      if (metricEl) metricEl.textContent = data.metric;
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        renderMode(tab.getAttribute('data-mode') || 'intake', 0);
      });
    });

    if (runBtn) {
      runBtn.addEventListener('click', function () {
        var step = 0;
        renderMode(activeMode, step);
        var timer = window.setInterval(function () {
          step += 1;
          if (step < traceItems.length) {
            renderMode(activeMode, step);
          } else {
            renderMode(activeMode, -1);
            window.clearInterval(timer);
          }
        }, 260);
      });
    }

    renderMode('intake', 0);

    var form = box.querySelector('.ax-scope-form');
    if (form) {
      var sizeSel = form.querySelector('[name="teamSize"]');
      var modeSel = form.querySelector('[name="deployMode"]');
      var outEl = box.querySelector('.ax-scope-out');
      var bookEl = box.querySelector('[data-role="scope-book"]');

      var updateScope = function () {
        var hrs = parseInt((sizeSel && sizeSel.value) || '30', 10);
        var mode = (modeSel && modeSel.value) || 'standard';
        var monthlySavings = Math.max(25000, Math.round(hrs * 4.33 * 550) - 4500);
        var weeks = Math.max(2, Math.round((65000 / monthlySavings) * 4.33));
        var isNda = mode === 'nda';
        if (outEl) {
          outEl.innerHTML =
            'Est. Net Monthly Impact: <strong>₹' + monthlySavings.toLocaleString('en-IN') + '/mo</strong> · Payback: <strong>~' + weeks + ' weeks</strong> · Week-1 Pack: ' +
            (isNda ? 'Signed NDA + Private VPC Blueprint.' : 'Working sandbox + 40/30/30 SOW.');
        }
        if (bookEl) {
          bookEl.setAttribute('href', isNda ? 'https://cal.com/developerbee/secret' : 'https://cal.com/developerbee/30min');
          bookEl.textContent = isNda ? 'Book Confidential NDA Briefing →' : 'Book Free 30-Min AI Audit →';
        }
        return { hoursSavedWeekly: hrs, netMonthlyInr: monthlySavings, estPaybackWeeks: weeks, mode: mode };
      };

      form.addEventListener('change', updateScope);
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        updateScope();
      });
      updateScope();

      const mc = (typeof document !== 'undefined' && document.modelContext) || (typeof navigator !== 'undefined' && navigator.modelContext);
      if (idx === 0 && mc && typeof mc.registerTool === 'function') {
        try {
          mc.registerTool({
            name: 'simulate_ai_showcase',
            title: 'Simulate AI Workflow & Payback',
            description: 'Simulates an AI workflow trace or calculates net monthly operational savings and recommended audit track.',
            annotations: { readOnlyHint: true },
            inputSchema: {
              type: 'object',
              properties: {
                teamSize: { type: 'number', description: 'Weekly manual team hours saved (15, 30, 60).' },
                deployMode: { type: 'string', enum: ['standard', 'nda'], description: 'Deployment confidentiality tier: standard or nda.' }
              }
            },
            execute: function (args) {
              if (sizeSel && args.teamSize) sizeSel.value = String(args.teamSize);
              if (modeSel && args.deployMode) modeSel.value = args.deployMode;
              return { content: [{ type: 'text', text: JSON.stringify(updateScope()) }] };
            }
          });
        } catch (_) {}
      }
    }
  });
})();
