/* ==========================================================================
   DeveloperBee Reactive Motion & Spring Physics Runtime (motion-craft.js)
   - Zero-Lag Native Scroll (Lenis removed to eliminate wheel lag)
   - GPU-Only GSAP ScrollTrigger.batch + fastScrollEnd + ignoreMobileResize
   - Smart Video Viewport Guard (respects hidden/idle TasteSkill panels & pause state)
   - Anime.js Telemetry Counters, Simulator & TasteSkill Shot Choreography
   - Frame-Rate-Independent 2D Damped Spring Physics (cached rects, single transform write)
   ========================================================================== */
(function () {
  'use strict';

  var prefersReduced = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isTouch = window.matchMedia &&
    window.matchMedia('(hover: none), (pointer: coarse)').matches;

  /* ------------------------------------------------------------------------
     1. Frame-Rate-Independent 2D Damped Spring Solver
     ------------------------------------------------------------------------ */
  function createSpring2D(opts) {
    var stiffness = (opts && opts.stiffness) || 260;
    var damping = (opts && opts.damping) || 22;
    var mass = (opts && opts.mass) || 1;
    var x = 0, y = 0, tx = 0, ty = 0, vx = 0, vy = 0;
    var raf = null, lastTime = 0;
    var onUpdate = (opts && opts.onUpdate) || function () {};

    function tick(now) {
      var dt = lastTime ? Math.min((now - lastTime) / 1000, 0.032) : 0.016;
      lastTime = now;
      var ax = (-stiffness * (x - tx) - damping * vx) / mass;
      var ay = (-stiffness * (y - ty) - damping * vy) / mass;
      vx += ax * dt;
      vy += ay * dt;
      x += vx * dt;
      y += vy * dt;
      onUpdate(x, y);

      if (Math.abs(vx) < 0.01 && Math.abs(vy) < 0.01 &&
          Math.abs(tx - x) < 0.01 && Math.abs(ty - y) < 0.01) {
        x = tx; y = ty; vx = 0; vy = 0;
        onUpdate(x, y);
        raf = null;
        lastTime = 0;
        return;
      }
      raf = requestAnimationFrame(tick);
    }

    return {
      set: function (nx, ny) {
        tx = nx;
        ty = ny;
        if (!raf) raf = requestAnimationFrame(tick);
      }
    };
  }

  /* ------------------------------------------------------------------------
     2. Smart Video Viewport Guard (Respects Hidden Tabs & Manual Pause)
     ------------------------------------------------------------------------ */
  function isVideoEligible(v) {
    if (!v || v.dataset.userPaused === '1') return false;
    if (v.closest('[hidden]')) return false;
    var shot = v.closest('.ts-work-shot');
    if (shot && shot.getAttribute('data-state') !== 'on') return false;
    return true;
  }

  function syncReelPlayBtn(vid, isPaused) {
    var card = vid && vid.closest ? vid.closest('.rs-card') : null;
    var btn = card ? card.querySelector('.rs-play-btn') : null;
    if (!btn) return;
    btn.textContent = isPaused ? '▶' : '❚❚';
    btn.setAttribute('aria-label', isPaused ? 'Play reel' : 'Pause reel');
  }

  function initVideoViewportGuard() {
    if (!('IntersectionObserver' in window)) return;
    var videos = document.querySelectorAll('video[autoplay], video[data-autoplay]');
    if (!videos.length) return;

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var v = entry.target;
        if (entry.isIntersecting && isVideoEligible(v)) {
          v.play().catch(function () {});
          syncReelPlayBtn(v, false);
        } else {
          v.pause();
          syncReelPlayBtn(v, true);
        }
      });
    }, { rootMargin: '80px 0px', threshold: 0.12 });

    videos.forEach(function (v) { io.observe(v); });
  }

  /* ------------------------------------------------------------------------
     3. React-Bits Style Spotlight Tracking (Cached Rect on Enter)
     ------------------------------------------------------------------------ */
  function initSpotlights() {
    if (isTouch) return;
    var targets = document.querySelectorAll(
      '.ax-svc-card, .ax-rd-card, .nx-kpi-tile, .ax-tool-card, .rs-card, .ts-hinge-card'
    );
    targets.forEach(function (el) {
      el.classList.add('db-spotlight');
      var rect = null;
      el.addEventListener('mouseenter', function () {
        rect = el.getBoundingClientRect();
      }, { passive: true });
      el.addEventListener('mousemove', function (e) {
        if (!rect) rect = el.getBoundingClientRect();
        el.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
        el.style.setProperty('--my', (e.clientY - rect.top) + 'px');
      }, { passive: true });
      el.addEventListener('mouseleave', function () {
        rect = null;
      }, { passive: true });
    });
  }

  /* ------------------------------------------------------------------------
     4. Magnetic Spring Buttons (Single-Transform 2D Spring, Desktop Only)
     ------------------------------------------------------------------------ */
  function initMagneticButtons() {
    if (prefersReduced || isTouch) return;
    var btns = document.querySelectorAll(
      '.nx-hero-cta .btn-primary, .nav-contact-btn, #dbSimScopeBtn, .ts-stage-cta'
    );
    btns.forEach(function (btn) {
      btn.classList.add('db-magnetic');
      var rect = null;
      var spring = createSpring2D({
        stiffness: 280,
        damping: 22,
        onUpdate: function (x, y) {
          btn.style.transform = 'translate3d(' + x.toFixed(2) + 'px, ' + y.toFixed(2) + 'px, 0)';
        }
      });

      btn.addEventListener('mouseenter', function () {
        rect = btn.getBoundingClientRect();
      }, { passive: true });
      btn.addEventListener('mousemove', function (e) {
        if (!rect) rect = btn.getBoundingClientRect();
        spring.set(
          (e.clientX - (rect.left + rect.width / 2)) * 0.13,
          (e.clientY - (rect.top + rect.height / 2)) * 0.13
        );
      }, { passive: true });
      btn.addEventListener('mouseleave', function () {
        rect = null;
        spring.set(0, 0);
      }, { passive: true });
    });
  }

  /* ------------------------------------------------------------------------
     5. Subtle Spring 3D Tilt on Hero Bee Stage (Single 2D Spring)
     ------------------------------------------------------------------------ */
  function initHeroStageSpring() {
    if (prefersReduced || isTouch) return;
    var stage = document.querySelector('.nx-hero-stage-card');
    if (!stage) return;

    var rect = null;
    var tilt = createSpring2D({
      stiffness: 180,
      damping: 24,
      onUpdate: function (rx, ry) {
        stage.style.transform =
          'perspective(1100px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';
      }
    });

    stage.addEventListener('mouseenter', function () {
      rect = stage.getBoundingClientRect();
    }, { passive: true });
    stage.addEventListener('mousemove', function (e) {
      if (!rect) rect = stage.getBoundingClientRect();
      var ry = ((e.clientX - rect.left) / rect.width - 0.5) * 4.5;
      var rx = -((e.clientY - rect.top) / rect.height - 0.5) * 3.5;
      tilt.set(rx, ry);
    }, { passive: true });
    stage.addEventListener('mouseleave', function () {
      rect = null;
      tilt.set(0, 0);
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     6. Security Cipher Text Scramble on Runtime URL Pills
     ------------------------------------------------------------------------ */
  function scrambleText(el, finalText) {
    if (!el || prefersReduced || !finalText) return;
    var glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_:-';
    var frame = 0;
    var total = 12;
    clearInterval(el._scrambleTimer);
    el._scrambleTimer = setInterval(function () {
      frame += 1;
      var out = '';
      for (var i = 0; i < finalText.length; i++) {
        out += i < (frame / total) * finalText.length
          ? finalText[i]
          : glyphs[Math.floor(Math.random() * glyphs.length)];
      }
      el.textContent = out;
      if (frame >= total) {
        clearInterval(el._scrambleTimer);
        el.textContent = finalText;
      }
    }, 24);
  }

  function initCipherLabels() {
    document.querySelectorAll('.nx-url-pill').forEach(function (pill) {
      pill.dataset.orig = pill.textContent.trim();
      pill.addEventListener('mouseenter', function () {
        scrambleText(pill, (pill.dataset.orig || pill.textContent).trim());
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. Reactive GPU-Only GSAP ScrollTrigger Choreography
     ------------------------------------------------------------------------ */
  function initReactiveScroll() {
    if (prefersReduced) return;
    var gsap = window.gsap;
    var ScrollTrigger = window.ScrollTrigger;
    if (!gsap || !ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    gsap.from('.nx-hero-title, .nx-hero-subtitle, .nx-hero-cta', {
      y: 12,
      duration: 0.55,
      stagger: 0.05,
      ease: 'power2.out',
      force3D: true,
      clearProps: 'transform'
    });

    var leftToast = document.querySelector('.nx-toast--left');
    var rightToast = document.querySelector('.nx-toast--right');
    var beeStage = document.querySelector('.nx-hero-stage-card .nx-bee-stage');
    var marqueeSec = document.querySelector('.client-marquee');
    var isDesktop = window.innerWidth > 960;

    if (leftToast) {
      gsap.to(leftToast, {
        y: -22,
        opacity: 0.4,
        ease: 'none',
        force3D: true,
        scrollTrigger: { trigger: '.nx-hero', start: 'top top', end: 'bottom top', scrub: 0.45, fastScrollEnd: true }
      });
    }
    if (rightToast) {
      gsap.to(rightToast, {
        y: 18,
        opacity: 0.4,
        ease: 'none',
        force3D: true,
        scrollTrigger: { trigger: '.nx-hero', start: 'top top', end: 'bottom top', scrub: 0.45, fastScrollEnd: true }
      });
    }
    if (beeStage && isDesktop) {
      var beeTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.nx-hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.55,
          fastScrollEnd: true
        }
      });
      beeTl
        .to(beeStage, { y: 72, x: -24, scale: 0.88, rotation: -7, force3D: true, ease: 'power1.inOut', duration: 0.55 })
        .to(beeStage, { y: 135, x: -48, scale: 0.74, rotation: 2, opacity: 0.3, force3D: true, ease: 'power1.out', duration: 0.45 });
    }
    if (marqueeSec) {
      gsap.fromTo(
        marqueeSec,
        { y: 18, scale: 0.99 },
        {
          y: 0,
          scale: 1,
          ease: 'none',
          force3D: true,
          scrollTrigger: { trigger: marqueeSec, start: 'top 95%', end: 'top 50%', scrub: 0.45, fastScrollEnd: true }
        }
      );
    }

    ScrollTrigger.batch(
      '.ax-svc-card, .ax-rd-card, .ax-guide-card, .ax-matrix-tile, .rs-card, .ts-hinge-card, .review-card',
      {
        start: 'top 92%',
        once: true,
        onEnter: function (batch) {
          gsap.from(batch, {
            y: 20,
            scale: 0.985,
            duration: 0.46,
            stagger: 0.05,
            ease: 'power2.out',
            force3D: true,
            clearProps: 'transform'
          });
        }
      }
    );
  }

  /* ------------------------------------------------------------------------
     8. Anime.js Telemetry & Simulator Waterfall
     ------------------------------------------------------------------------ */
  function animateSimSteps() {
    if (prefersReduced || typeof window.anime !== 'function') return;
    window.anime({
      targets: '#dbSimSteps li',
      translateX: [-10, 0],
      delay: window.anime.stagger(80),
      duration: 300,
      easing: 'easeOutQuad'
    });
  }

  function initAnimeTelemetry() {
    if (prefersReduced || typeof window.anime !== 'function') return;
    var simRun = document.getElementById('dbSimRunBtn');
    if (simRun) {
      simRun.addEventListener('click', function () {
        var runtime = document.getElementById('dbSimRuntime');
        if (runtime) scrambleText(runtime, runtime.textContent.trim());
        setTimeout(animateSimSteps, 30);
      });
    }
    document.querySelectorAll('#dbSimulator [role="tab"]').forEach(function (tab) {
      tab.addEventListener('click', function () {
        setTimeout(animateSimSteps, 30);
      });
    });
  }

  /* ------------------------------------------------------------------------
     9. TasteSkill Perspective-Hinge + Sliding-Chip Wipe Showcase Switcher
     ------------------------------------------------------------------------ */
  function initTasteShowcase() {
    var deck = document.getElementById('tsShowcaseDeck');
    if (!deck) return;

    var tabBar = deck.querySelector('.ts-work-tabs');
    var chip = deck.querySelector('.ts-tabs-chip > span');
    var tabs = Array.prototype.slice.call(deck.querySelectorAll('.ts-work-tab'));
    var stage = document.getElementById('tsWorkStage');
    var shots = Array.prototype.slice.call(deck.querySelectorAll('.ts-work-shot'));
    var workFrame = deck.querySelector('.ts-work-frame');
    var urlEl = document.getElementById('tsWorkUrl');
    var statusEl = document.getElementById('tsWorkStatus');

    if (workFrame && !prefersReduced && window.gsap && window.ScrollTrigger && window.innerWidth > 960) {
      window.gsap.fromTo(
        workFrame,
        { y: 34, rotateX: 16, scale: 0.91, transformPerspective: 1250 },
        {
          y: 0,
          rotateX: 0,
          scale: 1,
          force3D: true,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: deck,
            start: 'top 92%',
            end: 'top 38%',
            scrub: 0.5,
            fastScrollEnd: true
          }
        }
      );
    }

    var activeIdx = 0;
    function positionChip(btn) {
      if (!tabBar || !chip || !btn) return;
      var barRect = tabBar.getBoundingClientRect();
      var r = btn.getBoundingClientRect();
      if (barRect.width <= 0 || barRect.height <= 0) return;
      var top = Math.max(0, r.top - barRect.top);
      var right = Math.max(0, barRect.right - r.right);
      var bottom = Math.max(0, barRect.bottom - r.bottom);
      var left = Math.max(0, r.left - barRect.left);
      tabBar.setAttribute('data-chip-ready', '1');
      chip.style.clipPath =
        'inset(' + top.toFixed(1) + 'px ' + right.toFixed(1) + 'px ' + bottom.toFixed(1) + 'px ' + left.toFixed(1) + 'px round 999px)';
    }

    function activateTab(nextIdx) {
      if (nextIdx === activeIdx || !tabs[nextIdx] || !shots[nextIdx]) return;
      var prevIdx = activeIdx;
      var dir = nextIdx > prevIdx ? 'next' : 'back';
      activeIdx = nextIdx;

      if (stage) {
        stage.setAttribute('data-dir', dir);
        stage.setAttribute('aria-labelledby', tabs[nextIdx].id);
      }
      tabs.forEach(function (t, i) {
        var on = i === nextIdx;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
      });
      positionChip(tabs[nextIdx]);

      if (urlEl && tabs[nextIdx].dataset.host) {
        urlEl.dataset.orig = tabs[nextIdx].dataset.host;
        urlEl.textContent = tabs[nextIdx].dataset.host;
        scrambleText(urlEl, tabs[nextIdx].dataset.host);
      }
      if (statusEl && tabs[nextIdx].dataset.status) {
        statusEl.textContent = tabs[nextIdx].dataset.status;
      }

      shots.forEach(function (s, i) {
        s.removeAttribute('data-turned');
        if (i === nextIdx) {
          s.setAttribute('data-state', 'on');
          s.setAttribute('data-turned', '1');
          s.querySelectorAll('video').forEach(function (v) { v.play().catch(function () {}); });
          if (!prefersReduced && typeof window.anime === 'function') {
            window.anime({
              targets: s.querySelectorAll('.ts-shot-info > *, .ts-shot-points li'),
              translateY: [10, 0],
              opacity: [0.3, 1],
              delay: window.anime.stagger(35, { start: 120 }),
              duration: 320,
              easing: 'easeOutQuad'
            });
          }
        } else if (i === prevIdx) {
          s.setAttribute('data-state', 'off');
          s.setAttribute('data-turned', '1');
          s.querySelectorAll('video').forEach(function (v) { v.pause(); });
        } else {
          s.setAttribute('data-state', 'idle');
          s.querySelectorAll('video').forEach(function (v) { v.pause(); });
        }
      });
    }

    tabs.forEach(function (btn, idx) {
      btn.addEventListener('click', function () { activateTab(idx); });
      btn.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight') next = (idx + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tabs.length - 1;
        if (next !== null) {
          e.preventDefault();
          tabs[next].focus();
          activateTab(next);
        }
      });
    });

    requestAnimationFrame(function () { positionChip(tabs[activeIdx]); });
    window.addEventListener('resize', function () { positionChip(tabs[activeIdx]); }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     10. Reels Studio Showcase (Category Filter + Sound / Play Controls)
     ------------------------------------------------------------------------ */
  function initReelsStudio() {
    var sec = document.getElementById('reels-studio');
    if (!sec) return;
    var filterBtns = sec.querySelectorAll('[data-reel-filter]');
    var cards = sec.querySelectorAll('.rs-card');

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = btn.getAttribute('data-reel-filter') || 'all';
        filterBtns.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        cards.forEach(function (c) {
          var cats = (c.getAttribute('data-reel-cat') || '').split(/\s+/);
          var show = cat === 'all' || cats.indexOf(cat) !== -1;
          c.hidden = !show;
          var vid = c.querySelector('video');
          var sBtn = c.querySelector('.rs-sound-btn');
          if (vid) {
            if (show && vid.dataset.userPaused !== '1') {
              vid.play().catch(function () {});
              syncReelPlayBtn(vid, false);
            } else {
              vid.pause();
              vid.muted = true;
              syncReelPlayBtn(vid, true);
              if (sBtn) {
                sBtn.classList.remove('is-unmuted');
                sBtn.textContent = '🔇';
                sBtn.setAttribute('aria-pressed', 'false');
              }
            }
          }
        });
        if (window.ScrollTrigger) window.ScrollTrigger.refresh();
      });
    });

    sec.querySelectorAll('.rs-sound-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var card = btn.closest('.rs-card');
        var vid = card ? card.querySelector('video') : null;
        if (!vid) return;
        var willUnmute = vid.muted;
        sec.querySelectorAll('.rs-card video').forEach(function (v) { v.muted = true; });
        sec.querySelectorAll('.rs-sound-btn').forEach(function (b) {
          b.classList.remove('is-unmuted');
          b.textContent = '🔇';
          b.setAttribute('aria-pressed', 'false');
        });
        if (willUnmute) {
          vid.muted = false;
          vid.dataset.userPaused = '0';
          vid.play().catch(function () {});
          syncReelPlayBtn(vid, false);
          btn.classList.add('is-unmuted');
          btn.textContent = '🔊';
          btn.setAttribute('aria-pressed', 'true');
        }
      });
    });

    sec.querySelectorAll('.rs-play-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var card = btn.closest('.rs-card');
        var vid = card ? card.querySelector('video') : null;
        if (!vid) return;
        if (vid.paused) {
          vid.dataset.userPaused = '0';
          vid.play().catch(function () {});
          syncReelPlayBtn(vid, false);
        } else {
          vid.dataset.userPaused = '1';
          vid.pause();
          syncReelPlayBtn(vid, true);
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initVideoViewportGuard();
    initSpotlights();
    initMagneticButtons();
    initHeroStageSpring();
    initCipherLabels();
    initReactiveScroll();
    initAnimeTelemetry();
    initTasteShowcase();
    initReelsStudio();
  });
})();
