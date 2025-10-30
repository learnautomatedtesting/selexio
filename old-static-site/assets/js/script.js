// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeCarousels();
    initializeModals();
    initializeCookieConsent();
    initializeMobileMenu();
    initializeForms();
});

// Initialize Swiper Carousels
function initializeCarousels() {
    // Specialization Cards Carousel
    const specializationSwiper = new Swiper('.specialization-swiper', {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        },
        breakpoints: {
            640: {
                slidesPerView: 2,
                spaceBetween: 20,
            },
            768: {
                slidesPerView: 3,
                spaceBetween: 30,
            },
            1024: {
                slidesPerView: 4,
                spaceBetween: 30,
            },
        },
    });

    // Testimonials Carousel
    const testimonialSwiper = new Swiper('.testimonial-swiper', {
        slidesPerView: 2,
        spaceBetween: 20,
        loop: true,
        autoplay: {
            delay: 2500,
            disableOnInteraction: false,
        },
        breakpoints: {
            640: {
                slidesPerView: 3,
                spaceBetween: 20,
            },
            768: {
                slidesPerView: 5,
                spaceBetween: 30,
            },
            1024: {
                slidesPerView: 7,
                spaceBetween: 30,
            },
        },
    });
}

// Initialize Modals
function initializeModals() {
    const jobAlertModal = document.getElementById('jobAlertModal');
    const openJobAlertBtn = document.getElementById('openJobAlert');
    const closeModalBtn = document.querySelector('.modal-close');
    const modalOverlay = document.querySelector('.modal-overlay');

    // Open modal
    if (openJobAlertBtn) {
        openJobAlertBtn.addEventListener('click', function() {
            jobAlertModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    // Close modal function
    function closeModal() {
        jobAlertModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Close modal on close button click
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }

    // Close modal on overlay click
    if (modalOverlay) {
        modalOverlay.addEventListener('click', closeModal);
    }

    // Close modal on ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && jobAlertModal.classList.contains('active')) {
            closeModal();
        }
    });
}

// Initialize Cookie Consent
function initializeCookieConsent() {
    const cookieConsent = document.getElementById('cookieConsent');
    const acceptBtn = document.getElementById('acceptCookies');
    const customizeBtn = document.getElementById('customizeCookies');
    const rejectBtn = document.getElementById('rejectCookies');

    // Check if user has already responded to cookie consent
    const cookieResponse = localStorage.getItem('cookieConsent');

    if (!cookieResponse) {
        // Show cookie consent after 1 second
        setTimeout(function() {
            cookieConsent.classList.add('active');
        }, 1000);
    }

    // Accept all cookies
    if (acceptBtn) {
        acceptBtn.addEventListener('click', function() {
            localStorage.setItem('cookieConsent', 'accepted');
            cookieConsent.classList.remove('active');
            console.log('Cookies accepted');
        });
    }

    // Customize cookies (simplified - just closes for now)
    if (customizeBtn) {
        customizeBtn.addEventListener('click', function() {
            localStorage.setItem('cookieConsent', 'customized');
            cookieConsent.classList.remove('active');
            console.log('Cookies customized');
        });
    }

    // Reject all cookies
    if (rejectBtn) {
        rejectBtn.addEventListener('click', function() {
            localStorage.setItem('cookieConsent', 'rejected');
            cookieConsent.classList.remove('active');
            console.log('Cookies rejected');
        });
    }
}

// Initialize Mobile Menu
function initializeMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navPrimary = document.querySelector('.nav-primary');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navPrimary.classList.toggle('active');

            // Toggle mobile menu styles
            if (navPrimary.classList.contains('active')) {
                navPrimary.style.display = 'block';
                navPrimary.style.position = 'absolute';
                navPrimary.style.top = '100%';
                navPrimary.style.left = '0';
                navPrimary.style.right = '0';
                navPrimary.style.background = 'white';
                navPrimary.style.padding = '1rem';
                navPrimary.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
            } else {
                navPrimary.style.display = '';
                navPrimary.style.position = '';
                navPrimary.style.top = '';
                navPrimary.style.left = '';
                navPrimary.style.right = '';
                navPrimary.style.background = '';
                navPrimary.style.padding = '';
                navPrimary.style.boxShadow = '';
            }
        });
    }
}

// Initialize Forms
function initializeForms() {
    // Job Alert Form
    const jobAlertForm = document.querySelector('.job-alert-form');

    if (jobAlertForm) {
        jobAlertForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                category: document.getElementById('category').value,
                province: document.getElementById('province').value,
                employment: document.querySelector('input[name="employment"]:checked').value
            };

            console.log('Job Alert Form Submitted:', formData);

            // Show success message (simplified)
            alert('Bedankt! Je jobalert is ingesteld.');

            // Close modal
            document.getElementById('jobAlertModal').classList.remove('active');
            document.body.style.overflow = '';

            // Reset form
            jobAlertForm.reset();
        });
    }

    // Search Bar Form
    const searchBar = document.querySelector('.search-bar');

    if (searchBar) {
        searchBar.addEventListener('submit', function(e) {
            e.preventDefault();
            const searchQuery = document.querySelector('.search-input').value;
            console.log('Search Query:', searchQuery);
            // In a real implementation, this would redirect to a search results page
            alert('Zoeken naar: ' + searchQuery);
        });
    }
}

// Smooth Scroll for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');

        // Don't prevent default for modal triggers or empty hashes
        if (href === '#' || this.id === 'openJobAlert') {
            return;
        }

        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Add active state to navigation on scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 2px 15px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// Favorites functionality
const favoritesBtn = document.querySelector('.btn-favorites');
if (favoritesBtn) {
    favoritesBtn.addEventListener('click', function() {
        this.classList.toggle('active');
        // In a real implementation, this would manage favorites
        console.log('Favorites toggled');
    });
}
