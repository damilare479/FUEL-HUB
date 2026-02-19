document.addEventListener('DOMContentLoaded', () => {
    
    // Detect if device is touch-enabled
    const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
    
    // ========================================
    // CUSTOM CURSOR (Desktop only)
    // ========================================
    if (!isTouchDevice) {
        const cursor = document.querySelector('.cursor');
        const follower = document.querySelector('.cursor-follower');
        
        let mouseX = 0;
        let mouseY = 0;
        let cursorX = 0;
        let cursorY = 0;
        let followerX = 0;
        let followerY = 0;
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });
        
        function animateCursor() {
            // Smooth cursor movement
            cursorX += (mouseX - cursorX) * 0.3;
            cursorY += (mouseY - cursorY) * 0.3;
            
            followerX += (mouseX - followerX) * 0.1;
            followerY += (mouseY - followerY) * 0.1;
            
            cursor.style.transform = `translate(${cursorX}px, ${cursorY}px)`;
            follower.style.transform = `translate(${followerX}px, ${followerY}px)`;
            
            requestAnimationFrame(animateCursor);
        }
        
        animateCursor();
        
        // Cursor hover effects
        const hoverElements = document.querySelectorAll('a, button, .service-card, .mv-card');
        
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform += ' scale(2)';
                follower.style.transform += ' scale(1.5)';
            });
            
            el.addEventListener('mouseleave', () => {
                cursor.style.transform = cursor.style.transform.replace(' scale(2)', '');
                follower.style.transform = follower.style.transform.replace(' scale(1.5)', '');
            });
        });
    }
    
    
    // ========================================
    // SCROLL PROGRESS BAR
    // ========================================
    const scrollProgress = document.querySelector('.scroll-progress');
    
    window.addEventListener('scroll', () => {
        const scrollPercentage = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        scrollProgress.style.transform = `scaleX(${scrollPercentage / 100})`;
    });
    
    
    // ========================================
    // NAVIGATION SCROLL EFFECT
    // ========================================
    const nav = document.querySelector('.main-nav');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });
    
    
    // ========================================
    // MOBILE MENU TOGGLE
    // ========================================
    const burger = document.querySelector('.burger');
    const navLinks = document.querySelector('.nav-links');
    
    burger.addEventListener('click', () => {
        navLinks.classList.toggle('nav-active');
        burger.classList.toggle('toggle');
    });
    
    // Close menu when clicking a link
    document.querySelectorAll('.nav-link, .btn-nav').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('nav-active');
            burger.classList.remove('toggle');
        });
    });
    
    
    // ========================================
    // ROTATING HERO BACKGROUNDS
    // ========================================
    const heroBackgrounds = document.querySelectorAll('.hero-bg');
    let currentBgIndex = 0;
    
    function rotateBackground() {
        heroBackgrounds[currentBgIndex].classList.remove('active');
        currentBgIndex = (currentBgIndex + 1) % heroBackgrounds.length;
        heroBackgrounds[currentBgIndex].classList.add('active');
    }
    
    // Rotate every 5 seconds
    setInterval(rotateBackground, 5000);
    
    
    // ========================================
    // ANIMATED COUNTER FOR STATS
    // ========================================
    function animateCounter(element, target, duration = 2000, suffix = '') {
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target + suffix;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current) + suffix;
            }
        }, 16);
    }
    
    // Observe hero stats
    const heroStatsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumbers = entry.target.querySelectorAll('.stat-number');
                statNumbers.forEach(stat => {
                    const target = parseInt(stat.dataset.target);
                    let suffix = '';
                    
                    // Add suffix for specific stats
                    if (stat.textContent.includes('%') || stat.dataset.target === '98') {
                        suffix = '%';
                    } else if (stat.dataset.target === '24') {
                        suffix = '/7';
                    } else {
                        suffix = '+';
                    }
                    
                    animateCounter(stat, target, 2000, suffix);
                });
                heroStatsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) {
        heroStatsObserver.observe(heroStats);
    }
    
    // Observe impact stats
    const impactStatsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumbers = entry.target.querySelectorAll('.impact-stat-number');
                statNumbers.forEach(stat => {
                    const target = parseInt(stat.dataset.target);
                    let suffix = '+';
                    
                    // Format large numbers
                    if (target >= 1000000) {
                        animateCounter(stat, target / 1000000, 2000, 'M+');
                    } else {
                        animateCounter(stat, target, 2000, suffix);
                    }
                });
                impactStatsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    const impactStats = document.querySelector('.impact-stats');
    if (impactStats) {
        impactStatsObserver.observe(impactStats);
    }
    
    
    // ========================================
    // GSAP ANIMATIONS
    // ========================================
    gsap.registerPlugin(ScrollTrigger);
    
    // Hero elements are already animated via CSS, but we can add more
    
    // Animate section headers on scroll
    gsap.utils.toArray('.section-header').forEach(header => {
        gsap.from(header, {
            scrollTrigger: {
                trigger: header,
                start: 'top 80%',
            },
            y: 60,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        });
    });
    
    // Animate service cards with stagger
    gsap.from('.service-card', {
        scrollTrigger: {
            trigger: '.services-grid',
            start: 'top 75%',
            toggleActions: 'play none none none'
        },
        y: 100,
        opacity: 0,
        scale: 0.95,
        stagger: 0.2,
        duration: 1,
        ease: 'power3.out',
        clearProps: 'all'
    });
    
    // Animate mission/vision cards
    gsap.from('.mv-card', {
        scrollTrigger: {
            trigger: '.mission-vision',
            start: 'top 85%',
            toggleActions: 'play none none none',
        },
        y: 80,
        opacity: 0,
        stagger: 0.3,
        duration: 1.2,
        ease: 'power3.out',
        clearProps: 'all'
    });
    
    // Animate lead text
    gsap.from('.lead-text', {
        scrollTrigger: {
            trigger: '.lead-text',
            start: 'top 85%',
            toggleActions: 'play none none none',
        },
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        clearProps: 'all'
    });
    
    // Animate about features with better effects
    gsap.from('.feature-item', {
        scrollTrigger: {
            trigger: '.about-features',
            start: 'top 85%',
            toggleActions: 'play none none none'
        },
        x: -60,
        opacity: 0,
        scale: 0.9,
        stagger: 0.15,
        duration: 0.9,
        ease: 'back.out(1.4)'
    });
    
    // Animate about images
    gsap.from('.stack-img-1', {
        scrollTrigger: {
            trigger: '.about-visual',
            start: 'top 70%',
        },
        x: 100,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out'
    });
    
    gsap.from('.stack-img-2', {
        scrollTrigger: {
            trigger: '.about-visual',
            start: 'top 70%',
        },
        x: -100,
        opacity: 0,
        duration: 1.2,
        delay: 0.2,
        ease: 'power3.out'
    });
    
    gsap.from('.floating-badge', {
        scrollTrigger: {
            trigger: '.about-visual',
            start: 'top 70%',
        },
        scale: 0,
        opacity: 0,
        duration: 0.8,
        delay: 0.4,
        ease: 'back.out(1.7)'
    });
    
    // Animate impact section
    gsap.from('.impact-content', {
        scrollTrigger: {
            trigger: '.impact',
            start: 'top 70%',
        },
        x: -80,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });
    
    gsap.from('.impact-visual', {
        scrollTrigger: {
            trigger: '.impact',
            start: 'top 70%',
        },
        x: 80,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });
    
    // Animate contact items
    gsap.from('.contact-item', {
        scrollTrigger: {
            trigger: '.contact-info',
            start: 'top 80%',
        },
        y: 60,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power2.out'
    });
    
    
    // ========================================
    // PARALLAX EFFECT FOR HERO (Desktop only for better mobile performance)
    // ========================================
    if (!isTouchDevice && window.innerWidth > 1023) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const heroContent = document.querySelector('.hero-content');
            const heroBackgrounds = document.querySelector('.hero-backgrounds');
            
            if (heroContent && scrolled < window.innerHeight) {
                heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
                heroContent.style.opacity = 1 - (scrolled / window.innerHeight) * 1.5;
            }
            
            if (heroBackgrounds && scrolled < window.innerHeight) {
                heroBackgrounds.style.transform = `translateY(${scrolled * 0.3}px)`;
            }
        });
    }
    
    
    // ========================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const navHeight = document.querySelector('.main-nav').offsetHeight;
                const targetPosition = target.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    
    // ========================================
    // TILT EFFECT FOR SERVICE CARDS (Desktop only)
    // ========================================
    if (!isTouchDevice) {
        const tiltElements = document.querySelectorAll('[data-tilt]');
        
        tiltElements.forEach(element => {
            element.addEventListener('mousemove', (e) => {
                const rect = element.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;
                
                element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
            });
            
            element.addEventListener('mouseleave', () => {
                element.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
            });
        });
    }
    
    
    // ========================================
    // ADD LOADING ANIMATION
    // ========================================
    window.addEventListener('load', () => {
        document.body.style.opacity = '0';
        
        gsap.to('body', {
            opacity: 1,
            duration: 0.5,
            ease: 'power2.inOut'
        });
        
        // Trigger hero animations after page load
        gsap.from('.hero-overlay', {
            opacity: 0,
            duration: 1.5,
            ease: 'power2.inOut'
        });
    });
    
    
    // ========================================
    // LAZY LOAD IMAGES (for performance)
    // ========================================
    const images = document.querySelectorAll('img[src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        imageObserver.observe(img);
    });
    
    
    // ========================================
    // CONSOLE MESSAGE (Easter Egg)
    // ========================================
    console.log('%cFUELHUB LIMITED', 'font-size: 40px; font-weight: bold; color: #00d96f; text-shadow: 2px 2px 4px rgba(0,0,0,0.3);');
    console.log('%cPowering Energy. Promoting Clean Air.', 'font-size: 16px; color: #0052cc;');
    console.log('%c🚀 Interested in working with us? Email: info@fuelhubltd.com', 'font-size: 14px; color: #6c757d;');
    
});
