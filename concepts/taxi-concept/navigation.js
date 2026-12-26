/* Progressive enhancement. No tracking, storage, requests or external dependencies. */
(() => {
  'use strict';
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.querySelector('#mobile-menu');
  function closeMenu() {
    if (!menu || !toggle) return;
    menu.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Menu openen');
  }
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = menu.hidden;
      menu.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
    });
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !menu.hidden) { closeMenu(); toggle.focus(); }
    });
    if (typeof matchMedia === 'function') {
      const desktop = matchMedia('(min-width: 901px)');
      if (desktop.addEventListener) desktop.addEventListener('change', event => { if (event.matches) closeMenu(); });
    }
  }

  const serviceMenu = document.querySelector('.nav-services');
  if (serviceMenu) {
    document.addEventListener('click', event => {
      if (!serviceMenu.contains(event.target)) serviceMenu.open = false;
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && serviceMenu.open) {
        serviceMenu.open = false;
        serviceMenu.querySelector('summary').focus();
      }
    });
    serviceMenu.addEventListener('focusout', event => {
      if (!serviceMenu.contains(event.relatedTarget)) serviceMenu.open = false;
    });
  }

  const form = document.querySelector('#booking-form');
  if (form) {
    const params = new URLSearchParams(location.search);
    const airports = new Set(['Eindhoven Airport', 'Maastricht Aachen Airport', 'Düsseldorf Airport', 'Airport Weeze', 'Schiphol', 'Brussels Airport']);
    const destinations = new Set(['Station Roermond', 'Centrum Roermond', 'Designer Outlet Roermond']);
    const services = new Set(['region', 'airport', 'business', 'care']);
    const airport = params.get('airport');
    const destination = params.get('destination');
    const service = params.get('service');
    if (services.has(service)) form.elements.namedItem('service').value = service;
    if (airports.has(airport)) {
      form.elements.namedItem('destination').value = airport;
      form.elements.namedItem('service').value = 'airport';
    } else if (destinations.has(destination)) {
      form.elements.namedItem('destination').value = destination;
    }
  }

  const hero = document.querySelector('.hero');
  const scene = document.querySelector('.hero-image');
  const pause = document.querySelector('.motion-control');
  if (!hero || !scene || !pause || typeof matchMedia !== 'function') return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = false, inView = true, frame = 0, last = 0, x = 0, y = 0;
  const reset = () => {
    scene.style.setProperty('--scene-x', '0px');
    scene.style.setProperty('--scene-y', '0px');
  };
  const canMove = () => !paused && !reduced.matches && inView && !document.hidden;
  function tick(now) {
    frame = 0;
    if (!canMove()) return;
    if (now - last >= 32) {
      scene.style.setProperty('--scene-x', (x + Math.sin(now / 6000) * 2).toFixed(2) + 'px');
      scene.style.setProperty('--scene-y', (y + Math.cos(now / 7000)).toFixed(2) + 'px');
      last = now;
    }
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    if (canMove()) frame = requestAnimationFrame(tick);
    else reset();
  }
  hero.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || !canMove()) return;
    const bounds = hero.getBoundingClientRect();
    x = ((event.clientX - bounds.left) / bounds.width - .5) * 8;
    y = ((event.clientY - bounds.top) / bounds.height - .5) * 4;
  }, {passive: true});
  hero.addEventListener('pointerleave', () => { x = 0; y = 0; });
  pause.addEventListener('click', () => {
    paused = !paused;
    pause.setAttribute('aria-pressed', String(paused));
    pause.textContent = paused ? 'Beweging hervatten' : 'Beweging pauzeren';
    sync();
  });
  document.addEventListener('visibilitychange', sync);
  if (reduced.addEventListener) reduced.addEventListener('change', sync);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => { inView = entries[0].isIntersecting; sync(); });
    observer.observe(hero);
  }
  sync();
})();
