/* DeveloperBee Project Homepage Runtime — Skeleton Loaders, Optimistic UI, Empty States, Mobile Nav & Smooth Transitions */
(function () {
  'use strict';

  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function renderSkeletonHTML(rows) {
    var count = rows || 3;
    var html = '<div class="ph-skeleton-stack" aria-busy="true" aria-label="Loading preview">';
    html += '<div class="ph-skeleton ph-skeleton-title"></div>';
    for (var i = 0; i < count; i++) {
      html += '<div class="ph-skeleton ph-skeleton-block"></div>';
    }
    html += '<div class="ph-skeleton ph-skeleton-line ph-skeleton-line--short"></div>';
    html += '</div>';
    return html;
  }

  function withSkeleton(containerEl, renderFn, delayMs) {
    if (!containerEl || typeof renderFn !== 'function') return;
    var wait = prefersReduced ? 0 : (typeof delayMs === 'number' ? delayMs : 180);
    if (wait === 0) {
      containerEl.innerHTML = renderFn();
      containerEl.classList.remove('ph-pane-in');
      return;
    }
    containerEl.innerHTML = renderSkeletonHTML(3);
    window.clearTimeout(containerEl._phTimer);
    containerEl._phTimer = window.setTimeout(function () {
      containerEl.innerHTML = renderFn();
      containerEl.classList.remove('ph-pane-in');
      void containerEl.offsetWidth;
      containerEl.classList.add('ph-pane-in');
    }, wait);
  }

  function optimisticAction(btnEl, statusEl, pendingText, confirmedText, onConfirm) {
    if (!btnEl || !statusEl) return;
    btnEl.disabled = true;
    statusEl.setAttribute('data-opt-status', 'pending');
    statusEl.textContent = pendingText || 'Syncing state...';
    if (typeof onConfirm === 'function') {
      try { onConfirm(); } catch (e) {}
    }
    var delay = prefersReduced ? 60 : 420;
    window.setTimeout(function () {
      statusEl.setAttribute('data-opt-status', 'confirmed');
      statusEl.textContent = confirmedText || 'Confirmed';
      btnEl.disabled = false;
    }, delay);
  }

  function renderEmptyState(containerEl, opts) {
    if (!containerEl) return;
    var title = (opts && opts.title) || 'No matching items';
    var message = (opts && opts.message) || 'Try clearing your active filter or search query to inspect all scenarios.';
    var actionLabel = (opts && opts.actionLabel) || 'Reset filters';
    containerEl.innerHTML =
      '<div class="ph-empty-state ph-pane-in">' +
        '<div class="ph-empty-icon" aria-hidden="true">' +
          '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
            '<circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>' +
          '</svg>' +
        '</div>' +
        '<h3>' + title + '</h3>' +
        '<p>' + message + '</p>' +
        '<button type="button" class="bz-btn-secondary ph-empty-reset">' + actionLabel + '</button>' +
      '</div>';
    var resetBtn = containerEl.querySelector('.ph-empty-reset');
    if (resetBtn && opts && typeof opts.onReset === 'function') {
      resetBtn.addEventListener('click', opts.onReset);
    }
  }

  function initMobileNav() {
    var header = document.querySelector('.bz-nav');
    if (!header) return;
    var inner = header.querySelector('.bz-nav-inner');
    var links = header.querySelector('.bz-nav-links');
    if (!inner || !links || header.querySelector('.ph-mobile-toggle')) return;

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ph-mobile-toggle';
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Toggle navigation menu');
    btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"></line><line x1="4" y1="12" x2="20" y2="12"></line><line x1="4" y1="17" x2="20" y2="17"></line></svg>';

    var drawer = document.createElement('nav');
    drawer.className = 'ph-mobile-drawer';
    drawer.setAttribute('aria-label', 'Mobile navigation');
    links.querySelectorAll('a').forEach(function (a) {
      var clone = a.cloneNode(true);
      clone.className = a.classList.contains('bz-nav-cta') ? 'bz-nav-cta' : '';
      drawer.appendChild(clone);
    });

    btn.addEventListener('click', function () {
      var open = drawer.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    inner.appendChild(btn);
    header.appendChild(drawer);
  }

  function initSmoothTransitions() {
    var main = document.querySelector('.bz-main');
    if (main && !prefersReduced) {
      main.classList.add('ph-enter');
    }
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var id = anchor.getAttribute('href').slice(1);
        var target = id ? document.getElementById(id) : null;
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
        }
      });
    });
  }

  function initScrollEffects() {
    if (prefersReduced) {
      document.querySelectorAll('.ph-reveal, [data-reveal]').forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    if (!document.querySelector('.ph-scroll-progress')) {
      var bar = document.createElement('div');
      bar.className = 'ph-scroll-progress';
      bar.setAttribute('aria-hidden', 'true');
      document.body.appendChild(bar);

      var ticking = false;
      function updateScroll() {
        var doc = document.documentElement;
        var max = doc.scrollHeight - window.innerHeight;
        var ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        bar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';

        document.querySelectorAll('[data-parallax]').forEach(function (el) {
          var speed = parseFloat(el.getAttribute('data-parallax')) || 0.08;
          var rect = el.getBoundingClientRect();
          var offset = (rect.top - window.innerHeight * 0.5) * speed;
          el.style.transform = 'translate3d(0, ' + offset.toFixed(1) + 'px, 0)';
        });
        ticking = false;
      }

      window.addEventListener('scroll', function () {
        if (!ticking) {
          window.requestAnimationFrame(updateScroll);
          ticking = true;
        }
      }, { passive: true });
      updateScroll();
    }

    var targets = document.querySelectorAll('.bz-section, .bz-stat-item, .bz-arch-item, .rw-guide-btn, .ph-reveal, [data-reveal]');
    targets.forEach(function (el) {
      if (!el.classList.contains('ph-reveal')) el.classList.add('ph-reveal');
    });

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

      targets.forEach(function (el) { io.observe(el); });
    } else {
      targets.forEach(function (el) { el.classList.add('is-visible'); });
    }
  }

  function initVideoAutoplay() {
    var videos = document.querySelectorAll('video');
    if (!videos.length) return;

    videos.forEach(function (v) {
      v.playsInline = true;
      v.setAttribute('playsinline', '');
      if (!v.hasAttribute('loop')) {
        v.loop = true;
      }
    });

    if (prefersReduced || !('IntersectionObserver' in window)) return;

    var vio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var vid = entry.target;
        if (entry.isIntersecting) {
          var p = vid.play();
          if (p && typeof p.catch === 'function') p.catch(function () {});
        } else {
          if (!vid.paused) vid.pause();
        }
      });
    }, { threshold: 0.35 });

    videos.forEach(function (v) { vio.observe(v); });
  }

  window.ProjectHome = {
    withSkeleton: withSkeleton,
    optimisticAction: optimisticAction,
    renderEmptyState: renderEmptyState,
    renderSkeletonHTML: renderSkeletonHTML
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initMobileNav();
      initSmoothTransitions();
      initScrollEffects();
      initVideoAutoplay();
    });
  } else {
    initMobileNav();
    initSmoothTransitions();
    initScrollEffects();
    initVideoAutoplay();
  }
})();
