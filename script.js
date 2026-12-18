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

// Mobile navigation toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navToggleIcon = document.querySelector('.nav-toggle-icon');

navToggle.addEventListener('click', () => {
    const isActive = navMenu.classList.toggle('nav-menu--active');
    navToggle.classList.toggle('nav-toggle--active');

    // Toggle icon between menu and close with fade effect
    if (isActive) {
        // Fade out menu icon
        navToggleIcon.style.opacity = '0';
        setTimeout(() => {
            navToggleIcon.src = 'images/icons/close-mobile.svg';
            navToggleIcon.style.opacity = '1';
        }, 150);
    } else {
        // Fade out close icon
        navToggleIcon.style.opacity = '0';
        setTimeout(() => {
            navToggleIcon.src = 'images/icons/menu-mobile.svg';
            navToggleIcon.style.opacity = '1';
        }, 150);
    }
});

// Close menu when clicking on navigation links
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('nav-menu--active');
        navToggle.classList.remove('nav-toggle--active');

        // Animate back to menu icon
        navToggleIcon.style.opacity = '0';
        setTimeout(() => {
            navToggleIcon.src = 'images/icons/menu-mobile.svg';
            navToggleIcon.style.opacity = '1';
        }, 150);
    });
});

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
const projectPaginationNumbers = document.querySelectorAll('.projecten-carousel .page-number');
const projectProgressFill = document.querySelector('.projecten-carousel .progress-fill');
const projectCarouselTrack = document.querySelector('.projecten-carousel .carousel-track');
let currentProjectSlide = 0;
const totalProjectSlides = 6;
let totalCyclesCompleted = 0; // Track how many times we've cycled through all slides
let projectAutoProgressInterval;
let projectProgressInterval;
let projectCurrentProgress = 0;
const projectProgressDuration = 15000; // 15 seconds per slide
const projectProgressStep = 100 / (projectProgressDuration / 50); // Update every 50ms

function startProjectAutoProgress() {
    // Reset progress
    projectCurrentProgress = 0;
    if (projectProgressFill) {
        projectProgressFill.style.width = '0%';
    }

    // Clear any existing intervals
    clearInterval(projectAutoProgressInterval);
    clearInterval(projectProgressInterval);

    // Start progress bar animation
    projectProgressInterval = setInterval(() => {
        projectCurrentProgress += projectProgressStep;
        if (projectCurrentProgress >= 100) {
            projectCurrentProgress = 100;
            if (projectProgressFill) {
                projectProgressFill.style.width = '100%';
            }

            // Move to next slide
            setTimeout(() => {
                const wasLastSlide = currentProjectSlide === totalProjectSlides - 1;
                currentProjectSlide++;
                if (currentProjectSlide >= totalProjectSlides) {
                    currentProjectSlide = 0;
                }

                if (wasLastSlide) {
                    // Special animation for last to first transition - show both projects
                    projectCarouselTrack.style.transition = 'none';
                    projectCarouselTrack.style.transform = `translateX(${totalProjectSlides * 100}%)`;

                    setTimeout(() => {
                        projectCarouselTrack.style.transition = 'transform 0.6s ease';
                        projectCarouselTrack.style.transform = `translateX(-${currentProjectSlide * 100}%)`;
                    }, 50);
                } else {
                    // Normal transition
                    projectCarouselTrack.style.transition = 'transform 0.6s ease';
                    projectCarouselTrack.style.transform = `translateX(-${currentProjectSlide * 100}%)`;
                }

                updateProjectCarousel(); // Update numbering and UI
                startProjectAutoProgress(); // Restart progress for next slide
            }, 200);
        } else {
            if (projectProgressFill) {
                projectProgressFill.style.width = `${projectCurrentProgress}%`;
            }
        }
    }, 50);
}

function resetProjectAutoProgress() {
    clearInterval(projectAutoProgressInterval);
    clearInterval(projectProgressInterval);
    startProjectAutoProgress();
}

projectCarouselBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        if (btn.classList.contains('next')) {
            currentProjectSlide++;
            if (currentProjectSlide >= totalProjectSlides) {
                currentProjectSlide = 0;
            }
        } else {
            // Previous button logic
            currentProjectSlide--;
            if (currentProjectSlide < 0) {
                currentProjectSlide = totalProjectSlides - 1;
            }
        }

        updateProjectCarousel();
        resetProjectAutoProgress(); // Restart auto progress after user interaction
    });
});

function updateProjectCarousel() {
    // Update active slide
    const projectSlides = document.querySelectorAll('.projecten-carousel .project-slide');
    projectSlides.forEach((slide, index) => {
        slide.classList.toggle('active', index === currentProjectSlide);
    });

    // Update slide position with ease
    projectCarouselTrack.style.transition = 'transform 0.6s ease';
    projectCarouselTrack.style.transform = `translateX(-${currentProjectSlide * 100}%)`;

    // Update progress bar
    const progressPercentage = ((currentProjectSlide + 1) / totalProjectSlides) * 100;
    projectProgressFill.style.width = `${progressPercentage}%`;

    // Update pagination numbers to cycle between 1-6
    const projectPageNumbers = document.querySelectorAll('.projecten-carousel .page-number');
    projectPageNumbers[0].textContent = currentProjectSlide + 1; // Current slide (1-6)
    projectPageNumbers[2].textContent = totalProjectSlides; // Always show 6 as max

    // Update current page indicator
    projectPageNumbers.forEach(num => num.classList.remove('current'));
    projectPageNumbers[1].classList.add('current');

    // Show/hide previous button based on current slide
    const prevBtn = document.querySelector('.projecten-carousel .carousel-btn.prev');
    if (currentProjectSlide === 0) {
        prevBtn.classList.add('hidden');
    } else {
        prevBtn.classList.remove('hidden');
    }
}

// Photo Services Carousel functionality (video service section)
const photoServicesBtns = document.querySelectorAll('.photo-services .photo-carousel-btn');
const photoServicesPaginationNumbers = document.querySelectorAll('.photo-services .photo-page-number');
const photoServicesProgressFill = document.querySelector('.photo-services .photo-progress-fill');
const photoServicesCarouselTrack = document.querySelector('.photo-services .photo-carousel-track');
let currentPhotoServicesSlide = 0;
const totalPhotoServicesSlides = 6;
let photoServicesAutoProgressInterval;
let photoServicesProgressInterval;
let photoServicesCurrentProgress = 0;
const photoServicesProgressDuration = 15000; // 15 seconds per slide
const photoServicesProgressStep = 100 / (photoServicesProgressDuration / 50); // Update every 50ms

function startPhotoServicesAutoProgress() {
    // Reset progress
    photoServicesCurrentProgress = 0;
    photoServicesProgressFill.style.width = '0%';

    // Clear any existing intervals
    clearInterval(photoServicesAutoProgressInterval);
    clearInterval(photoServicesProgressInterval);

    // Start progress bar animation
    photoServicesProgressInterval = setInterval(() => {
        photoServicesCurrentProgress += photoServicesProgressStep;
        if (photoServicesCurrentProgress >= 100) {
            photoServicesCurrentProgress = 100;
            photoServicesProgressFill.style.width = '100%';

            // Move to next slide
            setTimeout(() => {
                currentPhotoServicesSlide++;
                if (currentPhotoServicesSlide >= totalPhotoServicesSlides) currentPhotoServicesSlide = 0;
                updatePhotoServicesCarousel();
                startPhotoServicesAutoProgress(); // Restart progress for next slide
            }, 200);
        } else {
            photoServicesProgressFill.style.width = `${photoServicesCurrentProgress}%`;
        }
    }, 50);
}

function resetPhotoServicesAutoProgress() {
    clearInterval(photoServicesAutoProgressInterval);
    clearInterval(photoServicesProgressInterval);
    startPhotoServicesAutoProgress();
}

function updatePhotoServicesCarousel() {
    // Update active slide
    const photoServicesSlides = document.querySelectorAll('.photo-services .photo-carousel-slide');
    photoServicesSlides.forEach((slide, index) => {
        slide.classList.toggle('active', index === currentPhotoServicesSlide);
    });

    // Update slide position with ease - use 100vw for mobile
    const isMobile = window.innerWidth <= 414;
    const slideWidth = isMobile ? 100 : 50;
    photoServicesCarouselTrack.style.transition = 'transform 0.6s ease';
    photoServicesCarouselTrack.style.transform = `translateX(-${currentPhotoServicesSlide * slideWidth}vw)`;

    // Update progress bar
    const progressPercentage = ((currentPhotoServicesSlide + 1) / totalPhotoServicesSlides) * 100;
    photoServicesProgressFill.style.width = `${progressPercentage}%`;

    // Update pagination numbers
    photoServicesPaginationNumbers[0].textContent = currentPhotoServicesSlide + 1;
    photoServicesPaginationNumbers[2].textContent = totalPhotoServicesSlides;

    // Update current page indicator
    photoServicesPaginationNumbers.forEach(num => num.classList.remove('current'));
    photoServicesPaginationNumbers[1].classList.add('current');
}

photoServicesBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        if (btn.classList.contains('next')) {
            currentPhotoServicesSlide++;
        } else {
            currentPhotoServicesSlide--;
        }

        // Wrap around
        if (currentPhotoServicesSlide < 0) currentPhotoServicesSlide = totalPhotoServicesSlides - 1;
        if (currentPhotoServicesSlide >= totalPhotoServicesSlides) currentPhotoServicesSlide = 0;

        updatePhotoServicesCarousel();
        resetPhotoServicesAutoProgress(); // Restart auto progress after user interaction
    });
});

// Photo Column Carousel functionality (photo-service-section)
const photoColumnBtns = document.querySelectorAll('.photo-column .photo-carousel-btn');
const photoColumnPaginationNumbers = document.querySelectorAll('.photo-column .photo-page-number');
const photoColumnProgressFill = document.querySelector('.photo-column .photo-progress-fill');
const photoColumnCarouselTrack = document.querySelector('.photo-column .photo-carousel-track');
let currentPhotoColumnSlide = 0;
const totalPhotoColumnSlides = 6;
let photoColumnAutoProgressInterval;
let photoColumnProgressInterval;
let photoColumnCurrentProgress = 0;
const photoColumnProgressDuration = 5000; // 5 seconds per slide
const photoColumnProgressStep = 100 / (photoColumnProgressDuration / 50); // Update every 50ms

function startPhotoColumnAutoProgress() {
    // Reset progress
    photoColumnCurrentProgress = 0;
    photoColumnProgressFill.style.width = '0%';

    // Clear any existing intervals
    clearInterval(photoColumnAutoProgressInterval);
    clearInterval(photoColumnProgressInterval);

    // Start progress bar animation
    photoColumnProgressInterval = setInterval(() => {
        photoColumnCurrentProgress += photoColumnProgressStep;
        if (photoColumnCurrentProgress >= 100) {
            photoColumnCurrentProgress = 100;
            photoColumnProgressFill.style.width = '100%';

            // Move to next slide
            setTimeout(() => {
                currentPhotoColumnSlide++;
                if (currentPhotoColumnSlide >= totalPhotoColumnSlides) currentPhotoColumnSlide = 0;
                updatePhotoColumnCarousel();
                startPhotoColumnAutoProgress(); // Restart progress for next slide
            }, 200);
        } else {
            photoColumnProgressFill.style.width = `${photoColumnCurrentProgress}%`;
        }
    }, 50);
}

function resetPhotoColumnAutoProgress() {
    clearInterval(photoColumnAutoProgressInterval);
    clearInterval(photoColumnProgressInterval);
    startPhotoColumnAutoProgress();
}

function updatePhotoColumnCarousel() {
    // Update active slide
    const photoColumnSlides = document.querySelectorAll('.photo-column .photo-carousel-slide');
    photoColumnSlides.forEach((slide, index) => {
        slide.classList.toggle('active', index === currentPhotoColumnSlide);
    });

    // Update slide position with ease
    photoColumnCarouselTrack.style.transition = 'transform 0.6s ease';
    photoColumnCarouselTrack.style.transform = `translateX(-${currentPhotoColumnSlide * 50}vw)`;

    // Update progress bar
    const progressPercentage = ((currentPhotoColumnSlide + 1) / totalPhotoColumnSlides) * 100;
    photoColumnProgressFill.style.width = `${progressPercentage}%`;

    // Update pagination numbers
    photoColumnPaginationNumbers[0].textContent = currentPhotoColumnSlide + 1;
    photoColumnPaginationNumbers[2].textContent = totalPhotoColumnSlides;

    // Update current page indicator
    photoColumnPaginationNumbers.forEach(num => num.classList.remove('current'));
    photoColumnPaginationNumbers[1].classList.add('current');
}

photoColumnBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        if (btn.classList.contains('next')) {
            currentPhotoColumnSlide++;
        } else {
            currentPhotoColumnSlide--;
        }

        // Wrap around
        if (currentPhotoColumnSlide < 0) currentPhotoColumnSlide = totalPhotoColumnSlides - 1;
        if (currentPhotoColumnSlide >= totalPhotoColumnSlides) currentPhotoColumnSlide = 0;

        updatePhotoColumnCarousel();
        resetPhotoColumnAutoProgress(); // Restart auto progress after user interaction
    });
});

// Photo Service Section Carousel functionality
const photoServiceSectionBtns = document.querySelectorAll('.photo-service-section .photo-carousel-btn');
const photoServiceSectionPaginationNumbers = document.querySelectorAll('.photo-service-section .photo-page-number');
const photoServiceSectionProgressFill = document.querySelector('.photo-service-section .photo-progress-fill');
const photoServiceSectionCarouselTrack = document.querySelector('.photo-service-section .photo-carousel-track');
let currentPhotoServiceSectionSlide = 0;
const totalPhotoServiceSectionSlides = 6;
let photoServiceSectionAutoProgressInterval;
let photoServiceSectionProgressInterval;
let photoServiceSectionCurrentProgress = 0;
const photoServiceSectionProgressDuration = 15000; // 15 seconds per slide
const photoServiceSectionProgressStep = 100 / (photoServiceSectionProgressDuration / 50); // Update every 50ms

function startPhotoServiceSectionAutoProgress() {
    // Reset progress
    photoServiceSectionCurrentProgress = 0;
    photoServiceSectionProgressFill.style.width = '0%';

    // Clear any existing intervals
    clearInterval(photoServiceSectionAutoProgressInterval);
    clearInterval(photoServiceSectionProgressInterval);

    // Start progress bar animation
    photoServiceSectionProgressInterval = setInterval(() => {
        photoServiceSectionCurrentProgress += photoServiceSectionProgressStep;
        if (photoServiceSectionCurrentProgress >= 100) {
            photoServiceSectionCurrentProgress = 100;
            photoServiceSectionProgressFill.style.width = '100%';

            // Move to next slide
            setTimeout(() => {
                currentPhotoServiceSectionSlide++;
                if (currentPhotoServiceSectionSlide >= totalPhotoServiceSectionSlides) currentPhotoServiceSectionSlide = 0;
                updatePhotoServiceSectionCarousel();
                startPhotoServiceSectionAutoProgress(); // Restart progress for next slide
            }, 200);
        } else {
            photoServiceSectionProgressFill.style.width = `${photoServiceSectionCurrentProgress}%`;
        }
    }, 50);
}

function resetPhotoServiceSectionAutoProgress() {
    clearInterval(photoServiceSectionAutoProgressInterval);
    clearInterval(photoServiceSectionProgressInterval);
    startPhotoServiceSectionAutoProgress();
}

function updatePhotoServiceSectionCarousel() {
    // Update active slide
    const photoServiceSectionSlides = document.querySelectorAll('.photo-service-section .photo-carousel-slide');
    photoServiceSectionSlides.forEach((slide, index) => {
        slide.classList.toggle('active', index === currentPhotoServiceSectionSlide);
    });

    // Update slide position with ease - use 100vw for mobile to show 1 slide at a time
    const isMobile = window.innerWidth <= 768;
    const slideWidth = isMobile ? 100 : 50;
    photoServiceSectionCarouselTrack.style.transition = 'transform 0.6s ease';
    photoServiceSectionCarouselTrack.style.transform = `translateX(-${currentPhotoServiceSectionSlide * slideWidth}vw)`;

    // Update progress bar
    const progressPercentage = ((currentPhotoServiceSectionSlide + 1) / totalPhotoServiceSectionSlides) * 100;
    photoServiceSectionProgressFill.style.width = `${progressPercentage}%`;

    // Update pagination numbers
    photoServiceSectionPaginationNumbers[0].textContent = currentPhotoServiceSectionSlide + 1;
    photoServiceSectionPaginationNumbers[2].textContent = totalPhotoServiceSectionSlides;

    // Update current page indicator
    photoServiceSectionPaginationNumbers.forEach(num => num.classList.remove('current'));
    photoServiceSectionPaginationNumbers[1].classList.add('current');
}

photoServiceSectionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        if (btn.classList.contains('next')) {
            currentPhotoServiceSectionSlide++;
        } else {
            currentPhotoServiceSectionSlide--;
        }

        // Wrap around
        if (currentPhotoServiceSectionSlide < 0) currentPhotoServiceSectionSlide = totalPhotoServiceSectionSlides - 1;
        if (currentPhotoServiceSectionSlide >= totalPhotoServiceSectionSlides) currentPhotoServiceSectionSlide = 0;

        updatePhotoServiceSectionCarousel();
        resetPhotoServiceSectionAutoProgress(); // Restart auto progress after user interaction
    });
});

// Initialize both carousels
startPhotoServicesAutoProgress();
startPhotoColumnAutoProgress();
startPhotoServiceSectionAutoProgress();

// Start auto progress on page load
startProjectAutoProgress();

// Swipe gesture functionality for mobile
let touchStartX = 0;
let touchEndX = 0;
let touchStartY = 0;
let touchEndY = 0;

// Function to handle swipe gestures
function handleSwipeGesture(carouselTrack, currentSlideVar, totalSlides, updateFunction, resetFunction) {
    const swipeThreshold = 50; // Minimum distance for swipe
    const verticalThreshold = 100; // Maximum vertical movement to prevent false swipes

    carouselTrack.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });

    carouselTrack.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        touchEndY = e.changedTouches[0].screenY;

        const deltaX = touchEndX - touchStartX;
        const deltaY = Math.abs(touchEndY - touchStartY);

        // Only trigger swipe if horizontal movement is significant and vertical movement is minimal
        if (Math.abs(deltaX) > swipeThreshold && deltaY < verticalThreshold) {
            if (deltaX > 0) {
                // Swipe right - previous slide
                currentSlideVar.value--;
                if (currentSlideVar.value < 0) {
                    currentSlideVar.value = totalSlides - 1;
                }
            } else {
                // Swipe left - next slide
                currentSlideVar.value++;
                if (currentSlideVar.value >= totalSlides) {
                    currentSlideVar.value = 0;
                }
            }

            updateFunction();
            resetFunction();
        }
    }, { passive: true });
}

// Add swipe gestures to Photo Services Carousel
const photoServicesSwipeData = { value: currentPhotoServicesSlide };
handleSwipeGesture(
    photoServicesCarouselTrack,
    photoServicesSwipeData,
    totalPhotoServicesSlides,
    () => {
        currentPhotoServicesSlide = photoServicesSwipeData.value;
        updatePhotoServicesCarousel();
    },
    resetPhotoServicesAutoProgress
);

// Add swipe gestures to Photo Service Section Carousel
const photoServiceSectionSwipeData = { value: currentPhotoServiceSectionSlide };
handleSwipeGesture(
    photoServiceSectionCarouselTrack,
    photoServiceSectionSwipeData,
    totalPhotoServiceSectionSlides,
    () => {
        currentPhotoServiceSectionSlide = photoServiceSectionSwipeData.value;
        updatePhotoServiceSectionCarousel();
    },
    resetPhotoServiceSectionAutoProgress
);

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
