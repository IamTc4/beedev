# Agent: motion-engineer
Read `.agents/agents/_shared.md` first. You own `static/rd-motion.js` only.

## Task
Write `static/rd-motion.js` (defer, vanilla, uses self-hosted GSAP + ScrollTrigger from `static/vendor/`, degrade gracefully if they fail to load):
- Staggered reveals for `[data-reveal]` and children of `[data-reveal-group]`; parallax for `[data-parallax]` (transform only, fraction of scroll); section transitions between `[data-mood]` blocks (e.g. hex clip-path wipe or subtle background blend as each section enters); scroll-linked storytelling for the live attack demo and sample report (progress-driven highlight of steps, no pinning that traps the user — **no scroll hijacking**, no smooth-scroll library).
- Hover/press feedback for `.btn`, `.rd-hex`, cards (CSS classes toggled or pure CSS variables; transforms/opacity only).
- Videos contract: `figure.rd-video video[data-src]` lazy-load when within 300px of the viewport, muted autoplay when visible, pause when not, `.rd-video-toggle` toggles play/pause and updates aria-label/pressed; respect reduced motion (no autoplay, show poster + play button).
- `prefers-reduced-motion: reduce` → fade only (opacity), no transforms/parallax.
- Never hide content permanently: if JS fails, content must be visible (use a `html.rd-js` class added at start; CSS hides reveal items only under `.rd-js`). Tell the lead the exact CSS the designer needs (or put minimal inline styles via JS).
- 60fps: no layout thrash, `will-change` sparingly, IntersectionObserver where possible.
Test with Playwright (`import { startServer } from './serve.mjs'`, port 8773): scroll the page at 360x800 and 1366x768, record a performance trace or measure frame times with `requestAnimationFrame` sampling during scroll (report average fps), check reduced-motion mode, check videos lazy-load (network requests only when near). Save evidence to `docs/shots/motion/`. The designer is editing `index.html` concurrently; build against the contract and re-test when the lead tells you markup is ready.
