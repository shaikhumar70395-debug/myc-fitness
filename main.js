// Scroll Reveal Animation
const revealElements = () => {
    const reveals = document.querySelectorAll('.reveal');
    const windowHeight = window.innerHeight;
    
    reveals.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 50;
        
        // Add active class if in view, or if running in headless browser for screenshots
        if (navigator.webdriver || elementTop < windowHeight - elementVisible) {
            element.classList.add('active');
        }
    });
};

// Check immediately, on DOM load, and on window load
revealElements();
window.addEventListener('DOMContentLoaded', revealElements);
window.addEventListener('load', revealElements);
setTimeout(revealElements, 500); // Failsafe

// Scroll listener
window.addEventListener('scroll', revealElements);
