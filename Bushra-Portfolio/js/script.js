/**
 * ==========================================================================
 * BUSHRA SHAHID PORTFOLIO - CORE APPLICATION LOGIC (script.js)
 * Implements Theme Switcher (Dark/Light), Typewriter Animation,
 * Animated Statistics Counters, Scrollspy, Certifications Filter,
 * Contact Form Validation, and Smooth Navigation.
 * ==========================================================================
 */

(function ($) {
    'use strict';

    // --------------------------------------------------------------------------
    // 1. Theme Engine (Dark & Light Mode Switcher)
    // --------------------------------------------------------------------------
    const STORAGE_KEY = 'bushra_portfolio_theme';
    const rootHtml = document.documentElement;
    const desktopThemeToggle = document.getElementById('desktopThemeToggle');
    const mobileThemeToggle = document.getElementById('mobileThemeToggle');

    /**
     * Set active theme and update UI icons
     */
    function applyTheme(theme) {
        rootHtml.setAttribute('data-theme', theme);
        localStorage.setItem(STORAGE_KEY, theme);

        // Update toggle buttons icon:
        // In dark mode -> display Sun icon (to indicate clicking will switch to light)
        // In light mode -> display Moon icon (to indicate clicking will switch to dark)
        const iconClass = theme === 'dark' ? 'fa-sun' : 'fa-moon';
        const titleText = theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';

        [desktopThemeToggle, mobileThemeToggle].forEach(btn => {
            if (btn) {
                const icon = btn.querySelector('i');
                if (icon) {
                    icon.className = `fa-solid ${iconClass}`;
                }
                btn.setAttribute('title', titleText);
                btn.setAttribute('aria-label', titleText);
            }
        });
    }

    /**
     * Detect initial theme from storage or system preferences
     */
    function initTheme() {
        const savedTheme = localStorage.getItem(STORAGE_KEY);
        if (savedTheme) {
            applyTheme(savedTheme);
        } else {
            const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
            applyTheme(prefersDark ? 'dark' : 'light');
        }
    }

    /**
     * Toggle current theme
     */
    function toggleTheme() {
        const currentTheme = rootHtml.getAttribute('data-theme') || 'dark';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(newTheme);
    }

    if (desktopThemeToggle) desktopThemeToggle.addEventListener('click', toggleTheme);
    if (mobileThemeToggle) mobileThemeToggle.addEventListener('click', toggleTheme);

    // Listen for OS system theme changes
    if (window.matchMedia) {
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
            if (!localStorage.getItem(STORAGE_KEY)) {
                applyTheme(e.matches ? 'dark' : 'light');
            }
        });
    }

    initTheme();

    // --------------------------------------------------------------------------
    // 2. Typing Animation for Hero Title
    // --------------------------------------------------------------------------
    const typingElement = document.getElementById('typingText');
    const titlesToType = [
        "Software Engineering Student",
        "Aspiring Software Developer",
        "Computer Science & Problem Solving",
        "Web Development & Applied AI"
    ];

    let titleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typeSpeed = 95;
    const deleteSpeed = 45;
    const pauseDelay = 2200;

    function runTypewriter() {
        if (!typingElement) return;

        const currentTitle = titlesToType[titleIndex];

        if (isDeleting) {
            charIndex--;
            typingElement.textContent = currentTitle.substring(0, charIndex);
        } else {
            charIndex++;
            typingElement.textContent = currentTitle.substring(0, charIndex);
        }

        let nextSpeed = isDeleting ? deleteSpeed : typeSpeed;

        if (!isDeleting && charIndex === currentTitle.length) {
            // Full title typed, pause before deleting
            nextSpeed = pauseDelay;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            // Deletion completed, switch to next title
            isDeleting = false;
            titleIndex = (titleIndex + 1) % titlesToType.length;
            nextSpeed = 400;
        }

        setTimeout(runTypewriter, nextSpeed);
    }

    runTypewriter();

    // --------------------------------------------------------------------------
    // 3. Navbar Scrolling State & Mobile Collapse Handling
    // --------------------------------------------------------------------------
    const navbar = document.getElementById('mainNavbar');
    const navbarCollapse = document.getElementById('navbarContent');

    function checkNavbarScroll() {
        if (!navbar) return;
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', checkNavbarScroll, { passive: true });
    checkNavbarScroll();

    // Collapse mobile menu on link click
    $('.navbar-nav .nav-link').on('click', function () {
        if ($('.navbar-collapse').hasClass('show')) {
            const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
            if (bsCollapse) bsCollapse.hide();
        }
    });

    // --------------------------------------------------------------------------
    // 4. Scrollspy Active Section Highlighting
    // --------------------------------------------------------------------------
    const navSections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.custom-navbar .nav-link');

    function updateActiveNav() {
        const scrollPosition = window.scrollY + 140;

        navSections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav, { passive: true });

    // --------------------------------------------------------------------------
    // 5. Animated Statistics Counters
    // --------------------------------------------------------------------------
    const statCards = document.querySelectorAll('.stat-card');
    let countersStarted = false;

    function runCounters() {
        statCards.forEach(card => {
            const counterSpan = card.querySelector('.counter');
            if (!counterSpan) return;

            const target = parseInt(card.getAttribute('data-counter'), 10);
            let current = 0;
            const increment = target / 30;
            const duration = 1200;
            const stepTime = duration / 30;

            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    counterSpan.textContent = target;
                    clearInterval(timer);
                } else {
                    counterSpan.textContent = Math.ceil(current);
                }
            }, stepTime);
        });
    }

    // Use IntersectionObserver to start counting when section is visible
    if ('IntersectionObserver' in window && statCards.length > 0) {
        const statsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !countersStarted) {
                    countersStarted = true;
                    runCounters();
                    observer.disconnect();
                }
            });
        }, { threshold: 0.3 });

        statCards.forEach(card => statsObserver.observe(card));
    } else {
        runCounters();
    }

    // --------------------------------------------------------------------------
    // 6. Certifications Category Filtering
    // --------------------------------------------------------------------------
    const filterButtons = document.querySelectorAll('.filter-btn');
    const certItems = document.querySelectorAll('.cert-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', function () {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            const filterValue = this.getAttribute('data-filter');

            certItems.forEach(item => {
                const category = item.getAttribute('data-category');

                if (filterValue === 'all' || category === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.92)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 250);
                }
            });
        });
    });

    // --------------------------------------------------------------------------
    // 7. Interactive Contact Form with Validation
    // --------------------------------------------------------------------------
    const contactForm = document.getElementById('contactForm');
    const successAlert = document.getElementById('formSuccessAlert');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            e.stopPropagation();

            const nameInput = document.getElementById('contactName');
            const emailInput = document.getElementById('contactEmail');
            const messageInput = document.getElementById('contactMessage');
            const submitBtn = document.getElementById('submitBtn');

            let isValid = true;

            // Simple validation
            if (!nameInput.value.trim()) {
                nameInput.classList.add('is-invalid');
                isValid = false;
            } else {
                nameInput.classList.remove('is-invalid');
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(emailInput.value.trim())) {
                emailInput.classList.add('is-invalid');
                isValid = false;
            } else {
                emailInput.classList.remove('is-invalid');
            }

            if (!messageInput.value.trim()) {
                messageInput.classList.add('is-invalid');
                isValid = false;
            } else {
                messageInput.classList.remove('is-invalid');
            }

            if (isValid) {
                // Animate button to sending state
                submitBtn.disabled = true;
                const originalHtml = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin me-2"></i>Sending...';

                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<i class="fa-solid fa-check me-2"></i>Sent Successfully';

                    if (successAlert) {
                        successAlert.classList.remove('d-none');
                        successAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    }

                    // Reset form fields
                    contactForm.reset();

                    setTimeout(() => {
                        submitBtn.innerHTML = originalHtml;
                    }, 4000);
                }, 1000);
            }
        });

        // Real-time error clearance
        contactForm.querySelectorAll('.form-control').forEach(input => {
            input.addEventListener('input', function () {
                if (this.classList.contains('is-invalid')) {
                    this.classList.remove('is-invalid');
                }
            });
        });
    }

    // --------------------------------------------------------------------------
    // 8. Back to Top Floating Button
    // --------------------------------------------------------------------------
    const backToTopBtn = document.getElementById('backToTopBtn');

    function checkBackToTop() {
        if (!backToTopBtn) return;
        if (window.scrollY > 380) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    }

    window.addEventListener('scroll', checkBackToTop, { passive: true });
    checkBackToTop();

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

})(jQuery);
