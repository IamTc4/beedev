/* ==========================================================================
   DeveloperBee Non-Destructive Polish Engine (static/polish-2027.js)
   - Additive only: never interferes with bee-hero.js, rd-motion.js, premium-2027.js
   - Viithiisys-inspired motion:
     1. 2px hairline top scroll progress bar (rAF + transform: scaleX)
     2. Sticky header elevation settle on scroll
     3. Gentle staggered hero H1 line/word reveal (never hides on failure)
     4. Subtle desktop-only parallax drift on existing .p27-float-card badges
     5. Staggered below-the-fold heading & card-grid reveals (IO, once: true)
   - Respects prefers-reduced-motion strictly
   ========================================================================== */
(function () {
  'use strict';
  if (window.__DB_POLISH_2027__) return;
  window.__DB_POLISH_2027__ = true;

  var doc = document;
  var root = doc.documentElement;
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function onReady(fn) {
    if (doc.readyState === 'loading') {
      doc.addEventListener('DOMContentLoaded', fn, { once: true });
    } else {
      fn();
    }
  }

  // 1. Hairline top scroll progress bar + sticky header settle
  function initScrollChrome() {
    if (!doc.querySelector('.polish-progress')) {
      var wrap = doc.createElement('div');
      wrap.className = 'polish-progress';
      wrap.setAttribute('aria-hidden', 'true');
      var bar = doc.createElement('div');
      bar.className = 'polish-progress__bar';
      wrap.appendChild(bar);
      doc.body.insertBefore(wrap, doc.body.firstChild);
    }
    var progBar = doc.querySelector('.polish-progress__bar');
    var header = doc.getElementById('mainHeader');
    var ticking = false;

    function update() {
      var y = window.scrollY || window.pageYOffset || 0;
      var max = Math.max(doc.documentElement.scrollHeight - window.innerHeight, 1);
      var pct = Math.min(Math.max(y / max, 0), 1);
      if (progBar) progBar.style.transform = 'scaleX(' + pct.toFixed(4) + ')';
      if (header) header.classList.toggle('is-polish-scrolled', y > 18);
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();
  }

  // 2. Subtle staggered hero H1 word entrance (only plain text nodes, preserves spans/links)
  function initHeroWordReveal() {
    if (reduced) return;
    var h1 = doc.querySelector('main h1');
    if (!h1 || h1.dataset.polishSplit === '1') return;
    var rect = h1.getBoundingClientRect();
    if (rect.top > (window.innerHeight || 900)) return;
    h1.dataset.polishSplit = '1';

    var wrapped = [];
    function wrapTextNodes(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          var text = child.nodeValue;
          if (!text || !text.trim()) return;
          var frag = doc.createDocumentFragment();
          var parts = text.split(/(\s+)/);
          parts.forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              frag.appendChild(doc.createTextNode(part));
            } else {
              var span = doc.createElement('span');
              span.className = 'polish-word';
              span.textContent = part;
              wrapped.push(span);
              frag.appendChild(span);
            }
          });
          child.parentNode.replaceChild(frag, child);
        } else if (child.nodeType === 1 && child.tagName !== 'BR' && child.tagName !== 'SVG') {
          wrapTextNodes(child);
        }
      });
    }

    wrapTextNodes(h1);
    if (!wrapped.length) return;

    window.requestAnimationFrame(function () {
      wrapped.forEach(function (span, idx) {
        span.style.transitionDelay = Math.min(idx * 38, 320) + 'ms';
        span.classList.add('is-word-in');
      });
    });

    // Guarantee visibility & clear inline delays after animation
    setTimeout(function () {
      wrapped.forEach(function (span) {
        span.classList.add('is-word-in');
        span.style.transitionDelay = '';
      });
    }, 950);
  }

  // 3. Subtle desktop-only parallax drift on hero floating badges
  function initFloatParallax() {
    if (reduced || !finePointer) return;
    var cards = Array.prototype.slice.call(doc.querySelectorAll('.p27-float-card'));
    if (!cards.length) return;
    var hero = doc.getElementById('hero');
    var ticking = false;

    function update() {
      var y = window.scrollY || window.pageYOffset || 0;
      var limit = hero ? hero.offsetHeight + 120 : 900;
      if (y <= limit) {
        var progress = Math.min(Math.max(y / Math.max(limit, 1), 0), 1);
        cards.forEach(function (card, i) {
          var dir = i % 2 === 0 ? -1 : 1;
          var shift = (progress * 14 * dir).toFixed(2);
          card.style.setProperty('translate', '0 ' + shift + 'px');
        });
      }
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });
  }

  // 4. Staggered below-the-fold heading & card-grid reveals
  function initGentleReveals() {
    if (reduced || typeof IntersectionObserver === 'undefined') return;
    root.classList.add('polish-ready');

    var vh = window.innerHeight || 800;
    var observed = [];

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-polished-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -24px 0px' });

    function watch(el, attr) {
      if (el.hasAttribute('data-reveal') || el.closest('[data-reveal],[data-reveal-group],[data-polish-stagger]')) return;
      var r = el.getBoundingClientRect();
      el.setAttribute(attr, '1');
      if (r.top < vh * 0.92) {
        el.classList.add('is-polished-in');
      } else {
        io.observe(el);
        observed.push(el);
      }
    }

    // Also observe any explicit [data-polish-reveal] blocks (e.g. .polish-glass-strip)
    Array.prototype.slice.call(doc.querySelectorAll('[data-polish-reveal]')).forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < vh * 0.94) {
        el.classList.add('is-polished-in');
      } else {
        io.observe(el);
        observed.push(el);
      }
    });

    // Section headings (skip headings inside already-framed CTA/stats blocks)
    Array.prototype.slice.call(doc.querySelectorAll('main section:not(#hero):not(.polish-cta-band):not(.db-stats-block) h2')).forEach(function (el) {
      watch(el, 'data-polish-reveal');
    });

    // Common card grids across index + subpages (only if not already animated)
    Array.prototype.slice.call(doc.querySelectorAll('main .wg-grid-4, main .wg-grid-3, main .wg-grid-2, main .ax-services-grid, main .doc-grid-3')).forEach(function (grid) {
      if (grid.children.length >= 2) watch(grid, 'data-polish-stagger');
    });

    // Sweep elements on fast scroll/hash jumps so nothing ever stays stuck at opacity: 0
    function sweepVisible() {
      var h = window.innerHeight || 800;
      observed.forEach(function (el) {
        if (!el.classList.contains('is-polished-in') && el.getBoundingClientRect().top < h * 1.15) {
          el.classList.add('is-polished-in');
          io.unobserve(el);
        }
      });
    }
    var sweepTick = false;
    window.addEventListener('scroll', function () {
      if (!sweepTick) {
        sweepTick = true;
        window.requestAnimationFrame(function () {
          sweepVisible();
          sweepTick = false;
        });
      }
    }, { passive: true });
    setTimeout(sweepVisible, 600);
    setTimeout(sweepVisible, 1400);
  }

  onReady(function () {
    initScrollChrome();
    initHeroWordReveal();
    initFloatParallax();
    initGentleReveals();
  });
})();
