// ===================================
// Global State
// ===================================
let siteData = null;
let currentTestimonialIndex = 0;

// ===================================
// Initialize Application
// ===================================
document.addEventListener('DOMContentLoaded', async () => {
    // Load data
    await loadData();

    // Initialize components
    initNavigation();
    initScrollAnimations();
    initTestimonials();
    initFAQ();
    initContactForm();
    updateFooterYear();

    // Render dynamic content
    renderServices();
    renderTestimonials();
    renderFAQs();
    updateContactInfo();
});

// ===================================
// Data Loading
// ===================================
async function loadData() {
    try {
        const response = await fetch('data.json');
        siteData = await response.json();
    } catch (error) {
        console.error('Error loading data:', error);
        // Fallback data if JSON fails to load
        siteData = {
            siteInfo: {
                email: 'your.email@example.com',
                whatsapp: '91XXXXXXXXXX'
            },
            services: [],
            testimonials: [],
            faqs: []
        };
    }
}

// ===================================
// Navigation
// ===================================
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Scroll effect for navbar
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Smooth scroll and close mobile menu
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }

            // Close mobile menu
            mobileMenuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// ===================================
// Scroll Animations
// ===================================
function initScrollAnimations() {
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

    // Observe all sections and cards
    const animatedElements = document.querySelectorAll(
        '.section, .service-card, .testimonial-card, .faq-item, .about-content, .contact-content'
    );

    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

// ===================================
// Services Rendering
// ===================================
function renderServices() {
    const servicesGrid = document.getElementById('servicesGrid');

    if (!siteData || !siteData.services) return;

    servicesGrid.innerHTML = siteData.services.map(service => `
        <div class="service-card fade-in" data-service="${service.id}">
            <div class="service-icon">${service.icon}</div>
            <h3 class="service-title">${service.title}</h3>
            <p class="service-short-desc">${service.shortDesc}</p>
            <p class="service-full-desc">${service.fullDesc}</p>
            <ul class="service-topics">
                ${service.topics.map(topic => `<li>${topic}</li>`).join('')}
            </ul>
        </div>
    `).join('');

    // Add 3D tilt effect to service cards
    addTiltEffect();
}

// ===================================
// 3D Tilt Effect for Cards
// ===================================
function addTiltEffect() {
    const cards = document.querySelectorAll('.service-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
}

// ===================================
// Testimonials
// ===================================
function renderTestimonials() {
    const container = document.getElementById('testimonialsContainer');

    if (!siteData || !siteData.testimonials || siteData.testimonials.length === 0) {
        container.innerHTML = '<p>No testimonials available yet.</p>';
        return;
    }

    const wrapper = document.createElement('div');
    wrapper.className = 'testimonials-wrapper';

    wrapper.innerHTML = siteData.testimonials.map(testimonial => `
        <div class="testimonial-card">
            <p class="testimonial-text">${testimonial.text}</p>
            <div class="testimonial-author">${testimonial.name}</div>
            <div class="testimonial-course">${testimonial.course}</div>
            <div class="testimonial-rating">${'★'.repeat(testimonial.rating)}</div>
        </div>
    `).join('');

    container.appendChild(wrapper);
}

function initTestimonials() {
    const prevBtn = document.getElementById('prevTestimonial');
    const nextBtn = document.getElementById('nextTestimonial');

    if (!prevBtn || !nextBtn) return;

    prevBtn.addEventListener('click', () => {
        if (!siteData || !siteData.testimonials) return;
        currentTestimonialIndex = (currentTestimonialIndex - 1 + siteData.testimonials.length) % siteData.testimonials.length;
        updateTestimonialPosition();
    });

    nextBtn.addEventListener('click', () => {
        if (!siteData || !siteData.testimonials) return;
        currentTestimonialIndex = (currentTestimonialIndex + 1) % siteData.testimonials.length;
        updateTestimonialPosition();
    });

    // Auto-rotate testimonials every 5 seconds
    setInterval(() => {
        if (!siteData || !siteData.testimonials) return;
        currentTestimonialIndex = (currentTestimonialIndex + 1) % siteData.testimonials.length;
        updateTestimonialPosition();
    }, 5000);
}

function updateTestimonialPosition() {
    const wrapper = document.querySelector('.testimonials-wrapper');
    if (wrapper) {
        wrapper.style.transform = `translateX(-${currentTestimonialIndex * 100}%)`;
    }
}

// ===================================
// FAQ Accordion
// ===================================
function renderFAQs() {
    const container = document.getElementById('faqContainer');

    if (!siteData || !siteData.faqs) return;

    container.innerHTML = siteData.faqs.map((faq, index) => `
        <div class="faq-item fade-in" data-faq-index="${index}">
            <button class="faq-question" aria-expanded="false">
                <span>${faq.question}</span>
                <span class="faq-icon">▼</span>
            </button>
            <div class="faq-answer">
                <div class="faq-answer-content">${faq.answer}</div>
            </div>
        </div>
    `).join('');
}

function initFAQ() {
    // Use event delegation for dynamically created FAQ items
    document.addEventListener('click', (e) => {
        const question = e.target.closest('.faq-question');
        if (!question) return;

        const faqItem = question.closest('.faq-item');
        const isActive = faqItem.classList.contains('active');

        // Close all FAQ items
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
            item.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        });

        // Toggle current item
        if (!isActive) {
            faqItem.classList.add('active');
            question.setAttribute('aria-expanded', 'true');
        }
    });
}

// ===================================
// Contact Form
// ===================================
function initContactForm() {
    const form = document.getElementById('contactForm');
    const submitButton = document.getElementById('submitButton');
    const formMessage = document.getElementById('formMessage');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Get form data
        const formData = new FormData(form);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            course: formData.get('course'),
            message: formData.get('message')
        };

        // Validate
        if (!data.name || !data.email || !data.course || !data.message) {
            showFormMessage('Please fill in all required fields.', 'error');
            return;
        }

        // Show loading state
        submitButton.classList.add('loading');
        submitButton.disabled = true;

        try {
            // Simulate form submission (replace with actual backend integration)
            await simulateFormSubmission(data);

            // Success
            showFormMessage('Thank you! Your message has been sent successfully. I\'ll get back to you soon!', 'success');
            form.reset();
        } catch (error) {
            // Error
            showFormMessage('Oops! Something went wrong. Please try again or contact me directly via WhatsApp or email.', 'error');
        } finally {
            // Remove loading state
            submitButton.classList.remove('loading');
            submitButton.disabled = false;
        }
    });
}

function simulateFormSubmission(data) {
    // This simulates an API call
    // Replace this with actual form submission to your backend or service like Web3Forms, EmailJS, etc.
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('Form data:', data);
            // Simulate success
            resolve();

            // To simulate error, use:
            // reject(new Error('Submission failed'));
        }, 1500);
    });
}

function showFormMessage(message, type) {
    const formMessage = document.getElementById('formMessage');
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;

    // Auto-hide after 5 seconds
    setTimeout(() => {
        formMessage.className = 'form-message';
    }, 5000);
}

// ===================================
// Update Contact Information
// ===================================
function updateContactInfo() {
    if (!siteData || !siteData.siteInfo) return;

    // Update email button
    const emailButton = document.getElementById('emailButton');
    if (emailButton) {
        emailButton.href = `mailto:${siteData.siteInfo.email}`;
        const emailValue = emailButton.querySelector('.method-value');
        if (emailValue) {
            emailValue.textContent = siteData.siteInfo.email;
        }
    }

    // Update WhatsApp button
    const whatsappButton = document.getElementById('whatsappButton');
    if (whatsappButton) {
        whatsappButton.href = `https://wa.me/${siteData.siteInfo.whatsapp}`;
        const whatsappValue = whatsappButton.querySelector('.method-value');
        if (whatsappValue && siteData.siteInfo.phone) {
            whatsappValue.textContent = siteData.siteInfo.phone;
        }
    }

    // Update social links if available
    if (siteData.socialLinks) {
        const socialIcons = document.querySelectorAll('.social-icon');
        const links = [
            siteData.socialLinks.github,
            siteData.socialLinks.linkedin,
            siteData.socialLinks.twitter
        ];

        socialIcons.forEach((icon, index) => {
            if (links[index]) {
                icon.href = links[index];
            }
        });
    }
}

// ===================================
// Footer Year
// ===================================
function updateFooterYear() {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// ===================================
// Utility Functions
// ===================================

// Debounce function for performance optimization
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

// Smooth scroll to top button (optional enhancement)
function addScrollToTop() {
    const scrollButton = document.createElement('button');
    scrollButton.className = 'scroll-to-top';
    scrollButton.innerHTML = '↑';
    scrollButton.setAttribute('aria-label', 'Scroll to top');
    document.body.appendChild(scrollButton);

    window.addEventListener('scroll', debounce(() => {
        if (window.scrollY > 500) {
            scrollButton.classList.add('visible');
        } else {
            scrollButton.classList.remove('visible');
        }
    }, 100));

    scrollButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Initialize scroll to top (optional)
// Uncomment the line below to enable scroll to top button
// addScrollToTop();

// ===================================
// Performance Monitoring (Development)
// ===================================
if (window.performance && window.performance.timing) {
    window.addEventListener('load', () => {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`Page load time: ${pageLoadTime}ms`);
    });
}

// ===================================
// Service Worker Registration (PWA - Optional)
// ===================================
// Uncomment to enable PWA functionality
/*
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => console.log('SW registered:', registration))
            .catch(error => console.log('SW registration failed:', error));
    });
}
*/
