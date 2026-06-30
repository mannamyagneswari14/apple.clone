/* ==========================================================================
   Apple Clone Interactivity & Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initTVCarousel();
    initFooterAccordions();
    initScrollAnimations();
});

/**
 * Mobile Navigation Menu Toggle
 */
function initMobileMenu() {
    const menuToggle = document.getElementById('globalnav-menu-toggle');
    const navList = document.getElementById('globalnav-list');
    
    if (!menuToggle || !navList) return;

    menuToggle.addEventListener('click', () => {
        const isOpen = navList.classList.contains('menu-open');
        
        if (isOpen) {
            // Close menu
            navList.classList.remove('menu-open');
            menuToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        } else {
            // Open menu
            navList.classList.add('menu-open');
            menuToggle.setAttribute('aria-expanded', 'true');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        }
    });

    // Close menu when a link is clicked
    const navLinks = navList.querySelectorAll('.globalnav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navList.classList.remove('menu-open');
            menuToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });
}

/**
 * Apple TV+ Slider (Carousel)
 */
function initTVCarousel() {
    const track = document.getElementById('tv-slider-track');
    const slides = document.querySelectorAll('.tv-slide');
    const prevBtn = document.getElementById('slider-prev');
    const nextBtn = document.getElementById('slider-next');
    const dotsContainer = document.getElementById('tv-dots-container');
    const dots = document.querySelectorAll('.dot');
    
    if (!track || slides.length === 0) return;

    let currentIndex = 0;
    const totalSlides = slides.length;
    let autoSlideInterval;
    const slideDuration = 4500; // 4.5 seconds

    // Slide switching logic
    function updateSlider(index) {
        // Bounds checking
        if (index < 0) {
            currentIndex = totalSlides - 1;
        } else if (index >= totalSlides) {
            currentIndex = 0;
        } else {
            currentIndex = index;
        }

        // Apply slide animation shift
        track.style.transform = `translateX(-${currentIndex * (100 / totalSlides)}%)`;

        // Update active classes on slides
        slides.forEach((slide, idx) => {
            if (idx === currentIndex) {
                slide.classList.add('active');
            } else {
                slide.classList.remove('active');
            }
        });

        // Update dot indicators
        dots.forEach((dot, idx) => {
            if (idx === currentIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    // Next Slide helper
    function nextSlide() {
        updateSlider(currentIndex + 1);
    }

    // Previous Slide helper
    function prevSlide() {
        updateSlider(currentIndex - 1);
    }

    // Auto sliding controls
    function startAutoSlide() {
        stopAutoSlide();
        autoSlideInterval = setInterval(nextSlide, slideDuration);
    }

    function stopAutoSlide() {
        if (autoSlideInterval) {
            clearInterval(autoSlideInterval);
        }
    }

    // Setup event listeners
    nextBtn.addEventListener('click', () => {
        nextSlide();
        startAutoSlide(); // Reset timer on click
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
        startAutoSlide(); // Reset timer on click
    });

    // Dot indicators clicks
    dots.forEach((dot, idx) => {
        dot.addEventListener('click', () => {
            updateSlider(idx);
            startAutoSlide(); // Reset timer on click
        });
    });

    // Pause on mouse hover
    const sliderContainer = document.querySelector('.tv-slider-container');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', stopAutoSlide);
        sliderContainer.addEventListener('mouseleave', startAutoSlide);
    }

    // Initialize
    updateSlider(0);
    startAutoSlide();
}

/**
 * Mobile Footer Accordions
 */
function initFooterAccordions() {
    const titles = document.querySelectorAll('.directory-title');
    
    titles.forEach(title => {
        title.addEventListener('click', () => {
            // Only toggle on mobile views
            if (window.innerWidth <= 768) {
                const group = title.parentElement;
                const isCurrentlyActive = group.classList.contains('active');
                
                // Optional: Close other accordions in the same column
                const siblingGroups = group.parentElement.querySelectorAll('.directory-group');
                siblingGroups.forEach(sibling => {
                    sibling.classList.remove('active');
                });
                
                // Toggle active class
                if (!isCurrentlyActive) {
                    group.classList.add('active');
                }
            }
        });
    });

    // Reset inline styles if resizing back to desktop
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            const groups = document.querySelectorAll('.directory-group');
            groups.forEach(group => {
                group.classList.remove('active');
            });
        }
    });
}

/**
 * Scroll Reveal Animations (Intersection Observer)
 */
function initScrollAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in');
    
    // Check if IntersectionObserver is supported
    if ('IntersectionObserver' in window) {
        const observerOptions = {
            root: null, // Viewport
            threshold: 0.12, // Trigger when 12% of element is visible
            rootMargin: '0px 0px -50px 0px' // Offset trigger point slightly
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('appear');
                    observer.unobserve(entry.target); // Stop observing after animated
                }
            });
        }, observerOptions);

        fadeElements.forEach(el => {
            observer.observe(el);
        });
    } else {
        // Fallback: Make everything visible immediately if observer isn't supported
        fadeElements.forEach(el => {
            el.classList.add('appear');
        });
    }
}
