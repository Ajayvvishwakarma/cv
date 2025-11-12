/* ----- NAVIGATION BAR FUNCTION ----- */
function myMenuFunction(){
  let menuBtn = document.getElementById("myNavMenu");

  if(menuBtn.className === "nav-menu"){
    menuBtn.className += " responsive";
  } else {
    menuBtn.className = "nav-menu";
  }
}

/* ----- PRELOADER / LOADING SCREEN ----- */
window.addEventListener('load', () => {
    const preloader = document.querySelector('.preloader');
    setTimeout(() => {
        preloader.classList.add('fade-out');
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }, 2000); // 2 seconds loading time
});

/* ----- SCROLL PROGRESS BAR ----- */
window.addEventListener('scroll', () => {
    const scrollProgress = document.querySelector('.scroll-progress-bar');
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / scrollHeight) * 100;
    scrollProgress.style.width = scrolled + '%';
});

/* ----- MOUSE TRAIL EFFECT ----- */
const canvas = document.getElementById('mouse-trail');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

class Particle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 5 + 2;
        this.speedX = Math.random() * 3 - 1.5;
        this.speedY = Math.random() * 3 - 1.5;
        this.color = `hsl(${Math.random() * 360}, 100%, 70%)`;
        this.life = 100;
    }
    
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.life -= 2;
        if (this.size > 0.2) this.size -= 0.1;
    }
    
    draw() {
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.life / 100;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

document.addEventListener('mousemove', (e) => {
    for (let i = 0; i < 3; i++) {
        particles.push(new Particle(e.clientX, e.clientY));
    }
});

function animateTrail() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
        
        if (particles[i].life <= 0) {
            particles.splice(i, 1);
            i--;
        }
    }
    
    requestAnimationFrame(animateTrail);
}
animateTrail();

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

/* ----- NUMBER COUNTER ANIMATION ----- */
const counters = document.querySelectorAll('.counter');
const speed = 200;

const animateCounter = (counter) => {
    const target = +counter.getAttribute('data-target');
    const count = +counter.innerText;
    const increment = target / speed;
    
    if (count < target) {
        counter.innerText = Math.ceil(count + increment);
        setTimeout(() => animateCounter(counter), 10);
    } else {
        counter.innerText = target;
    }
};

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && entry.target.innerText === '0') {
            animateCounter(entry.target);
        }
    });
}, { threshold: 0.5 });

counters.forEach(counter => {
    counterObserver.observe(counter);
});

/* ----- ADD SHADOW ON NAVIGATION BAR WHILE SCROLLING ----- */
window.onscroll = function() {headerShadow()};

function headerShadow() {
  const navHeader =document.getElementById("header");

  if (document.body.scrollTop > 50 || document.documentElement.scrollTop >  50) {

    navHeader.style.boxShadow = "0 1px 6px rgba(0, 0, 0, 0.1)";
    navHeader.style.height = "70px";
    navHeader.style.lineHeight = "70px";

  } else {

    navHeader.style.boxShadow = "none";
    navHeader.style.height = "90px";
    navHeader.style.lineHeight = "90px";

  }
}

/* ----- TYPING EFFECT ----- */
/* ----- TYPING EFFECT ----- */
// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    const typedTextElement = document.querySelector(".typedText");
    
    if (typedTextElement && typeof Typed !== 'undefined') {
        let typingEffect = new Typed(".typedText", {
            strings: [
                "Designer", 
                "Developer", 
                "Freelancer", 
                "Creator",
                "Problem Solver"
            ],
            loop: true,
            typeSpeed: 100,
            backSpeed: 60,
            backDelay: 1500,
            startDelay: 500,
            showCursor: true,
            cursorChar: '|',
            autoInsertCss: true
        });
    }
});

/* ----- ## -- SCROLL REVEAL ANIMATION -- ## ----- */
// Wait for page to fully load before enabling animations
window.addEventListener('load', function() {
    // Remove the class that disables scroll reveal
    document.body.classList.remove('scroll-reveal-disabled');
    
    const sr = ScrollReveal({
        origin: 'top',
        distance: '40px',  // Reduced from 80px to minimize shift
        duration: 1000,    // Reduced from 2000 for faster animations
        reset: false,      // Prevents re-animations
        mobile: false,     // Disable on mobile to prevent CLS
        opacity: 0,
        easing: 'ease-in-out',
        cleanup: true,
        viewFactor: 0.2
    });

    /* -- HOME -- */
    sr.reveal('.featured-text-card',{})
    sr.reveal('.featured-name',{delay: 50})
    sr.reveal('.featured-text-info',{delay: 100})
    sr.reveal('.featured-text-btn',{delay: 100})
    sr.reveal('.social_icons',{delay: 100})
    sr.reveal('.featured-image',{delay: 150})

    /* -- PROJECT BOX -- */
    sr.reveal('.project-box',{interval: 100})

    /* -- HEADINGS -- */
    sr.reveal('.top-header',{})
});

/* ----- ## -- SCROLL REVEAL LEFT_RIGHT ANIMATION -- ## ----- */

/* -- ABOUT INFO & CONTACT INFO -- */
const srLeft = ScrollReveal({
origin: 'left',
distance: '80px',
duration: 2000,
reset: true
})

srLeft.reveal('.about-info',{delay: 100})
srLeft.reveal('.contact-info',{delay: 100})

/* -- ABOUT SKILLS & FORM BOX -- */
const srRight = ScrollReveal({
origin: 'right',
distance: '80px',
duration: 2000,
reset: true
})

srRight.reveal('.skills-box',{delay: 100})
srRight.reveal('.form-control',{delay: 100})

/* ----- CHANGE ACTIVE LINK ----- */

const sections = document.querySelectorAll('section[id]')
function scrollActive() {
const scrollY = window.scrollY;

sections.forEach(current =>{
  const sectionHeight = current.offsetHeight,
      sectionTop = current.offsetTop - 50,
    sectionId = current.getAttribute('id')

  if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {

      document.querySelector('.nav-menu a[href*=' + sectionId + ']').classList.add('active-link')

  }  else {

    document.querySelector('.nav-menu a[href*=' + sectionId + ']').classList.remove('active-link')

  }
})
}

window.addEventListener('scroll', scrollActive)

/* ----- PARTICLES JS CONFIGURATION ----- */
particlesJS('particles-js', {
  particles: {
    number: {
      value: 80,
      density: {
        enable: true,
        value_area: 800
      }
    },
    color: {
      value: '#ffffff'
    },
    shape: {
      type: 'circle',
      stroke: {
        width: 0,
        color: '#000000'
      }
    },
    opacity: {
      value: 0.5,
      random: false,
      anim: {
        enable: false,
        speed: 1,
        opacity_min: 0.1,
        sync: false
      }
    },
    size: {
      value: 3,
      random: true,
      anim: {
        enable: false,
        speed: 40,
        size_min: 0.1,
        sync: false
      }
    },
    line_linked: {
      enable: true,
      distance: 150,
      color: '#ffffff',
      opacity: 0.4,
      width: 1
    },
    move: {
      enable: true,
      speed: 2,
      direction: 'none',
      random: false,
      straight: false,
      out_mode: 'out',
      bounce: false,
      attract: {
        enable: false,
        rotateX: 600,
        rotateY: 1200
      }
    }
  },
  interactivity: {
    detect_on: 'canvas',
    events: {
      onhover: {
        enable: true,
        mode: 'repulse'
      },
      onclick: {
        enable: true,
        mode: 'push'
      },
      resize: true
    },
    modes: {
      grab: {
        distance: 400,
        line_linked: {
          opacity: 1
        }
      },
      bubble: {
        distance: 400,
        size: 40,
        duration: 2,
        opacity: 8,
        speed: 3
      },
      repulse: {
        distance: 100,
        duration: 0.4
      },
      push: {
        particles_nb: 4
      },
      remove: {
        particles_nb: 2
      }
    }
  },
  retina_detect: true
});

/* ----- SKILL BARS ANIMATION ----- */
function animateSkillBars() {
  const skillBars = document.querySelectorAll('.skill-progress');
  
  skillBars.forEach(bar => {
    const progress = bar.getAttribute('data-progress');
    bar.style.setProperty('--progress-width', progress + '%');
    
    // Add animate class when in viewport
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          bar.classList.add('animate');
          bar.style.width = progress + '%';
        }
      });
    }, { threshold: 0.5 });
    
    observer.observe(bar);
  });
}

// Initialize skill bars animation when DOM is loaded
document.addEventListener('DOMContentLoaded', animateSkillBars);

/* ----- 3D CARD TILT EFFECT ----- */
document.querySelectorAll('.project-box').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-15px)`;
  });
  
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
  });
});

/* ----- DOWNLOAD CV BUTTON ANIMATION ----- */
document.querySelectorAll('a[download]').forEach(downloadLink => {
  downloadLink.addEventListener('click', function(e) {
    const button = this.querySelector('button');
    if (button) {
      // Add downloading animation
      button.style.animation = 'downloadSuccess 0.6s ease';
      
      // Create a temporary success message
      const originalText = button.innerHTML;
      
      setTimeout(() => {
        button.innerHTML = '<i class="uil uil-check"></i> Downloaded!';
        button.style.background = '#28a745';
      }, 300);
      
      setTimeout(() => {
        button.innerHTML = originalText;
        button.style.background = '';
        button.style.animation = '';
      }, 2000);
    }
  });
});

// Add download success animation keyframe via style
const style = document.createElement('style');
style.textContent = `
  @keyframes downloadSuccess {
    0% { transform: scale(1); }
    50% { transform: scale(0.9); }
    100% { transform: scale(1.1); }
  }
`;
document.head.appendChild(style);

/* ----- CUSTOM CURSOR EFFECT ----- */
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
});

// Smooth follower animation
function animateFollower() {
    followerX += (mouseX - followerX) * 0.1;
    followerY += (mouseY - followerY) * 0.1;
    
    cursorFollower.style.left = followerX + 'px';
    cursorFollower.style.top = followerY + 'px';
    
    requestAnimationFrame(animateFollower);
}
animateFollower();

// Cursor hover effects
document.querySelectorAll('a, button, .btn, .icon').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'scale(1.5)';
        cursor.style.background = 'rgba(255, 255, 255, 0.5)';
        cursorFollower.style.transform = 'scale(1.5)';
    });
    
    el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'scale(1)';
        cursor.style.background = 'transparent';
        cursorFollower.style.transform = 'scale(1)';
    });
});

/* ----- PARALLAX SCROLL EFFECT ----- */
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    // Parallax for floating shapes
    document.querySelectorAll('.shape').forEach((shape, index) => {
        const speed = (index + 1) * 0.2;
        shape.style.transform = `translateY(${scrolled * speed}px)`;
    });
    
    // Parallax for featured image
    const featuredImage = document.querySelector('.featured-image');
    if (featuredImage) {
        featuredImage.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

/* ----- MAGNETIC BUTTON EFFECT ----- */
document.querySelectorAll('.btn, .project-box').forEach(button => {
    button.addEventListener('mousemove', (e) => {
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        button.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });
    
    button.addEventListener('mouseleave', () => {
        button.style.transform = 'translate(0, 0)';
    });
});

/* ----- TEXT REVEAL ANIMATION ----- */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const textObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('text-reveal');
        }
    });
}, observerOptions);

document.querySelectorAll('h1, h2, h3, p').forEach(el => {
    textObserver.observe(el);
});

/* ----- SMOOTH SCROLL WITH EASING ----- */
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

/* ----- GSAP ANIMATIONS ----- */
// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Split Text Reveal Animation
window.addEventListener('load', () => {
    // Split text for all elements with .split-text class
    const splitTextElements = document.querySelectorAll('.split-text');
    
    splitTextElements.forEach(element => {
        // Create split instance
        const splitInstance = new SplitType(element, { types: 'chars' });
        
        // Animate characters
        gsap.from(splitInstance.chars, {
            scrollTrigger: {
                trigger: element,
                start: 'top 80%',
                end: 'top 20%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            y: 100,
            rotateX: -90,
            stagger: 0.05,
            duration: 0.8,
            ease: 'back.out(1.7)'
        });
    });
});

// Horizontal Scroll Animation
const horizontalSections = document.querySelectorAll('.horizontal-scroll');

horizontalSections.forEach(section => {
    if (window.innerWidth > 768) { // Only on desktop
        const boxes = section.querySelectorAll('.project-box');
        const totalWidth = boxes.length * (boxes[0].offsetWidth + 20); // width + gap
        
        gsap.to(section, {
            x: () => -(totalWidth - section.offsetWidth),
            ease: 'none',
            scrollTrigger: {
                trigger: section.parentElement,
                start: 'top top',
                end: () => `+=${totalWidth}`,
                scrub: 1,
                pin: true,
                anticipatePin: 1,
                invalidateOnRefresh: true
            }
        });
        
        // Parallax effect on project boxes
        boxes.forEach((box, index) => {
            gsap.from(box, {
                scrollTrigger: {
                    trigger: section.parentElement,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1
                },
                y: index % 2 === 0 ? 50 : -50,
                opacity: 0.5,
                scale: 0.9
            });
        });
    }
});

// Fade-in animations for sections
gsap.utils.toArray('section').forEach(section => {
    gsap.from(section, {
        scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            end: 'top 30%',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        y: 50,
        duration: 1,
        ease: 'power2.out'
    });
});

/* ===== ALL PREMIUM ANIMATIONS ===== */

/* ----- 1. MAGNETIC BUTTON EFFECT ----- */
const magneticButtons = document.querySelectorAll('.btn, .social_icons .icon');

magneticButtons.forEach(btn => {
    btn.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        // Magnetic strength (adjust for stronger/weaker effect)
        const strength = 0.3;
        
        this.style.setProperty('--magnetic-x', `${x * strength}px`);
        this.style.setProperty('--magnetic-y', `${y * strength}px`);
        this.classList.add('magnetic-active');
    });
    
    btn.addEventListener('mouseleave', function() {
        this.style.setProperty('--magnetic-x', '0');
        this.style.setProperty('--magnetic-y', '0');
        this.classList.remove('magnetic-active');
    });
});

/* ----- 2. 3D TILT CARD EFFECT ----- */
const tiltCards = document.querySelectorAll('.project-box, .about-info, .contact-info, .skills-box');

tiltCards.forEach(card => {
    card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * -10; // Max 10 degrees
        const rotateY = ((x - centerX) / centerX) * 10;
        
        this.style.setProperty('--tilt-x', `${rotateX}deg`);
        this.style.setProperty('--tilt-y', `${rotateY}deg`);
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.setProperty('--tilt-x', '0deg');
        this.style.setProperty('--tilt-y', '0deg');
    });
});

/* ----- 3. TEXT SCRAMBLE EFFECT ----- */
class TextScramble {
    constructor(el) {
        this.el = el;
        this.chars = '!<>-_\\/[]{}—=+*^?#________';
        this.update = this.update.bind(this);
    }
    
    setText(newText) {
        const oldText = this.el.innerText;
        const length = Math.max(oldText.length, newText.length);
        const promise = new Promise((resolve) => this.resolve = resolve);
        this.queue = [];
        
        for (let i = 0; i < length; i++) {
            const from = oldText[i] || '';
            const to = newText[i] || '';
            const start = Math.floor(Math.random() * 40);
            const end = start + Math.floor(Math.random() * 40);
            this.queue.push({ from, to, start, end });
        }
        
        cancelAnimationFrame(this.frameRequest);
        this.frame = 0;
        this.update();
        return promise;
    }
    
    update() {
        let output = '';
        let complete = 0;
        
        for (let i = 0, n = this.queue.length; i < n; i++) {
            let { from, to, start, end, char } = this.queue[i];
            
            if (this.frame >= end) {
                complete++;
                output += to;
            } else if (this.frame >= start) {
                if (!char || Math.random() < 0.28) {
                    char = this.randomChar();
                    this.queue[i].char = char;
                }
                output += `<span class="char">${char}</span>`;
            } else {
                output += from;
            }
        }
        
        this.el.innerHTML = output;
        
        if (complete === this.queue.length) {
            this.resolve();
        } else {
            this.frameRequest = requestAnimationFrame(this.update);
            this.frame++;
        }
    }
    
    randomChar() {
        return this.chars[Math.floor(Math.random() * this.chars.length)];
    }
}

// Apply scramble to main heading on load
window.addEventListener('load', () => {
    setTimeout(() => {
        const mainHeading = document.querySelector('.featured-name p');
        if (mainHeading) {
            const fx = new TextScramble(mainHeading);
            const originalText = mainHeading.innerText;
            fx.setText(originalText);
        }
    }, 2500); // After preloader
});

/* ----- 4. SMOOTH PAGE TRANSITIONS ----- */
const pageTransition = document.querySelector('.page-transition');
const navLinks = document.querySelectorAll('a[href^="#"]');

navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        if (this.getAttribute('href').startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                // Activate transition
                pageTransition.classList.add('active');
                
                setTimeout(() => {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    
                    setTimeout(() => {
                        pageTransition.classList.remove('active');
                    }, 300);
                }, 400);
            }
        }
    });
});

/* ----- 5. PARALLAX DEPTH EFFECT ----- */
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    
    // Parallax for floating shapes
    const shapes = document.querySelectorAll('.floating-shapes .shape');
    shapes.forEach((shape, index) => {
        const speed = (index + 1) * 0.15;
        const yPos = -(scrollY * speed);
        shape.style.setProperty('--parallax-y', `${yPos}px`);
    });
    
    // Parallax for featured image
    const featuredImage = document.querySelector('.featured-image');
    if (featuredImage) {
        const offset = scrollY * 0.3;
        featuredImage.style.setProperty('--parallax-offset', `${offset}px`);
    }
}, { passive: true });

// Mouse parallax for background
document.addEventListener('mousemove', (e) => {
    const shapes = document.querySelectorAll('.floating-shapes .shape');
    const mouseX = (e.clientX / window.innerWidth - 0.5) * 30;
    const mouseY = (e.clientY / window.innerHeight - 0.5) * 30;
    
    shapes.forEach((shape, index) => {
        const speed = (index + 1) * 0.3;
        shape.style.setProperty('--parallax-x', `${mouseX * speed}px`);
    });
});

/* ===== NEW PAGES FUNCTIONALITY ===== */

/* ----- PORTFOLIO FILTER ----- */
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

// Ensure all items are visible on page load
portfolioItems.forEach(item => {
    item.classList.remove('hide');
});

filterButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        // Remove active class from all buttons
        filterButtons.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        this.classList.add('active');
        
        const filterValue = this.dataset.filter;
        
        portfolioItems.forEach(item => {
            if (filterValue === 'all' || item.dataset.category === filterValue) {
                item.classList.remove('hide');
                // Add animation
                gsap.from(item, {
                    opacity: 0,
                    y: 20,
                    duration: 0.5,
                    ease: 'power2.out'
                });
            } else {
                item.classList.add('hide');
            }
        });
    });
});