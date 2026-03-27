/* ============================================
   PRAJAKTA KALE PORTFOLIO — SCRIPT.JS
   Futuristic interactivity & animations
   ============================================ */

// ---- NAVBAR SCROLL ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// ---- HAMBURGER MENU ----
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('active');
});
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
  });
});

// ---- ACTIVE NAV LINK ----
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  sections.forEach(sec => {
    const top = sec.offsetTop - 120;
    const bottom = top + sec.offsetHeight;
    if (scrollY >= top && scrollY < bottom) {
      navAnchors.forEach(a => {
        a.classList.remove('active');
        if (a.getAttribute('href') === `#${sec.id}`) a.classList.add('active');
      });
    }
  });
}, { passive: true });

// ---- TYPEWRITER EFFECT ----
const phrases = [
  'Software QA Engineer',
  'Manual Testing Expert',
  'Automation Engineer',
  'API Testing Specialist',
  'ISTQB Certified Tester',
  'Azure DevOps Champion',
];
let phraseIdx = 0, charIdx = 0, deleting = false;
const typeEl = document.getElementById('typewriter');

function type() {
  const current = phrases[phraseIdx];
  if (!deleting) {
    typeEl.textContent = current.slice(0, ++charIdx);
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(type, 2000);
      return;
    }
    setTimeout(type, 70);
  } else {
    typeEl.textContent = current.slice(0, --charIdx);
    if (charIdx === 0) {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      setTimeout(type, 300);
      return;
    }
    setTimeout(type, 40);
  }
}
type();

// ---- PARTICLE CANVAS ----
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

let particles = [];
const PARTICLE_COUNT = 80;

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 1.5 + 0.3;
    this.speedX = (Math.random() - 0.5) * 0.4;
    this.speedY = (Math.random() - 0.5) * 0.4;
    const c = Math.random();
    if (c < 0.5) this.color = `rgba(0,245,255,${Math.random() * 0.6 + 0.2})`;
    else if (c < 0.8) this.color = `rgba(124,58,237,${Math.random() * 0.5 + 0.2})`;
    else this.color = `rgba(247,37,133,${Math.random() * 0.4 + 0.1})`;
    this.life = 1;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
  }
}

for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

function drawConnections() {
  const maxDist = 100;
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < maxDist) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(0,245,255,${(1 - dist / maxDist) * 0.08})`;
        ctx.lineWidth = 0.5;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  drawConnections();
  requestAnimationFrame(animateParticles);
}
animateParticles();

// Mouse interaction
let mouse = { x: null, y: null };
window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });

// ---- SCROLL REVEAL ----
function addRevealClasses() {
  const revealTargets = [
    { selector: '.section-header', cls: 'reveal' },
    { selector: '.about-text', cls: 'reveal-left' },
    { selector: '.stats-grid', cls: 'reveal-right' },
    { selector: '.skill-bars', cls: 'reveal-left' },
    { selector: '.tech-grid', cls: 'reveal-right' },
    { selector: '.timeline-item', cls: 'reveal' },
    { selector: '.project-card', cls: 'reveal' },
    { selector: '.cert-card', cls: 'reveal' },
    { selector: '.value-card', cls: 'reveal' },
    { selector: '.contact-info', cls: 'reveal-left' },
    { selector: '.contact-form', cls: 'reveal-right' },
  ];
  revealTargets.forEach(({ selector, cls }) => {
    document.querySelectorAll(selector).forEach(el => {
      if (!el.classList.contains('reveal') &&
          !el.classList.contains('reveal-left') &&
          !el.classList.contains('reveal-right')) {
        el.classList.add(cls);
      }
    });
  });
}
addRevealClasses();

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el));

// ---- SKILL BARS ----
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-fill').forEach(bar => {
        const w = bar.dataset.width;
        bar.style.width = w + '%';
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const skillSection = document.querySelector('.skill-bars');
if (skillSection) skillObserver.observe(skillSection);

// ---- STATS COUNTER ----
function animateCount(el, target, duration = 1500) {
  let start = 0;
  const step = target / (duration / 16);
  const suffix = el.dataset.suffix || '';
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = target + suffix;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start) + suffix;
    }
  }, 16);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stat-number').forEach(el => {
        animateCount(el, parseInt(el.dataset.count));
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const statsGrid = document.querySelector('.stats-grid');
if (statsGrid) statsObserver.observe(statsGrid);

// ---- CONTACT FORM ----
const form = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
const submitBtn = document.getElementById('submitBtn');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<span>Sending... ⏳</span>';
  setTimeout(() => {
    submitBtn.innerHTML = '<span>Sent! ✅</span>';
    formSuccess.style.display = 'block';
    form.reset();
    setTimeout(() => {
      submitBtn.innerHTML = '<span>Send Message 🚀</span>';
      submitBtn.disabled = false;
      formSuccess.style.display = 'none';
    }, 5000);
  }, 1500);
});

// ---- SMOOTH HOVER GLOW ON CARDS ----
document.querySelectorAll('.glass-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotX = ((y - centerY) / centerY) * 4;
    const rotY = ((x - centerX) / centerX) * -4;
    card.style.transform = `perspective(600px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ---- CURSOR GLOW ----
const cursorGlow = document.createElement('div');
cursorGlow.style.cssText = `
  position: fixed; pointer-events: none; z-index: 9999;
  width: 300px; height: 300px;
  background: radial-gradient(circle, rgba(0,245,255,0.06) 0%, transparent 70%);
  border-radius: 50%;
  transform: translate(-50%, -50%);
  transition: opacity 0.3s;
  mix-blend-mode: screen;
`;
document.body.appendChild(cursorGlow);

window.addEventListener('mousemove', e => {
  cursorGlow.style.left = e.clientX + 'px';
  cursorGlow.style.top = e.clientY + 'px';
});

// ---- SCROLL TOP BUTTON ----
const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '↑';
scrollTopBtn.title = 'Back to top';
scrollTopBtn.style.cssText = `
  position: fixed; bottom: 2rem; right: 2rem; z-index: 999;
  width: 44px; height: 44px; border-radius: 50%;
  background: linear-gradient(135deg, #00f5ff, #7c3aed);
  color: white; border: none; cursor: pointer;
  font-size: 1.2rem; font-weight: bold;
  box-shadow: 0 4px 20px rgba(0,245,255,0.3);
  opacity: 0; transition: opacity 0.3s, transform 0.3s;
  display: flex; align-items: center; justify-content: center;
`;
document.body.appendChild(scrollTopBtn);
scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
window.addEventListener('scroll', () => {
  scrollTopBtn.style.opacity = window.scrollY > 400 ? '1' : '0';
  scrollTopBtn.style.transform = window.scrollY > 400 ? 'scale(1)' : 'scale(0.8)';
}, { passive: true });

// ---- GRID LINES BACKGROUND (HERO) ----
const heroSection = document.getElementById('home');
const gridOverlay = document.createElement('div');
gridOverlay.style.cssText = `
  position: absolute; inset: 0; pointer-events: none;
  background-image:
    linear-gradient(rgba(0,245,255,0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0,245,255,0.03) 1px, transparent 1px);
  background-size: 60px 60px;
  mask-image: linear-gradient(to bottom, transparent, rgba(0,0,0,0.5) 20%, rgba(0,0,0,0.5) 80%, transparent);
  z-index: 0;
`;
heroSection.style.position = 'relative';
heroSection.insertBefore(gridOverlay, heroSection.firstChild);

console.log('%c🚀 Prajakta Kale Portfolio', 'color:#00f5ff;font-size:18px;font-weight:900;');
console.log('%cBuilt with ❤️ | QA Engineer & Detail Perfectionist', 'color:#7c3aed;font-size:12px;');
