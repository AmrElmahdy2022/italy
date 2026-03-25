// ==================== Mobile Menu Toggle ====================
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    menuToggle.style.transform = navMenu.classList.contains('active') ? 'rotate(90deg)' : 'rotate(0deg)';
});

// Close menu when a link is clicked
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.style.transform = 'rotate(0deg)';
    });
});

// ==================== Scroll Animation ====================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.slide-in-section').forEach(section => {
    observer.observe(section);
});

// ==================== Stats Counter Animation ====================
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60fps
    let current = 0;

    const counter = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(counter);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Trigger counter animation when stats section is in view
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            document.querySelectorAll('.stat-number').forEach(stat => {
                if (!stat.classList.contains('animated')) {
                    animateCounter(stat);
                    stat.classList.add('animated');
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

const statsSection = document.querySelector('.stats');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// ==================== Form Submission ====================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form values
        const formData = new FormData(contactForm);

        // Add success animation
        const submitBtn = contactForm.querySelector('.submit-btn');
        const originalText = submitBtn.textContent;

        // Show success message
        submitBtn.textContent = '✓ Inviato con successo!';
        submitBtn.style.background = 'linear-gradient(135deg, #2d9d4d, #3db564)';

        // Reset form
        contactForm.reset();

        // Restore button after 3 seconds
        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.style.background = 'linear-gradient(135deg, #1e7c3c, #2d9d4d)';
        }, 3000);
    });
}

// ==================== Smooth Scroll Offset for Sticky Nav ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            const targetElement = document.querySelector(href);
            const offsetTop = targetElement.offsetTop - 80;

            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ==================== Scroll Progress Bar ====================
const progressBar = document.createElement('div');
progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    height: 3px;
    background: linear-gradient(90deg, #1e7c3c, #d4af37, #2d9d4d);
    z-index: 999;
    transition: width 0.2s ease;
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
    const scrollPercentage = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    progressBar.style.width = scrollPercentage + '%';
});

// ==================== Parallax Effect on Scroll ====================
window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY;
    const hero = document.querySelector('.hero');

    if (hero) {
        const heroImg = hero.style.backgroundImage;
        hero.style.backgroundPosition = `0px ${scrollPosition * 0.5}px`;
    }
});

// ==================== Add animation on scroll for various elements ====================
const elementsToAnimate = document.querySelectorAll(
    '.service-card, .project-card, .info-item, .about-image'
);

const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

elementsToAnimate.forEach(element => {
    animationObserver.observe(element);
});

// ==================== Tooltip on hover (optional enhancement) ====================
document.querySelectorAll('.feature-item, .service-icon').forEach(item => {
    item.addEventListener('mouseenter', function () {
        this.style.transform = 'scale(1.05)';
    });

    item.addEventListener('mouseleave', function () {
        this.style.transform = 'scale(1)';
    });
});

// ==================== Add scroll animations to nav links ====================
window.addEventListener('scroll', () => {
    let current = '';

    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.style.color = '#ffffff';
        link.style.textDecoration = 'none';

        if (link.getAttribute('href').slice(1) === current) {
            link.style.color = '#d4af37';
            link.style.fontWeight = '700';
        } else {
            link.style.fontWeight = '500';
        }
    });
});

// ==================== Add Loading State ====================
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
    document.body.style.visibility = 'visible';
});

// ==================== Prevent Flash Of Unstyled Content ====================
document.body.style.opacity = '0.99';
document.body.style.visibility = 'visible';

// ==================== Intersection Observer for Fade In ====================
const fadeInElements = document.querySelectorAll(
    '.slide-in-section, .service-card, .project-card, .stat-item'
);

const fadeInObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = entry.target.style.animation || 'fadeInUp 0.8s ease-out forwards';
            }
        });
    },
    { threshold: 0.1 }
);

fadeInElements.forEach(element => {
    fadeInObserver.observe(element);
});

// ==================== Logo Animation on Load ====================
const logo = document.querySelector('.logo');
if (logo) {
    logo.addEventListener('click', () => {
        logo.style.animation = 'none';
        setTimeout(() => {
            logo.style.animation = 'popIn 0.6s ease-out';
        }, 10);
    });
}

// ==================== Keyboard Navigation Enhancement ====================
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        navMenu.classList.remove('active');
        menuToggle.style.transform = 'rotate(0deg)';
    }
});

// ==================== Page Visibility Change ====================
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        document.title = '👋 Torna Presto!';
    } else {
        document.title = 'Impresa Idealì Gloria - Azienda di Costruzioni';
    }
});

// ==================== Hover effect for interactive elements ====================
const interactiveElements = document.querySelectorAll(
    'a, button, .service-card, .project-card, .feature-item'
);

interactiveElements.forEach(element => {
    element.addEventListener('mouseenter', function () {
        this.style.cursor = 'pointer';
    });
});

// ==================== Add scroll-spy to navbar ====================
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-menu a').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// ==================== Debounce function for better performance ====================
function debounce(func, delay) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
}

// ==================== Resize observer for responsive animations ====================
const resizeObserver = new ResizeObserver(
    debounce(() => {
        // Handle resize events here
    }, 250)
);

document.querySelectorAll('section').forEach(section => {
    resizeObserver.observe(section);
});

// ==================== Console Easter Egg ====================
console.log(
    '%c🏗️ Impresa Idealì Gloria - Azienda di Costruzioni %c',
    'color: #1e7c3c; font-size: 16px; font-weight: bold;',
    ''
);
console.log(
    '%cCostruiamo i tuoi sogni con qualità superiore e competenza tecnica eccellente',
    'color: #2d9d4d; font-size: 14px;'
);
