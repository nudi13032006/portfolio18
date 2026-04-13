/* =============================================
   NUDI C — PORTFOLIO · MAIN JAVASCRIPT
   ============================================= */

'use strict';

// ─── BUBBLE CURSOR ───
(function () {
  const canvas = document.getElementById('bubbleCanvas');
  const ctx = canvas.getContext('2d');
  let W, H;
  const bubbles = [];
  let mouse = { x: -200, y: -200 };

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', resize);
  resize();

  document.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    for (let i = 0; i < 2; i++) {
      bubbles.push(createBubble(e.clientX, e.clientY));
    }
  });

  function createBubble(x, y) {
    return {
      x, y,
      r: Math.random() * 8 + 2,
      alpha: Math.random() * 0.5 + 0.3,
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2 - 1.5,
      life: 1,
      decay: Math.random() * 0.025 + 0.012,
      hue: Math.floor(Math.random() * 60 + 180), // cyan → purple range
    };
  }

  // Cursor glow ring
  let cursorVisible = false;
  document.addEventListener('mouseenter', () => cursorVisible = true);
  document.addEventListener('mouseleave', () => cursorVisible = false);

  function drawCursor() {
    if (!cursorVisible) return;
    // outer ring
    ctx.beginPath();
    ctx.arc(mouse.x, mouse.y, 18, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(0, 212, 255, 0.5)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    // inner dot
    ctx.beginPath();
    ctx.arc(mouse.x, mouse.y, 3, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0, 212, 255, 0.9)';
    ctx.fill();
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    drawCursor();

    for (let i = bubbles.length - 1; i >= 0; i--) {
      const b = bubbles[i];
      b.life -= b.decay;
      b.x += b.vx;
      b.y += b.vy;
      b.r *= 0.97;

      if (b.life <= 0 || b.r < 0.5) {
        bubbles.splice(i, 1);
        continue;
      }

      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
      grad.addColorStop(0, `hsla(${b.hue}, 100%, 75%, ${b.alpha * b.life})`);
      grad.addColorStop(1, `hsla(${b.hue}, 100%, 55%, 0)`);
      ctx.fillStyle = grad;
      ctx.fill();
    }

    if (bubbles.length > 400) bubbles.splice(0, bubbles.length - 400);
    requestAnimationFrame(animate);
  }
  animate();
})();

// ─── TYPEWRITER ───
(function () {
  const el = document.getElementById('typewriter');
  if (!el) return;
  const texts = [
    'ISE Student @ VVCE',
    'AI Enthusiast',
    'Android Developer',
    'Problem Solver',
    'Future Innovator',
  ];
  let ti = 0, ci = 0, deleting = false;
  const speed = 80, deleteSpeed = 40, pause = 2000;

  function type() {
    const current = texts[ti];
    if (!deleting) {
      el.textContent = current.slice(0, ++ci);
      if (ci === current.length) {
        deleting = true;
        setTimeout(type, pause);
        return;
      }
    } else {
      el.textContent = current.slice(0, --ci);
      if (ci === 0) {
        deleting = false;
        ti = (ti + 1) % texts.length;
      }
    }
    setTimeout(type, deleting ? deleteSpeed : speed);
  }
  type();
})();

// ─── NAVBAR SCROLL ───
(function () {
  const nav = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-link');

  function onScroll() {
    // Scrolled class
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }

    // Active link
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 150) {
        current = s.getAttribute('id');
      }
    });
    links.forEach(l => {
      l.classList.toggle('active', l.dataset.section === current);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// ─── HAMBURGER / MOBILE MENU ───
(function () {
  const btn = document.getElementById('hamburger');
  const menu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    btn.classList.toggle('open');
    menu.classList.toggle('open');
  });

  mobileLinks.forEach(l => {
    l.addEventListener('click', () => {
      btn.classList.remove('open');
      menu.classList.remove('open');
    });
  });
})();

// ─── SCROLL REVEAL ───
(function () {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e, idx) => {
        if (e.isIntersecting) {
          setTimeout(() => {
            e.target.classList.add('visible');
          }, idx * 80);
          observer.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  reveals.forEach(r => observer.observe(r));
})();

// ─── SKILL BAR ANIMATIONS ───
(function () {
  const bars = document.querySelectorAll('.skill-bar-fill');
  const gpaBars = document.querySelectorAll('.gpa-bar');

  function animateBars(entries, observer) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const width = el.dataset.width;
        setTimeout(() => {
          el.style.width = width + '%';
        }, 200);
        observer.unobserve(el);
      }
    });
  }

  const barObserver = new IntersectionObserver(animateBars, { threshold: 0.3 });
  bars.forEach(b => {
    b.style.width = '0%';
    barObserver.observe(b);
  });

  const gpaObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const width = el.dataset.width;
        setTimeout(() => { el.style.width = width + '%'; }, 400);
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  gpaBars.forEach(b => gpaObserver.observe(b));
})();

// ─── SMOOTH SCROLL ───
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ─── CONTACT FORM ───
(function () {
  const form = document.getElementById('contact-form');
  const successMsg = document.getElementById('form-success');
  const submitBtn = document.getElementById('form-submit-btn');
  const submitText = document.getElementById('submit-text');

  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Basic validation
    const inputs = form.querySelectorAll('input, textarea');
    let valid = true;
    inputs.forEach(input => {
      input.style.borderColor = '';
      if (!input.value.trim()) {
        input.style.borderColor = '#ef4444';
        valid = false;
      }
    });

    if (!valid) {
      submitBtn.style.animation = 'shake 0.4s ease';
      setTimeout(() => { submitBtn.style.animation = ''; }, 400);
      return;
    }

    // Simulate sending
    submitText.textContent = '⏳ Sending...';
    submitBtn.disabled = true;

    setTimeout(() => {
      form.reset();
      submitBtn.disabled = false;
      submitText.textContent = 'Send Message 🚀';
      successMsg.classList.add('show');
      setTimeout(() => successMsg.classList.remove('show'), 5000);
    }, 1800);
  });
})();

// ─── PARALLAX HERO VISUAL ───
(function () {
  const visual = document.querySelector('.hero-visual');
  if (!visual) return;

  document.addEventListener('mousemove', (e) => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / cx * 10;
    const dy = (e.clientY - cy) / cy * 10;
    visual.style.transform = `translate(${dx * 0.3}px, ${dy * 0.3}px)`;
  });
})();

// ─── PROFILE JSON TYPING EFFECT ───
(function () {
  const codeEl = document.getElementById('profile-json');
  if (!codeEl) return;

  const fullText = codeEl.textContent;
  codeEl.textContent = '';

  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      let i = 0;
      const interval = setInterval(() => {
        if (i < fullText.length) {
          codeEl.textContent += fullText[i];
          i++;
        } else {
          clearInterval(interval);
        }
      }, 12);
      observer.disconnect();
    }
  }, { threshold: 0.5 });

  observer.observe(codeEl);
})();

// ─── STAT COUNTER ANIMATION ───
(function () {
  const counters = document.querySelectorAll('.stat-number');

  function animateCount(el) {
    const target = parseFloat(el.textContent.replace(/[^\d.]/g, ''));
    const suffix = el.textContent.replace(/[\d.]/g, '');
    const duration = 1500;
    const step = 60;
    const increment = target / (duration / step);
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        el.textContent = target % 1 !== 0 ? target.toFixed(1) + suffix : Math.floor(target) + suffix;
        clearInterval(timer);
      } else {
        el.textContent = target % 1 !== 0 ? current.toFixed(1) + suffix : Math.floor(current) + suffix;
      }
    }, step);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
})();

// ─── KEYBOARD SHAKE ANIMATION ───
const style = document.createElement('style');
style.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20%, 60% { transform: translateX(-6px); }
    40%, 80% { transform: translateX(6px); }
  }
`;
document.head.appendChild(style);

// ─── PROJECT CARD 3D TILT ───
(function () {
  const cards = document.querySelectorAll('.project-card-inner');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rotX = ((y - cy) / cy) * -6;
      const rotY = ((x - cx) / cx) * 6;
      card.style.transform = `translateY(-8px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();

// ─── INITIAL REVEAL FOR HERO ───
(function () {
  const heroReveals = document.querySelectorAll('.hero-section .reveal');
  heroReveals.forEach((el, i) => {
    setTimeout(() => {
      el.classList.add('visible');
    }, i * 150 + 100);
  });
})();

// ─── PAGE LOAD GLITCH EFFECT ON HERO NAME ───
(function () {
  const name = document.querySelector('.hero-name');
  if (!name) return;
  
  const glitchStyle = document.createElement('style');
  glitchStyle.textContent = `
    @keyframes glitch-1 {
      0% { clip-path: inset(0 0 85% 0); transform: translate(-4px, 0); }
      20% { clip-path: inset(30% 0 50% 0); transform: translate(4px, 0); }
      40% { clip-path: inset(60% 0 20% 0); transform: translate(-2px, 0); }
      60% { clip-path: inset(80% 0 5% 0); transform: translate(2px, 0); }
      80% { clip-path: inset(10% 0 75% 0); transform: translate(-4px, 0); }
      100% { clip-path: inset(0 0 0 0); transform: translate(0, 0); }
    }
    .hero-name.glitch::before {
      content: attr(data-text);
      position: absolute;
      color: #00d4ff;
      animation: glitch-1 0.4s ease;
      opacity: 0.7;
    }
    .hero-name { position: relative; }
  `;
  document.head.appendChild(glitchStyle);
  
  // Occasional glitch
  function doGlitch() {
    name.classList.add('glitch');
    name.setAttribute('data-text', name.textContent);
    setTimeout(() => name.classList.remove('glitch'), 450);
    setTimeout(doGlitch, Math.random() * 8000 + 6000);
  }
  setTimeout(doGlitch, 3000);
})();

console.log('%c[NC] Portfolio Loaded ✓', 'color: #00d4ff; font-family: monospace; font-size: 14px; font-weight: bold;');
