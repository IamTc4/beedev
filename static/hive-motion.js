(function () {
  'use strict';

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Top Scroll Progress Bar
  const progWrap = document.createElement('div');
  progWrap.className = 'hive-scroll-progress';
  const progBar = document.createElement('div');
  progBar.className = 'hive-scroll-progress-bar';
  progWrap.appendChild(progBar);
  document.body.appendChild(progWrap);

  const updateProgress = () => {
    const docH = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const pct = Math.min(Math.max(window.scrollY / docH, 0), 1);
    progBar.style.transform = `scaleX(${pct.toFixed(4)})`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  // 2. 50% India / 50% Global Region Switcher (syncs Hero + Charts + ROI Calculator)
  const regionBtns = document.querySelectorAll('.hive-region-btn');
  const applyRegion = (region) => {
    const isIndia = region === 'IN';
    regionBtns.forEach((b) => {
      const active = b.getAttribute('data-region') === region;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    document.querySelectorAll('[data-in][data-global]').forEach((el) => {
      el.textContent = el.getAttribute(isIndia ? 'data-in' : 'data-global');
    });
    const roiRadio = document.getElementById(isIndia ? 'curInr' : 'curUsd');
    if (roiRadio && !roiRadio.checked) {
      roiRadio.click();
    }
  };

  regionBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyRegion(btn.getAttribute('data-region') || 'GLOBAL');
    });
  });

  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    applyRegion(tz.includes('Kolkata') || tz.includes('Calcutta') ? 'IN' : 'GLOBAL');
  } catch (_) {}

  // 3. Futuristic Hover Detail HUD Window
  const isTouch = window.matchMedia && window.matchMedia('(hover: none), (pointer: coarse)').matches;
  if (!isTouch && !reducedMotion) {
    const hud = document.createElement('div');
    hud.className = 'hive-hover-hud';
    hud.setAttribute('aria-hidden', 'true');
    hud.innerHTML = '<div class="hive-hover-hud-kicker"></div><div class="hive-hover-hud-title"></div><div class="hive-hover-hud-desc"></div>';
    document.body.appendChild(hud);

    const kEl = hud.querySelector('.hive-hover-hud-kicker');
    const tEl = hud.querySelector('.hive-hover-hud-title');
    const dEl = hud.querySelector('.hive-hover-hud-desc');

    const getHudData = (el) => {
      if (el.classList.contains('nx-toast')) {
        return {
          kicker: '// GUARDED HIVE TELEMETRY',
          title: el.querySelector('strong')?.textContent || 'Active Guardrail',
          desc: (el.querySelector('span:not(.nx-toast-ico)')?.textContent || '') + ' — verified in runtime trace.'
        };
      }
      if (el.classList.contains('ts-hinge-card')) {
        return {
          kicker: el.querySelector('span')?.textContent || '// TRUST METRIC',
          title: el.querySelector('h3')?.textContent || 'Verified Proof',
          desc: el.querySelector('p')?.textContent || ''
        };
      }
      if (el.classList.contains('hive-chart-card')) {
        return {
          kicker: '// EXECUTIVE BENCHMARK',
          title: el.querySelector('h3')?.textContent || 'Benchmark',
          desc: 'Measured across production MCP & SLM deployments (2026).'
        };
      }
      if (el.classList.contains('ax-svc-card')) {
        return {
          kicker: el.querySelector('.ax-svc-tag')?.textContent || '// CONSULTING PILLAR',
          title: el.querySelector('.ax-svc-title')?.textContent || 'Service',
          desc: 'Fixed-milestone sprint · 100% client GitHub & IP custody.'
        };
      }
      if (el.classList.contains('carousel-item') || el.classList.contains('rs-card') || el.classList.contains('ax-process-card')) {
        return {
          kicker: '// VERIFIED SYSTEM & PROCESS',
          title: el.querySelector('h3')?.textContent || 'Case Study',
          desc: el.querySelector('p')?.textContent || 'Red-teamed production architecture.'
        };
      }
      return null;
    };

    const positionHud = (e) => {
      const pad = 16;
      const w = hud.offsetWidth || 300;
      const h = hud.offsetHeight || 110;
      let left = e.clientX + 18;
      let top = e.clientY + 18;
      if (left + w + pad > window.innerWidth) left = e.clientX - w - 18;
      if (top + h + pad > window.innerHeight) top = e.clientY - h - 18;
      hud.style.left = Math.max(pad, left) + 'px';
      hud.style.top = Math.max(pad, top) + 'px';
    };

    document.querySelectorAll('.nx-toast, .ts-hinge-card, .hive-chart-card, .ax-svc-card, .carousel-item, .rs-card, .ax-process-card').forEach((el) => {
      el.addEventListener('pointerenter', (e) => {
        const data = getHudData(el);
        if (!data) return;
        kEl.textContent = data.kicker;
        tEl.textContent = data.title;
        dEl.textContent = data.desc;
        positionHud(e);
        hud.classList.add('is-visible');
      });
      el.addEventListener('pointermove', positionHud);
      el.addEventListener('pointerleave', () => hud.classList.remove('is-visible'));
    });
  }

  // 4. Scroll-Linked Chart Bar & Card Reveal Transitions
  if (!reducedMotion && 'IntersectionObserver' in window) {
    const bars = document.querySelectorAll('.hive-bar-fill');
    bars.forEach((b) => {
      b.dataset.targetWidth = b.style.width || '80%';
      b.style.width = '0%';
      b.style.transition = 'width 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.querySelectorAll('.hive-bar-fill').forEach((b) => {
          b.style.width = b.dataset.targetWidth || '80%';
        });
        io.unobserve(entry.target);
      });
    }, { threshold: 0.25 });
    document.querySelectorAll('.hive-chart-card').forEach((c) => io.observe(c));
  }
})();
