// ===== ELITE DENTAL STUDIO - PREMIUM DARK THEME =====

// ===== MOBILE MENU =====
const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const mobileMenuClose = document.getElementById('mobile-menu-close');
const mobileMenuLinks = document.querySelectorAll('.mobile-menu__link');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenu.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
}

if (mobileMenuClose) {
    mobileMenuClose.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
}

mobileMenuLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// ===== SIDEBAR ACTIVE LINK =====
const sections = document.querySelectorAll('section[id]');
const sidebarLinks = document.querySelectorAll('.sidebar__link');

const highlightSidebarLink = () => {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 200;
        const sectionId = section.getAttribute('id');
        const sidebarLink = document.querySelector(`.sidebar__link[data-section="${sectionId}"]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            sidebarLinks.forEach(link => link.classList.remove('active'));
            sidebarLink?.classList.add('active');
        }
    });
};

// Optimize scroll listener with passive option and throttling
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (scrollTimeout) {
        cancelAnimationFrame(scrollTimeout);
    }
    scrollTimeout = requestAnimationFrame(highlightSidebarLink);
}, { passive: true });

// ===== SMOOTH SCROLLING =====
const allLinks = document.querySelectorAll('a[href^="#"]');

allLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            const offsetTop = targetSection.offsetTop;
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===== HERO SCROLL INDICATOR =====
const heroScrollIndicator = document.querySelector('.hero__scroll-indicator');
if (heroScrollIndicator) {
    heroScrollIndicator.addEventListener('click', () => {
        const nextSection = document.querySelector('#company');
        if (nextSection) {
            const offsetTop = nextSection.offsetTop;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
}

// ===== SCROLL PROGRESS BAR =====
const scrollProgress = document.getElementById('scroll-progress');

const updateScrollProgress = () => {
    const scrollTotal = document.documentElement.scrollHeight - window.innerHeight;
    const scrollCurrent = window.pageYOffset;
    const scrollPercent = (scrollCurrent / scrollTotal) * 100;
    
    if (scrollProgress) {
        scrollProgress.style.width = scrollPercent + '%';
    }
};

// Optimize scroll progress with passive listener
window.addEventListener('scroll', updateScrollProgress, { passive: true });

// ===== GALLERY FILTER =====
const filterButtons = document.querySelectorAll('.filter__btn');
const galleryItems = document.querySelectorAll('.gallery__item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filterValue = button.getAttribute('data-filter');
        
        galleryItems.forEach(item => {
            const itemCategory = item.getAttribute('data-category');
            
            if (filterValue === 'all' || itemCategory === filterValue) {
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, 10);
            } else {
                item.style.opacity = '0';
                item.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });
    });
});

// ===== TESTIMONIALS CAROUSEL (10 відгуків) =====
let currentTestimonial = 0;
const testimonialCards = document.querySelectorAll('.testimonials__carousel .testimonial__card');
const dots = document.querySelectorAll('.testimonials__dots .dot');
const prevBtn = document.querySelector('.testimonial__nav-prev');
const nextBtn = document.querySelector('.testimonial__nav-next');
const carousel = document.querySelector('.testimonials__carousel');

const showTestimonial = (index) => {
    // Hide all testimonials
    testimonialCards.forEach(card => {
        card.classList.remove('active');
    });
    
    // Show current testimonial
    if (testimonialCards[index]) {
        testimonialCards[index].classList.add('active');
    }
    
    // Update dots
    dots.forEach(dot => dot.classList.remove('active'));
    if (dots[index]) {
        dots[index].classList.add('active');
    }
    
    currentTestimonial = index;
};

// Initialize - show first testimonial
if (testimonialCards.length > 0) {
    showTestimonial(0);
}

if (prevBtn) {
    prevBtn.addEventListener('click', () => {
        const newIndex = (currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length;
        showTestimonial(newIndex);
        resetTestimonialInterval();
    });
}

if (nextBtn) {
    nextBtn.addEventListener('click', () => {
        const newIndex = (currentTestimonial + 1) % testimonialCards.length;
        showTestimonial(newIndex);
        resetTestimonialInterval();
    });
}

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        showTestimonial(index);
        resetTestimonialInterval();
    });
});

// Auto-slide testimonials
let testimonialInterval;
const startAutoSlide = () => {
    if (testimonialInterval) {
        clearInterval(testimonialInterval);
    }
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        testimonialInterval = setInterval(() => {
            const newIndex = (currentTestimonial + 1) % testimonialCards.length;
            showTestimonial(newIndex);
        }, 5000);
    }
};

const resetTestimonialInterval = () => {
    startAutoSlide();
};

// Start auto-slide on load
startAutoSlide();

// ===== BOOKING FORM =====
const bookingForm = document.getElementById('booking-form');

if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(bookingForm);
        
        // Create success notification
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: linear-gradient(135deg, #D4AF37 0%, #F4D03F 100%);
            color: #0a0a0a;
            padding: 40px 60px;
            border-radius: 20px;
            box-shadow: 0 8px 40px rgba(212, 175, 55, 0.4);
            z-index: 10000;
            text-align: center;
            animation: slideIn 0.5s ease;
        `;
        
        notification.innerHTML = `
            <i class="fas fa-check-circle" style="font-size: 48px; margin-bottom: 20px; display: block;"></i>
            <h3 style="font-size: 28px; margin-bottom: 15px; font-family: 'Cormorant Garamond', serif;">Дякуємо за заявку!</h3>
            <p style="font-size: 16px; font-weight: 500;">Наш адміністратор зв'яжеться з вами протягом 15 хвилин</p>
        `;
        
        document.body.appendChild(notification);
        
        // Remove notification after 5 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.5s ease';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 500);
        }, 5000);
        
        // Reset form
        bookingForm.reset();
        
        // In production, send data to server
        console.log('Form submitted with data:', Object.fromEntries(formData));
    });
}

// ===== GALLERY IMAGE VIEW =====
const galleryViewButtons = document.querySelectorAll('.gallery__view');

galleryViewButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Create modal overlay
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(10, 10, 10, 0.95);
            z-index: 10000;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: fadeIn 0.3s ease;
        `;
        
        modal.innerHTML = `
            <button style="
                position: absolute;
                top: 30px;
                right: 30px;
                width: 50px;
                height: 50px;
                background: rgba(212, 175, 55, 0.1);
                border: 1px solid rgba(212, 175, 55, 0.3);
                border-radius: 50%;
                color: #D4AF37;
                font-size: 24px;
                cursor: pointer;
                transition: all 0.3s ease;
            " onmouseover="this.style.background='#D4AF37'; this.style.color='#0a0a0a';" 
               onmouseout="this.style.background='rgba(212, 175, 55, 0.1)'; this.style.color='#D4AF37';">
                <i class="fas fa-times"></i>
            </button>
            <div style="
                max-width: 90%;
                max-height: 90%;
                background: linear-gradient(135deg, #D4AF37 0%, #F4D03F 100%);
                border-radius: 20px;
                padding: 60px;
                text-align: center;
            ">
                <i class="fas fa-camera" style="font-size: 80px; color: #0a0a0a; opacity: 0.5; margin-bottom: 20px;"></i>
                <h3 style="font-size: 32px; color: #0a0a0a; font-family: 'Cormorant Garamond', serif; margin-bottom: 15px;">Трансформація До/Після</h3>
                <p style="font-size: 18px; color: #0a0a0a; font-weight: 500;">Тут буде реальне зображення результатів роботи</p>
            </div>
        `;
        
        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';
        
        // Close modal on click
        modal.addEventListener('click', (e) => {
            if (e.target === modal || e.target.closest('button')) {
                modal.style.animation = 'fadeOut 0.3s ease';
                setTimeout(() => {
                    document.body.removeChild(modal);
                    document.body.style.overflow = '';
                }, 300);
            }
        });
    });
});

// ===== AOS ANIMATION INITIALIZATION =====
if (typeof AOS !== 'undefined') {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    AOS.init({
        duration: prefersReducedMotion ? 0 : 1000,
        easing: 'ease-out-cubic',
        once: true,
        offset: window.innerWidth < 768 ? 50 : 100,
        delay: prefersReducedMotion ? 0 : 100,
        disable: prefersReducedMotion || window.innerWidth < 480 ? 'mobile' : false
    });
}

// ===== PARALLAX EFFECT ON SCROLL (Desktop Only) =====
const parallaxElements = document.querySelectorAll('[data-parallax]');

// Only enable parallax on desktop devices to improve mobile performance
if (window.innerWidth > 768 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let ticking = false;
    
    const parallaxScroll = () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrolled = window.pageYOffset;
                
                parallaxElements.forEach(element => {
                    const speed = element.getAttribute('data-parallax') || 0.5;
                    const yPos = -(scrolled * speed);
                    element.style.transform = `translateY(${yPos}px)`;
                });
                
                ticking = false;
            });
            
            ticking = true;
        }
    };
    
    window.addEventListener('scroll', parallaxScroll, { passive: true });
}

// ===== HERO PARALLAX & MOUSE EFFECT =====
const heroImage = document.querySelector('.hero__image');
const heroPortrait = document.querySelector('.hero__portrait');
const heroSection = document.querySelector('.hero.section');
const heroLeaves = document.querySelectorAll('.hero__leaf');
const heroLargeText = document.querySelector('.hero__large-text');

if (heroSection && window.innerWidth > 768) {
    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;
    let scrollY = 0;
    
    // Mouse move parallax effect
    heroSection.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 15;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 15;
    });
    
    // Smooth mouse follow animation
    const animateMouseParallax = () => {
        currentX += (mouseX - currentX) * 0.03;
        currentY += (mouseY - currentY) * 0.03;
        
        const scrollOffset = scrollY * 0.2;
        
        if (heroPortrait) {
            heroPortrait.style.transform = `translate(${currentX * 0.2}px, ${currentY * 0.2 - scrollOffset * 0.3}px)`;
        }
        
        if (heroLargeText) {
            // Легкий паралакс для великого тексту
            heroLargeText.style.transform = `translate(${currentX * 0.05}px, ${currentY * 0.05}px)`;
        }
        
        heroLeaves.forEach((leaf, index) => {
            const speed = (index % 3 + 1) * 0.05;
            const baseTransform = leaf.getAttribute('data-base-transform') || '';
            leaf.style.transform = `${baseTransform} translate(${currentX * speed}px, ${currentY * speed}px)`;
        });
        
        requestAnimationFrame(animateMouseParallax);
    };
    
    // Store base transforms for leaves
    heroLeaves.forEach(leaf => {
        const computedStyle = window.getComputedStyle(leaf);
        const transform = computedStyle.transform;
        leaf.setAttribute('data-base-transform', transform || '');
    });
    
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        animateMouseParallax();
    }
    
    // Scroll parallax for hero elements
    const heroScrollParallax = () => {
        scrollY = window.pageYOffset;
    };
    
    window.addEventListener('scroll', heroScrollParallax, { passive: true });
}

// ===== ANIMATED COUNTER =====
const animateValue = (element, start, end, duration) => {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value + (element.dataset.suffix || '');
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
};

const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const counters = document.querySelectorAll('.stats-number, .master__stat strong');

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            entry.target.classList.add('counted');
            const text = entry.target.textContent;
            const value = parseInt(text.replace(/\D/g, ''));
            const suffix = text.replace(/[\d\s]/g, '');
            entry.target.dataset.suffix = suffix;
            animateValue(entry.target, 0, value, 2000);
        }
    });
}, observerOptions);

counters.forEach(counter => counterObserver.observe(counter));

// ===== CURSOR GLOW EFFECT (Desktop Only) =====
const createCursorGlow = () => {
    // Only create cursor effect on desktop devices (non-touch)
    if (window.matchMedia('(pointer: fine)').matches && window.innerWidth > 1024) {
        const cursor = document.createElement('div');
        cursor.className = 'cursor-glow';
        cursor.style.cssText = `
            position: fixed;
            width: 20px;
            height: 20px;
            border: 2px solid #D4AF37;
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transition: transform 0.2s ease;
            display: block;
        `;
        document.body.appendChild(cursor);
        
        const cursorDot = document.createElement('div');
        cursorDot.className = 'cursor-dot';
        cursorDot.style.cssText = `
            position: fixed;
            width: 8px;
            height: 8px;
            background: #D4AF37;
            border-radius: 50%;
            pointer-events: none;
            z-index: 10000;
            display: block;
        `;
        document.body.appendChild(cursorDot);
        
        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            cursorDot.style.left = mouseX - 4 + 'px';
            cursorDot.style.top = mouseY - 4 + 'px';
        });
        
        const animateCursor = () => {
            cursorX += (mouseX - cursorX) * 0.1;
            cursorY += (mouseY - cursorY) * 0.1;
            
            cursor.style.left = cursorX - 10 + 'px';
            cursor.style.top = cursorY - 10 + 'px';
            
            requestAnimationFrame(animateCursor);
        };
        
        animateCursor();
        
        // Hide default cursor on interactive elements
        const interactiveElements = document.querySelectorAll('a, button, input, textarea, select');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform = 'scale(1.5)';
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.transform = 'scale(1)';
            });
        });
    }
};

createCursorGlow();

// ===== PAGE LOADING ANIMATION =====
const createPageLoader = () => {
    // Skip loader on mobile for faster perceived load time
    if (window.innerWidth < 768) {
        return;
    }
    
    const loader = document.createElement('div');
    loader.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: #0a0a0a;
        z-index: 99999;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;
        gap: 30px;
        transition: opacity 0.5s ease;
    `;
    
    loader.innerHTML = `
        <i class="fas fa-tooth" style="font-size: 64px; color: #D4AF37; animation: pulse 1.5s infinite;"></i>
        <h2 style="font-family: 'Cormorant Garamond', serif; font-size: 32px; color: #fff;">Elite Dental Studio</h2>
        <div style="width: 200px; height: 3px; background: rgba(212, 175, 55, 0.2); border-radius: 10px; overflow: hidden;">
            <div style="width: 0; height: 100%; background: linear-gradient(135deg, #D4AF37 0%, #F4D03F 100%); animation: loading 2s ease-in-out;"></div>
        </div>
    `;
    
    document.body.appendChild(loader);
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes pulse {
            0%, 100% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.1); opacity: 0.8; }
        }
        @keyframes loading {
            0% { width: 0; }
            100% { width: 100%; }
        }
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
        @keyframes slideIn {
            from { transform: translate(-50%, -50%) scale(0.8); opacity: 0; }
            to { transform: translate(-50%, -50%) scale(1); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translate(-50%, -50%) scale(1); opacity: 1; }
            to { transform: translate(-50%, -50%) scale(0.8); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    // Use DOMContentLoaded for faster hide on mobile
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            setTimeout(() => {
                loader.style.opacity = '0';
                setTimeout(() => {
                    if (document.body.contains(loader)) {
                        document.body.removeChild(loader);
                    }
                }, 500);
            }, 1000);
        });
    } else {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                if (document.body.contains(loader)) {
                    document.body.removeChild(loader);
                }
            }, 500);
        }, 1000);
    }
};

createPageLoader();

// ===== BOOKING BUTTON ACTIONS =====
const bookingButtons = document.querySelectorAll('[data-modal="booking"]');

bookingButtons.forEach(button => {
    button.addEventListener('click', () => {
        const bookingSection = document.getElementById('booking');
        if (bookingSection) {
            const offsetTop = bookingSection.offsetTop;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            
            // Focus on first input after scroll
            setTimeout(() => {
                const firstInput = bookingSection.querySelector('input');
                if (firstInput) {
                    firstInput.focus();
                }
            }, 800);
        }
    });
});

// ===== INTERSECTION OBSERVER FOR FADE-IN ELEMENTS =====
// Only apply fade-in animation if motion is not reduced
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const fadeElements = document.querySelectorAll('.expertise__card, .gallery__item, .master__card, .testimonial__card');
    
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                const delay = window.innerWidth < 768 ? index * 50 : index * 100;
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, delay);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: window.innerWidth < 768 ? '50px' : '0px'
    });
    
    fadeElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        fadeObserver.observe(element);
    });
}

// ===== DATE PICKER SETUP =====
const dateInput = document.querySelector('input[type="date"]');
if (dateInput) {
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
}

// ===== CONSOLE MESSAGE =====
console.log('%c✨ Elite Dental Studio ✨', 'font-size: 24px; font-weight: bold; color: #D4AF37; text-shadow: 2px 2px 4px rgba(0,0,0,0.5);');
console.log('%cМистецтво ідеальної посмішки', 'font-size: 14px; color: #a0a0a0;');
console.log('%cWebsite loaded successfully!', 'font-size: 12px; color: #D4AF37;');

// ===== PERFORMANCE MONITORING =====
window.addEventListener('load', () => {
    const loadTime = performance.now();
    console.log(`⚡ Page loaded in ${(loadTime / 1000).toFixed(2)}s`);
    
    // Log device type for debugging
    const isMobile = window.innerWidth < 768;
    const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;
    const deviceType = isMobile ? 'Mobile' : isTablet ? 'Tablet' : 'Desktop';
    console.log(`📱 Device: ${deviceType} (${window.innerWidth}x${window.innerHeight})`);
});

// ===== HANDLE ORIENTATION CHANGE =====
let orientationTimeout;
window.addEventListener('orientationchange', () => {
    clearTimeout(orientationTimeout);
    orientationTimeout = setTimeout(() => {
        // Reinitialize AOS on orientation change
        if (typeof AOS !== 'undefined') {
            AOS.refresh();
        }
        // Recalculate scroll progress
        updateScrollProgress();
    }, 200);
});

// ===== HANDLE RESIZE =====
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        // Refresh AOS on resize
        if (typeof AOS !== 'undefined') {
            AOS.refresh();
        }
        // Update scroll progress
        updateScrollProgress();
    }, 250);
}, { passive: true });
