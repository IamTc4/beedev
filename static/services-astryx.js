(function () {
  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Top Viewport Scroll Progress Bar */
  var prog = document.getElementById('axScrollProgress');
  if (!prog) {
    prog = document.createElement('div');
    prog.id = 'axScrollProgress';
    prog.className = 'ax-scroll-progress';
    prog.setAttribute('aria-hidden', 'true');
    document.body.prepend(prog);
  }

  var ticking = false;
  function updateScrollChoreography() {
    var docEl = document.documentElement;
    var maxScroll = docEl.scrollHeight - docEl.clientHeight;
    var ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    prog.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';

    /* Scroll-linked 5-Step Process activation when scrolling past .ax-process-section */
    var procSec = document.querySelector('.ax-process-section');
    if (procSec && !procSec.hasAttribute('data-user-locked')) {
      var rect = procSec.getBoundingClientRect();
      var vh = window.innerHeight || 800;
      if (rect.top < vh * 0.75 && rect.bottom > vh * 0.2) {
        var progress = Math.min(1, Math.max(0, (vh * 0.68 - rect.top) / Math.max(240, rect.height * 0.85)));
        var stepIdx = Math.min(4, Math.max(0, Math.floor(progress * 5)));
        setActiveProcessStep(stepIdx, false);
      }
    }
    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(updateScrollChoreography);
      ticking = true;
    }
  }, { passive: true });

  /* 2. Staggered Scroll Reveal */
  var items = document.querySelectorAll('.ax-reveal');
  if (items.length) {
    if (!('IntersectionObserver' in window) || prefersReduced) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
    } else {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var delay = parseInt(el.getAttribute('data-ax-delay') || '0', 10);
          if (delay > 0) el.style.transitionDelay = delay + 'ms';
          el.classList.add('is-visible');
          observer.unobserve(el);
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -24px 0px' });
      items.forEach(function (el) { observer.observe(el); });
    }
  }

  /* 3. Mouse-Tracking Border Spotlight + Live Architecture Pipeline Readout */
  var cards = document.querySelectorAll('.ax-svc-card');
  var archNodes = document.querySelectorAll('.ax-arch-node');
  var archLabel = document.getElementById('axArchActiveName');

  var pipelines = {
    agentic: ['CRM / ERP Trigger', 'MCP RBAC + HITL Gate', 'Multi-Agent Execution', 'Verified State Sync'],
    security: ['LLM / MCP Surface', 'Adversarial Red Team', 'DLP + Zero-Trust Policy', 'DPDP & PQC Report'],
    iot: ['Industrial Sensors', 'Gateway Edge ML (<8ms)', 'Encrypted OT Telemetry', 'Predictive Alert'],
    blockchain: ['AI / IoT Event Hash', 'Smart Contract Rule', 'Immutable Ledger Anchor', 'Auditor Proof'],
    os: ['Tally / ERP / Docs', 'Private DPDP Layer', 'Human Approval Gate', 'Autonomous Ops'],
    bi: ['ERP + API Streams', 'Live ETL & Forecast', 'Anomaly Detection', 'Executive BI View']
  };

  cards.forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });

    card.addEventListener('mouseenter', function () {
      var key = card.getAttribute('data-pillar');
      if (key && pipelines[key] && archNodes.length === 4) {
        if (archLabel) archLabel.textContent = card.querySelector('.ax-svc-title').textContent;
        pipelines[key].forEach(function (txt, idx) {
          archNodes[idx].textContent = txt;
          archNodes[idx].classList.add('is-lit');
        });
      }
    });
  });

  /* 4. Interactive Pillar Category Filter + Mobile Swipe Deck / Stack Toggle */
  var filterBtns = document.querySelectorAll('#services .ax-filter-btn');
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cat = btn.getAttribute('data-filter') || 'all';
      filterBtns.forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      cards.forEach(function (card) {
        var c = card.getAttribute('data-cat') || '';
        var match = cat === 'all' || c.indexOf(cat) !== -1;
        card.classList.toggle('is-filtered-out', !match);
      });
    });
  });

  var deckToggle = document.getElementById('axDeckToggle');
  var svcGrid = document.querySelector('.ax-svc-grid');
  if (deckToggle && svcGrid) {
    deckToggle.setAttribute('aria-expanded', 'false');
    deckToggle.addEventListener('click', function () {
      var expanded = svcGrid.classList.toggle('is-expanded-mobile');
      deckToggle.textContent = expanded ? 'Swipe view' : 'Stack all';
      deckToggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    });
  }

  /* 5. Interactive 5-Step Process Console (Click + Scroll-Synced) */
  var stepTabs = document.querySelectorAll('.ax-step-tab');
  var stepCards = document.querySelectorAll('.ax-process-card');
  var railFill = document.querySelector('.ax-process-rail-fill');

  function setActiveProcessStep(idx, scrollCard) {
    if (!stepCards.length) return;
    stepTabs.forEach(function (t, i) {
      t.classList.toggle('is-active', i === idx);
      t.setAttribute('aria-selected', i === idx ? 'true' : 'false');
    });
    stepCards.forEach(function (c, i) {
      c.classList.toggle('is-active', i === idx);
    });
    if (railFill) {
      railFill.style.transform = 'scaleX(' + ((idx + 1) / stepCards.length).toFixed(2) + ')';
    }
    if (scrollCard && stepCards[idx] && window.innerWidth <= 680) {
      var grid = stepCards[idx].parentElement;
      if (grid) {
        grid.scrollTo({ left: stepCards[idx].offsetLeft - 16, behavior: 'smooth' });
      }
    }
  }

  stepTabs.forEach(function (tab, idx) {
    tab.addEventListener('click', function () {
      var procSec = document.querySelector('.ax-process-section');
      if (procSec) procSec.setAttribute('data-user-locked', '1');
      setActiveProcessStep(idx, true);
    });
  });

  stepCards.forEach(function (card, idx) {
    card.addEventListener('click', function () {
      var procSec = document.querySelector('.ax-process-section');
      if (procSec) procSec.setAttribute('data-user-locked', '1');
      setActiveProcessStep(idx, false);
    });
  });

  /* 6. Case Studies Interactive Prev/Next Buttons + Live Scroll Progress */
  var carousel = document.querySelector('.carousel');
  var prevBtn = document.getElementById('axCasePrev');
  var nextBtn = document.getElementById('axCaseNext');
  var caseProg = document.getElementById('axCaseProgress');

  if (carousel) {
    var syncCarouselBar = function () {
      if (!caseProg) return;
      var max = carousel.scrollWidth - carousel.clientWidth;
      var pct = max > 0 ? Math.max(0.08, carousel.scrollLeft / max) : 1;
      caseProg.style.transform = 'scaleX(' + Math.min(1, pct).toFixed(3) + ')';
    };
    carousel.addEventListener('scroll', syncCarouselBar, { passive: true });

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        carousel.scrollBy({ left: -360, behavior: 'smooth' });
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        carousel.scrollBy({ left: 360, behavior: 'smooth' });
      });
    }
  }

  /* Open first FAQ item by default for progressive disclosure clarity */
  var firstFaq = document.querySelector('.faq-item');
  if (firstFaq) {
    var ans = firstFaq.querySelector('.faq-answer');
    var ic = firstFaq.querySelector('.icon');
    if (ans && !ans.classList.contains('open')) {
      ans.classList.add('open');
      if (ic) ic.textContent = '−';
    }
  }

  /* 7. Interactive Service Recommender (Services Page) & WebMCP Tools */
  var recForm = document.getElementById('servicesRecommenderForm');
  var recRules = {
    automation: {
      name: 'Agentic AI & MCP Automation',
      timeline: '3–4 Weeks',
      week1: 'Click-through workflow map, MCP connector spec, and fixed 40/30/30 milestone quote.',
      link: '/services/agentic-ai-automation'
    },
    analytics: {
      name: 'Data Analytics & Live BI',
      timeline: '2–3 Weeks',
      week1: 'Tally / ERP schema audit, KPI metric dictionary, and live prototype board.',
      link: '/services/data-analytics-bi'
    },
    security: {
      name: 'Cybersecurity & AI Security Audit',
      timeline: '1–2 Weeks',
      week1: 'OWASP LLM red-team scan, RBAC permission review, and prioritized fix report.',
      link: '/services/cybersecurity-ai-audit'
    },
    iot: {
      name: 'IoT & Edge AI Systems',
      timeline: '4–6 Weeks',
      week1: 'Sensor telemetry spec, edge model benchmark, and field POC scope.',
      link: '/services/iot-edge-ai'
    },
    web: {
      name: 'Web, Apps & GEO Launchpad',
      timeline: '2–3 Weeks',
      week1: 'Sub-second Next.js wireframe, Schema.org graph, and AI search metadata.',
      link: '/services/web-apps-geo'
    }
  };

  function computeServiceRecommendation(goal, stack, sensitivity) {
    var base = recRules[goal] || recRules.automation;
    var stackLine = {
      whatsapp: 'Connects WhatsApp Cloud API, Google Sheets & Gmail with clean lead routing.',
      crm: 'Syncs bidirectionally with HubSpot, Zoho, or Salesforce using role-gated webhooks.',
      erp: 'Extracts read-safe Tally, ERP, and SQL records without interrupting billing ops.',
      custom: 'Wraps your existing REST APIs or industrial sensors in typed MCP endpoints.'
    }[stack] || 'Connects cleanly to your existing operational stack.';

    var isNda = sensitivity === 'nda';
    var securityNote = isNda
      ? 'Signed NDA briefing required · Isolated VPC deployment with zero external model retention.'
      : (sensitivity === 'dpdp'
        ? 'DPDP Act consent logs, PII masking, and human sign-off enabled on every action.'
        : 'Standard 40% kickoff / 30% staging / 30% launch split with full Git ownership.');

    return {
      system: base.name,
      timeline: base.timeline,
      week1: base.week1,
      stackIntegration: stackLine,
      governance: securityNote,
      blueprintUrl: base.link,
      bookingUrl: isNda ? 'https://cal.com/developerbee/secret' : 'https://cal.com/developerbee/30min'
    };
  }

  if (recForm) {
    var renderRecommendation = function () {
      var goal = (document.getElementById('svcGoal') || {}).value || 'automation';
      var stack = (document.getElementById('svcStack') || {}).value || 'whatsapp';
      var sens = (document.getElementById('svcSensitivity') || {}).value || 'standard';
      var out = computeServiceRecommendation(goal, stack, sens);

      var nameEl = document.getElementById('recSystemName');
      var timeEl = document.getElementById('recTimeline');
      var listEl = document.getElementById('recDetails');
      var trackEl = document.getElementById('recTrackLink');
      var bookEl = document.getElementById('recBookLink');

      if (nameEl) nameEl.textContent = out.system;
      if (timeEl) timeEl.textContent = out.timeline;
      if (listEl) {
        listEl.innerHTML =
          '<li><strong>Week-1 Deliverable:</strong> ' + out.week1 + '</li>' +
          '<li><strong>Stack Integration:</strong> ' + out.stackIntegration + '</li>' +
          '<li><strong>Governance &amp; IP:</strong> ' + out.governance + '</li>';
      }
      if (trackEl) trackEl.setAttribute('href', out.blueprintUrl);
      if (bookEl) bookEl.setAttribute('href', out.bookingUrl);
    };

    recForm.addEventListener('submit', function (e) {
      e.preventDefault();
      renderRecommendation();
    });
    recForm.addEventListener('change', renderRecommendation);
    renderRecommendation();
  }

  const mc = (typeof document !== 'undefined' && document.modelContext) || (typeof navigator !== 'undefined' && navigator.modelContext);
  if (mc && typeof mc.registerTool === 'function') {
    try {
      mc.registerTool({
        name: 'recommend_service_system',
        title: 'Recommend DeveloperBee Service System',
        description: 'Recommends the right DeveloperBee AI system, timeline, and booking route from bottleneck, stack, and compliance tier.',
        annotations: { readOnlyHint: true },
        inputSchema: {
          type: 'object',
          properties: {
            goal: { type: 'string', enum: ['automation', 'analytics', 'security', 'iot', 'web'], description: 'Primary operational goal: automation, analytics, security, iot, or web.' },
            stack: { type: 'string', enum: ['whatsapp', 'crm', 'erp', 'custom'], description: 'Primary existing software stack: whatsapp, crm, erp, or custom.' },
            sensitivity: { type: 'string', enum: ['standard', 'dpdp', 'nda'], description: 'Data governance and confidentiality level: standard, dpdp, or nda.' }
          },
          required: ['goal']
        },
        execute: function (args) {
          var res = computeServiceRecommendation(args.goal || 'automation', args.stack || 'whatsapp', args.sensitivity || 'standard');
          return { content: [{ type: 'text', text: JSON.stringify(res) }] };
        }
      });
    } catch (_) {}
  }

  /* 8. Tactile 3D Perspective Tilt + Specular Sheen (Desktop Fine Pointer Only) */
  var canHover = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (canHover && !prefersReduced) {
    var tiltCards = document.querySelectorAll('.ax-svc-card, .ax-rd-card, .ax-guide-card, .ax-matrix-tile, .ax-process-card');
    var MAX_TILT = 4.2;

    tiltCards.forEach(function (card) {
      card.classList.add('ax-3d-tilt');

      card.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse') return;
        var rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        var px = (e.clientX - rect.left) / rect.width;
        var py = (e.clientY - rect.top) / rect.height;
        var rotY = (px - 0.5) * (MAX_TILT * 2);
        var rotX = (0.5 - py) * (MAX_TILT * 2);

        card.classList.add('is-tilting');
        card.style.transform =
          'perspective(950px) rotateX(' + rotX.toFixed(2) + 'deg) rotateY(' + rotY.toFixed(2) + 'deg) translateY(-3px)';
        card.style.setProperty('--glare-x', (px * 100).toFixed(1) + '%');
        card.style.setProperty('--glare-y', (py * 100).toFixed(1) + '%');
        card.style.setProperty('--glare-o', '1');
      });

      card.addEventListener('pointerleave', function () {
        card.classList.remove('is-tilting');
        card.style.transform = '';
        card.style.setProperty('--glare-o', '0');
      });
    });
  }

  updateScrollChoreography();
})();
