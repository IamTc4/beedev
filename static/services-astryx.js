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
  var filterBtns = document.querySelectorAll('.ax-filter-btn');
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
    deckToggle.addEventListener('click', function () {
      var expanded = svcGrid.classList.toggle('is-expanded-mobile');
      deckToggle.textContent = expanded ? 'Swipe view' : 'Stack all';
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

  updateScrollChoreography();
})();
