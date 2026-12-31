'use strict';
(() => {
  const kinds = {
    Gym: ['Stronger starts here.', 'Book a free trial', 'Training floor\nMembership plans\nTrainers'],
    'Café': ['Fresh, hot, ready.', 'See the menu', 'Coffee\nSnacks\nToday’s specials'],
    Shop: ['Find your favourite.', 'Shop now', 'New arrivals\nBest sellers\nOffers'],
    Clinic: ['Care close to you.', 'Book a visit', 'Services\nDoctors\nTimings'],
    Salon: ['Look your best.', 'Book a slot', 'Hair\nSkin\nBridal'],
    School: ['Learn with confidence.', 'Enquire now', 'Courses\nFaculty\nAdmissions']
  };
  const fonts = {Modern: 'Arial,sans-serif', Elegant: 'Georgia,serif', Rounded: '"Trebuchet MS",Verdana,sans-serif', Bold: 'Impact,"Arial Black",sans-serif'};
  const looks = {
    Midnight: {colour: '#00e9fb', theme: 'Dark', font: 'Modern', layout: 'Card', radius: '18'},
    Sunrise: {colour: '#ffb938', theme: 'Light', font: 'Rounded', layout: 'Centre', radius: '28'},
    Royal: {colour: '#7b4dff', theme: 'Dark', font: 'Elegant', layout: 'Centre', radius: '6'},
    Power: {colour: '#ff6b57', theme: 'Dark', font: 'Bold', layout: 'Left', radius: '0'}
  };
  const start = () => ({name: '', kind: 'Gym', head: kinds.Gym[0], cta: kinds.Gym[1], items: kinds.Gym[2], about: 'Tell visitors who you are and why they should come.', phone: '', colour: '#00e9fb', font: 'Modern', layout: 'Left', theme: 'Light', view: 'Phone', radius: '14', showAbout: true, showContact: true});
  let s = start(), img = {logo: '', cover: ''};
  try { s = {...s, ...JSON.parse(localStorage.getItem('wb-maker'))}; } catch {}

  const css = `.mk-site{container-type:inline-size;background:#fff;color:#14203d;text-align:left;overflow-wrap:anywhere;line-height:1.45}.mk-site.Dark{background:#0d1220;color:#fff}.mk-site *{box-sizing:border-box;margin:0;color:inherit}.mk-site header{display:flex;justify-content:space-between;align-items:center;gap:.6rem;padding:.9rem 1.2rem;font-weight:700}.mk-brand{display:flex;align-items:center;gap:.5rem}.mk-brand img{max-height:2.2rem;max-width:5rem}.mk-site nav{font-size:.75rem;opacity:.65;white-space:nowrap}.mk-hero{padding:3rem 1.4rem;background:var(--a) center/cover;color:var(--on)}.mk-hero.photo{color:#fff}.mk-hero h4{font-size:2.1rem;line-height:1.08}.mk-hero b{display:inline-block;margin-top:1.4rem;padding:.75rem 1.3rem;border-radius:var(--r);background:#fff;color:#14203d;font-size:.9rem}.Centre .mk-hero{text-align:center}.Card .mk-hero{margin:0 .9rem;border-radius:var(--r)}.mk-list{display:grid;gap:.75rem;padding:1.4rem 1.2rem}.mk-list div{padding:1.1rem;border-radius:var(--r);background:#8892a81c;font-weight:700}.mk-list div:before{content:"";display:block;width:1.8rem;height:4px;margin-bottom:.8rem;background:var(--a)}.mk-site p{padding:.2rem 1.4rem 1.8rem;opacity:.75}.mk-site footer{padding:1.2rem 1.4rem;background:var(--a);color:var(--on);font-weight:700}@container(min-width:30rem){.mk-list{grid-template-columns:repeat(3,1fr)}.mk-hero{padding:4.5rem 2.2rem}.mk-hero h4{font-size:3rem;max-width:14em}.Centre .mk-hero h4{margin-inline:auto}}`;
  const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  const field = (k, label, tag = 'input', extra = '') => `<label>${label}<${tag} data-k="${k}" ${extra}>${tag === 'input' ? '' : `</${tag}>`}</label>`;
  const chips = (k, label, list) => `<fieldset><legend>${label}</legend><div class="mk-chips">${list.map(v => `<label><input type="radio" name="mk-${k}" data-k="${k}" value="${v}"><span>${v}</span></label>`).join('')}</div></fieldset>`;
  const upload = (k, label) => `<label class="mk-up">+ ${label}<input type="file" accept="image/*" data-img="${k}"></label>`;
  const swatches = ['#00e9fb', '#ffb938', '#ff6b57', '#8ad12f', '#7b4dff', '#0b6b53'].map((c, i) => `<label><input type="radio" name="mk-colour" data-k="colour" value="${c}" aria-label="Colour ${i + 1}"><span style="background:${c}"></span></label>`).join('');

  const sec = document.createElement('section');
  sec.className = 'wrap section maker'; sec.id = 'preview';
  sec.innerHTML = `<style>${css}</style><div class="mk-head"><h2>See your <em>website.</em></h2><p>Three quick steps. Watch it change as you go.</p></div>
    <div class="mk-panel"><div class="mk-tabs">${['Brand', 'Style', 'Text'].map((t, i) => `<button type="button" data-tab="${i}" aria-pressed="${!i}">${t}</button>`).join('')}</div>
    <div class="mk-page">${field('name', 'Business name', 'input', 'maxlength="40" placeholder="Type your business name"')}${chips('kind', 'Business type', Object.keys(kinds))}<div class="mk-two">${upload('logo', 'Add logo')}${upload('cover', 'Add photo')}</div></div>
    <div class="mk-page" hidden><fieldset><legend>One-tap looks</legend><div class="mk-chips">${Object.keys(looks).map(n => `<button type="button" data-look="${n}">${n}</button>`).join('')}</div></fieldset><fieldset><legend>Colour</legend><div class="mk-colours">${swatches}<input type="color" data-k="colour" aria-label="Pick any colour"></div></fieldset>${chips('font', 'Font', Object.keys(fonts))}${chips('layout', 'Layout', ['Left', 'Centre', 'Card'])}${chips('theme', 'Theme', ['Light', 'Dark'])}${field('radius', 'Corner roundness', 'input', 'type="range" min="0" max="30"')}</div>
    <div class="mk-page" hidden>${field('head', 'Headline', 'input', 'maxlength="70"')}${field('cta', 'Button text', 'input', 'maxlength="30"')}${field('items', 'Cards, one per line', 'textarea', 'rows="3" maxlength="200"')}${field('about', 'About your business', 'textarea', 'rows="3" maxlength="300"')}${field('phone', 'Phone number', 'input', 'type="tel" maxlength="20"')}<div class="mk-two">${field('showAbout', 'Show about', 'input', 'type="checkbox"')}${field('showContact', 'Show contact', 'input', 'type="checkbox"')}</div></div>
    <a class="pill bright" target="_blank" rel="noopener noreferrer">Send to WEBBROS</a>
    <p class="mk-note">Tip: tap any headline in the preview and type.</p><p class="mk-note" role="status">Attach your logo and photo in the WhatsApp chat.</p></div>
    <div class="mk-stage"><div class="mk-bar">${chips('view', 'Preview size', ['Phone', 'Desktop'])}<div><button type="button" data-do="surprise">Surprise me</button><button type="button" data-do="reset">Reset</button><button type="button" data-do="save">Download</button></div></div><div class="mk-frame"></div></div>`;
  document.querySelector('#services').before(sec);
  const q = x => sec.querySelector(x), note = q('.mk-note');

  function site() {
    const n = parseInt(s.colour.slice(1), 16), on = ((n >> 16) * 299 + (n >> 8 & 255) * 587 + (n & 255) * 114) / 1000 > 140 ? '#0b1733' : '#fff';
    const cover = img.cover ? `background-image:linear-gradient(#0008,#0008),url(${img.cover})` : '';
    return `<div class="mk-site ${s.theme} ${s.layout}" style="--a:${esc(s.colour)};--on:${on};--r:${+s.radius}px;font-family:${esc(fonts[s.font])}"><header><span class="mk-brand">${img.logo ? `<img src="${img.logo}" alt="Logo">` : ''}<span contenteditable="plaintext-only" data-edit="name">${esc(s.name || 'Your business')}</span></span><nav>About · Contact</nav></header><div class="mk-hero ${img.cover ? 'photo' : ''}" style="${cover}"><h4 contenteditable="plaintext-only" data-edit="head">${esc(s.head)}</h4><b contenteditable="plaintext-only" data-edit="cta">${esc(s.cta)}</b></div><div class="mk-list">${s.items.split('\n').filter(x => x.trim()).slice(0, 6).map(x => `<div>${esc(x)}</div>`).join('')}</div>${s.showAbout ? `<p contenteditable="plaintext-only" data-edit="about">${esc(s.about)}</p>` : ''}${s.showContact ? `<footer>Call ${esc(s.phone || 'your number')}</footer>` : ''}</div>`;
  }
  function render() {
    q('.mk-frame').className = 'mk-frame ' + s.view;
    q('.mk-frame').innerHTML = site();
    share();
  }
  function share() {
    const lines = ['Hello WEBBROS, I designed a website preview.', ...[['Business', s.name], ['Type', s.kind], ['Headline', s.head], ['Button', s.cta], ['Sections', s.items.replace(/\n/g, ', ')], ['Colour', s.colour], ['Style', `${s.font}, ${s.layout}, ${s.theme}`], ['Phone', s.phone]].filter(x => x[1]).map(x => x.join(': '))];
    q('a.pill').href = 'https://wa.me/918861898538?text=' + encodeURIComponent(lines.join('\n'));
    try { localStorage.setItem('wb-maker', JSON.stringify(s)); } catch {}
  }
  const sync = () => sec.querySelectorAll('[data-k]').forEach(el => { const v = s[el.dataset.k]; if (el.type === 'checkbox') el.checked = v; else if (el.type === 'radio') el.checked = el.value === v; else el.value = v; });
  sec.addEventListener('input', e => {
    const el = e.target, k = el.dataset.k;
    if (!k) return;
    const old = s.kind;
    s[k] = el.type === 'checkbox' ? el.checked : el.value;
    if (k === 'colour') sync();
    if (k === 'kind') { ['head', 'cta', 'items'].forEach((key, i) => { if (s[key] === kinds[old][i]) s[key] = kinds[s.kind][i]; }); sync(); }
    render();
  });
  sec.addEventListener('change', e => {
    const key = e.target.dataset.img, file = key && e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/') || file.size > 5e6) { note.textContent = 'Choose an image smaller than 5 MB.'; return; }
    const reader = new FileReader();
    reader.onload = () => { img[key] = reader.result; e.target.parentElement.classList.add('done'); render(); };
    reader.readAsDataURL(file);
  });
  const any = list => list[Math.floor(Math.random() * list.length)];
  sec.addEventListener('click', e => {
    const tab = e.target.dataset.tab;
    if (tab) sec.querySelectorAll('.mk-page').forEach((page, i) => { page.hidden = i != tab; sec.querySelectorAll('[data-tab]')[i].setAttribute('aria-pressed', i == tab); });
    const look = looks[e.target.dataset.look];
    if (look) { Object.assign(s, look); sync(); render(); }
    if (e.target.matches('a.pill')) party(e.target);
    const act = e.target.dataset.do;
    if (act === 'surprise') Object.assign(s, {colour: any(['#00e9fb', '#ffb938', '#ff6b57', '#8ad12f', '#7b4dff', '#0b6b53']), font: any(Object.keys(fonts)), layout: any(['Left', 'Centre', 'Card']), theme: any(['Light', 'Dark']), radius: String(any([0, 8, 16, 28]))});
    if (act === 'reset') { s = start(); img = {logo: '', cover: ''}; sec.querySelectorAll('[type=file]').forEach(f => { f.value = ''; f.parentElement.classList.remove('done'); }); }
    if (act === 'save') {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>My website preview</title><style>body{margin:0}${css}</style>${site().replace(/ contenteditable="plaintext-only" data-edit="\w+"/g, '')}`], {type: 'text/html'}));
      a.download = 'my-website-preview.html'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    }
    if (act) { sync(); render(); }
  });
  q('.mk-frame').addEventListener('input', e => {
    const k = e.target.dataset.edit;
    if (!k) return;
    s[k] = e.target.textContent.slice(0, k === 'about' ? 300 : 70);
    sync(); share();
  });
  q('.mk-frame').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); e.target.blur(); } });
  function party(button) {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    const box = button.getBoundingClientRect();
    for (let i = 0; i < 40; i++) {
      const bit = document.createElement('i');
      bit.className = 'confetti';
      bit.style.cssText = `left:${box.left + box.width / 2}px;top:${box.top}px;background:hsl(${i * 37} 90% 60%)`;
      document.body.append(bit);
      bit.animate([{transform: 'none'}, {transform: `translate(${Math.random() * 360 - 180}px,${Math.random() * -260}px) rotate(540deg)`, opacity: 0}], {duration: 900 + Math.random() * 500, easing: 'ease-out'}).onfinish = () => bit.remove();
    }
  }
  sync(); render();

  // A statement that lights up word by word as you scroll.
  const say = document.createElement('section');
  say.className = 'wrap section';
  say.innerHTML = '<p class="say">' + 'A gym visitor wants to book a trial. A café guest wants to find a dish. We build for that moment.'.split(' ').map(w => `<span>${w}</span>`).join(' ') + '</p>';
  document.querySelector('#process').before(say);
  const words = [...say.querySelectorAll('span')];
  function light() {
    const p = (innerHeight * .85 - say.firstChild.getBoundingClientRect().top) / (innerHeight * .5);
    words.forEach((w, i) => w.classList.toggle('on', i < p * words.length));
  }
  addEventListener('scroll', light, {passive: true}); light();

  if (matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches) {
    const glow = document.createElement('div');
    glow.className = 'glow'; document.body.append(glow);
    addEventListener('pointermove', e => glow.style.translate = `${e.clientX}px ${e.clientY}px`, {passive: true});
  }
})();

// Keep the floating chat button from covering the hero links or the builder.
(() => {
  const button = document.querySelector('.float-wa');
  if (!button || !('IntersectionObserver' in window)) return;
  const busy = new Set();
  const watch = new IntersectionObserver(list => {
    list.forEach(e => e.isIntersecting ? busy.add(e.target) : busy.delete(e.target));
    button.classList.toggle('off', busy.size > 0);
  }, {rootMargin: '-20% 0px -20% 0px'});
  document.querySelectorAll('.hero,#preview,#contact').forEach(el => watch.observe(el));
})();

// Point visitors to the builder from the menu and the top section.
(() => {
  const menu = document.querySelector('#menu');
  const actions = document.querySelector('.actions');
  if (!document.querySelector('#preview')) return;
  menu.insertAdjacentHTML('beforeend', '<a href="#preview">Try it</a>');
  actions.insertAdjacentHTML('beforeend', '<a class="pill outline" href="#preview">Try your website</a>');
})();

// Phones show a compact preview; this opens it full size.
(() => {
  const maker = document.querySelector('#preview');
  if (!maker) return;
  const button = document.createElement('button');
  button.type = 'button'; button.className = 'mk-big'; button.textContent = 'Show full preview';
  button.addEventListener('click', () => {
    button.textContent = maker.classList.toggle('big') ? 'Make preview smaller' : 'Show full preview';
  });
  maker.querySelector('.mk-frame').after(button);
})();
