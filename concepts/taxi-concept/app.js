/* Ride requests stay in this page until the visitor chooses to open WhatsApp. */
(() => {
  'use strict';
  const form = document.querySelector('#booking-form');
  if (!form) return;
  const fields = document.querySelector('#booking-fields');
  const review = document.querySelector('#booking-review');
  const summary = document.querySelector('#booking-summary');
  const send = document.querySelector('#booking-send');
  const error = document.querySelector('#booking-error');
  const date = form.elements.namedItem('date');
  const time = form.elements.namedItem('time');
  const service = form.elements.namedItem('service');
  const serviceNames = new Map([
    ['region', 'Regulier taxivervoer'], ['airport', 'Luchthavenvervoer'],
    ['business', 'Zakelijk vervoer'], ['care', 'Zorgvervoer']
  ]);
  function dutchNow() {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Amsterdam', year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    }).formatToParts(new Date());
    const part = name => parts.find(item => item.type === name).value;
    return part('year') + '-' + part('month') + '-' + part('day') + 'T' + part('hour') + ':' + part('minute');
  }
  function invalidateReview() {
    form.hidden = false;
    review.hidden = true;
    send.removeAttribute('href');
    summary.replaceChildren();
    error.hidden = true;
    date.setCustomValidity('');
    time.setCustomValidity('');
  }
  function fail(message, input) {
    error.textContent = message;
    error.hidden = false;
    input.focus();
  }
  form.addEventListener('input', invalidateReview);
  form.addEventListener('change', invalidateReview);
  form.addEventListener('submit', event => {
    event.preventDefault();
    invalidateReview();
    const now = dutchNow();
    date.min = now.slice(0, 10);
    if (!form.reportValidity()) return;
    const clean = name => form.elements.namedItem(name).value.trim().replace(/\s+/gu, ' ');
    const pickup = clean('pickup');
    const destination = clean('destination');
    const name = clean('name');
    if (!pickup) return fail('Vul je ophaaladres in.', form.elements.namedItem('pickup'));
    if (!destination) return fail('Vul je bestemming in.', form.elements.namedItem('destination'));
    if (!name) return fail('Vul je naam in.', form.elements.namedItem('name'));
    if ((date.value + 'T' + time.value) <= now) {
      time.setCustomValidity('Kies een datum en tijd in de toekomst (Nederlandse tijd).');
      time.reportValidity();
      return;
    }
    if (!serviceNames.has(service.value)) return fail('Kies een soort vervoer.', service);
    const passengers = clean('passengers');
    if (!/^[1-8]$/.test(passengers)) return fail('Kies het aantal personen (1 tot en met 8).', form.elements.namedItem('passengers'));
    const readableDate = date.value.split('-').reverse().join('-');
    const rows = [
      ['Ophaaladres', pickup], ['Bestemming', destination],
      ['Datum en tijd', readableDate + ' om ' + time.value + ' (Nederlandse tijd)'],
      ['Personen', passengers], ['Vervoer', serviceNames.get(service.value)], ['Naam', name]
    ];
    rows.forEach(([label, value]) => {
      const term = document.createElement('dt');
      const detail = document.createElement('dd');
      term.textContent = label;
      detail.textContent = value;
      summary.append(term, detail);
    });
    const message = 'Ritaanvraag via Roermondsetaxi.nl\n\n' + rows.map(([label, value]) => label + ': ' + value).join('\n') + '\n\nGraag ontvang ik de ritprijs en een bevestiging van beschikbaarheid. Deze aanvraag is nog geen bevestigde reservering.';
    send.href = 'https://wa.me/31687511403?text=' + encodeURIComponent(message);
    form.hidden = true;
    review.hidden = false;
    document.querySelector('#booking-review-title').focus();
  });
  document.querySelector('#booking-edit').addEventListener('click', () => {
    invalidateReview();
    form.elements.namedItem('pickup').focus();
  });
  document.querySelectorAll('[data-service]').forEach(button => button.addEventListener('click', () => {
    if (serviceNames.has(button.dataset.service)) {
      service.value = button.dataset.service;
      invalidateReview();
    }
  }));
  service.addEventListener('change', () => {
    const button = document.querySelector('[data-service="' + service.value + '"]');
    if (button) button.click();
  });
  // Enable only after handlers are attached; a script failure must never submit a GET with trip details.
  date.min = dutchNow().slice(0, 10);
  fields.disabled = false;
})();
