// ── NAV SCROLL ──────────────────────────────────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
});

// ── BURGER MENU ─────────────────────────────────────────
const burger    = document.getElementById('burger');
const navLinks  = document.getElementById('navLinks');
burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    burger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ── MOSAIC HERO ANIMATION ────────────────────────────────
const COLORS = ['#E8620A','#1A1A1A','#AAAAAA','#F5C518','#F0EFED','#333333','#B84D08','#0D0D0D'];
const grid   = document.getElementById('mosaicGrid');

if (grid) {
  const COLS = 8, ROWS = 8;
  const cells = [];

  for (let i = 0; i < COLS * ROWS; i++) {
    const cell = document.createElement('div');
    cell.className = 'mosaic-cell';
    cell.style.background = COLORS[Math.floor(Math.random() * COLORS.length)];
    cell.style.opacity = '0';
    grid.appendChild(cell);
    cells.push(cell);
  }

  // Staggered reveal
  cells.forEach((c, i) => {
    setTimeout(() => {
      c.style.opacity = '1';
    }, i * 18 + 200);
  });

  // Random shimmer
  setInterval(() => {
    const count = 4 + Math.floor(Math.random() * 6);
    for (let k = 0; k < count; k++) {
      const idx = Math.floor(Math.random() * cells.length);
      const cell = cells[idx];
      cell.style.transform = 'scale(0.85)';
      cell.style.opacity = '0.5';
      setTimeout(() => {
        cell.style.background = COLORS[Math.floor(Math.random() * COLORS.length)];
        cell.style.transform = 'scale(1)';
        cell.style.opacity = '1';
      }, 300);
    }
  }, 900);
}

// ── COUNTER ANIMATION ────────────────────────────────────
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1800;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

const statsSection = document.querySelector('.stats');
let countersStarted = false;

const counterObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting && !countersStarted) {
    countersStarted = true;
    document.querySelectorAll('.stats__num').forEach(animateCounter);
  }
}, { threshold: 0.4 });

if (statsSection) counterObserver.observe(statsSection);

// ── SCROLL REVEAL ────────────────────────────────────────
const revealEls = document.querySelectorAll('.step, .prod-card, .about__inner, .tile');
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  revealObserver.observe(el);
});

// ── GALLERY DRAG SCROLL ──────────────────────────────────
const strip = document.getElementById('galleryStrip');
if (strip) {
  let isDown = false, startX, scrollLeft;

  strip.addEventListener('mousedown', e => {
    isDown = true;
    strip.style.cursor = 'grabbing';
    startX = e.pageX - strip.offsetLeft;
    scrollLeft = strip.scrollLeft;
  });
  strip.addEventListener('mouseleave', () => { isDown = false; strip.style.cursor = 'grab'; });
  strip.addEventListener('mouseup',    () => { isDown = false; strip.style.cursor = 'grab'; });
  strip.addEventListener('mousemove', e => {
    if (!isDown) return;
    e.preventDefault();
    const x    = e.pageX - strip.offsetLeft;
    const walk = (x - startX) * 1.6;
    strip.scrollLeft = scrollLeft - walk;
  });

  // Touch
  let touchStartX = 0, touchScrollLeft = 0;
  strip.addEventListener('touchstart', e => {
    touchStartX    = e.touches[0].clientX;
    touchScrollLeft = strip.scrollLeft;
  });
  strip.addEventListener('touchmove', e => {
    const dx = touchStartX - e.touches[0].clientX;
    strip.scrollLeft = touchScrollLeft + dx;
  });
}

// ── CONTACT FORM ─────────────────────────────────────────
const form    = document.getElementById('contactForm');
const success = document.getElementById('formSuccess');

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name  = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const msg   = document.getElementById('message').value.trim();

    if (!name || !email || !msg) {
      alert('Por favor completá los campos requeridos.');
      return;
    }

    // Simulate send
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Enviando…';
    btn.disabled = true;

    setTimeout(() => {
      form.reset();
      btn.textContent = 'Enviar consulta →';
      btn.disabled = false;
      success.classList.add('show');
      setTimeout(() => success.classList.remove('show'), 5000);
    }, 1400);
  });
}

// ── SMOOTH ACTIVE NAV ────────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navAs    = document.querySelectorAll('.nav__links a[href^="#"]');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAs.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav__links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.45 });

sections.forEach(s => sectionObserver.observe(s));
