/* ==========================================================================
   DeveloperBee Index Redesign — Motion & Media Engine (static/rd-motion.js)
   - Self-hosted GSAP + ScrollTrigger (static/vendor/) with native IO fallback
   - Safe fallback: html.rd-js added only when JS runs; content never stays hidden
   - Staggered reveals: [data-reveal], [data-reveal-group]
   - Transform-only parallax: [data-parallax="0.08"]
   - Section mood transitions: [data-mood="ink|paper|teal|lilac|pollen"]
   - Scroll-linked storytelling (NO pinning / NO scroll hijacking):
       [data-story] + [data-story-step] (auto-detects attack demo & sample report)
   - Hover / press micro-feedback: .btn, .rd-hex, .rd-card, [data-interactive]
   - Lazy video loader & play/pause toggle: figure.rd-video
   - prefers-reduced-motion: fade only, zero transforms/parallax, no autoplay
   ========================================================================== */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  var win = window;

  // Guard against double initialization
  if (win.__RD_MOTION_INIT__) return;
  win.__RD_MOTION_INIT__ = true;

  var reduceMQ = win.matchMedia
    ? win.matchMedia('(prefers-reduced-motion: reduce)')
    : { matches: false };
  var finePointerMQ = win.matchMedia
    ? win.matchMedia('(hover: hover) and (pointer: fine)')
    : { matches: true };

  function isReducedMotion() {
    return !!(reduceMQ && reduceMQ.matches);
  }

  function hasGSAP() {
    return typeof win.gsap !== 'undefined';
  }

  function hasScrollTrigger() {
    return hasGSAP() && typeof win.ScrollTrigger !== 'undefined';
  }

  // Inject minimal base styles at the top of <head> so redesign.css always wins
  function injectBaseStyles() {
    if (doc.getElementById('rd-motion-base')) return;
    var style = doc.createElement('style');
    style.id = 'rd-motion-base';
    style.textContent =
      '.rd-js [data-reveal]:not(.is-revealed),' +
      '.rd-js [data-reveal-group] > :not(.is-revealed){opacity:0;transform:translate3d(0,22px,0);}' +
      '.rd-js [data-reveal].is-revealed,' +
      '.rd-js [data-reveal-group] > .is-revealed{opacity:1;transform:translate3d(0,0,0);transition:opacity .55s cubic-bezier(.22,1,.36,1),transform .55s cubic-bezier(.22,1,.36,1);}' +
      '.rd-js [data-parallax]{transform:translate3d(0,var(--rd-py,0px),0);}' +
      '[data-story-progress-bar]{transform-origin:left center;transform:scaleX(var(--rd-story-progress,0));}' +
      '@media(prefers-reduced-motion:reduce){' +
      '.rd-js [data-reveal]:not(.is-revealed),.rd-js [data-reveal-group] > :not(.is-revealed){opacity:0;transform:none!important;}' +
      '.rd-js [data-reveal].is-revealed,.rd-js [data-reveal-group] > .is-revealed{opacity:1;transform:none!important;transition:opacity .25s ease!important;}' +
      '.rd-js [data-parallax]{transform:none!important;}' +
      '}';
    var head = doc.head || doc.getElementsByTagName('head')[0];
    if (head) {
      head.insertBefore(style, head.firstChild);
    }
  }

  function markRevealed(el) {
    if (!el || el.classList.contains('is-revealed')) return;
    el.classList.add('is-revealed');
  }

  function revealAll() {
    var nodes = doc.querySelectorAll('[data-reveal], [data-reveal-group] > *');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      el.classList.add('is-revealed');
      el.style.opacity = '';
      el.style.transform = '';
      el.style.willChange = '';
    }
  }

  function isInInitialViewport(el) {
    var rect = el.getBoundingClientRect();
    var vh = win.innerHeight || root.clientHeight || 800;
    return rect.top < vh * 0.96 && rect.bottom > 0;
  }

  // --------------------------------------------------------------------------
  // 1. Staggered Reveals ([data-reveal] & [data-reveal-group])
  // --------------------------------------------------------------------------
  function initReveals() {
    var reduced = isReducedMotion();
    var useGSAP = hasScrollTrigger();

    var groups = Array.prototype.slice.call(doc.querySelectorAll('[data-reveal-group]'));
    var groupChildrenSet = typeof Set !== 'undefined' ? new Set() : null;

    groups.forEach(function (group) {
      var children = Array.prototype.slice.call(group.children).filter(function (c) {
        return c.nodeType === 1 && c.tagName !== 'SCRIPT' && c.tagName !== 'STYLE';
      });
      if (!children.length) return;
      if (groupChildrenSet) {
        children.forEach(function (c) { groupChildrenSet.add(c); });
      }

      function animateGroup() {
        if (group.dataset.rdGroupDone === '1') return;
        group.dataset.rdGroupDone = '1';

        if (reduced) {
          children.forEach(function (child) {
            markRevealed(child);
          });
          return;
        }

        if (useGSAP) {
          win.gsap.fromTo(
            children,
            { opacity: 0, y: 22 },
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
              stagger: 0.08,
              ease: 'power2.out',
              overwrite: 'auto',
              onStart: function () {
                children.forEach(function (c) { c.style.willChange = 'transform, opacity'; });
              },
              onComplete: function () {
                children.forEach(function (c) {
                  markRevealed(c);
                  c.style.willChange = '';
                  c.style.transform = '';
                  c.style.opacity = '';
                });
              }
            }
          );
        } else {
          children.forEach(function (child, idx) {
            win.setTimeout(function () {
              markRevealed(child);
            }, idx * 75);
          });
        }
      }

      if (isInInitialViewport(group)) {
        animateGroup();
      } else if (useGSAP) {
        win.ScrollTrigger.create({
          trigger: group,
          start: 'top 88%',
          once: true,
          onEnter: animateGroup
        });
      } else if ('IntersectionObserver' in win) {
        var io = new IntersectionObserver(
          function (entries) {
            for (var i = 0; i < entries.length; i++) {
              if (entries[i].isIntersecting) {
                animateGroup();
                io.disconnect();
                break;
              }
            }
          },
          { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
        );
        io.observe(group);
      } else {
        animateGroup();
      }
    });

    // Standalone [data-reveal] items not already controlled by a [data-reveal-group]
    var standalone = Array.prototype.slice.call(doc.querySelectorAll('[data-reveal]')).filter(function (el) {
      if (groupChildrenSet && groupChildrenSet.has(el)) return false;
      if (el.parentElement && el.parentElement.hasAttribute('data-reveal-group')) return false;
      return true;
    });

    var pendingStandalone = [];
    standalone.forEach(function (el) {
      if (isInInitialViewport(el)) {
        markRevealed(el);
      } else {
        pendingStandalone.push(el);
      }
    });

    if (!pendingStandalone.length) return;

    if (reduced) {
      if ('IntersectionObserver' in win) {
        var redIO = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                markRevealed(entry.target);
                redIO.unobserve(entry.target);
              }
            });
          },
          { rootMargin: '0px 0px -5% 0px', threshold: 0.02 }
        );
        pendingStandalone.forEach(function (el) { redIO.observe(el); });
      } else {
        pendingStandalone.forEach(markRevealed);
      }
      return;
    }

    if (useGSAP && typeof win.ScrollTrigger.batch === 'function') {
      win.ScrollTrigger.batch(pendingStandalone, {
        start: 'top 90%',
        once: true,
        onEnter: function (batch) {
          win.gsap.fromTo(
            batch,
            { opacity: 0, y: 22 },
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
              stagger: 0.06,
              ease: 'power2.out',
              overwrite: 'auto',
              onComplete: function () {
                batch.forEach(function (el) {
                  markRevealed(el);
                  el.style.transform = '';
                  el.style.opacity = '';
                });
              }
            }
          );
        }
      });
    } else if ('IntersectionObserver' in win) {
      var itemIO = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              markRevealed(entry.target);
              itemIO.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
      );
      pendingStandalone.forEach(function (el) { itemIO.observe(el); });
    } else {
      pendingStandalone.forEach(markRevealed);
    }

    // Safety sweep: ensure anything scrolled past is always revealed
    var sweepScheduled = false;
    function sweepPassedReveals() {
      sweepScheduled = false;
      var vh = win.innerHeight || root.clientHeight || 800;
      var unrevealed = doc.querySelectorAll('[data-reveal]:not(.is-revealed), [data-reveal-group] > :not(.is-revealed)');
      for (var i = 0; i < unrevealed.length; i++) {
        var r = unrevealed[i].getBoundingClientRect();
        if (r.top < vh * 0.92) {
          markRevealed(unrevealed[i]);
        }
      }
    }
    win.addEventListener('scroll', function () {
      if (!sweepScheduled) {
        sweepScheduled = true;
        win.requestAnimationFrame(sweepPassedReveals);
      }
    }, { passive: true });
  }

  // --------------------------------------------------------------------------
  // 2. Transform-Only Parallax ([data-parallax="0.08"])
  // --------------------------------------------------------------------------
  function initParallax() {
    var items = Array.prototype.slice.call(doc.querySelectorAll('[data-parallax]'));
    if (!items.length) return;

    if (isReducedMotion()) {
      items.forEach(function (el) {
        el.style.setProperty('--rd-py', '0px');
      });
      return;
    }

    var useGSAP = hasScrollTrigger();

    if (useGSAP) {
      items.forEach(function (el) {
        var raw = parseFloat(el.getAttribute('data-parallax'));
        var factor = isNaN(raw) ? 0.08 : Math.max(-0.35, Math.min(0.35, raw));
        var triggerEl = el.closest('section') || el;
        var setY = win.gsap.quickSetter(el, 'y', 'px');

        win.ScrollTrigger.create({
          trigger: triggerEl,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
          onUpdate: function (self) {
            var vh = win.innerHeight || 800;
            var offset = Math.round((self.progress - 0.5) * vh * factor * 2 * 10) / 10;
            setY(offset);
          }
        });
      });
      return;
    }

    // Native rAF fallback when GSAP is unavailable
    var ticking = false;
    function updateNativeParallax() {
      ticking = false;
      var vh = win.innerHeight || 800;
      for (var i = 0; i < items.length; i++) {
        var el = items[i];
        var raw = parseFloat(el.getAttribute('data-parallax'));
        var factor = isNaN(raw) ? 0.08 : Math.max(-0.35, Math.min(0.35, raw));
        var rect = (el.closest('section') || el).getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > vh) continue;
        var progress = (vh - rect.top) / (vh + rect.height);
        var offset = Math.round((progress - 0.5) * vh * factor * 2 * 10) / 10;
        el.style.setProperty('--rd-py', offset + 'px');
      }
    }

    win.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        win.requestAnimationFrame(updateNativeParallax);
      }
    }, { passive: true });
    updateNativeParallax();
  }

  // --------------------------------------------------------------------------
  // 3. Section Mood Transitions ([data-mood])
  // --------------------------------------------------------------------------
  function initMoodTransitions() {
    var sections = Array.prototype.slice.call(doc.querySelectorAll('[data-mood]'));
    if (!sections.length) return;

    var reduced = isReducedMotion();
    var currentMood = '';

    function activateMood(sec) {
      var mood = sec.getAttribute('data-mood') || '';
      if (!mood) return;
      if (mood !== currentMood) {
        currentMood = mood;
        root.setAttribute('data-current-mood', mood);
        if (doc.body) doc.body.setAttribute('data-current-mood', mood);
        try {
          win.dispatchEvent(new CustomEvent('rd:mood', {
            detail: { mood: mood, id: sec.id || '', element: sec }
          }));
        } catch (_) {}
      }
      sections.forEach(function (s) {
        s.classList.toggle('rd-mood-active', s === sec);
      });
    }

    // Set initial mood from first visible section
    activateMood(sections[0]);

    if (hasScrollTrigger()) {
      sections.forEach(function (sec, idx) {
        win.ScrollTrigger.create({
          trigger: sec,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: function () { activateMood(sec); },
          onEnterBack: function () { activateMood(sec); }
        });

        // Subtle entrance progress CSS var (0..1) for background blend / hex wipe
        if (!reduced && idx > 0) {
          win.ScrollTrigger.create({
            trigger: sec,
            start: 'top 95%',
            end: 'top 35%',
            scrub: true,
            onUpdate: function (self) {
              sec.style.setProperty('--rd-mood-progress', self.progress.toFixed(3));
            }
          });
        } else {
          sec.style.setProperty('--rd-mood-progress', '1');
        }
      });
      return;
    }

    // IntersectionObserver fallback
    if ('IntersectionObserver' in win) {
      var moodIO = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              activateMood(entry.target);
              entry.target.style.setProperty('--rd-mood-progress', '1');
            }
          });
        },
        { rootMargin: '-40% 0px -40% 0px', threshold: 0 }
      );
      sections.forEach(function (sec) { moodIO.observe(sec); });
    }
  }

  // --------------------------------------------------------------------------
  // 4. Scroll-Linked Storytelling (Attack Demo & Sample Report — NO pinning)
  // --------------------------------------------------------------------------
  function initStorytelling() {
    var containers = Array.prototype.slice.call(doc.querySelectorAll('[data-story]'));

    // Also auto-detect standard attack demo / sample report sections if not tagged with data-story
    var fallbackIds = ['mcp-attack-lab', 'attack-demo', 'live-attack-demo', 'sample-report', 'report-sample'];
    fallbackIds.forEach(function (id) {
      var el = doc.getElementById(id);
      if (el && containers.indexOf(el) === -1) {
        containers.push(el);
      }
    });

    if (!containers.length) return;

    containers.forEach(function (container) {
      var steps = Array.prototype.slice.call(
        container.querySelectorAll('[data-story-step], [data-step], .rd-story-step, .rd-report-step, .rd-attack-step')
      );
      if (!steps.length) return;

      var lastActive = -1;

      function applyProgress(progress) {
        var clamped = Math.max(0, Math.min(1, progress));
        container.style.setProperty('--rd-story-progress', clamped.toFixed(3));

        var idx = Math.min(steps.length - 1, Math.floor(clamped * steps.length));
        if (idx === lastActive) return;
        lastActive = idx;

        for (var i = 0; i < steps.length; i++) {
          var step = steps[i];
          var isActive = i === idx;
          var isDone = i < idx;
          step.classList.toggle('is-step-active', isActive);
          step.classList.toggle('is-step-done', isDone);
          if (isActive) {
            step.setAttribute('aria-current', 'step');
          } else {
            step.removeAttribute('aria-current');
          }
        }
      }

      // Initialize first step active so it's readable before scrolling
      applyProgress(0);

      if (hasScrollTrigger()) {
        win.ScrollTrigger.create({
          trigger: container,
          start: 'top 72%',
          end: 'bottom 45%',
          scrub: true,
          onUpdate: function (self) {
            applyProgress(self.progress);
          }
        });
      } else {
        var ticking = false;
        function updateNativeStory() {
          ticking = false;
          var rect = container.getBoundingClientRect();
          var vh = win.innerHeight || 800;
          var startY = vh * 0.72;
          var endY = vh * 0.45 - rect.height;
          var span = startY - endY;
          if (span <= 0) return;
          var p = (startY - rect.top) / span;
          applyProgress(p);
        }
        win.addEventListener('scroll', function () {
          if (!ticking) {
            ticking = true;
            win.requestAnimationFrame(updateNativeStory);
          }
        }, { passive: true });
        updateNativeStory();
      }
    });
  }

  // --------------------------------------------------------------------------
  // 5. Hover / Press Micro-Feedback (.btn, .rd-hex, .rd-card, [data-interactive])
  // --------------------------------------------------------------------------
  function initMicroFeedback() {
    var SELECTOR = '.btn, .rd-btn, .rd-hex, .rd-card, .ax-rd-card, [data-interactive]';
    var activeHover = null;
    var activePress = null;
    var rafHover = 0;

    function matchInteractive(target) {
      if (!target || typeof target.closest !== 'function') return null;
      return target.closest(SELECTOR);
    }

    doc.addEventListener('pointerover', function (e) {
      if (!finePointerMQ.matches || isReducedMotion()) return;
      var el = matchInteractive(e.target);
      if (el === activeHover) return;
      if (activeHover) activeHover.classList.remove('is-hovered');
      activeHover = el;
      if (activeHover) activeHover.classList.add('is-hovered');
    }, { passive: true });

    doc.addEventListener('pointerout', function (e) {
      if (!activeHover) return;
      var related = matchInteractive(e.relatedTarget);
      if (related !== activeHover) {
        activeHover.classList.remove('is-hovered');
        activeHover = null;
      }
    }, { passive: true });

    doc.addEventListener('pointermove', function (e) {
      if (!activeHover || !finePointerMQ.matches || isReducedMotion()) return;
      if (rafHover) return;
      var target = activeHover;
      var cx = e.clientX;
      var cy = e.clientY;
      rafHover = win.requestAnimationFrame(function () {
        rafHover = 0;
        var r = target.getBoundingClientRect();
        if (r.width > 0 && r.height > 0) {
          var px = Math.max(0, Math.min(100, ((cx - r.left) / r.width) * 100));
          var py = Math.max(0, Math.min(100, ((cy - r.top) / r.height) * 100));
          target.style.setProperty('--rd-hover-x', px.toFixed(1) + '%');
          target.style.setProperty('--rd-hover-y', py.toFixed(1) + '%');
        }
      });
    }, { passive: true });

    doc.addEventListener('pointerdown', function (e) {
      var el = matchInteractive(e.target);
      if (!el) return;
      if (activePress) activePress.classList.remove('is-pressed');
      activePress = el;
      activePress.classList.add('is-pressed');
    }, { passive: true });

    function clearPress() {
      if (activePress) {
        activePress.classList.remove('is-pressed');
        activePress = null;
      }
    }

    win.addEventListener('pointerup', clearPress, { passive: true });
    win.addEventListener('pointercancel', clearPress, { passive: true });
  }

  // --------------------------------------------------------------------------
  // 6. Lazy Video Loader & Play/Pause Toggle (figure.rd-video)
  // --------------------------------------------------------------------------
  function initVideos() {
    var figures = Array.prototype.slice.call(doc.querySelectorAll('figure.rd-video'));
    if (!figures.length) return;

    var reduced = isReducedMotion();

    function loadVideoSource(video, fig) {
      if (!video) return false;
      var dataSrc = video.getAttribute('data-src');
      if (dataSrc && !video.getAttribute('src')) {
        video.setAttribute('src', dataSrc);
        video.dataset.loaded = '1';
        if (fig) fig.classList.add('is-loaded');
        try { video.load(); } catch (_) {}
        return true;
      }
      return !!video.getAttribute('src');
    }

    function syncToggleUI(fig, video, btn) {
      var playing = video && !video.paused && !video.ended;
      if (fig) {
        fig.classList.toggle('is-playing', playing);
        fig.classList.toggle('is-paused', !playing);
      }
      if (btn) {
        btn.setAttribute('aria-label', playing ? 'Pause video' : 'Play video');
        btn.setAttribute('aria-pressed', playing ? 'true' : 'false');
        btn.setAttribute('data-state', playing ? 'playing' : 'paused');
        var labelEl = btn.querySelector('[data-toggle-label]');
        if (labelEl) {
          labelEl.textContent = playing ? 'Pause' : 'Play';
        }
      }
    }

    // Wire each figure + toggle button
    figures.forEach(function (fig) {
      var video = fig.querySelector('video');
      var btn = fig.querySelector('.rd-video-toggle');
      if (!video) return;

      // Ensure muted + playsinline for autoplay compatibility
      video.muted = true;
      video.playsInline = true;
      video.setAttribute('playsinline', '');

      // Initial UI state (paused until playing)
      syncToggleUI(fig, video, btn);

      video.addEventListener('play', function () { syncToggleUI(fig, video, btn); });
      video.addEventListener('pause', function () { syncToggleUI(fig, video, btn); });
      video.addEventListener('ended', function () { syncToggleUI(fig, video, btn); });

      if (btn) {
        btn.addEventListener('click', function () {
          if (video.paused || video.ended) {
            delete video.dataset.userPaused;
            loadVideoSource(video, fig);
            var p = video.play();
            if (p && typeof p.catch === 'function') {
              p.catch(function () { syncToggleUI(fig, video, btn); });
            }
          } else {
            video.dataset.userPaused = '1';
            video.pause();
          }
        });
      }
    });

    if (!('IntersectionObserver' in win)) {
      if (!reduced) {
        figures.forEach(function (fig) {
          var v = fig.querySelector('video');
          if (v && !v.closest('[hidden]')) {
            loadVideoSource(v, fig);
            v.play().catch(function () {});
          }
        });
      }
      return;
    }

    // Observer A: Lazy-load video source when within 300px of the viewport
    var loadIO = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var fig = entry.target;
          var video = fig.querySelector('video');
          if (!video) return;
          if (video.closest('[hidden]')) return;

          // In reduced-motion mode, keep poster + play button without eager autoplay/download
          if (!reduced) {
            loadVideoSource(video, fig);
            loadIO.unobserve(fig);
          }
        });
      },
      { rootMargin: '300px 0px 300px 0px', threshold: 0.01 }
    );

    // Observer B: Autoplay muted when visible, pause when out of view
    var playIO = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          var fig = entry.target;
          var video = fig.querySelector('video');
          if (!video) return;

          if (entry.isIntersecting) {
            if (reduced || video.dataset.userPaused === '1' || video.closest('[hidden]')) {
              return;
            }
            loadVideoSource(video, fig);
            var p = video.play();
            if (p && typeof p.catch === 'function') {
              p.catch(function () {});
            }
          } else {
            if (!video.paused) {
              video.pause();
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    figures.forEach(function (fig) {
      loadIO.observe(fig);
      playIO.observe(fig);
    });
  }

  // --------------------------------------------------------------------------
  // Bootstrap
  // --------------------------------------------------------------------------
  function boot() {
    try {
      injectBaseStyles();
      root.classList.add('rd-js');

      if (hasScrollTrigger()) {
        win.gsap.registerPlugin(win.ScrollTrigger);
      }

      initReveals();
      initParallax();
      initMoodTransitions();
      initStorytelling();
      initMicroFeedback();
      initVideos();

      if (hasScrollTrigger()) {
        // Refresh once fonts / images settle
        win.addEventListener('load', function () {
          try { win.ScrollTrigger.refresh(); } catch (_) {}
        }, { once: true });
      }
    } catch (err) {
      // Never leave content hidden if anything fails
      revealAll();
      if (win.console && console.warn) {
        console.warn('[rd-motion] fallback reveal due to error:', err);
      }
    }
  }

  // Expose lightweight public API for other redesign modules
  win.RDMotion = {
    version: '1.0.0',
    isReducedMotion: isReducedMotion,
    revealAll: revealAll,
    refresh: function () {
      if (hasScrollTrigger()) {
        try { win.ScrollTrigger.refresh(); } catch (_) {}
      }
    }
  };

  if (doc.readyState === 'loading') {
    doc.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
