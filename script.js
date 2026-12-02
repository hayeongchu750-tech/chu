/* ══════════════════════════════════════════
   APPLE STORE CLONE — PORTFOLIO JAVASCRIPT
   추하영 포트폴리오 2024
   ══════════════════════════════════════════ */

'use strict';

/* ── NAV: Scroll glassmorphism effect ── */
const globalNav = document.getElementById('globalNav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 10) {
    globalNav.style.borderBottomColor = 'rgba(0,0,0,0.12)';
  } else {
    globalNav.style.borderBottomColor = 'rgba(0,0,0,0.08)';
  }
});

/* ── MOBILE MENU ── */
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
let menuOpen = false;

menuBtn.addEventListener('click', () => {
  menuOpen = !menuOpen;
  mobileMenu.classList.toggle('open', menuOpen);
  // Animate hamburger to X
  const spans = menuBtn.querySelectorAll('span');
  if (menuOpen) {
    spans[0].style.transform = 'translateY(6.5px) rotate(45deg)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'translateY(-6.5px) rotate(-45deg)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});

function closeMobileMenu() {
  menuOpen = false;
  mobileMenu.classList.remove('open');
  const spans = menuBtn.querySelectorAll('span');
  spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
}
window.closeMobileMenu = closeMobileMenu;

/* ── CAROUSEL CONTROLS ── */
document.querySelectorAll('.carousel-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const carouselId = btn.dataset.carousel;
    const track = document.getElementById(`${carouselId}Track`);
    if (!track) return;

    const cardW = parseInt(getComputedStyle(document.documentElement)
      .getPropertyValue('--card-w')) || 400;
    const gap = parseInt(getComputedStyle(document.documentElement)
      .getPropertyValue('--card-gap')) || 20;
    const step = cardW + gap;

    if (btn.classList.contains('next')) {
      track.scrollBy({ left: step, behavior: 'smooth' });
    } else {
      track.scrollBy({ left: -step, behavior: 'smooth' });
    }
  });
});

/* ── SCROLL REVEAL ANIMATION ── */
const revealElements = document.querySelectorAll(
  '.card, .skill-card, .exp-card, .stat-pill, .shelf-header, .hero-inner, .contact-inner'
);

// Add reveal class
revealElements.forEach((el, i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = `${(i % 6) * 60}ms`;
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealElements.forEach(el => observer.observe(el));

/* ── SKILL BAR ANIMATION ── */
const skillFills = document.querySelectorAll('.skill-fill');

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target;
      const targetWidth = fill.style.width;
      fill.style.width = '0';
      setTimeout(() => { fill.style.width = targetWidth; }, 100);
      skillObserver.unobserve(fill);
    }
  });
}, { threshold: 0.5 });

skillFills.forEach(fill => {
  const target = fill.style.width;
  fill.dataset.target = target;
  fill.style.width = '0';
  skillObserver.observe(fill);
});

/* ── ACTIVE NAV LINK HIGHLIGHT ── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.style.opacity = link.getAttribute('href') === `#${id}` ? '1' : '0.65';
        link.style.fontWeight = link.getAttribute('href') === `#${id}` ? '600' : '400';
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

/* ── CARD TILT EFFECT (subtle 3D) ── */
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotX = ((y - cy) / cy) * -4;
    const rotY = ((x - cx) / cx) * 4;
    card.style.transform = `scale(1.015) perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.4s cubic-bezier(0.25, 0.1, 0.25, 1), box-shadow 0.4s ease';
  });

  card.addEventListener('mouseenter', () => {
    card.style.transition = 'transform 0.1s ease, box-shadow 0.3s ease';
  });
});

/* ── SMOOTH SCROLL with offset for fixed nav ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 60;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ── FOOTER YEAR ── */
const copyEl = document.querySelector('.footer-copy');
if (copyEl) {
  copyEl.textContent = copyEl.textContent.replace('2024', new Date().getFullYear());
}

console.log('🍎 추하영 포트폴리오 — Apple Store 스타일로 로드 완료!');
