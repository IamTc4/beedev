(function () {
  'use strict';

  const STORAGE_SEEN = 'db_bee_seen_v1';
  const CAL_URL = 'https://cal.com/developerbee/30min';
  const WA_BASE = 'https://wa.me/917021975373?text=';
  const WA_STANDARD = "Hi Sharvil, I'd like to book the free 30-minute system & AI security review.";
  const SCRIPT_SRC = (document.currentScript && document.currentScript.src) || '';
  const ASSET_BASE = SCRIPT_SRC
    ? SCRIPT_SRC.replace(/static\/bee-assistant\.js(?:\?.*)?$/i, '')
    : (/\/(?:blogs|services|projects|geo|regions|tools|compare)\//i.test(location.pathname) ? '../' : '');
  const BEE_WAVING_SRC = `${ASSET_BASE}static/bee-waving.webp`;
  const AVATAR_SRC = `${ASSET_BASE}static/bee3d/bee-avatar-64.webp`;
  const AVATAR_FALLBACK = `${ASSET_BASE}bee.webp`;
  const CATALOG_URL = `${ASSET_BASE}static/bee-catalog.json`;
  const GREETING_TEXT = "Hi, I'm Bee. What are you looking for?";
  const RETURNING_TEXT = 'Welcome back. Pick a topic below or type your question.';

  const CHIPS = [
    'Software for my business',
    'Build my startup product',
    'AI automation',
    'Security check',
    'Just exploring',
    'Skip'
  ];

  const reducedMotion = Boolean(
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  // Analytics: gtag + dataLayer, strictly no personal data
  const track = (eventName, params) => {
    const cleanParams = params ? Object.assign({}, params) : {};
    try {
      if (typeof window.gtag === 'function') {
        window.gtag('event', eventName, cleanParams);
      }
      if (Array.isArray(window.dataLayer)) {
        window.dataLayer.push(Object.assign({ event: eventName }, cleanParams));
      }
    } catch (_) {}
  };

  const escapeHtml = (str) =>
    String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const sanitizeForWhatsApp = (raw) => {
    return String(raw || '')
      .replace(/<[^>]*>/g, ' ')
      .replace(/https?:\/\/\S+/gi, '')
      .replace(/\bwww\.\S+/gi, '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 120);
  };

  const buildWhatsAppHref = (query) => {
    const cleaned = sanitizeForWhatsApp(query);
    const fullText = cleaned
      ? `${WA_STANDARD} I asked Bee about: ${cleaned}`
      : WA_STANDARD;
    return `${WA_BASE}${encodeURIComponent(fullText)}`;
  };

  const avatarHtml = (alt) =>
    `<img src="${AVATAR_SRC}" alt="${escapeHtml(alt)}" class="bee-avatar-img" width="36" height="36" loading="lazy" decoding="async" onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${AVATAR_FALLBACK}';}" />`;

  const state = {
    catalog: [],
    questionsAsked: 0,
    chip: '',
    lastNeed: '',
    open: false,
    initializedGreeting: false
  };

  const loadCatalog = async () => {
    if (state.catalog.length) return state.catalog;
    try {
      const res = await fetch(CATALOG_URL);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) state.catalog = data;
      }
    } catch (_) {}
    return state.catalog;
  };

  const scoreCatalog = (queryText) => {
    const q = String(queryText || '').toLowerCase();
    return state.catalog
      .map((item) => {
        let score = 0;
        const tags = Array.isArray(item.tags) ? item.tags : [];
        for (const tag of tags) {
          const t = String(tag).toLowerCase();
          if (t && q.includes(t)) {
            score += t.includes(' ') ? 5 : 3;
          }
        }
        if (item.name && q.includes(item.name.toLowerCase())) score += 6;
        return { item, score };
      })
      .sort((a, b) => b.score - a.score);
  };

  const matchProducts = (queryText) => {
    const scored = scoreCatalog(queryText);
    const hits = scored.filter((s) => s.score > 0).slice(0, 3).map((s) => s.item);
    return {
      hasHit: hits.length > 0,
      items: hits.length ? hits : state.catalog.slice(0, 2)
    };
  };

  const isHindiOrHinglish = (text) => {
    return /[\u0900-\u097F]/.test(text) || /\b(mujhe|chahiye|banwana|banani|kya|kaise|mera|meri|humara|dukaan|vyapar|suraksha)\b/i.test(text);
  };

  const resolveAnchorElement = (anchor) => {
    if (!anchor || typeof anchor !== 'string') return null;
    try {
      const el = document.querySelector(anchor);
      if (el) return el;
    } catch (_) {}
    return document.querySelector('#services') || document.querySelector('main');
  };

  const highlightTarget = (target) => {
    if (!target) return;
    document.querySelectorAll('.bee-highlight').forEach((el) => el.classList.remove('bee-highlight'));
    target.classList.add('bee-highlight');
    setTimeout(() => {
      target.classList.remove('bee-highlight');
    }, 3200);
  };

  const flyOrScrollTo = (anchor) => {
    const target = resolveAnchorElement(anchor);
    if (!target) return false;

    try {
      window.dispatchEvent(new CustomEvent('bee:fly', { detail: { target: anchor } }));
    } catch (_) {}

    if (window.DBBee && typeof window.DBBee.flyTo === 'function') {
      try {
        window.DBBee.flyTo(target);
      } catch (_) {}
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
      highlightTarget(target);
      return true;
    }

    target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });

    if (reducedMotion) {
      highlightTarget(target);
      return true;
    }

    const flyer = document.createElement('div');
    flyer.className = 'bee-flyer';
    flyer.setAttribute('aria-hidden', 'true');
    flyer.innerHTML = `<img src="${BEE_WAVING_SRC}" alt="" width="64" height="64" style="width:64px;height:64px;object-fit:contain;display:block;filter:drop-shadow(0 10px 18px rgba(0,0,0,0.28));" />`;
    document.body.appendChild(flyer);

    const startX = window.innerWidth - 64;
    const startY = window.innerHeight - 64;
    const rect = target.getBoundingClientRect();
    const endX = Math.min(Math.max(rect.left + 20, 20), window.innerWidth - 64);
    const endY = Math.min(Math.max(rect.top + 20, 80), window.innerHeight - 100);
    const ctrlX = (startX + endX) / 2 - 70;
    const ctrlY = Math.min(startY, endY) - 100;

    const startTime = performance.now();
    const duration = 640;

    const tick = (now) => {
      const t = Math.min((now - startTime) / duration, 1);
      const u = 1 - t;
      const x = u * u * startX + 2 * u * t * ctrlX + t * t * endX;
      const y = u * u * startY + 2 * u * t * ctrlY + t * t * endY;
      flyer.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      if (t < 1) {
        requestAnimationFrame(tick);
      } else {
        highlightTarget(target);
        setTimeout(() => flyer.remove(), 450);
      }
    };
    requestAnimationFrame(tick);
    return true;
  };

  const init = () => {
    if (document.getElementById('beeDockBtn')) return;

    const dock = document.createElement('div');
    dock.className = 'bee-dock';
    dock.id = 'beeDock';
    dock.innerHTML = `
      <button type="button" class="bee-dock-btn bee-jarvis-btn" id="beeDockBtn" aria-label="Ask DevBee Assistant. Press and hold to quick-book a free 30-minute security review." aria-haspopup="dialog" aria-expanded="false" aria-controls="beePanel">
        <span class="bee-dock-label bee-jarvis-bubble" id="beeJarvisBubble" aria-live="polite">Ask DevBee</span>
        <span class="bee-jarvis-sprite" id="beeJarvisSprite" aria-hidden="true">
          <svg class="bee-hold-ring" viewBox="0 0 88 88" width="88" height="88" aria-hidden="true">
            <circle class="bee-hold-ring-track" cx="44" cy="44" r="40" />
            <circle class="bee-hold-ring-fill" id="beeHoldRingFill" cx="44" cy="44" r="40" />
          </svg>
          <img src="${BEE_WAVING_SRC}" alt="" width="76" height="76" decoding="async" onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${AVATAR_FALLBACK}';}" />
        </span>
      </button>
    `;

    const quickBook = document.createElement('aside');
    quickBook.className = 'bee-qbook';
    quickBook.id = 'beeQuickBook';
    quickBook.setAttribute('role', 'dialog');
    quickBook.setAttribute('aria-modal', 'false');
    quickBook.setAttribute('aria-labelledby', 'beeQBookTitle');
    quickBook.innerHTML = `
      <div class="bee-qbook-head">
        <div>
          <span class="bee-qbook-kicker">Instant booking · Worldwide</span>
          <h3 id="beeQBookTitle">Free 30-min Security Review</h3>
        </div>
        <button type="button" class="bee-qbook-close" id="beeQBookClose" aria-label="Close quick booking">×</button>
      </div>
      <p class="bee-qbook-desc">Meet Sharvil More directly (Mumbai, serving US, UK, Singapore, UAE &amp; India). Mutual NDA available before sharing code.</p>
      <div class="bee-qbook-actions">
        <a class="bee-qbook-btn bee-qbook-btn--primary" href="${CAL_URL}" target="_blank" rel="noopener" data-qbook="cal">Book slot on Cal.com</a>
        <a class="bee-qbook-btn bee-qbook-btn--wa" href="${buildWhatsAppHref('')}" target="_blank" rel="noopener" data-qbook="whatsapp">WhatsApp Sharvil</a>
        <a class="bee-qbook-btn bee-qbook-btn--ghost" href="mailto:hello@developerbee.online?subject=Free%2030-Min%20AI%20Security%20Review" data-qbook="email">Email directly</a>
      </div>
      <div class="bee-qbook-foot">
        <button type="button" class="bee-qbook-link" id="beeQBookCopy">Copy booking link</button>
        <button type="button" class="bee-qbook-link" id="beeQBookChat">Ask Bee first →</button>
      </div>
    `;

    const panel = document.createElement('aside');
    panel.className = 'bee-panel';
    panel.id = 'beePanel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'false');
    panel.setAttribute('aria-labelledby', 'beePanelTitle');
    panel.innerHTML = `
      <div class="bee-panel-head">
        <div class="bee-panel-title" id="beePanelTitle">
          ${avatarHtml('')}
          <span>Bee Guide</span>
        </div>
        <div class="bee-panel-actions">
          <button type="button" class="bee-qbook-chip" id="beePanelBookBtn" title="Quick-book a free 30-min security review">Book 30m</button>
          <button type="button" class="bee-icon-btn" id="beeSpeakerBtn" aria-label="Toggle spoken replies" aria-pressed="false" title="Speak replies">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
          </button>
          <button type="button" class="bee-icon-btn" id="beeCloseBtn" aria-label="Close Bee assistant">Close</button>
        </div>
      </div>
      <div class="bee-messages" id="beeMessages" aria-live="polite" aria-relevant="additions"></div>
      <div class="bee-chips" id="beeChips" aria-label="Quick options">
        ${CHIPS.map((label) => {
          const cls = label === 'Skip' ? 'bee-chip bee-chip--skip' : 'bee-chip';
          return `<button type="button" class="${cls}" data-chip="${escapeHtml(label)}">${escapeHtml(label)}</button>`;
        }).join('')}
      </div>
      <form class="bee-input-row" id="beeForm" toolname="ask_developerbee" tooldescription="Ask the DeveloperBee assistant about cybersecurity, VAPT, web and app development, AI automation, Tally/WhatsApp integration, pricing, or booking a free 30-minute review.">
        <button type="button" class="bee-mic-btn" id="beeMicBtn" aria-label="Speak your question" aria-pressed="false" title="Voice input">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>
        </button>
        <input type="text" id="beeInput" name="query" maxlength="300" autocomplete="off" placeholder="English, Hindi or Hinglish..." aria-label="Ask Bee a question" toolparamdescription="User question in English, Hindi, or Hinglish about services, security, pricing, or booking." />
        <button type="submit" class="bee-btn" id="beeSendBtn">Ask</button>
      </form>
    `;

    document.body.appendChild(dock);
    document.body.appendChild(quickBook);
    document.body.appendChild(panel);

    const dockBtn = document.getElementById('beeDockBtn');
    const closeBtn = document.getElementById('beeCloseBtn');
    const speakerBtn = document.getElementById('beeSpeakerBtn');
    const micBtn = document.getElementById('beeMicBtn');
    const msgsEl = document.getElementById('beeMessages');
    const chipsEl = document.getElementById('beeChips');
    const form = document.getElementById('beeForm');
    const input = document.getElementById('beeInput');

    const VOICE_MUTE_KEY = 'db_bee_voice_muted_v1';
    const GREET_SPOKEN_KEY = 'db_bee_greet_spoken_v1';
    const AUTO_GREETING_SPOKEN = "Hi, I'm Bee. Welcome to DeveloperBee. No need to hunt or scroll — just ask me what you're looking for.";
    let voiceMuted = false;
    try { voiceMuted = window.localStorage.getItem(VOICE_MUTE_KEY) === '1'; } catch (_) {}
    const hasTTS = 'speechSynthesis' in window;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    let voiceOutEnabled = (hasTTS || Boolean(AudioCtx)) && !voiceMuted;
    let activeRec = null;
    let autoGreetArmed = false;
    let autoGreetCleanup = null;
    let audioCtx = null;
    let robotTalkTimer = null;
    let postLoaderGreetScheduled = false;
    const visitedSections = new Set();
    let lastSectionReactAt = 0;
    let sectionResetTimer = null;
    let currentSectionId = '';

    // Lightweight synthesized robotic droid sounds (Web Audio API, zero external files)
    const getAudioCtx = () => {
      if (!AudioCtx || voiceMuted || !voiceOutEnabled) return null;
      try {
        if (!audioCtx) audioCtx = new AudioCtx();
        if (audioCtx.state === 'suspended') {
          audioCtx.resume().catch(() => {});
        }
        return audioCtx.state === 'running' ? audioCtx : null;
      } catch (_) {
        return null;
      }
    };

    const setSpeakingVisual = (active) => {
      dock.classList.toggle('is-speaking', Boolean(active));
    };

    const playTone = (ctx, freqStart, freqEnd, delay, dur, vol, type) => {
      try {
        const now = ctx.currentTime + delay;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();
        osc.type = type || 'triangle';
        osc.frequency.setValueAtTime(freqStart, now);
        if (freqEnd && freqEnd !== freqStart) {
          osc.frequency.exponentialRampToValueAtTime(Math.max(80, freqEnd), now + dur);
        }
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(Math.max(300, (freqStart + (freqEnd || freqStart)) * 0.75), now);
        filter.Q.setValueAtTime(1.6, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(vol, now + Math.min(0.015, dur * 0.35));
        gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + dur + 0.02);
      } catch (_) {}
    };

    const playRobotChirp = (kind) => {
      if (!voiceOutEnabled || voiceMuted || reducedMotion) return false;
      const ctx = getAudioCtx();
      if (!ctx) return false;
      if (kind === 'wake') {
        // Friendly ascending Jarvis-style wake chime
        playTone(ctx, 520, 660, 0.00, 0.09, 0.045, 'triangle');
        playTone(ctx, 680, 920, 0.09, 0.11, 0.045, 'sine');
        playTone(ctx, 880, 1080, 0.19, 0.13, 0.032, 'sine');
        return true;
      }
      if (kind === 'talk') {
        // Subtle rhythmic droid talking cadence (soft R2/Jarvis syllables)
        const base = [540, 690, 480, 760, 610];
        let t = 0;
        for (let i = 0; i < 3; i++) {
          const f1 = base[(i + Math.floor(Math.random() * base.length)) % base.length];
          const f2 = f1 * (i % 2 === 0 ? 1.18 : 0.86);
          const d = 0.055 + (i === 1 ? 0.02 : 0);
          playTone(ctx, f1, f2, t, d, 0.03, 'triangle');
          t += d + 0.028;
        }
        return true;
      }
      // Soft section blip
      playTone(ctx, 620, 820, 0.00, 0.075, 0.03, 'sine');
      playTone(ctx, 820, 740, 0.07, 0.06, 0.022, 'triangle');
      return true;
    };

    const stopRobotTalkLoop = () => {
      if (robotTalkTimer) {
        clearInterval(robotTalkTimer);
        robotTalkTimer = null;
      }
      setSpeakingVisual(false);
    };

    const startRobotTalkLoop = () => {
      stopRobotTalkLoop();
      setSpeakingVisual(true);
      // Very subtle droid syllable undertone while Bee talks
      let pulses = 0;
      robotTalkTimer = setInterval(() => {
        pulses++;
        if (pulses > 14 || !hasTTS || !window.speechSynthesis.speaking || voiceMuted || !voiceOutEnabled) {
          stopRobotTalkLoop();
          return;
        }
        const ctx = getAudioCtx();
        if (!ctx) return;
        const f = 460 + ((pulses * 97) % 360);
        playTone(ctx, f, f * (pulses % 2 ? 1.12 : 0.9), 0, 0.05, 0.012, 'sine');
      }, 210);
    };

    // Show temporary friendly message in the floating Bee bubble
    const showBubbleNote = (text, durationMs) => {
      const bubble = document.getElementById('beeJarvisBubble');
      if (!bubble || state.open) return;
      if (sectionResetTimer) {
        clearTimeout(sectionResetTimer);
        sectionResetTimer = null;
      }
      bubble.textContent = text;
      dock.classList.add('is-reacting');
      sectionResetTimer = setTimeout(() => {
        if (!state.open && !dock.classList.contains('is-holding')) {
          bubble.textContent = 'Ask DevBee';
          dock.classList.remove('is-reacting');
        }
        sectionResetTimer = null;
      }, durationMs || 4200);
    };

    const scheduleGreetingAfterLoader = (delayMs) => {
      if (postLoaderGreetScheduled) return;
      postLoaderGreetScheduled = true;
      setTimeout(() => attemptAutoGreet(false), delayMs === undefined ? 1000 : delayMs);
    };

    // Step 1: First-visit < 1.8s Pop Loading Screen -> curved flight into bottom-right dock
    const INTRO_KEY = 'bee_intro_seen_v1';
    let introSeen = false;
    try { introSeen = window.localStorage.getItem(INTRO_KEY) === '1'; } catch (_) {}

    const runPopLoader = () => {
      if (introSeen || document.getElementById('beePopLoader')) {
        // Returning visitor (no pop loader): greet 1s after page is ready
        scheduleGreetingAfterLoader(1000);
        return;
      }
      try { window.localStorage.setItem(INTRO_KEY, '1'); } catch (_) {}

      const loader = document.createElement('div');
      loader.id = 'beePopLoader';
      loader.className = 'bee-pop-loader';
      loader.setAttribute('role', 'status');
      loader.setAttribute('aria-live', 'polite');
      loader.innerHTML = `
        <div class="bee-pop-card">
          <img class="bee-pop-img" id="beePopImg" src="${BEE_WAVING_SRC}" alt="" width="112" height="112" />
          <p class="bee-pop-title">Hi, I'm Bee</p>
          <p class="bee-pop-sub">No need to hunt or scroll — ask me anything.</p>
          <button type="button" class="bee-pop-skip" id="beePopSkip">Skip</button>
        </div>
      `;
      document.body.appendChild(loader);
      track('bee_loader_shown', { reduced_motion: reducedMotion });

      let exited = false;
      const finishLoader = (skipped) => {
        if (exited) return;
        exited = true;
        if (skipped) track('bee_loader_skipped', {});
        const img = document.getElementById('beePopImg');
        const dockRect = dockBtn.getBoundingClientRect();

        if (!reducedMotion && img && dockRect.width > 0) {
          const sr = img.getBoundingClientRect();
          const flyer = document.createElement('img');
          flyer.src = BEE_WAVING_SRC;
          flyer.alt = '';
          flyer.className = 'bee-flyer';
          flyer.setAttribute('aria-hidden', 'true');
          flyer.style.cssText = 'position:fixed;left:0;top:0;width:88px;height:88px;object-fit:contain;z-index:9995;pointer-events:none;filter:drop-shadow(0 14px 22px rgba(0,0,0,0.28));';
          document.body.appendChild(flyer);

          const startX = sr.left + sr.width / 2 - 44;
          const startY = sr.top + sr.height / 2 - 44;
          const endX = dockRect.left + dockRect.width / 2 - 36;
          const endY = dockRect.bottom - 72;
          const ctrlX = (startX + endX) / 2 + 80;
          const ctrlY = Math.min(startY, endY) - 60;
          const t0 = performance.now();
          const dur = 580;

          const step = (now) => {
            const t = Math.min((now - t0) / dur, 1);
            const u = 1 - t;
            const x = u * u * startX + 2 * u * t * ctrlX + t * t * endX;
            const y = u * u * startY + 2 * u * t * ctrlY + t * t * endY;
            const s = 1 - 0.22 * t;
            flyer.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${s.toFixed(2)})`;
            if (t < 1) {
              requestAnimationFrame(step);
            } else {
              flyer.remove();
              showBubbleNote("Hi, I'm Bee — need help?", 4600);
            }
          };
          requestAnimationFrame(step);
        }

        loader.classList.add('is-leaving');
        setTimeout(() => loader.remove(), reducedMotion ? 160 : 320);
        // Start robotic wake chime + greeting voice exactly 1 second after loading screen ends
        scheduleGreetingAfterLoader(1000);
      };

      const skipBtn = document.getElementById('beePopSkip');
      if (skipBtn) skipBtn.addEventListener('click', () => finishLoader(true));
      // Hard cap well under 2s — never delays a ready page
      const capMs = document.readyState === 'complete' ? 1150 : 1550;
      setTimeout(() => finishLoader(false), reducedMotion ? 700 : capMs);
    };

    // Defer pop loader slightly until first paint settles so LCP stays crisp
    requestAnimationFrame(() => setTimeout(runPopLoader, 80));

    // Shrink launcher while scrolling so it never covers CTAs or text on mobile
    const updateCompactDock = () => {
      const compact = !state.open && window.scrollY > 120;
      dock.classList.toggle('is-compact', compact);
    };
    window.addEventListener('scroll', updateCompactDock, { passive: true });
    updateCompactDock();

    // Hide speechSynthesis toggle only if neither TTS nor Web Audio is available
    if (!hasTTS && !AudioCtx && speakerBtn) {
      speakerBtn.hidden = true;
    }

    const syncSpeakerBtn = () => {
      if (!speakerBtn) return;
      speakerBtn.classList.toggle('is-active', voiceOutEnabled);
      speakerBtn.setAttribute('aria-pressed', voiceOutEnabled ? 'true' : 'false');
      speakerBtn.title = voiceOutEnabled ? 'Mute voice & robot sound' : 'Enable voice & robot sound';
    };
    syncSpeakerBtn();

    const pickVoice = (langPrefix) => {
      if (!hasTTS) return null;
      try {
        const voices = window.speechSynthesis.getVoices() || [];
        return (
          voices.find((v) => v.lang && v.lang.toLowerCase() === langPrefix.toLowerCase()) ||
          voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(langPrefix.slice(0, 2).toLowerCase())) ||
          null
        );
      } catch (_) {
        return null;
      }
    };

    const disarmAutoGreet = () => {
      if (autoGreetCleanup) {
        autoGreetCleanup();
        autoGreetCleanup = null;
      }
      autoGreetArmed = false;
    };

    const speakText = (text, opts) => {
      if (!voiceOutEnabled || voiceMuted || !text) return null;
      if (opts && opts.chirp !== false) playRobotChirp(opts && opts.chirpKind ? opts.chirpKind : 'talk');
      if (!hasTTS) {
        setSpeakingVisual(true);
        setTimeout(() => setSpeakingVisual(false), 650);
        return null;
      }
      try {
        window.speechSynthesis.cancel();
        stopRobotTalkLoop();
        const u = new SpeechSynthesisUtterance(text);
        const lang = /[\u0900-\u097F]/.test(text) ? 'hi-IN' : 'en-IN';
        u.lang = lang;
        // Crisp, friendly Jarvis-like robotic cadence
        u.rate = 1.07;
        u.pitch = 1.16;
        const v = pickVoice(lang);
        if (v) u.voice = v;
        u.onstart = () => {
          startRobotTalkLoop();
          if (opts && typeof opts.onstart === 'function') opts.onstart();
        };
        u.onend = () => {
          stopRobotTalkLoop();
          if (opts && typeof opts.onend === 'function') opts.onend();
        };
        u.onerror = (ev) => {
          stopRobotTalkLoop();
          if (opts && typeof opts.onerror === 'function') opts.onerror(ev);
        };
        window.speechSynthesis.speak(u);
        return u;
      } catch (_) {
        stopRobotTalkLoop();
        return null;
      }
    };

    const attemptAutoGreet = (fromGesture) => {
      if (!voiceOutEnabled || voiceMuted) return;
      let alreadySpoken = false;
      try { alreadySpoken = window.sessionStorage.getItem(GREET_SPOKEN_KEY) === '1'; } catch (_) {}
      if (alreadySpoken) {
        disarmAutoGreet();
        return;
      }

      // Always unlock bubble greeting visual right at +1s after loader finishes
      if (!fromGesture) {
        showBubbleNote("Hi, I'm Bee — need help?", 4800);
      }

      let started = false;
      const markDone = () => {
        started = true;
        try { window.sessionStorage.setItem(GREET_SPOKEN_KEY, '1'); } catch (_) {}
        disarmAutoGreet();
      };

      const armGestureFallback = () => {
        if (autoGreetArmed || started) return;
        autoGreetArmed = true;
        showBubbleNote('Tap anywhere for Bee voice', 4800);
        const onFirstGesture = (ev) => {
          const t = ev && ev.target;
          if (t && ((speakerBtn && speakerBtn.contains(t)) || (t.closest && t.closest('#beePopSkip')))) {
            disarmAutoGreet();
            return;
          }
          disarmAutoGreet();
          attemptAutoGreet(true);
        };
        document.addEventListener('pointerdown', onFirstGesture, { passive: true, once: true });
        document.addEventListener('keydown', onFirstGesture, { passive: true, once: true });
        autoGreetCleanup = () => {
          document.removeEventListener('pointerdown', onFirstGesture);
          document.removeEventListener('keydown', onFirstGesture);
        };
      };

      if (fromGesture) getAudioCtx();
      playRobotChirp('wake');

      const u = speakText(AUTO_GREETING_SPOKEN, {
        chirp: false,
        onstart: markDone,
        onerror: (ev) => {
          if (!fromGesture && ev && (ev.error === 'not-allowed' || ev.error === 'audio-busy')) {
            armGestureFallback();
          }
        }
      });

      if (!u) return;
      if (fromGesture) {
        setTimeout(() => {
          if (hasTTS && window.speechSynthesis.speaking) markDone();
        }, 120);
      } else {
        // If browser silently blocked autoplay before user gesture, fire immediately on first tap/key
        setTimeout(() => {
          if (!started && (!hasTTS || !window.speechSynthesis.speaking)) {
            armGestureFallback();
          }
        }, 380);
      }
    };

    if (speakerBtn && (hasTTS || AudioCtx)) {
      speakerBtn.addEventListener('click', () => {
        disarmAutoGreet();
        voiceOutEnabled = !voiceOutEnabled;
        voiceMuted = !voiceOutEnabled;
        try { window.localStorage.setItem(VOICE_MUTE_KEY, voiceOutEnabled ? '0' : '1'); } catch (_) {}
        syncSpeakerBtn();
        if (!voiceOutEnabled) {
          stopRobotTalkLoop();
          if (hasTTS) { try { window.speechSynthesis.cancel(); } catch (_) {} }
        } else {
          playRobotChirp('wake');
        }
      });
    }

    // Unlock Web Audio silently on first interaction so section robot chirps play smoothly
    document.addEventListener('pointerdown', () => { getAudioCtx(); }, { passive: true, once: true });

    // Interactive section-by-section companion (bubble note + subtle robotic chirp)
    const SECTION_NOTES = {
      hero: 'Ask me anything — or hold me to book',
      'attack-demo': 'Try a fake attack prompt — safe demo',
      'sample-report': 'See how a real audit report reads',
      'who-this-is-for': 'See which card fits your business',
      'reference-models': '4 security standards we build on',
      'free-review': 'Free 30-min check — no sales pitch',
      'tools-stack': 'Plugs into Tally, WhatsApp & CRM',
      tsShowcaseDeck: 'Live architecture builds & specs',
      'live-launches': 'Real client sites running today',
      'featured-builds': 'Open AI labs, demos & betas',
      cases: 'Explore delivered client systems',
      'reels-studio': 'Watch quick 30-sec demos',
      reviews: 'Verified Google reviews',
      process: 'Week-1 blueprint before full build',
      'roi-calculator': 'Estimate saved hours & cost',
      'buyer-trust': 'Mumbai HQ · Worldwide delivery',
      'buyer-guides': 'Match your top priority in 1 click',
      'ai-self-check': '2-min AI leak check — runs locally',
      'data-handling': 'Your data never leaves your setup',
      faq: 'Straight answers before we start',
      'contact-form': 'Drop a note or WhatsApp Sharvil'
    };

    const reactToSection = (sec) => {
      if (!sec || !sec.id || state.open || visitedSections.has(sec.id)) return;
      const now = Date.now();
      if (now - lastSectionReactAt < 2600) return;
      // Don't interrupt the initial hero greeting note immediately
      if (sec.id === 'hero' && postLoaderGreetScheduled) {
        visitedSections.add('hero');
        currentSectionId = 'hero';
        return;
      }
      let note = SECTION_NOTES[sec.id];
      if (!note) {
        const h = sec.querySelector('h2, h3');
        if (h && h.textContent) {
          const shortTitle = h.textContent.trim().replace(/\s+/g, ' ').split(' ').slice(0, 5).join(' ');
          if (shortTitle) note = `Viewing: ${shortTitle}`;
        }
      }
      if (!note) return;
      visitedSections.add(sec.id);
      currentSectionId = sec.id;
      lastSectionReactAt = now;
      showBubbleNote(note, 3800);
      playRobotChirp('talk');
    };

    if ('IntersectionObserver' in window) {
      const sections = Array.from(document.querySelectorAll('main section[id], section[id]')).slice(0, 30);
      if (sections.length) {
        const secObs = new IntersectionObserver((entries) => {
          const best = entries
            .filter((en) => en.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          if (best && best.target) {
            reactToSection(best.target);
          }
        }, { threshold: [0.22, 0.45], rootMargin: '-12% 0px -22% 0px' });
        // Delay slightly so loader finishes before section chirps start
        setTimeout(() => sections.forEach((s) => secObs.observe(s)), 2600);
      }
    }

    // Expose tiny helper for quick verification & manual robot chirp
    window.DBBee = Object.assign(window.DBBee || {}, {
      playRobotChirp,
      speakSection: (id) => {
        const text = SECTION_NOTES[id || currentSectionId] || AUTO_GREETING_SPOKEN;
        showBubbleNote(text, 4000);
        speakText(text, { chirpKind: 'talk' });
      },
      getCurrentSection: () => currentSectionId
    });

    // Stage 3: Web Speech Recognition — off until tapped, hidden if unsupported
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (micBtn && SpeechRec) {
      micBtn.addEventListener('click', () => {
        if (activeRec) {
          try { activeRec.stop(); } catch (_) {}
          return;
        }
        try {
          const rec = new SpeechRec();
          activeRec = rec;
          rec.lang = 'en-IN';
          rec.interimResults = false;
          rec.maxAlternatives = 1;
          micBtn.classList.add('is-listening');
          micBtn.setAttribute('aria-pressed', 'true');
          rec.onresult = (ev) => {
            const transcript = (ev.results && ev.results[0] && ev.results[0][0] && ev.results[0][0].transcript) || '';
            if (transcript) {
              input.value = transcript.slice(0, 300);
              form.dispatchEvent(new Event('submit', { cancelable: true }));
            }
          };
          rec.onerror = () => {
            micBtn.classList.remove('is-listening');
            micBtn.setAttribute('aria-pressed', 'false');
            activeRec = null;
          };
          rec.onend = () => {
            micBtn.classList.remove('is-listening');
            micBtn.setAttribute('aria-pressed', 'false');
            activeRec = null;
          };
          rec.start();
        } catch (_) {
          micBtn.classList.remove('is-listening');
          micBtn.setAttribute('aria-pressed', 'false');
          activeRec = null;
        }
      });
    } else if (micBtn) {
      micBtn.hidden = true;
    }

    const addMsg = (text, who) => {
      const div = document.createElement('div');
      div.className = `bee-msg bee-msg--${who === 'user' ? 'user' : 'bot'}`;
      div.textContent = text;
      msgsEl.appendChild(div);
      if (who === 'user') chipsEl.classList.add('is-row');
      msgsEl.scrollTop = msgsEl.scrollHeight;
      if (who !== 'user') speakText(text);
    };

    const renderRecommendations = (items, query) => {
      const list = items.slice(0, 3);
      const intro = isHindiOrHinglish(query)
        ? 'Yeh aapke liye sabse sahi match hai:'
        : 'Here is the best match for you:';
      addMsg(intro, 'bot');

      const waHref = buildWhatsAppHref(state.lastNeed || query);

      list.forEach((p) => {
        track('bee_recommended', { product_id: p.id });
        const card = document.createElement('div');
        card.className = 'bee-rec-card';
        card.dataset.productId = p.id;
        const priceHtml = p.price ? `<p class="bee-rec-price">${escapeHtml(p.price)}</p>` : '';
        card.innerHTML = `
          <p class="bee-rec-name">${escapeHtml(p.name)}</p>
          <p class="bee-rec-reason">${escapeHtml(p.problem)}</p>
          ${priceHtml}
          <div class="bee-rec-actions">
            <button type="button" class="bee-btn" data-fly="${escapeHtml(p.anchor)}" data-url="${escapeHtml(p.url)}">Show me</button>
            <a class="bee-btn bee-btn--ghost" href="${CAL_URL}" target="_blank" rel="noopener" data-demo="cal">Book a free 30-minute security review</a>
            <a class="bee-btn bee-btn--ghost" href="${waHref}" target="_blank" rel="noopener" data-demo="whatsapp">WhatsApp</a>
          </div>
        `;
        msgsEl.appendChild(card);
      });
      msgsEl.scrollTop = msgsEl.scrollHeight;
    };

    const setOpen = async (open) => {
      state.open = open;
      panel.classList.toggle('is-open', open);
      dockBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      updateCompactDock();

      if (open) {
        await loadCatalog();
        track('bee_opened');
        if (!state.initializedGreeting) {
          state.initializedGreeting = true;
          let seenBefore = false;
          try {
            seenBefore = localStorage.getItem(STORAGE_SEEN) === '1';
            if (!seenBefore) localStorage.setItem(STORAGE_SEEN, '1');
          } catch (_) {}
          addMsg(seenBefore ? RETURNING_TEXT : GREETING_TEXT, 'bot');
        }
        const firstChip = chipsEl.querySelector('.bee-chip');
        if (firstChip) firstChip.focus();
      } else if (window.DBBee && typeof window.DBBee.dock === 'function') {
        try { window.DBBee.dock(); } catch (_) {}
      }
    };

    // Click-and-hold (520ms) on Bee opens Quick-Book appointment sheet; short tap opens chat
    const HOLD_MS = 520;
    const holdRingFill = document.getElementById('beeHoldRingFill');
    const qBookClose = document.getElementById('beeQBookClose');
    const qBookCopy = document.getElementById('beeQBookCopy');
    const qBookChat = document.getElementById('beeQBookChat');
    const panelBookBtn = document.getElementById('beePanelBookBtn');
    let holdTimer = null;
    let suppressNextClick = false;

    const setQuickBookOpen = (open, source) => {
      quickBook.classList.toggle('is-open', open);
      if (open) {
        if (state.open) setOpen(false);
        const waEl = quickBook.querySelector('[data-qbook="whatsapp"]');
        if (waEl) waEl.setAttribute('href', buildWhatsAppHref(state.lastNeed || ''));
        track('bee_hold_book_opened', { source: source || 'hold' });
        const firstAct = quickBook.querySelector('.bee-qbook-btn--primary');
        if (firstAct) firstAct.focus();
      }
    };

    window.DBBee = Object.assign(window.DBBee || {}, {
      openQuickBook: (source) => setQuickBookOpen(true, source || 'api'),
      closeQuickBook: () => setQuickBookOpen(false)
    });

    const resetHold = () => {
      if (holdTimer) {
        clearTimeout(holdTimer);
        holdTimer = null;
      }
      dock.classList.remove('is-holding');
      if (holdRingFill) holdRingFill.style.strokeDashoffset = '';
      const bubble = document.getElementById('beeJarvisBubble');
      if (bubble && bubble.dataset.preHold) {
        bubble.textContent = bubble.dataset.preHold;
        delete bubble.dataset.preHold;
      }
    };

    dockBtn.addEventListener('pointerdown', (e) => {
      if (e.button && e.button !== 0) return;
      suppressNextClick = false;
      const bubble = document.getElementById('beeJarvisBubble');
      if (bubble && !state.open) {
        bubble.dataset.preHold = bubble.textContent;
        bubble.textContent = 'Hold to book 30m...';
      }
      dock.classList.add('is-holding');
      holdTimer = setTimeout(() => {
        holdTimer = null;
        suppressNextClick = true;
        dock.classList.remove('is-holding');
        if (bubble && bubble.dataset.preHold) {
          bubble.textContent = bubble.dataset.preHold;
          delete bubble.dataset.preHold;
        }
        try { if (navigator.vibrate) navigator.vibrate(25); } catch (_) {}
        setQuickBookOpen(true, 'hold');
      }, HOLD_MS);
    });

    ['pointerup', 'pointerleave', 'pointercancel'].forEach((evt) => {
      dockBtn.addEventListener(evt, resetHold);
    });

    dockBtn.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      resetHold();
      setQuickBookOpen(true, 'contextmenu');
    });

    dockBtn.addEventListener('click', () => {
      if (suppressNextClick) {
        suppressNextClick = false;
        return;
      }
      setQuickBookOpen(false);
      setOpen(!state.open);
    });

    if (qBookClose) qBookClose.addEventListener('click', () => {
      setQuickBookOpen(false);
      dockBtn.focus();
    });
    if (qBookChat) qBookChat.addEventListener('click', () => {
      setQuickBookOpen(false);
      setOpen(true);
    });
    if (panelBookBtn) panelBookBtn.addEventListener('click', () => {
      setQuickBookOpen(true, 'panel_btn');
    });
    if (qBookCopy) qBookCopy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(CAL_URL);
        qBookCopy.textContent = 'Copied!';
        setTimeout(() => { qBookCopy.textContent = 'Copy booking link'; }, 1800);
      } catch (_) {
        qBookCopy.textContent = 'cal.com/developerbee/30min';
      }
      track('bee_quickbook_click', { channel: 'copy_link' });
    });
    quickBook.addEventListener('click', (e) => {
      const a = e.target.closest('[data-qbook]');
      if (a) track('bee_quickbook_click', { channel: a.getAttribute('data-qbook') });
    });

    closeBtn.addEventListener('click', () => {
      setOpen(false);
      dockBtn.focus();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (quickBook.classList.contains('is-open')) {
          e.preventDefault();
          setQuickBookOpen(false);
          dockBtn.focus();
          return;
        }
        if (state.open) {
          e.preventDefault();
          setOpen(false);
          dockBtn.focus();
        }
      }
    });

    chipsEl.addEventListener('click', async (e) => {
      const btn = e.target.closest('[data-chip]');
      if (!btn) return;
      await loadCatalog();
      const chip = btn.getAttribute('data-chip') || '';
      track('bee_chip', { chip });

      if (chip === 'Skip') {
        try { localStorage.setItem(STORAGE_SEEN, '1'); } catch (_) {}
        setOpen(false);
        dockBtn.focus();
        return;
      }

      state.chip = chip;
      state.lastNeed = chip;
      addMsg(chip, 'user');

      if (chip === 'Just exploring') {
        renderRecommendations(state.catalog.slice(0, 3), chip);
        return;
      }

      state.questionsAsked = 1;
      if (chip === 'Security check') {
        addMsg('What kind of AI or app are you running (e.g. chatbot, MCP agent, or web app)?', 'bot');
      } else if (chip === 'Build my startup product') {
        addMsg('What product are you building, and do you need a web app, AI feature, or MVP launch?', 'bot');
      } else {
        addMsg('What type of business are you running, and what is your main problem?', 'bot');
      }
      input.focus();
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const val = String(input.value || '').trim().slice(0, 300);
      if (!val) return;
      input.value = '';
      await loadCatalog();

      addMsg(val, 'user');
      state.lastNeed = state.chip ? `${state.chip} - ${val}` : val;

      const directMatch = matchProducts(val);
      const combinedMatch = matchProducts(state.lastNeed);

      // If user gave a short answer to Q1 without any direct keyword hit, ask Q2 (at most 2 questions total)
      if (state.questionsAsked === 1 && !directMatch.hasHit && val.split(/\s+/).length <= 3) {
        state.questionsAsked = 2;
        addMsg('And what is your main problem — AI security check, WhatsApp/CRM automation, Tally, or a website/app?', 'bot');
        input.focus();
        return;
      }

      if (directMatch.hasHit) {
        renderRecommendations(directMatch.items, val);
        return;
      }

      if (state.questionsAsked >= 2 && combinedMatch.hasHit) {
        renderRecommendations(combinedMatch.items, state.lastNeed);
        return;
      }

      // Stage 2: Serverless LLM fallback for free-form questions that rules did not match
      try {
        const res = await fetch('/api/bee-assist', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ query: val })
        });
        if (res.ok) {
          const data = await res.json();
          if (data && data.reply) {
            addMsg(String(data.reply), 'bot');
            if (data.blocked) {
              track('bee_blocked', {});
              return;
            }
          }
        }
      } catch (_) {}

      track('bee_fallback_reply', {});
      renderRecommendations(combinedMatch.items, state.lastNeed);
    });

    msgsEl.addEventListener('click', (e) => {
      const demo = e.target.closest('[data-demo]');
      if (demo) {
        track('bee_demo_click', { channel: demo.getAttribute('data-demo') || 'cal' });
      }

      const flyBtn = e.target.closest('[data-fly]');
      if (!flyBtn) return;
      const anchor = flyBtn.getAttribute('data-fly');
      const url = flyBtn.getAttribute('data-url');
      if (anchor && resolveAnchorElement(anchor)) {
        setOpen(false);
        flyOrScrollTo(anchor);
      } else if (url) {
        if (anchor) {
          try { sessionStorage.setItem('db_bee_land', anchor); } catch (_) {}
        }
        window.location.href = url;
      }
    });

    // Cross-page landing highlight if redirected from another page
    try {
      const pendingLand = sessionStorage.getItem('db_bee_land');
      if (pendingLand) {
        sessionStorage.removeItem('db_bee_land');
        setTimeout(() => flyOrScrollTo(pendingLand), 350);
      }
    } catch (_) {}
  };

  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(init, { timeout: 1200 });
  } else if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
