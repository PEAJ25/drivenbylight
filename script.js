// Cookie notice functionality
const cookieNotice = document.querySelector('.cookie-notice');
const acceptBtn = document.querySelector('.cookie-accept-btn');
const rejectBtn = document.querySelectorAll('.cookie-accept-btn')[1]; // Second button is "Afwijzen"

// Check if user already made a choice
if (localStorage.getItem('cookieChoice')) {
    cookieNotice.style.display = 'none';
}

// Accept cookies
acceptBtn.addEventListener('click', () => {
    localStorage.setItem('cookieChoice', 'accepted');
    cookieNotice.style.display = 'none';
    // Here you can initialize analytics or other cookie-dependent features
});

// Reject cookies
rejectBtn.addEventListener('click', () => {
    localStorage.setItem('cookieChoice', 'rejected');
    cookieNotice.style.display = 'none';
    // Ensure no cookies are used
    disableCookies();
});

function disableCookies() {
    // Prevent any cookie-based tracking
    // Clear existing cookies if any
    document.cookie.split(";").forEach(function(c) { 
        document.cookie = c.replace(/^ +/, "").replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/"); 
    });
}

// Mobile navigation toggle (icoon-animatie zit in de CSS)
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

function setMenuOpen(open) {
    navMenu.classList.toggle('nav-menu--active', open);
    navToggle.classList.toggle('nav-toggle--active', open);
    navToggle.setAttribute('aria-expanded', open);
    navToggle.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
}

navToggle.addEventListener('click', () => {
    setMenuOpen(!navMenu.classList.contains('nav-menu--active'));
});

// Close menu when clicking on navigation links
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => setMenuOpen(false));
});

// Schaduw onder het menu tonen zodra er gescrold is
const siteHeader = document.querySelector('.header');
function updateHeaderShadow() {
    siteHeader.classList.toggle('header--gescrold', window.scrollY > 0);
}
window.addEventListener('scroll', updateHeaderShadow, { passive: true });
updateHeaderShadow();

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Fade in animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all fade-in elements
document.querySelectorAll('.fade-in').forEach(element => {
    observer.observe(element);
});

// Project Carousel functionality
const projectCarouselBtns = document.querySelectorAll('.projecten-carousel .carousel-btn');
const projectProgressFill = document.querySelector('.projecten-carousel .progress-fill');
const projectCarouselTrack = document.querySelector('.projecten-carousel .carousel-track');
let currentProjectSlide = 0;
const totalProjectSlides = 6;

projectCarouselBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Geen rondgang: stoppen bij project 1 en project 6
        if (btn.classList.contains('next')) {
            if (currentProjectSlide >= totalProjectSlides - 1) return;
            currentProjectSlide++;
        } else {
            if (currentProjectSlide <= 0) return;
            currentProjectSlide--;
        }

        updateProjectCarousel();
    });
});

function updateProjectCarousel() {
    // Update active slide
    const projectSlides = document.querySelectorAll('.projecten-carousel .project-slide');
    projectSlides.forEach((slide, index) => {
        slide.classList.toggle('active', index === currentProjectSlide);
    });

    // Update slide position with ease
    projectCarouselTrack.style.transition = 'transform 0.6s cubic-bezier(0.65, 0, 0.35, 1)';
    projectCarouselTrack.style.transform = `translateX(-${currentProjectSlide * 100}%)`;

    // Voortgangsbalk: toont de positie (1/6 ... 6/6)
    const progressPercentage = ((currentProjectSlide + 1) / totalProjectSlides) * 100;
    projectProgressFill.style.width = `${progressPercentage}%`;

    // Paginanummer
    const currentNumber = document.querySelector('.projecten-carousel .page-number.current');
    if (currentNumber) currentNumber.textContent = currentProjectSlide + 1;

    // Pijlen uitschakelen aan het begin en eind
    const prevBtn = document.querySelector('.projecten-carousel .carousel-btn.prev');
    const nextBtn = document.querySelector('.projecten-carousel .carousel-btn.next');
    if (prevBtn) prevBtn.disabled = currentProjectSlide === 0;
    if (nextBtn) nextBtn.disabled = currentProjectSlide === totalProjectSlides - 1;
}

// Beginstand van de projecten-carrousel (pijl links uit, balk op 1/6)
if (projectCarouselTrack && projectProgressFill) {
    updateProjectCarousel();
}

// Video services- en photo services-carrousels
// - Stoppen bij 1 en 6 (geen rondgang); pijlen gaan daar uit.
// - De balk toont de positie (1/6 ... 6/6) en schuift vloeiend mee.
// - Automatisch doorschuiven elke 15 seconden, tot en met dia 6.
function setupFotoCarrousel(rootSelector, mobileBreakpoint, autoStart) {
    const root = document.querySelector(rootSelector);
    if (!root) return;

    const track = root.querySelector('.photo-carousel-track');
    const fill = root.querySelector('.photo-progress-fill');
    const slides = root.querySelectorAll('.photo-carousel-slide');
    const currentNumber = root.querySelector('.photo-page-number');
    const prevBtn = root.querySelector('.photo-carousel-btn.prev');
    const nextBtn = root.querySelector('.photo-carousel-btn.next');
    const total = 6;
    const autoDelay = 15000;
    let current = 0;
    let autoTimer = null;
    let autoActive = autoStart;

    function render() {
        slides.forEach((slide, index) => slide.classList.toggle('active', index === current));

        const slideWidth = window.innerWidth <= mobileBreakpoint ? 100 : 50;
        track.style.transition = 'transform 0.6s cubic-bezier(0.65, 0, 0.35, 1)';
        track.style.transform = `translateX(-${current * slideWidth}vw)`;

        if (fill) fill.style.width = `${((current + 1) / total) * 100}%`;
        if (currentNumber) currentNumber.textContent = current + 1;
        if (prevBtn) prevBtn.disabled = current === 0;
        if (nextBtn) nextBtn.disabled = current === total - 1;
    }

    function planAuto() {
        clearTimeout(autoTimer);
        if (!autoActive || current >= total - 1) return;
        autoTimer = setTimeout(() => {
            current++;
            render();
            planAuto();
        }, autoDelay);
    }

    function goTo(index) {
        current = Math.max(0, Math.min(total - 1, index));
        render();
        autoActive = true; // na een klik loopt de carrousel automatisch verder
        planAuto();
    }

    if (prevBtn) prevBtn.addEventListener('click', () => { if (current > 0) goTo(current - 1); });
    if (nextBtn) nextBtn.addEventListener('click', () => { if (current < total - 1) goTo(current + 1); });

    render();
    planAuto();
}

// Video services start meteen; photo services pas na een klik (zo werkte de site altijd)
setupFotoCarrousel('.photo-services', 414, true);
setupFotoCarrousel('.photo-service-section', 768, false);

// Handle persistent active state for nav-menu links
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-menu a');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));

            // Add active class to clicked link
            this.classList.add('active');
        });
    });
});

// ============================================================
// Projectvideo's
// Mobiel (tot 768px): video's spelen automatisch, zoals altijd.
// Desktop/tablet: video staat stil met een thumbnail en een
// play/pauze-knop in de stijl van de carrouselpijlen.
// ============================================================
(function () {
    const projectVideos = document.querySelectorAll('.projecten-carousel .projecten-video');
    const isDesktop = window.matchMedia('(min-width: 769px)').matches;

    const ICON_PLAY = '<svg width="22" height="24" viewBox="0 0 22 24" aria-hidden="true"><path d="M3 1.5v21L21 12z" fill="#fff"/></svg>';
    const ICON_PAUSE = '<svg width="20" height="24" viewBox="0 0 20 24" aria-hidden="true"><rect x="2" y="1" width="5" height="22" rx="1" fill="#fff"/><rect x="13" y="1" width="5" height="22" rx="1" fill="#fff"/></svg>';

    function videoId(url) {
        const match = url.match(/embed\/([^?]+)/);
        return match ? match[1] : '';
    }

    function sendCommand(iframe, func) {
        if (!iframe.contentWindow) return;
        iframe.contentWindow.postMessage(JSON.stringify({ event: 'command', func: func, args: [] }), '*');
    }

    if (!isDesktop) {
        projectVideos.forEach(iframe => { iframe.src = iframe.dataset.src; });
        return;
    }

    const players = [];

    projectVideos.forEach(iframe => {
        const box = iframe.closest('.projecten-video-background');
        const id = videoId(iframe.dataset.src);
        box.classList.add('video-klik');

        const thumb = document.createElement('img');
        thumb.className = 'video-thumb';
        thumb.alt = '';
        thumb.src = `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
        thumb.addEventListener('error', () => {
            thumb.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
        }, { once: true });

        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'video-play-btn';

        box.append(thumb, button);

        const player = { iframe, box, button, loaded: false, playing: false };
        players.push(player);

        function render() {
            box.classList.toggle('is-playing', player.playing);
            button.innerHTML = player.playing ? ICON_PAUSE : ICON_PLAY;
            button.setAttribute('aria-label', player.playing ? 'Video pauzeren' : 'Video afspelen');
        }

        player.play = () => {
            players.forEach(other => { if (other !== player) other.pause(); });
            if (!player.loaded) {
                // eerste keer: video laden en direct afspelen
                const url = iframe.dataset.src.replace('autoplay=0', 'autoplay=1');
                iframe.src = url + (url.includes('enablejsapi') ? '' : '&enablejsapi=1');
                iframe.addEventListener('load', () => box.classList.add('is-loaded'), { once: true });
                player.loaded = true;
            } else {
                sendCommand(iframe, 'playVideo');
            }
            player.playing = true;
            render();
        };

        player.pause = () => {
            if (!player.playing) return;
            sendCommand(iframe, 'pauseVideo');
            player.playing = false;
            render();
        };

        button.addEventListener('click', () => {
            player.playing ? player.pause() : player.play();
        });

        render();
    });

    // Reserve voor browsers zonder overflow: clip: container nooit laten verschuiven
    const container = document.querySelector('.projecten-carousel .carousel-container');
    if (container) {
        container.addEventListener('scroll', () => { container.scrollLeft = 0; container.scrollTop = 0; });
    }

    // Video pauzeren zodra er naar een ander project geschoven wordt
    const track = document.querySelector('.projecten-carousel .carousel-track');
    if (track) {
        new MutationObserver(() => players.forEach(p => p.pause()))
            .observe(track, { attributes: true, attributeFilter: ['style'] });
    }
})();
