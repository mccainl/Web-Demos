/* One-way distance arithmetic. Activation requires confirmed tariff scope/VAT. */
(function () {
  'use strict';
  function priceCents(input) {
    const value = String(input).trim();
    if (!/^\d{1,4}([.,]\d{1,3})?$/.test(value)) return null;
    const metres = Math.round(Number(value.replace(',', '.')) * 1000);
    if (!Number.isFinite(metres) || metres < 1 || metres > 2000000) return null;
    return 450 + Math.round(metres * 175 / 1000);
  }
  if (typeof module !== 'undefined') module.exports = { priceCents };
  if (typeof document === 'undefined') return;
  const form = document.getElementById('fare-form');
  if (!form) return;
  const input = document.getElementById('fare-distance');
  const result = document.getElementById('fare-result');
  const error = document.getElementById('fare-error');
  input.addEventListener('input', () => { result.textContent = ''; error.hidden = true; });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const cents = priceCents(input.value);
    if (cents === null) {
      result.textContent = '';
      error.textContent = 'Vul een afstand van meer dan 0 tot en met 2.000 kilometer in, met maximaal drie decimalen.';
      error.hidden = false;
      input.focus();
      return;
    }
    error.hidden = true;
    result.textContent = new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' }).format(cents / 100);
  });
}());
