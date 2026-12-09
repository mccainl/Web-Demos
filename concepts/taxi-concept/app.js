(() => {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const menuButton = $('.menu-toggle');
  const menu = $('#mobile-menu');
  function closeMenu() { menu.hidden = true; menuButton.setAttribute('aria-expanded', 'false'); menuButton.setAttribute('aria-label', 'Menu openen'); }
  menuButton.addEventListener('click', () => { const open = menu.hidden; menu.hidden = !open; menuButton.setAttribute('aria-expanded', String(open)); menuButton.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen'); });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { closeMenu(); menuButton.focus(); } });
  const scene = $('.scene');
  const hero = $('.hero');
  const pause = $('.motion-control');
  let paused = false, inView = true, frame = 0, last = 0, pointerX = 0, pointerY = 0;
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
      const travel = Math.min(300, Math.max(0, -hero.getBoundingClientRect().top));
      scene.style.setProperty('--travel', `${travel.toFixed(1)}px`);
      last = now;
    }
    frame = requestAnimationFrame(tick);
  }
  function syncMotion() { if (frame) { cancelAnimationFrame(frame); frame = 0; } if (canMove()) frame = requestAnimationFrame(tick); }
  hero.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || !canMove()) return; const b = hero.getBoundingClientRect(); pointerX = (e.clientX / b.width - .5) * 12; pointerY = ((e.clientY - b.top) / b.height - .5) * 6; });
  hero.addEventListener('pointerleave', () => { pointerX = 0; pointerY = 0; });
  pause.addEventListener('click', () => { paused = !paused; pause.setAttribute('aria-pressed', String(paused)); pause.textContent = paused ? 'Beweging hervatten' : 'Beweging pauzeren'; if (paused) resetMotion(); syncMotion(); });
  document.addEventListener('visibilitychange', syncMotion);
  reduced.addEventListener('change', () => { resetMotion(); syncMotion(); });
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
    region: { value: 'Regiorit', kicker: 'DICHTBIJ. GOED GEREGELD.', title: 'Uw dagelijkse plannen. Een prettige rit.', description: 'Naar het station, een afspraak of een avond uit. Bespreek uw vertrekpunt en het gewenste tijdstip, dan stemt de chauffeur de rit met u af.', cta: 'Plan een regiorit', position: '50% 65%', scale: 1 },
    airport: { value: 'Luchthavenrit', kicker: 'UW VAKANTIE BEGINT BIJ DE VOORDEUR.', title: 'Alle aandacht voor uw vertrek.', description: 'Een vroege vlucht of juist laat weer thuis? Stem de vertrektijd, uw bagage en het ophaalpunt vooraf af. Zo begint uw reis met een duidelijk plan.', cta: 'Plan een luchthavenrit', position: '35% 52%', scale: 1.12 },
    business: { value: 'Zakelijke rit', kicker: 'UW AGENDA. UW RITME.', title: 'Onderweg naar uw volgende afspraak.', description: 'Een klantbezoek, een zakelijke afspraak of vervoer voor uw gast. Bespreek uw planning en wensen rechtstreeks met de chauffeur.', cta: 'Plan een zakelijke rit', position: '72% 45%', scale: 1.16 }
  };
  let selected = 'region';
  document.querySelectorAll('[data-service]').forEach(button => button.addEventListener('click', () => {
    selected = button.dataset.service;
    const data = services[selected];
    document.querySelectorAll('[data-service]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.service === selected)));
    $('#service-kicker').textContent = data.kicker;
    $('#service-title').textContent = data.title;
    $('#service-description').textContent = data.description;
    $('#service-cta').textContent = data.cta;
    $('#service').value = data.value;
    const previews = {region: ['Even de stad in.', 'Een afspraak, het station of een avond uit. Van deur tot deur.'], airport: ['Ontspannen vertrekken.', 'Stem uw vertrek, bagage en ophaalpunt vooraf af.'], business: ['Ruimte voor uw dag.', 'Naar een afspraak of met een gast. Uw planning staat centraal.']};
    $('#choice-name').textContent = previews[selected][0];
    $('#choice-description').textContent = previews[selected][1];
    $('.choice-preview img').style.objectPosition = data.position;
    const photo = $('.service-image img'); photo.style.objectPosition = data.position; photo.style.transform = `scale(${data.scale})`;
    const copy = $('.service-copy'); copy.classList.remove('changing'); requestAnimationFrame(() => copy.classList.add('changing'));
  }));
  document.querySelectorAll('#service-cta,#choice-cta').forEach(link => link.addEventListener('click', () => { if (selected === 'airport' && !$('#destination').value.trim()) $('#destination').value = 'Schiphol'; }));

})();
