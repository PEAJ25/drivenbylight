// Taal van de pagina (Engelse versie staat in /en/)
const ENGELS = document.documentElement.lang.startsWith('en');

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
    navToggle.setAttribute('aria-label', ENGELS ? (open ? 'Close menu' : 'Open menu') : (open ? 'Menu sluiten' : 'Menu openen'));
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
// - Schuiven nooit automatisch door: alleen via de pijlen.
function setupFotoCarrousel(rootSelector, mobileBreakpoint) {
    const root = document.querySelector(rootSelector);
    if (!root) return;

    const track = root.querySelector('.photo-carousel-track');
    const fill = root.querySelector('.photo-progress-fill');
    const slides = root.querySelectorAll('.photo-carousel-slide');
    const currentNumber = root.querySelector('.photo-page-number');
    const prevBtn = root.querySelector('.photo-carousel-btn.prev');
    const nextBtn = root.querySelector('.photo-carousel-btn.next');
    const total = 6;
    let current = 0;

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

    if (prevBtn) prevBtn.addEventListener('click', () => { if (current > 0) { current--; render(); } });
    if (nextBtn) nextBtn.addEventListener('click', () => { if (current < total - 1) { current++; render(); } });

    render();
}

setupFotoCarrousel('.photo-services', 640);
setupFotoCarrousel('.photo-service-section', 768);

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
// Op alle schermen: video staat stil met een thumbnail en een
// play/pauze-knop in de stijl van de carrouselpijlen.
// ============================================================
(function () {
    const projectVideos = document.querySelectorAll('.projecten-carousel .projecten-video');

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
            button.setAttribute('aria-label', ENGELS ? (player.playing ? 'Pause video' : 'Play video') : (player.playing ? 'Video pauzeren' : 'Video afspelen'));
        }

        // Pauzeknop: even zichtbaar, daarna wegfaden tijdens het afspelen
        let knopTimer;
        function toonKnop() {
            clearTimeout(knopTimer);
            box.classList.add('toon-knop');
            if (!player.playing || !box.classList.contains('is-loaded')) return;
            knopTimer = setTimeout(() => box.classList.remove('toon-knop'), 1500);
        }

        player.play = () => {
            players.forEach(other => { if (other !== player) other.pause(); });
            if (!player.loaded) {
                // eerste keer: video laden en direct afspelen
                const url = iframe.dataset.src.replace('autoplay=0', 'autoplay=1');
                iframe.src = url + (url.includes('enablejsapi') ? '' : '&enablejsapi=1') + (url.includes('playsinline') ? '' : '&playsinline=1');
                iframe.addEventListener('load', () => {
                    box.classList.add('is-loaded');
                    toonKnop();
                }, { once: true });
                player.loaded = true;
            } else {
                sendCommand(iframe, 'playVideo');
            }
            player.playing = true;
            render();
            toonKnop();
        };

        player.pause = () => {
            if (!player.playing) return;
            sendCommand(iframe, 'pauseVideo');
            player.playing = false;
            render();
            toonKnop();
        };

        button.addEventListener('click', () => {
            player.playing ? player.pause() : player.play();
        });
        box.addEventListener('click', e => { if (!button.contains(e.target)) toonKnop(); });
        box.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') toonKnop(); });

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

// ============================================================
// Hero-video zonder YouTube-knoppen
// De video speelt meteen (geen stilstaand beeld ervoor; YouTube toont
// bij de start kort zijn eigen pauzeknop, daar is bewust voor gekozen).
// De herhaling regelen we zelf (geen YouTube-afspeellijst, dus
// geen vorige/volgende-knoppen en geen eindscherm).
// ============================================================
(function () {
    const hero = document.querySelector('.hero');
    const iframe = hero && hero.querySelector('.hero-video');
    if (!iframe) return;

    let duration = 0;
    let restarting = false;
    let gotInfo = false;
    let gepauzeerd = false;

    // Kleine pauze/afspeel-knop rechtsonder in de hero
    const ICOON_PAUZE = '<svg width="10" height="12" viewBox="0 0 10 12" aria-hidden="true"><rect x="0.5" y="0.5" width="3" height="11" fill="currentColor"/><rect x="6.5" y="0.5" width="3" height="11" fill="currentColor"/></svg>';
    const ICOON_SPEEL = '<svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true"><path d="M1 0.8v10.4L10.5 6z" fill="currentColor"/></svg>';
    const knop = document.createElement('button');
    knop.type = 'button';
    knop.className = 'hero-pauze';
    function toonKnop() {
        knop.innerHTML = gepauzeerd ? ICOON_SPEEL : ICOON_PAUZE;
        knop.classList.toggle('is-gepauzeerd', gepauzeerd);
        knop.setAttribute('aria-label', gepauzeerd
            ? (ENGELS ? 'Play video' : 'Video afspelen')
            : (ENGELS ? 'Pause video' : 'Video pauzeren'));
    }
    toonKnop();
    knop.addEventListener('click', () => {
        gepauzeerd = !gepauzeerd;
        send(gepauzeerd ? 'pauseVideo' : 'playVideo');
        toonKnop();
    });
    hero.appendChild(knop);

    function send(func, args) {
        if (!iframe.contentWindow) return;
        iframe.contentWindow.postMessage(JSON.stringify({ event: 'command', func: func, args: args || [] }), '*');
    }

    function listen() {
        if (!iframe.contentWindow) return;
        iframe.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 'hero', channel: 'widget' }), '*');
    }

    // Aan het eind zelf terugspoelen en opnieuw afspelen
    function restart() {
        if (restarting || gepauzeerd) return;
        restarting = true;
        send('seekTo', [0, true]);
        send('playVideo');
        setTimeout(() => { restarting = false; }, 2500);
    }

    iframe.addEventListener('load', () => {
        // blijf vragen tot de speler antwoordt
        let tries = 0;
        const timer = setInterval(() => {
            if (gotInfo || ++tries > 20) { clearInterval(timer); return; }
            listen();
        }, 500);
        listen();
    });

    window.addEventListener('message', (e) => {
        if (e.source !== iframe.contentWindow) return;
        let data;
        try { data = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (err) { return; }
        const info = data && data.info;
        if (!info) return;
        gotInfo = true;

        if (info.duration) duration = info.duration;

        if (typeof info.currentTime === 'number' && duration && info.currentTime >= duration - 1.2) restart();

        if (info.playerState === 0) restart(); // afgelopen: opnieuw
    });
})();

// ============================================================
// Menu: link van de sectie waar je nu bent wordt zwaarder
// ============================================================
(function () {
    const links = [...document.querySelectorAll('.nav-menu a[href^="#"]')];
    const items = links
        .map(link => ({ link, section: document.querySelector(link.getAttribute('href')) }))
        .filter(item => item.section);
    if (!items.length) return;

    const header = document.querySelector('.header');

    function update() {
        const line = (header ? header.getBoundingClientRect().bottom : 0) + 24;
        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
        let current = null;

        if (atBottom) {
            current = items[items.length - 1];
        } else {
            items.forEach(item => {
                if (item.section.getBoundingClientRect().top <= line) current = item;
            });
        }

        items.forEach(item => {
            const isCurrent = item === current;
            item.link.classList.toggle('is-huidig', isCurrent);
            if (isCurrent) item.link.setAttribute('aria-current', 'location');
            else item.link.removeAttribute('aria-current');
        });
    }

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
})();

// ============================================================
// Projecten: titels passend maken, op alle schermen. Een titel mag
// niet buiten zijn eigen beeld lopen: rechts houdt hij dezelfde marge
// als links. Is het breedste woord breder dan die ruimte, dan wordt
// de titel net zo veel kleiner (vanaf de maat uit styles.css).
// ============================================================
(function () {
    const titles = [...document.querySelectorAll('.projecten-carousel .project-content h3')];
    if (!titles.length) return;

    function fit() {
        titles.forEach(title => {
            title.style.removeProperty('font-size');
            title.style.removeProperty('line-height');
            title.style.removeProperty('max-width');
        });

        titles.forEach(title => {
            const inhoud = title.parentElement;
            const slide = title.closest('.project-slide') || inhoud.parentElement;
            const s = slide.getBoundingClientRect();
            const i = inhoud.getBoundingClientRect();
            if (!s.width || !i.width) return;
            const marge = Math.max(0, i.left - s.left);
            let beschikbaar = s.width - 2 * marge;
            // Staat de videothumbnail naast de titel (zelfde hoogte), dan
            // mag de titel niet verder lopen dan tot vlak voor de thumbnail.
            const video = slide.querySelector('.projecten-video-background');
            const v = video && video.getBoundingClientRect();
            if (v && v.width && v.left > i.left && v.top < i.bottom && v.bottom > i.top) {
                beschikbaar = Math.min(beschikbaar, v.left - i.left - 40);
                // regels laten afbreken vóór de thumbnail
                title.style.setProperty('max-width', Math.max(0, beschikbaar) + 'px', 'important');
            }
            if (beschikbaar <= 0) return;

            const stijl = getComputedStyle(title);
            const MAX = parseFloat(stijl.fontSize);
            const regel = parseFloat(stijl.lineHeight);
            const verhouding = regel ? regel / MAX : null;

            // breedte van het breedste woord meten (regels lopen verder vanzelf door)
            const meet = document.createElement('span');
            meet.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;font-size:' + MAX + 'px';
            title.appendChild(meet);
            const woorden = title.innerHTML
                .replace(/<span[^>]*>.*?<\/span>/gi, ' ')
                .replace(/<br\s*\/?>/gi, ' ')
                .replace(/<[^>]+>/g, '')
                .split(/\s+/).filter(Boolean);
            let breedst = 0;
            woorden.forEach(woord => {
                meet.textContent = woord;
                breedst = Math.max(breedst, meet.getBoundingClientRect().width);
            });
            meet.remove();
            if (breedst > beschikbaar) {
                const maat = Math.floor(MAX * beschikbaar / breedst * 10) / 10;
                title.style.setProperty('font-size', maat + 'px', 'important');
                if (verhouding) {
                    title.style.setProperty('line-height', Math.round(maat * verhouding * 10) / 10 + 'px', 'important');
                }
            }
        });

        // hoogste titel (met het label erboven) doorgeven: bepaalt op mobiel
        // de hoogte van de carrousel
        const hoogste = Math.max(...titles.map(title => title.offsetTop + title.offsetHeight));
        titles[0].closest('.projecten-carousel').style.setProperty('--titel-hoogte', hoogste + 'px');
    }

    fit();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    window.addEventListener('resize', fit);
})();

// Donkere modus: schakelaars in het menu (mobiel) en in de footer
// (tablet en desktop). De logica (zon, onthouden) staat in thema.js;
// hier alleen de knoppen.
(function () {
    const knoppen = [...document.querySelectorAll('.thema-switch')];
    if (!knoppen.length || !window.dblThema) return;
    const html = document.documentElement;
    let overgang;

    function toon() {
        const donker = html.classList.contains('donker') ? 'true' : 'false';
        knoppen.forEach(knop => knop.setAttribute('aria-checked', donker));
    }

    toon();
    document.addEventListener('dbl-thema', toon);

    knoppen.forEach(knop => knop.addEventListener('click', () => {
        html.classList.add('thema-overgang');
        window.dblThema.kies(!html.classList.contains('donker'));
        clearTimeout(overgang);
        overgang = setTimeout(() => html.classList.remove('thema-overgang'), 400);
    }));
})();

// Chip "meer informatie luchtopnamen": vloeiend open- en dichtklappen.
// De kop en alinea blijven op hun plek: de kolom centreert de tekst
// verticaal, dus vóór het openen zetten we het tekstblok vast op zijn
// huidige hoogte; de nieuwe tekst groeit alleen naar beneden.
// Zonder JavaScript werkt <details> gewoon, alleen zonder animatie.
(function () {
    const stil = window.matchMedia('(prefers-reduced-motion: reduce)');
    document.querySelectorAll('.service-info').forEach(details => {
        const chip = details.querySelector('.service-chip');
        const inhoud = details.querySelector('.service-info-inhoud');
        const blok = details.closest('.service-content');
        const kolom = blok && blok.parentElement;
        if (!chip || !inhoud || !blok || !kolom) return;
        let animatie = null;

        function zetVast() {
            if (blok.dataset.vast) return;
            const k = kolom.getBoundingClientRect();
            const b = blok.getBoundingClientRect();
            const boven = b.top - k.top - parseFloat(getComputedStyle(kolom).paddingTop);
            blok.dataset.vast = '1';
            kolom.style.setProperty('min-height', k.height + 'px', 'important');
            kolom.style.setProperty('height', 'auto', 'important');
            blok.style.setProperty('align-self', 'flex-start', 'important');
            blok.style.setProperty('margin-top', boven + 'px', 'important');
        }

        function maakLos() {
            delete blok.dataset.vast;
            ['min-height', 'height'].forEach(e => kolom.style.removeProperty(e));
            ['align-self', 'margin-top'].forEach(e => blok.style.removeProperty(e));
        }

        function speel(van, naar, klaar) {
            if (animatie) animatie.cancel();
            if (stil.matches || !inhoud.animate) { klaar && klaar(); return; }
            animatie = inhoud.animate(
                [{ height: van + 'px', opacity: van ? 1 : 0 }, { height: naar + 'px', opacity: naar ? 1 : 0 }],
                { duration: 400, easing: 'cubic-bezier(0.2, 0.8, 0.25, 1)' }
            );
            animatie.onfinish = () => { animatie = null; klaar && klaar(); };
        }

        chip.addEventListener('click', e => {
            e.preventDefault();
            // dicht: begin bij 0 (een gesloten <details> meldt soms toch een hoogte)
            const huidig = details.open ? inhoud.getBoundingClientRect().height : 0;
            if (!details.open || details.classList.contains('is-sluiten')) {
                // openen (ook als hij net aan het dichtklappen was)
                zetVast();
                details.classList.remove('is-sluiten');
                details.open = true;
                speel(huidig, inhoud.scrollHeight);
            } else {
                // dichtklappen: eerst animeren, dan pas sluiten en losmaken
                details.classList.add('is-sluiten');
                speel(huidig, 0, () => {
                    details.open = false;
                    details.classList.remove('is-sluiten');
                    maakLos();
                });
            }
        });
    });
})();

// ============================================================
// Carrousels swipen met de vinger (touchscreens)
// Het beeld volgt de vinger; loslaten na een korte veeg schuift naar
// het vorige/volgende item via de bestaande pijlknoppen. Aan het begin
// en eind geeft de carrousel wat weerstand. Verticaal scrollen blijft werken.
// ============================================================
(function () {
    // uitloop na loslaten: snel weg, zacht tot stilstand (geen trage start)
    const UITLOOP = 'cubic-bezier(0.22, 0.61, 0.36, 1)';

    function maakSwipebaar(vlak, track, vorige, volgende) {
        if (!vlak || !track || !vorige || !volgende) return;
        vlak.style.touchAction = 'pan-y';

        let startX = 0, startY = 0, dx = 0, basis = 0;
        let richting = null;      // null = nog onbekend, 'x' = swipen, 'y' = scrollen
        let opgeslagen = null;    // transform van voor het slepen
        let punten = [];          // laatste vingerposities voor de veegsnelheid
        let frame = 0, volgendeX = null;

        function teken() {
            frame = 0;
            if (volgendeX !== null) track.style.transform = `translate3d(${volgendeX}px, 0, 0)`;
        }

        vlak.addEventListener('touchstart', e => {
            if (e.touches.length !== 1) { richting = 'y'; return; }
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
            dx = 0;
            richting = null;
            opgeslagen = null;
            punten = [{ x: startX, t: e.timeStamp }];
        }, { passive: true });

        vlak.addEventListener('touchmove', e => {
            if (richting === 'y' || e.touches.length !== 1) return;
            const x = e.touches[0].clientX - startX;
            const y = e.touches[0].clientY - startY;
            if (richting === null) {
                if (Math.abs(x) < 8 && Math.abs(y) < 8) return;
                richting = Math.abs(x) > Math.abs(y) ? 'x' : 'y';
                if (richting === 'y') return;
                // een lopende animatie stoppen op de plek waar hij nu is
                basis = new DOMMatrixReadOnly(getComputedStyle(track).transform).m41;
                opgeslagen = { transform: track.style.transform };
                track.style.transition = 'none';
                track.style.willChange = 'transform';
                startX += x; // vanaf hier volgen, zonder sprong
            }
            dx = e.touches[0].clientX - startX;
            punten.push({ x: e.touches[0].clientX, t: e.timeStamp });
            if (punten.length > 5) punten.shift();
            // weerstand als er geen vorig/volgend item is
            const rand = (dx > 0 && vorige.disabled) || (dx < 0 && volgende.disabled);
            volgendeX = basis + (rand ? dx * 0.3 : dx);
            if (!frame) frame = requestAnimationFrame(teken);
        }, { passive: true });

        function einde() {
            if (richting !== 'x' || !opgeslagen) { richting = null; return; }
            richting = null;
            if (frame) { cancelAnimationFrame(frame); frame = 0; teken(); }
            volgendeX = null;

            // snelheid van de laatste beweging (px per ms)
            const a = punten[0], b = punten[punten.length - 1];
            const snelheid = b && a && b.t > a.t ? (b.x - a.x) / (b.t - a.t) : 0;
            const drempel = Math.min(60, vlak.clientWidth * 0.15);
            let knop = null;
            if (dx < -drempel || snelheid < -0.3) knop = volgende;
            else if (dx > drempel || snelheid > 0.3) knop = vorige;
            // niet doorschuiven als de vinger de andere kant op ging
            if (knop === volgende && dx > 0) knop = null;
            if (knop === vorige && dx < 0) knop = null;

            const m41 = () => new DOMMatrixReadOnly(getComputedStyle(track).transform).m41;
            const huidig = m41();
            if (knop && !knop.disabled) {
                knop.click(); // zet de nieuwe eindpositie (% of vw)
            } else {
                track.style.transform = opgeslagen.transform;
            }
            const eindTransform = track.style.transform;
            // eindpositie in px meten, dan vanaf de vingerpositie daarheen animeren
            track.style.transition = 'none';
            const doel = m41();
            track.style.transform = `translate3d(${huidig}px, 0, 0)`;
            void track.offsetWidth;
            // duur hangt af van de resterende afstand en de veegsnelheid
            const v = Math.max(Math.abs(snelheid), 0.8);
            const duur = Math.round(Math.min(550, Math.max(250, Math.abs(doel - huidig) / v * 1.6)));
            track.style.transition = `transform ${duur}ms ${UITLOOP}`;
            track.style.transform = eindTransform;
            setTimeout(() => { track.style.willChange = ''; }, duur + 50);
            opgeslagen = null;
        }
        vlak.addEventListener('touchend', einde);
        vlak.addEventListener('touchcancel', einde);
    }

    const project = document.querySelector('.projecten-carousel');
    if (project) {
        maakSwipebaar(
            project.querySelector('.carousel-container'),
            project.querySelector('.carousel-track'),
            project.querySelector('.carousel-btn.prev'),
            project.querySelector('.carousel-btn.next')
        );
    }

    document.querySelectorAll('.photo-carousel').forEach(carrousel => {
        const root = carrousel.closest('.photo-services, .photo-service-section') || carrousel;
        maakSwipebaar(
            carrousel,
            carrousel.querySelector('.photo-carousel-track'),
            root.querySelector('.photo-carousel-btn.prev'),
            root.querySelector('.photo-carousel-btn.next')
        );
    });
})();

// ============================================================
// Terug van cookies of privacy: op dezelfde plek verder
// - Bij een klik op zo'n link bewaren we de scrollpositie. In de footer
//   meten we vanaf de onderkant, zodat het blijft kloppen als de pagina
//   erboven nog aan het laden is.
// - Het kruisje op die pagina's zet 'dbl-terug'; dan herstellen we de plek.
// ============================================================
(function () {
    const PLEK = 'dbl-plek';
    const TERUG = 'dbl-terug';
    const pagina = location.pathname.replace(/index\.html$/, '');
    const hoogte = () => document.documentElement.scrollHeight;

    document.querySelectorAll('a[href="cookies.html"], a[href="privacy.html"]').forEach(link => {
        link.addEventListener('click', () => {
            const plek = { pagina, y: window.scrollY };
            if (link.closest('.footer')) plek.vanOnder = hoogte() - window.scrollY;
            try { sessionStorage.setItem(PLEK, JSON.stringify(plek)); } catch (e) {}
        });
    });

    const terugNaarPlek = () => {
        let plek = null;
        try {
            if (sessionStorage.getItem(TERUG)) plek = JSON.parse(sessionStorage.getItem(PLEK));
            sessionStorage.removeItem(TERUG);
        } catch (e) {}
        if (!plek || plek.pagina !== pagina) return;

        const herstel = () => window.scrollTo({
            top: plek.vanOnder ? hoogte() - plek.vanOnder : plek.y,
            behavior: 'instant'
        });
        herstel();

        // Verspringt de pagina nog door het laden, dan de plek vasthouden,
        // tot de bezoeker zelf iets doet (of 1 seconde na het laden).
        const volger = new ResizeObserver(herstel);
        volger.observe(document.body);
        const stop = () => volger.disconnect();
        ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(soort =>
            window.addEventListener(soort, stop, { once: true, passive: true }));
        const straksStoppen = () => setTimeout(stop, 1000);
        if (document.readyState === 'complete') straksStoppen();
        else window.addEventListener('load', straksStoppen, { once: true });
    };

    // Meteen, zodat je de bovenkant van de pagina niet eerst ziet; en ook als
    // de browser de homepage uit zijn geheugen terughaalt.
    terugNaarPlek();
    window.addEventListener('pageshow', e => { if (e.persisted) terugNaarPlek(); });
})();
