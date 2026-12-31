'use strict';
(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const add = (parent, tag, cls, html = '', where = 'beforeend') => {
    const el = document.createElement(tag); el.className = cls; el.innerHTML = html;
    el.setAttribute('aria-hidden', 'true'); parent.insertAdjacentElement(where, el); return el;
  };
  const bar = add(document.body, 'div', 'progress');
  const steps = $('.steps');
  function scroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max ? scrollY / max : 0})`;
    const top = steps.getBoundingClientRect().top;
    steps.style.setProperty('--line-p', Math.min(1, Math.max(0, (innerHeight * .9 - top) / (innerHeight * .5))));
  }
  addEventListener('scroll', scroll, {passive: true}); scroll();
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;

  if (!location.hash) {
    const loader = add(document.body, 'div', 'loader', '<img src="assets/wb.webp" alt="">');
    setTimeout(() => loader.remove(), 2000);
  }
  document.documentElement.classList.add('anim');

  if ('IntersectionObserver' in window) {
    const seen = new IntersectionObserver(list => list.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); }
    }), {threshold: .12});
    $$('.section-top,.cases article,.service-title,.choices details,.steps li,.about .split>div,.direct,#project-form,.faq details').forEach((el, i) => {
      el.classList.add('reveal'); el.style.transitionDelay = (i % 4) * 90 + 'ms'; seen.observe(el);
    });
  }

  // Constellation behind the hero; paused when off screen.
  const hero = $('.hero'), canvas = add(hero, 'canvas', 'stars', '', 'afterbegin'), ctx = canvas.getContext('2d');
  let w, h, dots, visible = true, frame = 0, mouse = {x: -999, y: -999};
  function size() {
    const r = Math.min(devicePixelRatio || 1, 2);
    w = hero.clientWidth; h = hero.clientHeight;
    canvas.width = w * r; canvas.height = h * r; ctx.setTransform(r, 0, 0, r, 0, 0);
    dots = Array.from({length: w < 700 ? 35 : 80}, () => ({x: Math.random() * w, y: Math.random() * h, a: Math.random() * .4 - .2, b: Math.random() * .4 - .2}));
  }
  function line(a, b, d, max) {
    if (d > max) return;
    ctx.strokeStyle = `rgba(0,233,251,${(1 - d / max) * .35})`;
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
  }
  function draw() {
    ctx.clearRect(0, 0, w, h); ctx.fillStyle = '#00e9fb99';
    dots.forEach((p, i) => {
      p.x = (p.x + p.a + w) % w; p.y = (p.y + p.b + h) % h;
      ctx.fillRect(p.x, p.y, 2, 2);
      for (let j = i + 1; j < dots.length; j++) line(p, dots[j], Math.hypot(p.x - dots[j].x, p.y - dots[j].y), 110);
      line(p, mouse, Math.hypot(p.x - mouse.x, p.y - mouse.y), 190);
    });
    frame = visible ? requestAnimationFrame(draw) : 0;
  }
  size(); draw(); addEventListener('resize', () => { if (hero.clientWidth !== w) size(); });
  if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => {
    visible = e.isIntersecting; if (visible && !frame) draw();
  }).observe(hero);
  hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(); mouse = {x: e.clientX - r.left, y: e.clientY - r.top}; });
  hero.addEventListener('pointerleave', () => mouse = {x: -999, y: -999});

  if (!matchMedia('(pointer:fine)').matches) return;
  const follow = (el, fn, reset) => {
    el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); fn((e.clientX - r.left) / r.width - .5, (e.clientY - r.top) / r.height - .5); });
    el.addEventListener('pointerleave', reset);
  };
  $$('.poster').forEach(p => follow(p, (x, y) => {
    p.style.setProperty('--ry', x * 9 + 'deg'); p.style.setProperty('--rx', y * -9 + 'deg');
    p.style.setProperty('--gx', (x + .5) * 100 + '%'); p.style.setProperty('--gy', (y + .5) * 100 + '%');
  }, () => { p.style.setProperty('--rx', '0deg'); p.style.setProperty('--ry', '0deg'); }));
  $$('.pill').forEach(b => follow(b, (x, y) => b.style.translate = `${x * 10}px ${y * 8}px`, () => b.style.translate = ''));
})();
