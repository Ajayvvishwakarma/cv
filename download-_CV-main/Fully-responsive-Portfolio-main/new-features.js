/* ===== NEW FEATURES JAVASCRIPT ===== */

/* ===== FAQ ACCORDION ===== */
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        // Close other items
        const isActive = item.classList.contains('active');
        
        faqItems.forEach(faq => {
            faq.classList.remove('active');
        });
        
        // Toggle current item
        if (!isActive) {
            item.classList.add('active');
        }
    });
});

/* ===== THEME TOGGLE (DARK/LIGHT MODE) ===== */
const themeSwitch = document.getElementById('theme-switch');
const body = document.body;

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
    body.classList.add('light-mode');
    themeSwitch.checked = true;
}

themeSwitch.addEventListener('change', () => {
    body.classList.toggle('light-mode');
    
    // Save preference
    if (body.classList.contains('light-mode')) {
        localStorage.setItem('theme', 'light');
    } else {
        localStorage.setItem('theme', 'dark');
    }
});

/* ===== BACK TO TOP BUTTON ===== */
const backToTopBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

/* ===== CONTACT FORM ===== */
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('user_name').value,
            email: document.getElementById('user_email').value,
            message: document.getElementById('message').value
        };
        
        // Show loading state
        formStatus.textContent = 'Sending message...';
        formStatus.className = 'form-status';
        formStatus.style.display = 'block';
        
        // Simulate sending (replace with actual EmailJS or backend API)
        setTimeout(() => {
            formStatus.textContent = '✅ Message sent successfully! I\'ll get back to you soon.';
            formStatus.className = 'form-status success';
            contactForm.reset();
            
            // Hide success message after 5 seconds
            setTimeout(() => {
                formStatus.style.display = 'none';
            }, 5000);
        }, 1500);
        
        // For actual implementation with EmailJS:
        /*
        emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formData)
            .then(() => {
                formStatus.textContent = '✅ Message sent successfully!';
                formStatus.className = 'form-status success';
                contactForm.reset();
            })
            .catch(() => {
                formStatus.textContent = '❌ Failed to send message. Please try again.';
                formStatus.className = 'form-status error';
            });
        */
    });
}

/* ===== NEWSLETTER FORM ===== */
const newsletterForm = document.getElementById('newsletter-form');
const newsletterStatus = document.getElementById('newsletter-status');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = document.getElementById('newsletter-email').value;
        
        // Show loading state
        newsletterStatus.textContent = 'Subscribing...';
        newsletterStatus.className = 'newsletter-status';
        newsletterStatus.style.display = 'block';
        
        // Simulate subscription (replace with actual API)
        setTimeout(() => {
            newsletterStatus.textContent = '✅ Successfully subscribed to newsletter!';
            newsletterStatus.className = 'newsletter-status success';
            newsletterForm.reset();
            
            // Hide success message after 5 seconds
            setTimeout(() => {
                newsletterStatus.style.display = 'none';
            }, 5000);
        }, 1500);
    });
}

/* ===== TECH STACK ANIMATION ===== */
const techItems = document.querySelectorAll('.tech-item');

const techObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = `fadeInUp 0.6s ease forwards ${entry.target.dataset.delay || 0}s`;
        }
    });
}, { threshold: 0.1 });

techItems.forEach((item, index) => {
    item.dataset.delay = index * 0.05;
    techObserver.observe(item);
});

/* ===== TIMELINE ANIMATION ===== */
const timelineItems = document.querySelectorAll('.timeline-item');

const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
        }
    });
}, { threshold: 0.2 });

timelineItems.forEach(item => {
    timelineObserver.observe(item);
});

/* ===== SMOOTH SCROLL FOR NAVIGATION ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href.length > 1) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

console.log('✅ All new features loaded successfully!');
