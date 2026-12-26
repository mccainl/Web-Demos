/* Dependency-free two-stage request. No data leaves this page until the visitor opens WhatsApp. */
(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const form = $('#booking-form');
  if (!form) return;
  const fields = $('#booking-fields');
  const routeStep = $('#route-step');
  const detailsStep = $('#details-step');
  const review = $('#booking-review');
  const summary = $('#booking-summary');
  const send = $('#booking-send');
  const error = $('#booking-error');
  const next = $('#booking-next');
  const input = name => form.elements.namedItem(name);
  const serviceNames = new Map([...input('service').options].map(option => [option.value,option.textContent]));
  const returnChoice = input('return');
  function syncReturn() {
    const yes = returnChoice.value === 'yes';
    $('#return-fields').hidden = !yes;
    for (const name of ['return-date','return-time']) { input(name).disabled = !yes; input(name).required = yes; }
  }
  returnChoice.addEventListener('change',syncReturn);
  let phase = 'route';
  function dutchNow() {
    const parts = new Intl.DateTimeFormat('en-GB', {timeZone:'Europe/Amsterdam',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date());
    const part = name => parts.find(item => item.type === name).value;
    return part('year')+'-'+part('month')+'-'+part('day')+'T'+part('hour')+':'+part('minute');
  }
  const clean = name => input(name).value.trim().replace(/\s+/gu,' ');
  function clearReview() {
    send.removeAttribute('href');
    summary.replaceChildren();
    review.hidden = true;
    error.hidden = true;
    for (const name of ['pickup','destination','date','time','passengers','name','service','return-date','return-time']) input(name).setCustomValidity('');
  }
  function setPhase(value) {
    phase = value;
    form.hidden = value === 'review';
    routeStep.hidden = value !== 'route';
    detailsStep.hidden = value !== 'details';
    detailsStep.disabled = value !== 'details';
    next.textContent = value === 'route' ? 'Verder met mijn rit' : 'Controleer mijn ritaanvraag';
    for (const key of ['route','details','review']) {
      const marker = $('#progress-'+key);
      if (key === value) marker.setAttribute('aria-current','step');
      else marker.removeAttribute('aria-current');
    }
  }
  function fail(message, element) {
    error.textContent = message;
    error.hidden = false;
    element.setCustomValidity(message);
    element.reportValidity();
    element.focus();
    return false;
  }
  function validateRoute() {
    input('date').min = dutchNow().slice(0,10);
    for (const [name,message] of [['pickup','Vul je ophaaladres in.'],['destination','Vul je bestemming in.']]) {
      if (!clean(name)) return fail(message,input(name));
    }
    for (const name of ['pickup','destination','date','time','passengers']) {
      if (!input(name).reportValidity()) { input(name).focus(); return false; }
    }
    if (![...input('passengers').options].some(option => option.value === clean('passengers'))) return fail('Kies het aantal personen.',input('passengers'));
    if (returnChoice.value === 'yes') {
      input('return-date').min = input('date').value;
      for (const name of ['return-date','return-time']) if (!input(name).reportValidity()) return false;
      if (input('return-date').value+'T'+input('return-time').value <= input('date').value+'T'+input('time').value) return fail('Kies een terugrit na de heenreis.',input('return-time'));
    }
    if ((input('date').value+'T'+input('time').value) <= dutchNow()) return fail('Kies een datum en tijd in de toekomst (Nederlandse tijd).',input('time'));
    return true;
  }
  function syncPassengers() {}
  form.addEventListener('input', () => { clearReview(); syncPassengers(); });
  form.addEventListener('change', () => { clearReview(); syncPassengers(); });
  form.addEventListener('submit', event => {
    event.preventDefault();
    clearReview();
    // Revalidate the route even when the visitor has spent time on the details step.
    if (phase === 'details') {
      // Make any newly invalid route field focusable before native validity feedback.
      routeStep.hidden = false;
      if (!validateRoute()) { setPhase('route'); return; }
      routeStep.hidden = true;
    } else if (!validateRoute()) return;
    if (phase === 'route') {
      $('#details-route').textContent = clean('pickup')+' — '+clean('destination');
      setPhase('details');
      input('name').focus();
      return;
    }
    if (!clean('name')) return fail('Vul je naam in.',input('name'));
    if (!input('name').reportValidity()) return;
    if (!serviceNames.has(input('service').value)) return fail('Kies een soort vervoer.',input('service'));
    const rows = [['Ophaaladres',clean('pickup')],['Bestemming',clean('destination')],['Datum en tijd',input('date').value.split('-').reverse().join('-')+' om '+input('time').value+' (Nederlandse tijd)'],['Personen',clean('passengers')],['Vervoer',serviceNames.get(input('service').value)],['Naam',clean('name')]];
    if (returnChoice.value === 'yes') rows.push(['Terugrit',input('return-date').value.split('-').reverse().join('-')+' om '+input('return-time').value+' (Nederlandse tijd)']);
    for (const [label,value] of rows) {
      const term = document.createElement('dt');
      const detail = document.createElement('dd');
      term.textContent = label;
      detail.textContent = value;
      summary.append(term,detail);
    }
    const message = 'Ritaanvraag via '+form.dataset.domain+'\n\n'+rows.map(([label,value])=>label+': '+value).join('\n')+'\n\nGraag ontvang ik de ritprijs en een bevestiging van beschikbaarheid. Deze aanvraag is nog geen bevestigde reservering.';
    send.href = 'https://wa.me/31687511403?text='+encodeURIComponent(message);
    setPhase('review');
    review.hidden = false;
    $('#booking-review-title').focus();
  });
  function editRoute() { clearReview(); setPhase('route'); input('pickup').focus(); }
  $('#booking-back').addEventListener('click',editRoute);
  $('#booking-edit').addEventListener('click',editRoute);
  $('#swap-route').addEventListener('click',() => {
    const old = input('pickup').value;
    input('pickup').value = input('destination').value;
    input('destination').value = old;
    clearReview();
    input('pickup').focus();
  });
  // Enable only after handlers attach. No-JS/script failure cannot submit addresses via native GET.
  form.noValidate = true;
  input('date').min = dutchNow().slice(0,10);
  setPhase('route');
  syncPassengers();
  fields.disabled = false;
  syncReturn();
})();
