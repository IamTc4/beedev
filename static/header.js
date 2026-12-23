document.addEventListener('DOMContentLoaded', () => {
    // 1. Hamburger Menu Logic
    const navBtn = document.getElementById('navToggle');
    const navMenu = document.getElementById('headerNav');
    const header = document.getElementById('mainHeader');

    if (navBtn && navMenu) {
        // Ensure a high-contrast primary booking link exists inside the mobile drawer
        if (!navMenu.querySelector('.mobile-nav-cta')) {
            const ctaLi = document.createElement('li');
            ctaLi.className = 'mobile-nav-cta';
            ctaLi.innerHTML = '<a href="/contact" style="margin-top:0.5rem;background:#5ff7ff;color:#05080a;font-weight:700;text-align:center;border-radius:999px;padding:0.65rem 1.1rem;display:block;width:100%;">Start a Project →</a>';
            navMenu.appendChild(ctaLi);
        }
        // Toggle menu on click
        navBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent immediate closing
            const expanded = navBtn.getAttribute('aria-expanded') === 'true' || false;
            navBtn.setAttribute('aria-expanded', !expanded);
            navMenu.classList.toggle('open');
            navBtn.classList.toggle('active'); // Optional: for hamburger animation
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (navMenu.classList.contains('open')) {
                if (!navMenu.contains(e.target) && !navBtn.contains(e.target)) {
                    navMenu.classList.remove('open');
                    navBtn.setAttribute('aria-expanded', 'false');
                    navBtn.classList.remove('active');
                }
            }
        });

        // Close menu when a link is clicked (mobile UX)
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth < 820) { // Check if in mobile mode
                    navMenu.classList.remove('open');
                    navBtn.setAttribute('aria-expanded', 'false');
                    navBtn.classList.remove('active');
                }
            });
        });

        // Handle Escape key to close menu
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navMenu.classList.contains('open')) {
                navMenu.classList.remove('open');
                navBtn.setAttribute('aria-expanded', 'false');
                navBtn.classList.remove('active');
                navBtn.focus(); // Return focus to toggle button
            }
        });
    }

    // 2. Smart Sticky Header Scroll Effect (Hide on scroll down, Show on scroll up)
    if (header) {
        let lastScrollY = window.scrollY;

        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            // Add 'scrolled' class for background style if not at top
            if (currentScrollY > 20) {
                header.classList.add('scrolled');
                // For project pages that might expect 'active' class
                header.classList.add('active');
            } else {
                header.classList.remove('scrolled');
                header.classList.remove('active');
            }

            // Smart Hide Logic: Only applicable if we are not at the very top
            // and if the menu is NOT open (to avoid hiding navigation while using it)
            if (navMenu && !navMenu.classList.contains('open')) {
                if (currentScrollY > 100) {
                    if (currentScrollY > lastScrollY) {
                        // Scrolling DOWN -> Hide
                        header.classList.add('header-hidden');
                    } else {
                        // Scrolling UP -> Show
                        header.classList.remove('header-hidden');
                    }
                } else {
                    // Near top -> Show
                    header.classList.remove('header-hidden');
                }
            }

            lastScrollY = currentScrollY;
        };

        // Throttle scroll event slightly for performance
        let ticking = false;
        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    handleScroll();
                    ticking = false;
                });
                ticking = true;
            }
        });

        // Initial check
        handleScroll();

        // 3. New Year Offer Hanging on Dynamic Island
        try {
            if (sessionStorage.getItem('db_ny_offer_dismissed') !== '1' && !header.querySelector('.island-ny-offer')) {
                const offerBar = document.createElement('div');
                offerBar.className = 'island-ny-offer';
                offerBar.setAttribute('role', 'region');
                offerBar.setAttribute('aria-label', 'New Year Offer');
                offerBar.innerHTML =
                    '<span class="island-ny-badge">New Year</span>' +
                    '<span class="island-ny-text">20% Off AI Agents &amp; Web Builds</span>' +
                    '<a class="island-ny-cta" href="https://wa.me/917021975373?text=Hi%20DeveloperBee%2C%20I%20want%20to%20claim%20the%20New%20Year%2020%25%20Off%20offer." target="_blank" rel="noopener">Claim →</a>' +
                    '<button type="button" class="island-ny-close" aria-label="Dismiss New Year offer">&times;</button>';
                offerBar.querySelector('.island-ny-close').addEventListener('click', () => {
                    offerBar.remove();
                    try { sessionStorage.setItem('db_ny_offer_dismissed', '1'); } catch (_) {}
                });
                header.appendChild(offerBar);
            }
        } catch (_) {}
    }

    // 4. Lightweight Snow Falling Effect
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && !document.getElementById('snow-canvas')) {
        const canvas = document.createElement('canvas');
        canvas.id = 'snow-canvas';
        canvas.setAttribute('aria-hidden', 'true');
        document.body.appendChild(canvas);

        const ctx = canvas.getContext('2d');
        if (ctx) {
            let width = window.innerWidth;
            let height = window.innerHeight;
            let rafId = null;

            const resize = () => {
                width = window.innerWidth;
                height = window.innerHeight;
                const dpr = Math.min(window.devicePixelRatio || 1, 2);
                canvas.width = Math.floor(width * dpr);
                canvas.height = Math.floor(height * dpr);
                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            };
            resize();
            window.addEventListener('resize', resize, { passive: true });

            const flakeCount = width < 640 ? 38 : 68;
            const flakes = Array.from({ length: flakeCount }, () => ({
                x: Math.random() * width,
                y: Math.random() * height,
                r: 0.6 + Math.random() * 1.1,
                speedY: 0.4 + Math.random() * 0.9,
                drift: (Math.random() - 0.5) * 0.4,
                phase: Math.random() * Math.PI * 2,
                opacity: 0.2 + Math.random() * 0.45,
                tint: '255, 255, 255'
            }));

            const tick = () => {
                if (document.hidden) {
                    rafId = null;
                    return;
                }
                ctx.clearRect(0, 0, width, height);
                for (let i = 0; i < flakes.length; i++) {
                    const f = flakes[i];
                    f.phase += 0.015;
                    f.y += f.speedY;
                    f.x += f.drift + Math.sin(f.phase) * 0.35;

                    if (f.y > height + 6) {
                        f.y = -6;
                        f.x = Math.random() * width;
                    }
                    if (f.x > width + 6) f.x = -6;
                    else if (f.x < -6) f.x = width + 6;

                    ctx.beginPath();
                    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(${f.tint}, ${f.opacity})`;
                    ctx.fill();
                }
                rafId = window.requestAnimationFrame(tick);
            };

            document.addEventListener('visibilitychange', () => {
                if (!document.hidden && !rafId) {
                    rafId = window.requestAnimationFrame(tick);
                }
            });

            rafId = window.requestAnimationFrame(tick);
        }
    }
});
