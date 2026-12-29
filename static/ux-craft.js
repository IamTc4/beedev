/* ==========================================================================
   DeveloperBee UX Craft Layer
   - Skeleton loaders for live preview screenshots & lazy media (Zero CLS)
   - Proper Empty States with 1-click Reset Filters
   - Smooth Page Transitions for browsers without native @view-transition
   - Optimistic UI feedback hook on interactive forms & controls
   ========================================================================== */
(() => {
  'use strict';

  // 1. Smooth Page Entry / Exit Transitions
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReduced) {
    document.body.classList.add('db-page-entering');
    requestAnimationFrame(() => {
      document.body.classList.remove('db-page-entering');
      document.body.classList.add('db-page-ready');
    });

    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href]');
      if (!link) return;
      if (link.target === '_blank' || link.hasAttribute('download')) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const href = link.getAttribute('href') || '';
      if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:')) return;
      try {
        const url = new URL(link.href, window.location.origin);
        if (url.origin !== window.location.origin) return;
        if (url.pathname === window.location.pathname && url.hash) return;
        e.preventDefault();
        document.body.classList.add('db-page-leaving');
        setTimeout(() => { window.location.href = url.href; }, 140);
      } catch (_) {}
    });
  }

  // 2. Skeleton Loaders for Live Client Previews (.ax-live-viewport img)
  const wireSkeletons = () => {
    document.querySelectorAll('.ax-live-viewport').forEach((vp) => {
      const img = vp.querySelector('img');
      if (!img) {
        vp.classList.add('is-fallback');
        return;
      }
      const markLoaded = () => {
        img.classList.add('is-loaded');
        vp.classList.add('is-loaded');
      };
      const markFallback = () => {
        img.style.display = 'none';
        vp.classList.add('is-fallback');
      };
      if (img.complete) {
        if (img.naturalWidth > 0) markLoaded();
        else markFallback();
      } else {
        img.addEventListener('load', markLoaded, { once: true });
        img.addEventListener('error', markFallback, { once: true });
        // Safety cap so shimmer never spins forever on blocked external hosts
        setTimeout(() => {
          if (!img.classList.contains('is-loaded')) markFallback();
        }, 4500);
      }
    });
  };

  // 3. Proper Empty States for filterable grids (Services / Portfolio / Blog)
  const wireEmptyState = (gridSel, cardSel, resetBtnSel) => {
    const grid = document.querySelector(gridSel);
    if (!grid) return;

    const check = () => {
      const cards = Array.from(grid.querySelectorAll(cardSel));
      if (!cards.length) return;
      const visible = cards.filter((c) => {
        if (c.hidden || c.classList.contains('is-filtered-out')) return false;
        const st = window.getComputedStyle(c);
        return st.display !== 'none';
      });
      let empty = grid.querySelector('.db-empty-state');
      if (visible.length === 0) {
        if (!empty) {
          empty = document.createElement('div');
          empty.className = 'db-empty-state';
          empty.setAttribute('role', 'status');
          empty.innerHTML = `
            <h3>No matching items found</h3>
            <p>Try clearing your search or switching back to all categories to explore every build.</p>
            <button type="button" class="btn outline-btn db-reset-filters">Reset filters</button>
          `;
          empty.querySelector('.db-reset-filters').addEventListener('click', () => {
            const search = document.getElementById('blogSearchInput');
            if (search) {
              search.value = '';
              search.dispatchEvent(new Event('input', { bubbles: true }));
            }
            const resetBtn = document.querySelector(resetBtnSel);
            if (resetBtn) resetBtn.click();
          });
          grid.appendChild(empty);
        }
      } else if (empty) {
        empty.remove();
      }
    };

    document.addEventListener('click', (e) => {
      if (e.target.closest('.ax-filter-btn, .filter-btn, [data-blog-cat]')) {
        setTimeout(check, 60);
      }
    });
    const search = document.getElementById('blogSearchInput');
    if (search) {
      search.addEventListener('input', () => setTimeout(check, 60));
    }
  };

  // 4. Optimistic UI feedback on direct/contact form submits
  const wireOptimisticForms = () => {
    document.querySelectorAll('form#directContactForm, form.contact-form').forEach((form) => {
      form.addEventListener('submit', () => {
        const status = document.getElementById('directFormStatus');
        if (status && form.id === 'directContactForm') {
          status.hidden = false;
          status.classList.add('is-optimistic');
          status.innerHTML = '<strong>Saving your brief…</strong> Preparing your instant confirmation &amp; direct reply link.';
        }
      }, { capture: true });
    });
  };

  const init = () => {
    wireSkeletons();
    wireEmptyState('.ax-svc-grid', '.ax-svc-card', '.ax-filter-btn[data-filter="all"]');
    wireEmptyState('.portfolio-grid', '.project-card', '.filter-btn[data-filter="all"]');
    wireEmptyState('.blog-grid', '.blog-card', '[data-blog-cat="all"]');
    wireOptimisticForms();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
