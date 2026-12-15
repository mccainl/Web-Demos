'use strict';
const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('#navigation');
function closeMenu() {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Menu openen');
}
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  navigation.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
document.addEventListener('click', event => { if (!event.target.closest('.header')) closeMenu(); });
matchMedia('(max-width: 1000px)').addEventListener('change', closeMenu);

const enquiry = document.querySelector('#enquiry-dialog');
const form = document.querySelector('#enquiry-form');
const status = form.querySelector('.form-status');
const submit = form.querySelector('[type=submit]');
let returnFocus;
document.querySelectorAll('[data-journey]').forEach(button => {
  button.addEventListener('click', () => {
    const client = button.dataset.journey === 'opdrachtgever';
    returnFocus = button;
    form.reset();
    status.textContent = '';
    submit.disabled = false;
    document.querySelector('#dialog-title').textContent = client ? 'Bespreek uw opdracht.' : 'Samenwerken met DKG.';
    document.querySelector('#dialog-description').textContent = client ? 'Welke opdracht wilt u laten uitvoeren? Vertel ons wat er nodig is.' : 'Vertel ons wat uw bedrijf doet en welke opdrachten bij u passen.';
    document.querySelector('#message-label').firstChild.textContent = client ? 'Uw opdracht' : 'Uw mogelijkheden';
    form.elements.message.placeholder = client ? 'Vertel kort over de opdracht…' : 'Vertel kort over uw bedrijf en expertise…';
    closeMenu();
    enquiry.showModal();
  });
});
function prepareEmail(sourceForm, feedback, topic) {
  const fields = new FormData(sourceForm);
  const subject = 'DKG B.V. - ' + (topic || fields.get('topic') || 'Contact');
  const body = [
    'Hallo DKG,', '',
    String(fields.get('message') || ''), '',
    'Naam: ' + String(fields.get('name') || ''),
    'Bedrijf: ' + String(fields.get('company') || ''),
    'E-mailadres: ' + String(fields.get('email') || '')
  ].join('\r\n');
  const href = 'mailto:Dkg_bv@outlook.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  feedback.textContent = 'Uw bericht staat klaar. Verstuur het vanuit uw eigen e-mailapp. ';
  const draftLink = document.createElement('a');
  draftLink.href = href;
  draftLink.textContent = 'E-mail opnieuw openen';
  feedback.append(draftLink);
  draftLink.click();
  feedback.focus({ preventScroll: true });
}
form.addEventListener('submit', event => {
  event.preventDefault();
  prepareEmail(form, status, document.querySelector('#dialog-title').textContent);
});
const contactForm = document.querySelector('#contact-form');
contactForm.addEventListener('submit', event => {
  event.preventDefault();
  prepareEmail(contactForm, contactForm.querySelector('.contact-status'));
});
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    if (dialog !== enquiry) return;
    form.reset();
    status.textContent = '';
    returnFocus?.focus({ preventScroll: true });
  });
});
document.querySelector('#privacy-button').addEventListener('click', () => document.querySelector('#privacy-dialog').showModal());

// Both pointer and keyboard/touch controls drive the same three-dimensional assembly.
const studio = document.querySelector('.connection-studio');
const stageButtons = [...document.querySelectorAll('[data-stage]')];
const descriptions = [
  'Eerst brengen we de inhoud en de verwachtingen van de opdracht in kaart.',
  'DKG brengt de opdracht en de uitvoerende partij bij elkaar.',
  'Na afstemming van de afspraken kan de uitvoering worden ingepland.'
];
stageButtons.forEach(button => button.addEventListener('click', () => {
  studio.dataset.active = button.dataset.stage;
  stageButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  document.querySelector('#studio-description').textContent = descriptions[Number(button.dataset.stage)];
}));
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(pointer: fine)');
// Content is visible without JavaScript and in reduced-motion mode.
if ('IntersectionObserver' in window && !reducedMotion.matches) {
  document.documentElement.classList.add('js-motion');
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.06 });
  document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));
  document.addEventListener('focusin', event => event.target.closest('.reveal')?.classList.add('visible'));
}
function addTilt(surface, target, type) {
  let frame = 0;
  let point;
  const reset = () => { cancelAnimationFrame(frame); frame = 0; target.style.transform = ''; };
  surface.addEventListener('pointermove', event => {
    if (reducedMotion.matches || !finePointer.matches || event.pointerType === 'touch') return;
    point = { x: event.clientX, y: event.clientY };
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const rect = surface.getBoundingClientRect();
      const x = (point.x - rect.left) / rect.width - 0.5;
      const y = (point.y - rect.top) / rect.height - 0.5;
      target.style.transform = type === 'studio'
        ? `scale(var(--rig-scale,1)) rotateX(${48 - y * 8}deg) rotateY(${x * 5}deg) rotateZ(${-28 + x * 5}deg)`
        : `rotateX(${-y * 3}deg) rotateY(${-3 + x * 4}deg)`;
    });
  }, { passive: true });
  surface.addEventListener('pointerleave', reset);
  reducedMotion.addEventListener('change', reset);
}
addTilt(document.querySelector('.hero-visual'), document.querySelector('#hero-photo'), 'photo');
addTilt(document.querySelector('.spatial-viewport'), document.querySelector('.spatial-rig'), 'studio');
reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) document.documentElement.classList.remove('js-motion');
});
