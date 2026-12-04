/**
 * ==========================================================================
 * BUSHRA SHAHID PORTFOLIO - 3D STACKED CARD CAROUSEL (carousel.js)
 * Implements perspective depth, spatial positioning, touch swipe,
 * card stacking, direct card selection, and slow autoplay with hover pause.
 * ==========================================================================
 */

(function () {
    'use strict';

    // DOM Elements
    const deck = document.getElementById('skillsDeck');
    const viewport = document.querySelector('.skills-carousel-viewport');
    const prevBtn = document.getElementById('carouselPrevBtn');
    const nextBtn = document.getElementById('carouselNextBtn');
    const indicatorDots = document.querySelectorAll('.indicator-dot');

    if (!deck) return;

    const cards = Array.from(deck.querySelectorAll('.skill-card-3d'));
    const totalCards = cards.length;
    let currentIndex = 0;
    let autoplayTimer = null;
    const AUTOPLAY_INTERVAL = 4800; // 4.8 seconds for comfortable reading

    /**
     * Updates the 3D positioning of all cards in the deck
     */
    function updateCarousel() {
        cards.forEach((card, i) => {
            // Remove previous positioning classes
            card.classList.remove('active', 'next-1', 'next-2', 'prev-1', 'prev-2', 'hidden-card');

            // Calculate cyclic distance from current index
            const diff = (i - currentIndex + totalCards) % totalCards;

            if (diff === 0) {
                // Active Card (front and center)
                card.classList.add('active');
                card.setAttribute('aria-hidden', 'false');
            } else if (diff === 1) {
                // First card to the right
                card.classList.add('next-1');
                card.setAttribute('aria-hidden', 'true');
            } else if (diff === 2) {
                // Second card to the right
                card.classList.add('next-2');
                card.setAttribute('aria-hidden', 'true');
            } else if (diff === totalCards - 1) {
                // First card to the left
                card.classList.add('prev-1');
                card.setAttribute('aria-hidden', 'true');
            } else if (diff === totalCards - 2) {
                // Second card to the left
                card.classList.add('prev-2');
                card.setAttribute('aria-hidden', 'true');
            } else {
                // Hidden cards behind the stack
                card.classList.add('hidden-card');
                card.setAttribute('aria-hidden', 'true');
            }
        });

        // Update Pagination Indicators
        indicatorDots.forEach((dot, index) => {
            if (index === currentIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    /**
     * Go to next card
     */
    function nextCard() {
        currentIndex = (currentIndex + 1) % totalCards;
        updateCarousel();
    }

    /**
     * Go to previous card
     */
    function prevCard() {
        currentIndex = (currentIndex - 1 + totalCards) % totalCards;
        updateCarousel();
    }

    /**
     * Go to specific card index
     */
    function goToCard(index) {
        if (index >= 0 && index < totalCards) {
            currentIndex = index;
            updateCarousel();
        }
    }

    /**
     * Start automatic slow rotation
     */
    function startAutoplay() {
        stopAutoplay();
        autoplayTimer = setInterval(nextCard, AUTOPLAY_INTERVAL);
    }

    /**
     * Stop automatic rotation
     */
    function stopAutoplay() {
        if (autoplayTimer) {
            clearInterval(autoplayTimer);
            autoplayTimer = null;
        }
    }

    // Event Listeners for Nav Buttons
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextCard();
            startAutoplay(); // Reset timer
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevCard();
            startAutoplay(); // Reset timer
        });
    }

    // Event Listeners for Pagination Dots
    indicatorDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            goToCard(index);
            startAutoplay();
        });
    });

    // Clicking any stacked card brings it forward
    cards.forEach((card, index) => {
        card.addEventListener('click', () => {
            if (index !== currentIndex) {
                goToCard(index);
                startAutoplay();
            }
        });
    });

    // Pause autoplay on mouse enter, resume on mouse leave
    if (viewport) {
        viewport.addEventListener('mouseenter', stopAutoplay);
        viewport.addEventListener('mouseleave', startAutoplay);
        viewport.addEventListener('focusin', stopAutoplay);
        viewport.addEventListener('focusout', startAutoplay);
    }

    // Touch Swipe Gesture Detection for Mobile
    let touchStartX = 0;
    let touchEndX = 0;
    let touchStartY = 0;
    let touchEndY = 0;

    if (deck) {
        deck.addEventListener('touchstart', (e) => {
            stopAutoplay();
            touchStartX = e.changedTouches[0].screenX;
            touchStartY = e.changedTouches[0].screenY;
        }, { passive: true });

        deck.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            touchEndY = e.changedTouches[0].screenY;
            handleSwipe();
            startAutoplay();
        }, { passive: true });
    }

    function handleSwipe() {
        const deltaX = touchEndX - touchStartX;
        const deltaY = touchEndY - touchStartY;
        const minSwipeDistance = 45;

        // Ensure horizontal swipe is dominant over vertical scrolling
        if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > minSwipeDistance) {
            if (deltaX < 0) {
                // Swiped Left -> Next Card
                nextCard();
            } else {
                // Swiped Right -> Previous Card
                prevCard();
            }
        }
    }

    // Keyboard Arrow Navigation
    document.addEventListener('keydown', (e) => {
        // Only if carousel is currently visible in viewport
        if (!viewport) return;
        const rect = viewport.getBoundingClientRect();
        const isInView = rect.top < window.innerHeight && rect.bottom > 0;

        if (isInView) {
            if (e.key === 'ArrowRight') {
                nextCard();
                startAutoplay();
            } else if (e.key === 'ArrowLeft') {
                prevCard();
                startAutoplay();
            }
        }
    });

    // Initialize carousel on load
    updateCarousel();
    startAutoplay();

})();
