/* ========================================
   PORTFOLIO WEBSITE - JAVASCRIPT
   Professional Frontend Developer Portfolio
   ======================================== */

// ========================================
// 1. DOM ELEMENTS
// ========================================

const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const themeToggle = document.getElementById('themeToggle');
const contactForm = document.getElementById('contactForm');
const backToTop = document.getElementById('backToTop');
const htmlElement = document.documentElement;

// ========================================
// 2. THEME MANAGEMENT
// ========================================

/**
 * Initialize theme on page load
 * Checks localStorage for saved preference, falls back to system preference
 */
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDarkMode = savedTheme ? savedTheme === 'dark' : prefersDark;
    
    if (isDarkMode) {
        enableDarkMode();
    } else {
        enableLightMode();
    }
}

/**
 * Enable dark mode
 */
function enableDarkMode() {
    document.body.classList.add('dark-mode');
    themeToggle.textContent = '☀️';
    localStorage.setItem('theme', 'dark');
    updateThemeColor('#1a1a1a');
}

/**
 * Enable light mode
 */
function enableLightMode() {
    document.body.classList.remove('dark-mode');
    themeToggle.textContent = '🌙';
    localStorage.setItem('theme', 'light');
    updateThemeColor('#ffffff');
}

/**
 * Update meta theme-color tag
 */
function updateThemeColor(color) {
    let themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (!themeColorMeta) {
        themeColorMeta = document.createElement('meta');
        themeColorMeta.name = 'theme-color';
        document.head.appendChild(themeColorMeta);
    }
    themeColorMeta.content = color;
}

/**
 * Toggle theme
 */
function toggleTheme() {
    const isDark = document.body.classList.contains('dark-mode');
    if (isDark) {
        enableLightMode();
    } else {
        enableDarkMode();
    }
}

// ========================================
// 3. NAVBAR & MENU MANAGEMENT
// ========================================

/**
 * Toggle hamburger menu
 */
function toggleHamburgerMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
}

/**
 * Close hamburger menu
 */
function closeHamburgerMenu() {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}

/**
 * Update navbar appearance on scroll
 */
function handleNavbarScroll() {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

/**
 * Update active nav link based on scroll position
 */
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionBottom = sectionTop + section.offsetHeight;
        const scrollPosition = window.scrollY;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            navLinks.forEach(link => {
                link.classList.remove('active');
            });
            
            const activeLink = document.querySelector(`a[href="#${section.id}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });
}

/**
 * Smooth scroll to section
 */
function smoothScrollToSection(e) {
    e.preventDefault();
    
    const targetId = e.currentTarget.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);
    
    if (targetSection) {
        closeHamburgerMenu();
        const targetPosition = targetSection.offsetTop - 70;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// ========================================
// 4. SCROLL ANIMATIONS
// ========================================

/**
 * Intersection Observer for scroll animations
 * Triggers animations when elements come into view
 */
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-aos-delay') || '0';
                entry.target.style.animationDelay = `${delay}ms`;
                entry.target.style.opacity = '1';
            }
        });
    }, observerOptions);
    
    const elementsToAnimate = document.querySelectorAll('[data-aos]');
    elementsToAnimate.forEach(element => {
        observer.observe(element);
    });
}

/**
 * Animate skill progress bars on scroll
 */
function animateSkillBars() {
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target.querySelector('.skill-progress');
                if (progressBar && !progressBar.classList.contains('animated')) {
                    progressBar.classList.add('animated');
                    observer.unobserve(entry.target);
                }
            }
        });
    }, observerOptions);
    
    const skillCards = document.querySelectorAll('.skill-card');
    skillCards.forEach(card => {
        observer.observe(card);
    });
}

// ========================================
// 5. BACK TO TOP BUTTON
// ========================================

/**
 * Toggle visibility of back-to-top button
 */
function handleBackToTopVisibility() {
    if (window.scrollY > 300) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
}

/**
 * Scroll to top smoothly
 */
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ========================================
// 6. CONTACT FORM
// ========================================

/**
 * Handle contact form submission
 */
function handleContactFormSubmit(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
    };
    
    // Validate form data
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    // Validate email
    if (!isValidEmail(formData.email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // Show success message
    showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
    
    // Reset form
    contactForm.reset();
    
    // In a real application, you would send this data to a server
    console.log('Form submitted:', formData);
}

/**
 * Validate email address
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Show notification message
 */
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 16px 24px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 9999;
        animation: slideIn 0.3s ease-in-out;
        font-weight: 500;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ========================================
// 7. PROJECT LINKS
// ========================================

/**
 * Add event listeners to project links
 */
function initializeProjectLinks() {
    const projectLinks = document.querySelectorAll('.project-link');
    
    projectLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const isDisabled = this.getAttribute('data-disabled') === 'true';
            if (isDisabled || this.href === '#') {
                e.preventDefault();
                showNotification('This is a demo. Replace with your actual project links.', 'info');
            }
        });
    });
}

// ========================================
// 8. KEYBOARD NAVIGATION
// ========================================

/**
 * Handle keyboard navigation
 */
function handleKeyboardNavigation(e) {
    // Close menu on Escape key
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        closeHamburgerMenu();
    }
}

// ========================================
// 9. PARALLAX EFFECT (Optional)
// ========================================

/**
 * Add subtle parallax effect to hero section
 */
function handleParallaxEffect() {
    const heroImage = document.querySelector('.hero-image');
    if (!heroImage) return;
    
    const scrollPosition = window.scrollY;
    const parallaxOffset = scrollPosition * 0.5;
    
    heroImage.style.transform = `translateY(${parallaxOffset}px)`;
}

// ========================================
// 10. ACCESSIBILITY ENHANCEMENTS
// ========================================

/**
 * Enhance keyboard accessibility
 */
function initializeAccessibility() {
    // Focus visible styling for keyboard navigation
    document.addEventListener('keydown', function() {
        document.body.classList.add('keyboard-nav');
    });
    
    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-nav');
    });
}

/**
 * Update ARIA labels and attributes
 */
function updateAriaLabels() {
    // Update hamburger menu aria-expanded
    hamburger.addEventListener('click', function() {
        const isExpanded = this.getAttribute('aria-expanded') === 'true';
        this.setAttribute('aria-expanded', !isExpanded);
    });
}

// ========================================
// 11. PERFORMANCE OPTIMIZATION
// ========================================

/**
 * Debounce function for scroll events
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Throttle function for frequent events
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => (inThrottle = false), limit);
        }
    };
}

// ========================================
// 12. EVENT LISTENERS
// ========================================

/**
 * Initialize all event listeners
 */
function initializeEventListeners() {
    // Theme toggle
    themeToggle.addEventListener('click', toggleTheme);
    
    // Hamburger menu
    hamburger.addEventListener('click', toggleHamburgerMenu);
    
    // Navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', smoothScrollToSection);
    });
    
    // Scroll events (with throttle/debounce)
    window.addEventListener('scroll', throttle(() => {
        handleNavbarScroll();
        updateActiveNavLink();
        handleBackToTopVisibility();
        handleParallaxEffect();
    }, 10));
    
    // Back to top button
    backToTop.addEventListener('click', scrollToTop);
    
    // Contact form
    contactForm.addEventListener('submit', handleContactFormSubmit);
    
    // Keyboard navigation
    document.addEventListener('keydown', handleKeyboardNavigation);
    
    // Resize events
    window.addEventListener('resize', debounce(() => {
        if (window.innerWidth >= 768) {
            closeHamburgerMenu();
        }
    }, 250));
}

// ========================================
// 13. INITIALIZATION
// ========================================

/**
 * Add CSS animations and keyframes dynamically
 */
function addDynamicStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
        
        .keyboard-nav *:focus {
            outline: 2px solid var(--primary-color);
            outline-offset: 2px;
        }
    `;
    document.head.appendChild(style);
}

/**
 * Main initialization function
 */
function init() {
    console.log('Initializing Portfolio Website...');
    
    // Add dynamic styles
    addDynamicStyles();
    
    // Initialize theme
    initializeTheme();
    
    // Initialize animations
    initializeScrollAnimations();
    animateSkillBars();
    
    // Initialize interactions
    initializeEventListeners();
    initializeProjectLinks();
    updateAriaLabels();
    initializeAccessibility();
    
    // Initial updates
    handleNavbarScroll();
    updateActiveNavLink();
    handleBackToTopVisibility();
    
    console.log('Portfolio Website initialized successfully!');
}

// Run initialization when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ========================================
// 14. SERVICE WORKER (Optional - PWA)
// ========================================

/**
 * Register Service Worker for offline support
 */
function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js').catch(error => {
            console.log('Service Worker registration failed:', error);
        });
    }
}

// Uncomment to enable service worker
// registerServiceWorker();

// ========================================
// 15. UTILITY FUNCTIONS
// ========================================

/**
 * Copy text to clipboard
 */
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification('Copied to clipboard!', 'success');
    }).catch(err => {
        console.error('Failed to copy:', err);
        showNotification('Failed to copy', 'error');
    });
}

/**
 * Get viewport dimensions
 */
function getViewportDimensions() {
    return {
        width: Math.max(document.documentElement.clientWidth, window.innerWidth || 0),
        height: Math.max(document.documentElement.clientHeight, window.innerHeight || 0)
    };
}

/**
 * Check if element is in viewport
 */
function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

/**
 * Animate counter numbers
 */
function animateCounter(element, target, duration = 1000) {
    let current = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

/**
 * Generate random color
 */
function getRandomColor() {
    const colors = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// ========================================
// 16. DEBUGGING & LOGGING
// ========================================

/**
 * Enable debug mode for development
 */
const DEBUG = false;

function log(message, data = null) {
    if (DEBUG) {
        console.log(`[Portfolio] ${message}`, data || '');
    }
}

// Export functions for external use (if needed)
window.portfolio = {
    toggleTheme,
    enableDarkMode,
    enableLightMode,
    scrollToTop,
    copyToClipboard,
    animateCounter,
    getRandomColor,
    isElementInViewport
};
