/* Confirmed VAT-inclusive tariffs are supplied by each generated form. No network calls. */
(function () {
  'use strict';
  function tariffValid(startCents, perKmCents) {
    return Number.isSafeInteger(startCents) && startCents >= 0 && startCents <= 100000 &&
      Number.isSafeInteger(perKmCents) && perKmCents > 0 && perKmCents <= 10000;
  }
  function distanceMetres(input) {
    const value = String(input).trim();
    const match = /^(\d{1,4})(?:[.,](\d{1,3}))?$/.exec(value);
    if (!match) return null;
    const metres = Number(match[1]) * 1000 + Number((match[2] || '').padEnd(3, '0'));
    return metres > 0 && metres <= 2000000 ? metres : null;
  }
  function priceCents(input, startCents, perKmCents) {
    const metres = distanceMetres(input);
    if (metres === null || !tariffValid(startCents, perKmCents)) return null;
    return startCents + Math.floor((metres * perKmCents + 500) / 1000);
  }
  if (typeof module !== 'undefined') module.exports = { priceCents, distanceMetres };
  if (typeof document === 'undefined') return;
  const money = value => new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' }).format(value / 100);
  document.querySelectorAll('.fare-form').forEach(form => {
    const start = Number(form.dataset.startCents);
    const rate = Number(form.dataset.perKmCents);
    if (!tariffValid(start, rate)) return;
    const input = form.querySelector('[name="distance"]');
    const fields = form.querySelector('fieldset');
    const result = form.querySelector('output');
    const breakdown = form.querySelector('.fare-breakdown');
    const error = form.querySelector('[role="alert"]');
    const request = form.querySelector('.fare-request');
    const baseRequest = request.getAttribute('href');
    function clear() {
      result.textContent = '';
      result.hidden = true;
      breakdown.textContent = '';
      breakdown.hidden = true;
      error.hidden = true;
      request.setAttribute('href', baseRequest);
    }
    function calculate() {
      const cents = priceCents(input.value, start, rate);
      if (cents === null) {
        clear();
        error.textContent = 'Vul een afstand van meer dan 0 tot en met 2.000 kilometer in, met maximaal drie decimalen.';
        error.hidden = false;
        input.focus();
        return;
      }
      const km = distanceMetres(input.value) / 1000;
      const shownKm = new Intl.NumberFormat('nl-NL', { maximumFractionDigits: 3 }).format(km);
      error.hidden = true;
      result.hidden = false;
      result.textContent = money(cents) + ' inclusief btw';
      breakdown.hidden = false;
      breakdown.textContent = money(start) + ' starttarief + ' + shownKm + ' km × ' + money(rate) + '. Indicatie voor één enkele rit.';
      if (baseRequest.includes('taxi-boeken.html')) request.setAttribute('href', 'taxi-boeken.html?distance=' + encodeURIComponent(String(km)));
    }
    input.addEventListener('input', clear);
    form.addEventListener('submit', event => { event.preventDefault(); calculate(); });
    fields.disabled = false;
    if (typeof location !== 'undefined') {
      const preset = new URLSearchParams(location.search).get('distance');
      if (preset && distanceMetres(preset) !== null) { input.value = preset; calculate(); }
    }
  });
}());
