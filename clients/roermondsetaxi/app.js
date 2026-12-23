(() => {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const reduced = typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: true };
  const menuButton = $('.menu-toggle');
  const menu = $('#mobile-menu');
  if (!menuButton || !menu) return;
  function closeMenu() { menu.hidden = true; menuButton.setAttribute('aria-expanded', 'false'); menuButton.setAttribute('aria-label', 'Menu openen'); }
  menuButton.addEventListener('click', () => { const open = menu.hidden; menu.hidden = !open; menuButton.setAttribute('aria-expanded', String(open)); menuButton.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen'); });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { closeMenu(); menuButton.focus(); } });
  const scene = $('.scene');
  const hero = $('.hero');
  const pause = $('.motion-control');
  if (!scene || !hero || !pause) return;
  let paused = false, inView = true, frame = 0, last = 0, pointerX = 0, pointerY = 0, travel = 0;
  function resetMotion() { scene.style.setProperty('--scene-x', '0px'); scene.style.setProperty('--scene-y', '0px'); scene.style.setProperty('--travel', '0px'); }
  function canMove() { return !paused && !reduced.matches && inView && !document.hidden; }
  function tick(now) {
    frame = 0;
    if (!canMove()) return;
    if (now - last > 32) {
      const touch = window.matchMedia('(pointer: coarse)').matches;
      const drift = Math.sin(now / 4500) * (touch ? 1 : 3);
      scene.style.setProperty('--scene-x', `${(pointerX + drift).toFixed(2)}px`);
      scene.style.setProperty('--scene-y', `${(pointerY + Math.cos(now / 5500) * 1.3).toFixed(2)}px`);
      scene.style.setProperty('--travel', `${travel.toFixed(1)}px`);
      last = now;
    }
    frame = requestAnimationFrame(tick);
  }
  function syncMotion() { if (frame) { cancelAnimationFrame(frame); frame = 0; } if (canMove()) frame = requestAnimationFrame(tick); }
  hero.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || !canMove()) return; const b = hero.getBoundingClientRect(); pointerX = (e.clientX / b.width - .5) * 12; pointerY = ((e.clientY - b.top) / b.height - .5) * 6; });
  hero.addEventListener('pointerleave', () => { pointerX = 0; pointerY = 0; });
  pause.addEventListener('click', () => { paused = !paused; pause.setAttribute('aria-pressed', String(paused)); pause.textContent = paused ? 'Beweging hervatten' : 'Beweging pauzeren'; if (paused) resetMotion(); syncMotion(); });
  function updateTravel() { travel = Math.min(300, Math.max(0, -hero.getBoundingClientRect().top)); }
  document.addEventListener('scroll', () => { if (inView) updateTravel(); }, { passive: true });
  document.addEventListener('visibilitychange', syncMotion);
  function onReducedChange() { resetMotion(); syncMotion(); }
  if (typeof reduced.addEventListener === 'function') reduced.addEventListener('change', onReducedChange);
  else if (typeof reduced.addListener === 'function') reduced.addListener(onReducedChange);
  updateTravel();
  if ('IntersectionObserver' in window) {
    const sceneObserver = new IntersectionObserver(entries => { inView = entries[0].isIntersecting; syncMotion(); });
    sceneObserver.observe(hero);
    if (!reduced.matches) {
      const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target); } }), { threshold: .12 });
      document.querySelectorAll('.introduction,.section-heading,.care-heading,.timeline article,.faq-section>div:first-child,.closing-content').forEach(el => { el.classList.add('reveal-ready'); revealObserver.observe(el); });
    }
  }
  syncMotion();
  const services = {
  "region": {
    "kicker": "DICHTBIJ. GOED GEREGELD.",
    "title": "Regulier taxivervoer.",
    "description": "Snel en veilig van A naar B binnen Roermond en alle omliggende dorpen en steden.",
    "preview": "Van A naar B.",
    "position": "50% 65%",
    "scale": 1
  },
  "airport": {
    "kicker": "EEN ONTSPANNEN BEGIN VAN JE REIS.",
    "title": "Luchthavenvervoer (Airport Service).",
    "description": "Begin je vakantie of zakenreis ontspannen. Wij brengen je stipt op tijd naar onder andere Eindhoven Airport, Maastricht Aachen Airport, Düsseldorf, Weeze, Schiphol en Brussel.",
    "preview": "Ontspannen vertrekken.",
    "previewDescription": "Naar Eindhoven, Maastricht Aachen, Düsseldorf, Weeze, Schiphol of Brussel.",
    "position": "35% 52%",
    "scale": 1.12
  },
  "business": {
    "kicker": "RUIMTE VOOR JOUW WERKDAG.",
    "title": "Zakelijk vervoer.",
    "description": "Representatief en comfortabel vervoer voor jou en je zakelijke relaties, zodat je onderweg rustig kunt doorwerken.",
    "preview": "Zakelijk op weg.",
    "position": "72% 45%",
    "scale": 1.16
  },
  "care": {
    "kicker": "MET GEDULD EN AANDACHT.",
    "title": "Zorgvervoer.",
    "description": "Betrouwbaar, geduldig en veilig vervoer van en naar het ziekenhuis, de huisarts of andere zorginstellingen.",
    "preview": "Zorgzaam onderweg.",
    "position": "48% 58%",
    "scale": 1.06
  }
};
  document.querySelectorAll('[data-service]').forEach(button => button.addEventListener('click', () => {
    const data = services[button.dataset.service];
    if (!data) return;
    document.querySelectorAll('[data-service]').forEach(other => other.setAttribute('aria-pressed', String(other.dataset.service === button.dataset.service)));
    $('#service-kicker').textContent = data.kicker;
    $('#service-title').textContent = data.title;
    $('#service-description').textContent = data.description;
    $('#choice-name').textContent = data.preview;
    $('#choice-description').textContent = data.previewDescription || data.description;
    $('.choice-preview img').style.objectPosition = data.position;
    const photo = $('.service-image img');
    photo.style.objectPosition = data.position;
    photo.style.transform = 'scale(' + data.scale + ')';
    const copy = $('.service-copy');
    copy.classList.remove('changing');
    requestAnimationFrame(() => copy.classList.add('changing'));
  }));
})();
