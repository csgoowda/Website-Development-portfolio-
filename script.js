'use strict';

// All essential content and contact links are visible without JavaScript.
function navigation(){
  const nav = document.querySelector('.nav');
  const toggle = nav.querySelector('.toggle');
  const links = nav.querySelectorAll('.links a');
  const small = matchMedia('(max-width:55rem)');
  function setOpen(value) {
    toggle.setAttribute('aria-expanded', String(value));
    toggle.setAttribute('aria-label', value ? 'Close menu' : 'Menu');
  }
  function resize(){
    setOpen(false);
    toggle.hidden = !small.matches;
  }
  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';
  toggle.addEventListener('click', () => setOpen(!isOpen()));
  nav.addEventListener('focusout', event => {
    if (event.relatedTarget && !nav.contains(event.relatedTarget)) setOpen(false);
  });
  document.addEventListener('click', event => {
    if (!toggle.contains(event.target)) setOpen(false);
  });
  nav.addEventListener('keydown', event => {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });
  small.addEventListener('change', resize);
  document.documentElement.classList.add('compact-menu');
  resize();

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const item of entries) {
        const link = [...links].find(a => a.hash === '#' + item.target.id);
        if (item.isIntersecting) link.setAttribute('aria-current','location');
        else link.removeAttribute('aria-current');
      }
    }, {rootMargin:'-24% 0px -72% 0px'});
    links.forEach(link => observer.observe(document.querySelector(link.hash)));
  }
}

function serviceLinks(){
  function expand(hash){
    const target = document.getElementById(hash.slice(1));
    if (target && target.matches('.choices details')) target.open = true;
  }
  document.querySelectorAll('.disciplines a').forEach(link => {
    link.addEventListener('click', () => expand(link.hash));
  });
  expand(location.hash);
  window.addEventListener('hashchange', () => expand(location.hash));
}

function projectStories(){
  for (const button of document.querySelectorAll('[data-case]')) {
    const dialog = document.getElementById(button.dataset.case);
    if (!dialog || !dialog.showModal) continue;
    button.addEventListener('click', () => {
      dialog.showModal();
      dialog.scrollTop = 0;
    });
    dialog.addEventListener('click',event => {
      if (event.target === dialog) dialog.close();
    });
    button.hidden = false;
  }
}

function enquiries(){
  const form = document.querySelector('#project-form');
  const service = form.querySelector('select');
  const person = form.querySelector('#client-name');
  const contact = form.querySelector('#client-contact');
  const details = form.querySelector('#project-details');
  const error = form.querySelector('#error');
  const backup = form.querySelector('#backup');
  const status = form.querySelector('#status');
  const draft = form.querySelector('#draft');
  const chatURL = document.querySelector('#whatsapp').href.split('?')[0];
  const fields = [service, person, details];

  function resetNotice(){
    error.hidden = true;
    backup.hidden = true;
    draft.value = '';
    for (const field of fields) {
      field.removeAttribute('aria-invalid');
      field.removeAttribute('aria-describedby');
    }
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    resetNotice();
    const bad = fields.find(field => !field.value.trim());
    if (bad) {
      error.textContent = bad === service ? 'Choose a service, or select “Not sure yet”.' :
        bad === person ? 'Enter your name.' : 'Tell us a little about your project.';
      error.hidden = false;
      (bad === service ? bad.parentElement : bad).insertAdjacentElement('afterend', error);
      bad.setAttribute('aria-invalid','true');
      bad.setAttribute('aria-describedby','error');
      bad.focus();
      return;
    }
    const message = [
      'Hello WEBBROS, I’d like to discuss a project.', '',
      'Name: ' + person.value.trim(),
      'Service: ' + service.selectedOptions[0].textContent,
      ...(contact.value.trim() ? ['Phone / email: ' + contact.value.trim()] : []),
      '',details.value.trim()
    ].join('\n');
    const destination = new URL(chatURL);
    destination.searchParams.set('text', message);
    draft.value = message;
    backup.hidden = false;
    if (destination.href.length > 1900) {
      status.textContent = 'Your brief is long. Copy the draft, open the chat and paste it there.';
    } else {
      status.textContent = 'If WhatsApp didn’t open, copy the draft and paste it into the chat.';
      window.open(destination.href, '_blank', 'noopener,noreferrer');
    }
    backup.scrollIntoView({block:'nearest'});
  });
  form.querySelector('fieldset').addEventListener('input',resetNotice);
  form.querySelector('#copy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(draft.value);
      status.textContent = 'Draft copied. Paste it into WhatsApp to send.';
    } catch {
      draft.focus();
      draft.select();
      status.textContent = 'Your draft is selected. Use Copy on your device.';
    }
  });
  form.noValidate = true;
  form.querySelector('fieldset').disabled = false;
  form.hidden = false;
  for (const link of document.querySelectorAll('[data-brief]')) {
    link.href = '#project-form';
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      if (link.dataset.brief) service.value = link.dataset.brief;
      resetNotice();
      requestAnimationFrame(() => form.querySelector('h3').focus({preventScroll:true}));
    });
  }
}

function glass(){
  if (!matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches) return;
  const intro = document.querySelector('.intro');
  const object = intro.querySelector('.object');
  let frame;
  function tilt(x,y){
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      object.style.setProperty('--tilt-x', x + 'deg');
      object.style.setProperty('--tilt-y', y + 'deg');
    });
  }
  intro.addEventListener('pointermove',event => {
    const bounds = intro.getBoundingClientRect();
    tilt(((event.clientX-bounds.left)/bounds.width-.5)*15, (.5-(event.clientY-bounds.top)/bounds.height)*13);
  },{passive:true});
  intro.addEventListener('pointerleave',() => tilt(0,0));
}

for (const setup of [enquiries,navigation,serviceLinks,projectStories,glass]) {
  try { setup(); } catch (error) { console.warn(setup.name, error); }
}
document.getElementById('year').textContent = new Date().getFullYear();
