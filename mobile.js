'use strict';
// App-style bottom bar, shown on phones only (see mobile.css).
(() => {
  const tabs = [['top', 'Home', 'spark'], ['work', 'Work', 'grid'], ['preview', 'Try it', 'code'], ['services', 'Services', 'web'], ['contact', 'Chat', 'chat']].filter(t => document.getElementById(t[0]));
  const bar = document.createElement('nav');
  bar.className = 'tabbar'; bar.setAttribute('aria-label', 'Quick navigation');
  bar.innerHTML = tabs.map(([id, label, icon]) => `<a href="#${id}"><svg aria-hidden="true"><use href="#${icon}"/></svg>${label}</a>`).join('');
  document.body.append(bar);
  document.documentElement.classList.add('has-tabs');
  function mark() {
    let current = 'top';
    tabs.slice(1).forEach(([id]) => { if (document.getElementById(id).getBoundingClientRect().top < innerHeight * .4) current = id; });
    bar.querySelectorAll('a').forEach(a => a.classList.toggle('on', a.hash === '#' + current));
  }
  addEventListener('scroll', mark, {passive: true}); mark();
})();
