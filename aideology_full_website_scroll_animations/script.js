/* ─── CURSOR ─────────────────────────────────────────────── */
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let mx = -100, my = -100, rx = -100, ry = -100;
const trailDots = [];
// create trail elements
for (let i = 0; i < 8; i++) {
  const d = document.createElement('div');
  d.className = 'cursor-dot';
  document.body.appendChild(d);
  trailDots.push({el: d, x: -100, y: -100});
}
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
(function animCursor() {
  rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
  cursor.style.left = mx + 'px'; cursor.style.top = my + 'px';
  ring.style.left  = rx + 'px'; ring.style.top  = ry + 'px';
  // update trail positions
  let prevX = mx, prevY = my;
  trailDots.forEach(dot => {
    dot.x += (prevX - dot.x) * 0.2;
    dot.y += (prevY - dot.y) * 0.2;
    dot.el.style.transform = `translate(${dot.x}px, ${dot.y}px)`;
    dot.el.style.opacity = '0.3';
    prevX = dot.x;
    prevY = dot.y;
  });
  requestAnimationFrame(animCursor);
})();
document.querySelectorAll('a, button, .work-card, .service-item, .social-icon, .about-feat').forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
});

/* ─── NAV SCROLL ─────────────────────────────────────────── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
});

/* ─── HAMBURGER ──────────────────────────────────────────── */
const ham = document.getElementById('hamburger');
const mob = document.getElementById('mobileMenu');
ham.addEventListener('click', () => {
  ham.classList.toggle('open');
  mob.classList.toggle('open');
});
document.querySelectorAll('.mobile-link').forEach(l => {
  l.addEventListener('click', () => { ham.classList.remove('open'); mob.classList.remove('open'); });
});

/* ─── SCROLL REVEAL ──────────────────────────────────────── */
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
}, { threshold: 0.1 });
revealEls.forEach(el => observer.observe(el));

/* ─── WORK CARD TILT ─────────────────────────────────────── */
document.querySelectorAll('.work-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width  - 0.5;
    const y = (e.clientY - r.top)  / r.height - 0.5;
    card.style.transform = `translateY(-6px) scale(1.01) rotateX(${-y*5}deg) rotateY(${x*5}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ─── MODAL ──────────────────────────────────────────────── */
const projects = {
  1: { title: 'UrbanPulse — Brand Launch Campaign', desc: 'A full-scale AI-generated brand film that drove a 340% increase in social engagement within the first week of launch. Produced in 5 days from concept to delivery using our proprietary AI pipeline and human creative direction.' },
  2: { title: 'NovaBite — Product Reveal', desc: 'Dynamic product reveal video with AI-generated motion graphics for a food & beverage brand re-launch. The campaign reached 1.2M impressions across Instagram and YouTube Shorts.' },
  3: { title: 'LuxeHome — Digital Campaign', desc: 'A 30-second AI ad series designed for Instagram Reels and YouTube Shorts, featuring photorealistic AI-generated lifestyle visuals that drove a 28% lift in e-commerce conversions.' },
  4: { title: 'TechVault — Performance Ad', desc: 'High-conversion performance video ad created in 48 hours using our AI rapid prototyping pipeline. Achieved 3.8x ROAS in the first month of campaign run.' },
  5: { title: 'Vestige — Identity & Launch Film', desc: 'Complete visual identity and cinematic launch film for an emerging fashion brand. The AI-powered fashion film was shortlisted at a regional creative awards event.' },
};
const overlay = document.getElementById('modalOverlay');
const mTitle  = document.getElementById('modalTitle');
const mDesc   = document.getElementById('modalDesc');
document.querySelectorAll('.work-card').forEach(card => {
  card.addEventListener('click', () => {
    const id = card.dataset.modal;
    const p = projects[id];
    if (p) { mTitle.textContent = p.title; mDesc.textContent = p.desc; }
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});
function closeModal() { overlay.classList.remove('open'); document.body.style.overflow = ''; }
document.getElementById('modalClose').addEventListener('click', closeModal);
overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* ─── FORM SUBMIT ────────────────────────────────────────── */
document.getElementById('submitBtn').addEventListener('click', () => {
  const msg = document.getElementById('formMsg');
  msg.style.display = 'block';
  setTimeout(() => { msg.style.display = 'none'; }, 5000);
});

/* ─── TITLE LINE ANIMATION ──────────────────────────────── */
function wrapTitleLines(selector) {
  document.querySelectorAll(selector).forEach(title => {
    if (title.dataset.linesWrapped === 'true') return;
    const original = title.innerHTML.trim();
    const parts = original
      .replace(/<br\s*\/?>/gi, '\n')
      .split('\n')
      .map(s => s.trim())
      .filter(Boolean);
    if (!parts.length) return;
    title.innerHTML = parts.map(part => `<span class="line"><span>${part}</span></span>`).join('');
    title.dataset.linesWrapped = 'true';
    requestAnimationFrame(() => title.classList.add('is-ready'));
  });
}
wrapTitleLines('.hero-title, .section-title');

/* ─── REVEAL VARIATIONS ─────────────────────────────────── */
const revealPattern = ['up', 'left', 'right', 'zoom'];
revealEls.forEach((el, i) => {
  if (!el.dataset.reveal) {
    const choice = revealPattern[i % revealPattern.length];
    if (choice !== 'up') el.dataset.reveal = choice;
  }
  if (!el.style.transitionDelay) {
    el.style.transitionDelay = `${(i % 5) * 0.06}s`;
  }
});

/* ─── PAGE PROGRESS ─────────────────────────────────────── */
const pageProgress = document.getElementById('pageProgress');
function updatePageProgress() {
  const scrollTop = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const width = max > 0 ? (scrollTop / max) * 100 : 0;
  pageProgress.style.width = `${width}%`;
}
updatePageProgress();
window.addEventListener('scroll', updatePageProgress, { passive: true });
window.addEventListener('resize', updatePageProgress);

/* ─── PARALLAX ON SCROLL ────────────────────────────────── */
const parallaxTargets = [
  { el: document.querySelector('.hero-bg-glow'), speed: 0.16 },
  ...Array.from(document.querySelectorAll('.tag')).map(el => ({ el, speed: 0.035 })),
  ...Array.from(document.querySelectorAll('.hero-eyebrow, .tag')).map(el => ({ el, speed: 0.035 })),
].filter(item => item.el);

let ticking = false;
function runParallax() {
  const scrollY = window.scrollY;
  parallaxTargets.forEach(({ el, speed }) => {
    const rect = el.getBoundingClientRect();
    const inView = rect.bottom > 0 && rect.top < window.innerHeight;
    if (!inView) return;
    const offset = (scrollY + rect.top - window.innerHeight / 2) * speed;
    const base = el.classList.contains('visible') ? 0 : 18;
    el.style.transform = `translate3d(0, ${offset * -1 + base}px, 0)`;
  });
  ticking = false;
}
window.addEventListener('scroll', () => {
  if (!ticking && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.requestAnimationFrame(runParallax);
    ticking = true;
  }
}, { passive: true });
window.addEventListener('load', runParallax);

/* ─── MAGNETIC BUTTONS ──────────────────────────────────── */
document.querySelectorAll('.nav-cta, .btn-submit').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const r = btn.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    btn.style.transform = `translate(${x * 0.08}px, ${y * 0.08}px)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
  });
});
