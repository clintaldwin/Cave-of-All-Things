/*
 * animations.js
 * The Cave of All Things
 * Scroll-triggered animations, reading progress bar, ambient particle system,
 * parallax, and chapter theme auto-transition logic.
 */

'use strict';

function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
}

function initReadingProgress() {
  const bar = document.getElementById('reading-progress');
  if (!bar) return;
  function update() {
    const scrollTop = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (docH > 0 ? Math.min((scrollTop / docH) * 100, 100) : 0) + '%';
  }
  window.addEventListener('scroll', update, { passive: true });
  update();
}

function initParallax() {
  const els = document.querySelectorAll('[data-parallax]');
  if (!els.length) return;
  window.addEventListener('scroll', () => {
    const sy = window.scrollY;
    els.forEach(el => {
      const speed = parseFloat(el.dataset.parallax) || 0.3;
      el.style.transform = `translateY(${sy * speed}px)`;
    });
  }, { passive: true });
}

function applyChapterTheme(chapterId) {
  const caveChapters = [3,4,5,6,7,8,9];
  const isVoid = caveChapters.includes(chapterId);
  if (isVoid && !ThemeManager.isCaveMode()) {
    ThemeManager.transitionToCave();
    restartParticles('mote');
  } else if (!isVoid && ThemeManager.isCaveMode()) {
    ThemeManager.transitionToMedieval();
    restartParticles('ember');
  }
}

let particleCanvas, particleCtx;
let particles = [];
let particleMode = 'ember';

function initParticles() {
  particleCanvas = document.getElementById('particle-canvas');
  if (!particleCanvas) {
    particleCanvas = document.createElement('canvas');
    particleCanvas.id = 'particle-canvas';
    document.body.appendChild(particleCanvas);
  }
  particleCtx = particleCanvas.getContext('2d');
  resizeCanvas();
  window.addEventListener('resize', () => resizeCanvas());
  particleMode = ThemeManager.isCaveMode() ? 'mote' : 'ember';
  for (let i = 0; i < 20; i++) particles.push(createParticle(true));
  animateParticles();
}

function resizeCanvas() {
  if (!particleCanvas) return;
  particleCanvas.width = window.innerWidth;
  particleCanvas.height = window.innerHeight;
}

function restartParticles(mode) { particleMode = mode; particles = []; }

function createParticle(randomY) {
  const isEmber = particleMode === 'ember';
  const emberColors = ['#e87c2a','#c9a84c','#8b1a1a','#ff9944'];
  const moteColors  = ['#00e5ff','#4a7fa5','#d4e8ff','#6aafd5'];
  return {
    x: Math.random() * window.innerWidth,
    y: randomY ? Math.random() * window.innerHeight : window.innerHeight + 10,
    size: isEmber ? Math.random() * 2.5 + 0.5 : Math.random() * 3 + 1,
    speedY: isEmber ? -(Math.random() * 0.6 + 0.3) : -(Math.random() * 0.4 + 0.15),
    speedX: (Math.random() - 0.5) * 0.4,
    opacity: Math.random() * 0.6 + 0.2,
    life: Math.random(),
    maxLife: Math.random() * 0.4 + 0.6,
    drift: (Math.random() - 0.5) * 0.008,
    color: isEmber
      ? emberColors[Math.floor(Math.random() * emberColors.length)]
      : moteColors[Math.floor(Math.random() * moteColors.length)],
  };
}

function animateParticles() {
  if (!particleCtx) return;
  particleCtx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
  if (particles.length < 25 && Math.random() < 0.04) particles.push(createParticle(false));
  particles = particles.filter(p => {
    p.x += p.speedX + p.drift;
    p.y += p.speedY;
    p.life += 0.003;
    p.drift += (Math.random() - 0.5) * 0.002;
    const alpha = p.life < 0.1
      ? (p.life / 0.1) * p.opacity
      : p.life > p.maxLife
        ? Math.max(0, (1 - (p.life - p.maxLife) / 0.3) * p.opacity)
        : p.opacity;
    if (alpha <= 0 || p.y < -20) return false;
    particleCtx.save();
    particleCtx.globalAlpha = alpha;
    const r = particleMode === 'ember' ? p.size * 2 : p.size * 3;
    const grad = particleCtx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
    grad.addColorStop(0, p.color);
    grad.addColorStop(1, 'transparent');
    particleCtx.fillStyle = grad;
    particleCtx.beginPath();
    particleCtx.arc(p.x, p.y, r, 0, Math.PI * 2);
    particleCtx.fill();
    particleCtx.restore();
    return true;
  });
  requestAnimationFrame(animateParticles);
}

function typewrite(el, text, speed = 40) {
  el.textContent = '';
  el.classList.remove('done');
  let i = 0;
  function tick() {
    if (i < text.length) { el.textContent += text[i++]; setTimeout(tick, speed + Math.random() * 20); }
    else el.classList.add('done');
  }
  tick();
}

document.addEventListener('DOMContentLoaded', () => {
  initScrollAnimations();
  initReadingProgress();
  initParallax();
  if (!document.body.classList.contains('no-particles')) initParticles();
});