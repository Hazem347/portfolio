// ===================================
// MODERN PORTFOLIO - JAVASCRIPT
// =================================== 

// ===== DOM ELEMENTS =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

// ===== HAMBURGER MENU TOGGLE =====
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ===== NAVBAR ACTIVE LINK HIGHLIGHT =====
function updateActiveNav() {
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionBottom = sectionTop + section.offsetHeight;
        const scrollPosition = window.scrollY;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            navLinks.forEach(link => link.classList.remove('active'));
            const activeLink = document.querySelector(`nav a[href="#${section.id}"]`);
            if (activeLink) activeLink.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveNav);
document.addEventListener('DOMContentLoaded', updateActiveNav);

// ===== SMOOTH SCROLLING =====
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

// ===== TYPING ANIMATION =====
const typingElement = document.querySelector('.typing-text');
const typingTexts = [
    'Web Designer / Developer',
    'Creative Coder',
    'UI/UX Enthusiast',
    'Tech Innovator'
];
let currentTextIndex = 0;
let currentCharIndex = 0;
let isDeleting = false;

function typeAnimation() {
    const currentText = typingTexts[currentTextIndex];
    
    if (!isDeleting) {
        // Typing
        if (currentCharIndex < currentText.length) {
            typingElement.textContent += currentText.charAt(currentCharIndex);
            currentCharIndex++;
            setTimeout(typeAnimation, 100);
        } else {
            // Wait before deleting
            isDeleting = true;
            setTimeout(typeAnimation, 2000);
        }
    } else {
        // Deleting
        if (currentCharIndex > 0) {
            typingElement.textContent = currentText.substring(0, currentCharIndex - 1);
            currentCharIndex--;
            setTimeout(typeAnimation, 50);
        } else {
            // Move to next text
            isDeleting = false;
            currentTextIndex = (currentTextIndex + 1) % typingTexts.length;
            setTimeout(typeAnimation, 500);
        }
    }
}

// Start typing animation when page loads
if (typingElement) {
    typeAnimation();
}

// ===== SCROLL FADE ANIMATION =====
function handleScrollFade() {
    const elements = document.querySelectorAll('.skill-card, .language-card, .service-card, .project-card, .timeline-item');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;
        
        if (elementTop < window.innerHeight && elementBottom > 0) {
            element.classList.add('visible');
        }
    });
}

window.addEventListener('scroll', handleScrollFade);
window.addEventListener('load', handleScrollFade);

// ===== CONTACT FORM HANDLER =====
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // Validation
        if (!name || !email || !subject || !message) {
            showFormMessage('Please fill in all fields', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showFormMessage('Please enter a valid email address', 'error');
            return;
        }
        
        // Success message (simulate)
        showFormMessage('Message sent successfully! I\'ll get back to you soon.', 'success');
        
        // Reset form
        contactForm.reset();
        
        // Log data (in a real project, this would be sent to a server)
        console.log({
            name: name,
            email: email,
            subject: subject,
            message: message,
            timestamp: new Date().toISOString()
        });
        
        // Clear message after 5 seconds
        setTimeout(() => {
            formMessage.classList.remove('success');
        }, 5000);
    });
}

// Display form message
function showFormMessage(text, type) {
    formMessage.textContent = text;
    formMessage.className = `form-message ${type}`;
}

// ===== PROGRESS BAR ANIMATION =====
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill');
    const skillSection = document.getElementById('skills');
    
    if (!skillSection) return;
    
    const skillsSectionTop = skillSection.offsetTop;
    const skillsSectionBottom = skillsSectionTop + skillSection.offsetHeight;
    const scrollPosition = window.scrollY;
    
    if (scrollPosition >= skillsSectionTop - 300 && scrollPosition < skillsSectionBottom) {
        progressBars.forEach(bar => {
            const initialWidth = bar.style.width;
            bar.style.width = '0';
            setTimeout(() => {
                bar.style.width = initialWidth;
            }, 100);
        });
    }
}

// ===== INTERSECTION OBSERVER FOR BETTER PERFORMANCE =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe scroll fade elements
document.querySelectorAll('.skill-card, .language-card, .service-card, .project-card, .timeline-item').forEach(el => {
    observer.observe(el);
});

// ===== CURSOR EFFECT (Optional Enhancement) =====
// Uncomment to enable custom cursor effect
/*
document.addEventListener('mousemove', (e) => {
    const cursor = document.querySelector('.cursor');
    if (!cursor) return;
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});
*/

// ===== UTILITY FUNCTIONS =====

// Smooth scroll to top
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Add scroll to top button
window.addEventListener('scroll', () => {
    // You can add logic here for showing a "scroll to top" button
});

// ===== PERFORMANCE OPTIMIZATION =====
// Debounce function for scroll and resize events
function debounce(func, delay) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), delay);
    };
}

// Throttle function for frequent events
function throttle(func, limit) {
    let lastFunc;
    let lastRan;
    return function(...args) {
        if (!lastRan) {
            func.apply(this, args);
            lastRan = Date.now();
        } else {
            clearTimeout(lastFunc);
            lastFunc = setTimeout(() => {
                if ((Date.now() - lastRan) >= limit) {
                    func.apply(this, args);
                    lastRan = Date.now();
                }
            }, limit - (Date.now() - lastRan));
        }
    };
}

// Use throttle for scroll events
window.addEventListener('scroll', throttle(() => {
    updateActiveNav();
    handleScrollFade();
}, 100));

// ===== PAGE LOAD ANIMATION =====
window.addEventListener('load', () => {
    // Fade in page content
    document.body.style.opacity = '1';
    
    // Initialize all animations
    handleScrollFade();
    updateActiveNav();
});

// ===== DARK MODE TOGGLE (Optional) =====
// You can add localStorage to persist user preference
/*
const darkModeToggle = document.createElement('button');
darkModeToggle.textContent = '🌙';
darkModeToggle.className = 'dark-mode-toggle';
document.body.appendChild(darkModeToggle);

darkModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    localStorage.setItem('theme', document.body.classList.contains('light-mode') ? 'light' : 'dark');
});

// Load saved preference
if (localStorage.getItem('theme') === 'light') {
    document.body.classList.add('light-mode');
}
*/

// ===== KEYBOARD NAVIGATION =====
document.addEventListener('keydown', (e) => {
    // Close mobile menu on Escape
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ===== INITIALIZATION =====
console.log('Portfolio JS Loaded Successfully! ✨');
