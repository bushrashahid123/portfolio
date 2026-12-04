/**
 * ==========================================================================
 * BUSHRA SHAHID PORTFOLIO - HERO INTERACTIVE DYNAMICS (interactions.js)
 * Implements interactive 3D perspective card tilt, responsive mouse tracking,
 * touch interaction for mobile, click spring reaction, and idle dynamics.
 * ==========================================================================
 */

(function () {
    'use strict';

    // Target elements
    const characterCard = document.getElementById('characterCard');
    const heroImg = document.getElementById('heroDeveloperImg');
    const leftPupil = document.getElementById('leftPupil');
    const rightPupil = document.getElementById('rightPupil');
    const leftEyeSocket = document.getElementById('leftEyeSocket');
    const rightEyeSocket = document.getElementById('rightEyeSocket');

    if (!characterCard && !heroImg) {
        return;
    }

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let isClickGlancing = false;
    let idleTimer = null;
    let idleInterval = null;

    /**
     * Updates 3D perspective tilt and interactive position
     */
    function updateInteraction(x, y) {
        // 3D Card perspective tilt towards cursor when on desktop / tablets
        if (characterCard && window.innerWidth > 767) {
            const cardRect = characterCard.getBoundingClientRect();
            const cardCenterX = cardRect.left + cardRect.width / 2;
            const cardCenterY = cardRect.top + cardRect.height / 2;
            const tiltX = ((y - cardCenterY) / window.innerHeight) * -7;
            const tiltY = ((x - cardCenterX) / window.innerWidth) * 7;

            characterCard.style.transform = `perspective(1000px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`;
        }

        // Optional pupil tracking if SVG eyes are active
        if (leftPupil && rightPupil && leftEyeSocket && rightEyeSocket) {
            const MAX_PUPIL_X = 13;
            const MAX_PUPIL_Y = 8.5;

            function computeDisp(eyeSocket) {
                const rect = eyeSocket.getBoundingClientRect();
                const eyeCenterX = rect.left + rect.width / 2;
                const eyeCenterY = rect.top + rect.height / 2;
                const dx = x - eyeCenterX;
                const dy = y - eyeCenterY;
                const angle = Math.atan2(dy, dx);
                const distance = Math.hypot(dx, dy);
                const strength = Math.min(1, distance / 220);
                return {
                    x: Math.cos(angle) * (MAX_PUPIL_X * strength),
                    y: Math.sin(angle) * (MAX_PUPIL_Y * strength)
                };
            }

            const lDisp = computeDisp(leftEyeSocket);
            const rDisp = computeDisp(rightEyeSocket);
            leftPupil.setAttribute('transform', `translate(${lDisp.x.toFixed(2)}, ${lDisp.y.toFixed(2)})`);
            rightPupil.setAttribute('transform', `translate(${rDisp.x.toFixed(2)}, ${rDisp.y.toFixed(2)})`);
        }
    }

    /**
     * Mouse move listener
     */
    function onMouseMove(e) {
        if (isClickGlancing) return;

        targetX = e.clientX;
        targetY = e.clientY;

        window.requestAnimationFrame(() => {
            updateInteraction(targetX, targetY);
        });

        resetIdleTimer();
    }

    /**
     * Screen click reaction: smooth glance/pulse effect towards clicked position
     */
    function onWindowClick(e) {
        isClickGlancing = true;

        if (characterCard) {
            characterCard.style.transition = 'transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)';
            const cardRect = characterCard.getBoundingClientRect();
            const cardCenterX = cardRect.left + cardRect.width / 2;
            const cardCenterY = cardRect.top + cardRect.height / 2;
            const clickTiltX = ((e.clientY - cardCenterY) / window.innerHeight) * -11;
            const clickTiltY = ((e.clientX - cardCenterX) / window.innerWidth) * 11;

            characterCard.style.transform = `perspective(1000px) rotateX(${clickTiltX.toFixed(2)}deg) rotateY(${clickTiltY.toFixed(2)}deg) scale(1.02)`;
        }

        setTimeout(() => {
            if (characterCard) {
                characterCard.style.transition = 'border-color 0.4s ease, transform 0.4s ease';
            }
            isClickGlancing = false;
            updateInteraction(e.clientX, e.clientY);
        }, 400);

        resetIdleTimer();
    }

    /**
     * Touch move listener for mobile and tablets
     */
    function onTouchMove(e) {
        if (!e.touches || e.touches.length === 0) return;
        const touch = e.touches[0];
        targetX = touch.clientX;
        targetY = touch.clientY;

        window.requestAnimationFrame(() => {
            updateInteraction(targetX, targetY);
        });

        resetIdleTimer();
    }

    /**
     * Idle natural micro-movement
     */
    function resetIdleTimer() {
        if (idleInterval) {
            clearInterval(idleInterval);
            idleInterval = null;
        }
        if (idleTimer) {
            clearTimeout(idleTimer);
        }

        idleTimer = setTimeout(startIdleMovement, 3500);
    }

    function startIdleMovement() {
        idleInterval = setInterval(() => {
            if (isClickGlancing) return;

            const randomAngle = Math.random() * Math.PI * 2;
            const randomDist = 60 + Math.random() * 140;

            const rect = characterCard ? characterCard.getBoundingClientRect() : { left: window.innerWidth / 2, top: 300 };
            const randX = (rect.left || window.innerWidth / 2) + Math.cos(randomAngle) * randomDist;
            const randY = (rect.top || 300) + Math.sin(randomAngle) * randomDist;

            updateInteraction(randX, randY);
        }, 3200);
    }

    // Attach event listeners
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('click', onWindowClick, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchstart', onTouchMove, { passive: true });

    window.addEventListener('resize', () => {
        updateInteraction(targetX, targetY);
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
        if (characterCard) {
            characterCard.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
        }
    });

    // Initial position
    setTimeout(() => {
        updateInteraction(window.innerWidth / 2, window.innerHeight * 0.7);
        resetIdleTimer();
    }, 350);

})();
