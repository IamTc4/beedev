document.addEventListener('DOMContentLoaded', () => {
    // Preloader removed


    // Carousel Auto-scroll (disabled when explicit prev/next deck controls exist)
    const carousel = document.querySelector('.carousel');
    if (carousel && !document.getElementById('axCasePrev')) {
        let isPaused = false;
        let animationId;

        // Clone items for infinite scroll illusion if needed, but for now simple reset
        const step = () => {
            if (!isPaused) {
                // Check if we reached the end
                if (carousel.scrollLeft + carousel.clientWidth >= carousel.scrollWidth - 1) {
                    carousel.scrollLeft = 0;
                } else {
                    carousel.scrollLeft += 1; // Adjust speed here
                }
            }
            animationId = requestAnimationFrame(step);
        };

        // Start scrolling
        animationId = requestAnimationFrame(step);

        // Pause on interaction
        carousel.addEventListener('mouseenter', () => { isPaused = true; });
        carousel.addEventListener('mouseleave', () => { isPaused = false; });
        carousel.addEventListener('touchstart', () => { isPaused = true; }, { passive: true });
        carousel.addEventListener('touchend', () => { isPaused = false; });

        // Optional: Disable scroll snap for smoother auto-scroll
        carousel.style.scrollSnapType = 'none';
    }

    // FAQ
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const icon = item.querySelector('.icon');

        if (question && answer && icon) {
            question.setAttribute('aria-expanded', answer.classList.contains('open') ? 'true' : 'false');
            question.addEventListener('click', () => {
                const isOpen = answer.classList.toggle('open');
                question.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
                icon.textContent = isOpen ? '−' : '+';
            });
        }
    });

    // Scroll to top button
    const scrollToTopBtn = document.getElementById('scrollToTopBtn');
    if (scrollToTopBtn) {
        window.addEventListener('scroll', () => {
            if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
                scrollToTopBtn.style.display = 'block';
            } else {
                scrollToTopBtn.style.display = 'none';
            }
        });

        scrollToTopBtn.addEventListener('click', () => {
            document.body.scrollTop = 0; // For Safari
            document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera
        });
    }

    // Advanced Scrolling Effects
    const header = document.getElementById('mainHeader');
    const heroTitle = document.querySelector('.hero-title');
    const sections = document.querySelectorAll('section');
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    const parallaxItems = document.querySelectorAll('[data-parallax]');
    const cardTargets = document.querySelectorAll('.service-card, .category-card, .project-card, .testimonial-card, .pricing-card, .carousel-item, .detail-card');

    cardTargets.forEach((card, index) => {
        card.classList.add('motion-card');
        card.style.setProperty('--motion-delay', `${(index % 4) * 0.08}s`);
    });

    if ('IntersectionObserver' in window) {
        const animateObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        animatedElements.forEach(el => animateObserver.observe(el));

        const cardObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        document.querySelectorAll('.motion-card').forEach(card => cardObserver.observe(card));
    } else {
        animatedElements.forEach(el => el.classList.add('in-view'));
        document.querySelectorAll('.motion-card').forEach(card => card.classList.add('in-view'));
    }

    // Scroll reveal / parallax / GSAP cards are owned by motion-craft.js when present (avoids double layout reads)
    if (!document.querySelector('script[src*="motion-craft.js"]')) {
        const revealSection = () => {
            const windowHeight = window.innerHeight;
            sections.forEach(section => {
                const sectionTop = section.getBoundingClientRect().top;
                if (sectionTop < windowHeight - 150) {
                    section.classList.add('reveal');
                }
            });
        };

        const applyParallax = () => {
            const scrollPosition = window.scrollY;
            parallaxItems.forEach(item => {
                const intensity = parseFloat(item.dataset.parallax) || 0.05;
                const offset = Math.min(scrollPosition * intensity, 160) * -1;
                item.style.setProperty('--parallax-offset', `${offset}px`);
            });
        };

        window.addEventListener('scroll', () => {
            const scrollPosition = window.scrollY;
            if (header) {
                if (scrollPosition > 50) header.classList.add('scrolled');
                else header.classList.remove('scrolled');
            }
            if (heroTitle) {
                heroTitle.style.transform = `translateY(${scrollPosition * 0.05}px)`;
            }
            revealSection();
            applyParallax();
        }, { passive: true });

        revealSection();
        applyParallax();

        if (window.gsap && window.ScrollTrigger) {
            gsap.registerPlugin(ScrollTrigger);
            gsap.from('.hero-visual', { duration: 0.35, y: 12, ease: 'power2.out', clearProps: 'transform' });
            const scrollGroups = [
                { selector: '.services-grid .service-card', y: 18 },
                { selector: '.category-grid .category-card', y: 16 },
                { selector: '.pricing-card', y: 16 },
                { selector: '.carousel-item', y: 18 },
                { selector: '.testimonial-card', y: 16 },
                { selector: '.contact-details-grid .detail-card', y: 16 }
            ];
            scrollGroups.forEach(group => {
                gsap.utils.toArray(group.selector).forEach((el) => {
                    gsap.from(el, {
                        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
                        y: group.y,
                        duration: 0.28,
                        ease: 'power2.out',
                        clearProps: 'transform'
                    });
                });
            });
        }
    } else {
        sections.forEach(section => section.classList.add('reveal'));
    }

    // Contact Form: Server POST /api/lead + Daylight Inline Confirmation (skip #directContactForm handled by tools-roi-mcq.js)
    const contactForm = document.querySelector('.contact-form');
    if (contactForm && contactForm.id !== 'directContactForm') {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const origLabel = submitBtn ? submitBtn.textContent : 'Send Message';
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Sending…';
            }

            const getVal = (selectors) => {
                for (const sel of selectors) {
                    const el = contactForm.querySelector(sel) || document.getElementById(sel.replace('#', ''));
                    if (el && el.value) return el.value.trim();
                }
                return '';
            };

            const name = getVal(['#name', '[name="name"]']);
            const email = getVal(['#email', '[name="email"]']);
            const phone = getVal(['#phone', '[name="phone"]']);
            const service = getVal(['#service', '[name="service"]']) || 'AI & Security Architecture';
            const budget = getVal(['#budget', '[name="budget"]']) || 'To be scoped';
            const message = getVal(['#message', '[name="message"]']);

            let leadId = '';
            try {
                const res = await fetch('/api/lead', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        name, email, phone, service, budget, message,
                        sourcePage: window.location.pathname || '/contact',
                        sourceForm: contactForm.id || 'contactForm'
                    })
                });
                if (res.ok) {
                    const data = await res.json();
                    if (data && data.leadId) leadId = data.leadId;
                }
            } catch (_) {}

            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = origLabel;
            }

            if (typeof gtag === 'function') {
                gtag('event', 'generate_lead', {
                    event_category: 'Conversion',
                    event_label: service
                });
            }

            const whatsappNumber = '917021975373';
            let text = `*New Project Inquiry — developerbee.online*\n\n`;
            if (leadId) text += `*Ref ID:* ${leadId}\n`;
            text += `*Name:* ${name}\n`;
            text += `*Email:* ${email}\n`;
            if (phone) text += `*Phone:* ${phone}\n`;
            text += `*Service:* ${service}\n`;
            text += `*Budget:* ${budget}\n`;
            text += `*Message:* ${message}`;

            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
            const mailtoSubject = encodeURIComponent(`[DeveloperBee Inquiry] ${service} — ${name}`);
            const mailtoBody = encodeURIComponent(`${leadId ? `Ref: ${leadId}\n` : ''}Name: ${name}\nEmail: ${email}\nPhone: ${phone || 'N/A'}\nService: ${service}\nBudget: ${budget}\n\nDetails:\n${message}`);
            const mailtoUrl = `mailto:hello@developerbee.online?subject=${mailtoSubject}&body=${mailtoBody}`;

            const isConfidential = /cyber|security|pqc|blockchain|iot|enterprise|nda/i.test(service);
            const isWebGeo = /web|geo|app|launchpad/i.test(service);

            let confirmBox = document.getElementById('contactFormConfirmation');
            if (!confirmBox) {
                confirmBox = document.createElement('div');
                confirmBox.id = 'contactFormConfirmation';
                confirmBox.setAttribute('role', 'status');
                confirmBox.setAttribute('aria-live', 'polite');
                contactForm.insertAdjacentElement('afterend', confirmBox);
            }

            confirmBox.style.cssText = 'margin-top:1.5rem;padding:1.5rem;border-radius:16px;background:#ecfdf5;border:1px solid rgba(5,150,105,0.32);color:#064e3b;text-align:left;';
            confirmBox.innerHTML = `
                <h4 style="margin:0 0 0.5rem;color:#065f46;font-size:1.1rem;">${leadId ? `Inquiry Received (Ref: ${leadId})` : 'Inquiry Ready for Next Step'}</h4>
                <p style="margin:0 0 1rem;color:#064e3b;font-size:0.95rem;line-height:1.6;">
                    Thank you, <strong>${name.replace(/[<>&]/g, '')}</strong>. Pick your preferred booking track below or send directly to <a href="${mailtoUrl}" style="color:#0e7490;text-decoration:underline;font-weight:600;">hello@developerbee.online</a>.
                </p>
                <div style="display:flex;flex-wrap:wrap;gap:0.75rem;margin-bottom:0.85rem;">
                    <a href="https://cal.com/developerbee/30min" target="_blank" rel="noopener" style="display:inline-block;padding:0.65rem 1.15rem;border-radius:999px;background:#0e7490;color:#ffffff;font-weight:700;text-decoration:none;font-size:0.88rem;">
                        Book 30-Min AI &amp; Security Audit
                    </a>
                    <a href="https://cal.com/developerbee/secret" target="_blank" rel="noopener" style="display:inline-block;padding:0.65rem 1.15rem;border-radius:999px;background:${isConfidential ? '#0b1324' : '#ffffff'};color:${isConfidential ? '#ffffff' : '#0b1324'};border:1px solid #0e7490;font-weight:700;text-decoration:none;font-size:0.88rem;">
                        Confidential NDA Briefing
                    </a>
                    <a href="https://cal.com/developerbee/15min" target="_blank" rel="noopener" style="display:inline-block;padding:0.65rem 1.15rem;border-radius:999px;background:${isWebGeo ? '#0b1324' : '#ffffff'};color:${isWebGeo ? '#ffffff' : '#0b1324'};border:1px solid #cbd5e1;font-weight:600;text-decoration:none;font-size:0.88rem;">
                        15-Min Web &amp; GEO Discovery
                    </a>
                </div>
                <div style="display:flex;flex-wrap:wrap;gap:0.75rem;align-items:center;padding-top:0.75rem;border-top:1px solid rgba(5,150,105,0.2);">
                    <a href="${whatsappUrl}" target="_blank" rel="noopener" style="display:inline-block;padding:0.5rem 1rem;border-radius:999px;border:1px solid #0e7490;color:#0e7490;text-decoration:none;font-size:0.85rem;font-weight:600;background:#ffffff;">
                        Send via WhatsApp (Optional) →
                    </a>
                    <a href="${mailtoUrl}" style="display:inline-block;padding:0.5rem 1rem;border-radius:999px;border:1px solid #cbd5e1;color:#0b1324;text-decoration:none;font-size:0.85rem;font-weight:600;background:#ffffff;">
                        Open in Email App →
                    </a>
                </div>
            `;
            confirmBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
    }
});
