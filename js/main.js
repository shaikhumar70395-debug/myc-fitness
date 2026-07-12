// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Modern Scroll Reveal Animation using IntersectionObserver
const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        } else {
            entry.target.classList.add('active');
            // Stop observing once revealed so it doesn't animate out and in repeatedly
            observer.unobserve(entry.target);
        }
    });
}, revealOptions);

const reveals = document.querySelectorAll('.reveal');
reveals.forEach(reveal => {
    // Check if element is already in viewport on load
    if (reveal.getBoundingClientRect().top < window.innerHeight) {
        reveal.classList.add('active');
    } else {
        revealObserver.observe(reveal);
    }
});

// Mobile Menu Toggle
const mobileMenu = document.getElementById('mobile-menu');
const navMenu = document.getElementById('nav-menu');

if (mobileMenu) {
    mobileMenu.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        const icon = mobileMenu.querySelector('i');
        if (navMenu.classList.contains('open')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
}

// Close mobile menu when a link is clicked
const navLinks = document.querySelectorAll('.nav-links a, .nav-btn');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu.classList.contains('open')) {
            navMenu.classList.remove('open');
            const icon = mobileMenu.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
});

// Testimonials Carousel Navigation
const testiCarousel = document.querySelector('.testimonials-carousel');
const testiPrev = document.getElementById('testi-prev');
const testiNext = document.getElementById('testi-next');

if (testiCarousel && testiPrev && testiNext) {
    // Scroll distance based on screen width (roughly one card width)
    const scrollAmount = window.innerWidth * 0.85; 
    
    testiNext.addEventListener('click', () => {
        testiCarousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });
    
    testiPrev.addEventListener('click', () => {
        testiCarousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });
}