(() => {
  'use strict';
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const euro = value => new Intl.NumberFormat('nl-NL', {style:'currency', currency:'EUR', maximumFractionDigits:0}).format(value);
  const number = value => new Intl.NumberFormat('nl-NL').format(value);
  const source = window.AYC_CARS || [];
  const storage = {
    read(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } },
    write(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Optional local persistence. */ } }
  };
  const validIds = new Set(source.map(c => c.id));
  const storedFavorites = storage.read('ayc-concept-favorites-v1', []);
  let favorites = new Set((Array.isArray(storedFavorites) ? storedFavorites : []).filter(id => validIds.has(id)));
  let edits = storage.read('ayc-concept-stock-v1', {});
  if (!edits || typeof edits !== 'object' || Array.isArray(edits)) edits = {};
  const getCars = () => source.map(car => {
    const change = edits[car.id] || {};
    const price = Number.isFinite(change.price) && change.price >= 0 ? change.price : car.price;
    const status = ['available','reserved','sold'].includes(change.status) ? change.status : car.status;
    return {...car, price, status};
  });
  const state = {brand:'', budget:0, favorites:false, expanded:false, sort:'featured'};
  const statusText = {available:'Beschikbaar', reserved:'Gereserveerd', sold:'Verkocht · demo'};
  const heart = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/></svg>';
  let toastTimer;
  function toast(message) {
    const el = $('#toast'); el.textContent = message; el.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }
  function updateFavoriteCount() {
    const el = $('.favorite-count'); el.textContent = favorites.size; el.hidden = !favorites.size;
    $('.favorites-button').setAttribute('aria-label', `Bekijk favorieten (${favorites.size})`);
  }
  function render() {
    let cars = getCars().filter(c => (!state.brand || c.brand === state.brand) && (!state.budget || (c.price != null && c.price <= state.budget)) && (!state.favorites || favorites.has(c.id)));
    if (state.sort === 'price-asc') cars.sort((a,b) => (a.price ?? Infinity) - (b.price ?? Infinity));
    if (state.sort === 'price-desc') cars.sort((a,b) => (b.price ?? -1) - (a.price ?? -1));
    if (state.sort === 'year-desc') cars.sort((a,b) => (b.year || 0) - (a.year || 0));
    const shown = state.expanded ? cars : cars.slice(0,6);
    $('#car-grid').innerHTML = shown.map(car => `<article class="car-card" data-car="${esc(car.id)}"><div class="car-photo"><button data-open-car="${esc(car.id)}" aria-label="Bekijk ${esc(car.name)} ${esc(car.version)}"><img src="${esc(car.thumbnail)}" alt="${esc(car.name)} — ${esc(car.version)}" width="720" height="540" loading="lazy" decoding="async"></button><span class="car-status ${car.status === 'available' ? '' : esc(car.status)}">${esc(car.status === 'available' ? car.tax === 'BTW' ? 'BTW-auto' : 'AYC collectie' : statusText[car.status])}</span><button class="icon-button save-car" data-save="${esc(car.id)}" aria-label="${favorites.has(car.id) ? 'Verwijder' : 'Bewaar'} ${esc(car.name)} ${esc(car.version)} als favoriet" aria-pressed="${favorites.has(car.id)}">${heart}</button></div><div class="car-body"><p class="car-brand">${esc(car.brand)}</p><h3 class="car-title">${esc(car.model)}</h3><p class="car-version">${esc(car.version)}</p><div class="car-specs">${[car.year,number(car.km)+' km',car.fuel,car.gear === 'Niet opgegeven' ? null : car.gear].filter(Boolean).map(x => `<span>${esc(x)}</span>`).join('')}</div><div class="car-bottom"><span class="car-price">${car.price != null ? euro(car.price) : 'Gereserveerd'}</span><button data-open-car="${esc(car.id)}">Bekijk deze auto</button></div></div></article>`).join('');
    $('#result-count').textContent = `${cars.length} ${state.favorites ? 'favoriet'+(cars.length === 1 ? '' : 'en') : "auto"+(cars.length === 1 ? '' : "'s")+' in dit concept'}`;
    $('#empty-state').hidden = !!cars.length;
    $('#show-more').hidden = state.expanded || cars.length <= 6;
    $('#more-count').textContent = `(${cars.length})`;
    $('#reset-filters').hidden = !(state.brand || state.budget || state.favorites);
    $$('.filter-pill').forEach(button => {
      const active = !state.favorites && button.dataset.brand === state.brand;
      button.classList.toggle('active', active); button.setAttribute('aria-pressed', String(active));
    });
    $('#all-count').textContent = source.length;
    $('#search-brand').value = state.brand; $('#search-budget').value = state.budget ? String(state.budget) : '';
    updateFavoriteCount();
  }
  function reset() { Object.assign(state,{brand:'',budget:0,favorites:false,expanded:false,sort:'featured'}); $('#sort').value='featured'; render(); }
  $('#stock-search').addEventListener('submit', event => { event.preventDefault(); Object.assign(state,{brand:$('#search-brand').value,budget:Number($('#search-budget').value),favorites:false,expanded:true}); render(); $('#collectie').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}); });
  $$('.filter-pill').forEach(button => button.addEventListener('click', () => { state.brand=button.dataset.brand; state.favorites=false; state.expanded=false; render(); }));
  $('#sort').addEventListener('change', event => { state.sort=event.target.value; render(); });
  $('#reset-filters').addEventListener('click', reset); $('#empty-reset').addEventListener('click', reset);
  $('#show-more').addEventListener('click', () => { state.expanded=true; render(); });
  $('.favorites-button').addEventListener('click', () => { Object.assign(state,{brand:'',budget:0,favorites:true,expanded:true});render();$('#collectie').scrollIntoView({behavior:'smooth'}); });

  let currentCar = null, galleryIndex = 0;
  function openDialog(dialog) { if (!dialog.open) dialog.showModal(); document.body.style.overflow='hidden'; }
  function closeDialog(dialog) { dialog.close(); if (!$$('dialog[open]').length) document.body.style.overflow=''; }
  $$('dialog').forEach(dialog => {
    dialog.addEventListener('close', () => { if (!$$('dialog[open]').length) document.body.style.overflow=''; });
    dialog.addEventListener('click', event => { if (event.target === dialog) { const r=dialog.getBoundingClientRect(); if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom) closeDialog(dialog); } });
  });
  function gallery(index) {
    if (!currentCar) return;
    galleryIndex=(index+currentCar.photos.length)%currentCar.photos.length;
    $('#vehicle-photo').src=currentCar.photos[galleryIndex];
    $('#vehicle-photo').alt=`${currentCar.name}, foto ${galleryIndex+1} van ${currentCar.photos.length}`;
    $('#gallery-position').textContent=`${galleryIndex+1} / ${currentCar.photos.length}`;
    $$('.gallery-thumb').forEach((el,i) => { el.classList.toggle('active',i===galleryIndex);el.setAttribute('aria-pressed',String(i===galleryIndex)); });
  }
  function openCar(id) {
    currentCar=getCars().find(c=>c.id===id); if(!currentCar)return;const c=currentCar;
    const facts=[['Bouwjaar',c.year||'Niet opgegeven'],['Kilometerstand',number(c.km)+' km'],['Brandstof',c.fuel],['Transmissie',c.gear],['Carrosserie',c.body],['Marge / BTW',c.tax]];
    $('#vehicle-content').innerHTML=`<div class="vehicle-layout"><div class="vehicle-gallery"><img id="vehicle-photo" class="vehicle-main" src="${esc(c.photos[0])}" width="1200" height="900" alt="${esc(c.name)}, foto 1"><div class="gallery-control"><button class="icon-button" id="gallery-prev" aria-label="Vorige foto"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6"/></svg></button><span id="gallery-position" aria-live="polite">1 / ${c.photos.length}</span><button class="icon-button" id="gallery-next" aria-label="Volgende foto"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m10 6 6 6-6 6"/></svg></button></div><div class="gallery-thumbs">${c.photos.map((photo,i)=>`<button class="gallery-thumb ${i===0?'active':''}" data-photo="${i}" aria-label="Toon foto ${i+1}" aria-pressed="${i===0}"><img src="${esc(photo)}" width="80" height="60" alt="" loading="lazy"></button>`).join('')}</div><p class="fine-print">Foto's uit het bestaande AYC aanbod. Selectie van vijf referentiefoto's.</p></div><div class="vehicle-information"><p class="eyebrow">${esc(c.brand)} · ${esc(statusText[c.status])}</p><h2 id="vehicle-title">${esc(c.model)}</h2><p>${esc(c.version)}</p><p class="vehicle-price">${c.price!=null?euro(c.price):'Gereserveerd'}</p><dl class="vehicle-facts">${facts.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl><div class="vehicle-actions"><button class="button button-dark" data-enquiry="Proefrit" data-enquiry-id="${esc(c.id)}">Ervaar deze auto · proefrit</button>${c.price!=null?`<button class="button button-outline" data-calc="${esc(c.id)}">Bekijk het rekenvoorbeeld</button>`:''}<a class="button button-outline" href="${esc(c.source)}" target="_blank" rel="noopener">Bekijk de actuele advertentie</a></div><p class="fine-print">Websiteconcept, geen live verkoopaanbod. Vraag AYC naar actuele beschikbaarheid, specificaties en voorwaarden.</p></div></div>`;
    $('#gallery-prev').addEventListener('click',()=>gallery(galleryIndex-1)); $('#gallery-next').addEventListener('click',()=>gallery(galleryIndex+1));
    galleryIndex=0;openDialog($('#vehicle-dialog'));
  }
  $('#vehicle-dialog').addEventListener('keydown',event=>{if(event.key==='ArrowRight')gallery(galleryIndex+1);if(event.key==='ArrowLeft')gallery(galleryIndex-1);});

  const financeCars=source.filter(c=>c.price!=null);
  $('#finance-car').innerHTML=financeCars.map(c=>`<option value="${esc(c.id)}">${esc(c.name)} · ${euro(c.price)}</option>`).join('');
  $('#finance-car').value='bmw-1-serie-3882030';
  function calculate(resetDeposit=false) {
    const car=getCars().find(c=>c.id===$('#finance-car').value); if(!car || car.price==null)return;
    const depositEl=$('#deposit');depositEl.max=String(car.price);if(resetDeposit)depositEl.value=String(Math.min(5000,car.price));
    const deposit=Math.min(Number(depositEl.value),car.price);const months=Number($('#term').value);const principal=car.price-deposit;const final=Math.min(car.price*Number($('#balloon').value)/100,principal);const r=.089/12;
    const monthly=principal>0?(principal-final/Math.pow(1+r,months))*r/(1-Math.pow(1+r,-months)):0;
    const interest=Math.max(0,monthly*months+final-principal);
    $('#deposit-value').textContent=euro(deposit);$('#deposit-max').textContent=euro(car.price);$('#finance-principal').textContent=euro(principal);$('#finance-interest').textContent=euro(interest);$('#finance-total').textContent=euro(car.price+interest);
    $('#monthly-payment').innerHTML=`${euro(monthly)}<small>/ maand</small>`;
  }
  $('#finance-car').addEventListener('change',()=>calculate(true));['deposit','term','balloon'].forEach(id=>$('#'+id).addEventListener('input',()=>calculate()));
  $('#finance-form').addEventListener('submit',event=>event.preventDefault());

  $('#enquiry-car').innerHTML='<option value="">Nog geen specifieke auto</option>'+source.map(c=>`<option value="${esc(c.id)}">${esc(c.name)} · ${esc(c.version)}</option>`).join('');
  function enquiry(kind='Algemene vraag',id='') {
    if($('#vehicle-dialog').open)closeDialog($('#vehicle-dialog'));
    $('#enquiry-form').reset();$('#enquiry-kind').value=kind;$('#enquiry-car').value=id;$('#enquiry-success').hidden=true;$('#photo-feedback').textContent='';
    $('#photo-label').hidden=kind!=='Inruilen';openDialog($('#enquiry-dialog'));
  }
  $('#enquiry-kind').addEventListener('change',event=>{$('#photo-label').hidden=event.target.value!=='Inruilen';});
  $('#trade-photos').addEventListener('change',event=>{
    const files=[...event.target.files];const invalid=files.length>10||files.some(f=>!['image/jpeg','image/png','image/webp'].includes(f.type)||f.size>8*1024*1024);
    if(invalid){event.target.value='';$('#photo-feedback').textContent='Kies maximaal 10 JPG-, PNG- of WebP-foto’s van maximaal 8 MB per foto.';return;}
    $('#photo-feedback').textContent=`${files.length} foto${files.length===1?'':"'s"} geselecteerd. Er wordt niets geüpload.`;
  });
  $('#enquiry-form').addEventListener('submit',event=>{event.preventDefault();$('#enquiry-success').hidden=false;$('#enquiry-success').scrollIntoView({block:'nearest',behavior:'smooth'});});
  const info={
    garantie:{title:'Meer rust.<br><em>Meer rijplezier.</em>',text:'De bestaande AYC-website beschrijft Autotrust-garantiemogelijkheden. De beschikbare pakketten, dekking en voorwaarden verschillen per voertuig. Bespreek met AYC welke mogelijkheden bij jouw auto horen.',href:'https://aycautomotive.nl/garantie/',label:'Bekijk de bestaande garantie-informatie'},
    verzekeren:{title:'Goed op weg.<br><em>Goed geregeld.</em>',text:'AYC gebruikt op de bestaande website een verzekeringstool van DealerServices. In deze demonstratie is die dienst nog niet aangesloten. Je kunt de bestaande verzekeringstool openen of rechtstreeks contact opnemen met AYC.',href:'https://aycautomotive.nl/verzekeren/',label:'Open de bestaande verzekeringstool'},
    concept:{title:'Een nieuwe kijk.<br><em>Een MCC concept.</em>',text:'Dit onafhankelijke websiteconcept is gemaakt door MCC voor AYC Automotive. Het gebruikt een referentiemomentopname van het publieke aanbod op 12 december 2026. De prijzen en beschikbaarheid zijn niet live. De zilveren coupé in de opening is een illustratief, met OpenAI gegenereerd sfeerbeeld. Formulieren verzenden niets. De financieringscalculator is een lokaal rekenvoorbeeld met fictieve rente; er is geen financieringspartner, CRM, RDW- of VWE-koppeling actief. Favorieten en wijzigingen in het voorbeeldbeheer worden alleen op dit apparaat bewaard. Contactlinks naar AYC en de bestaande website werken wel.',href:'https://mccai.nl',label:'Ontdek MCC'}
  };
  function showInfo(key){const x=info[key];if(!x)return;$('#info-content').innerHTML=`<p class="eyebrow">AYC Automotive · concept</p><h2 id="info-title">${x.title}</h2><p>${esc(x.text)}</p><a class="button button-dark" href="${esc(x.href)}" target="_blank" rel="noopener">${esc(x.label)}</a>`;openDialog($('#info-dialog'));}

  function renderOwner(){
    $('#owner-cars').innerHTML=getCars().map(c=>`<div class="owner-row"><img src="${esc(c.thumbnail)}" alt="" width="64" height="50" loading="lazy"><strong>${esc(c.name)}<br><small>${esc(c.version)}</small></strong><label class="owner-price">Voorbeeldprijs<input type="number" min="0" max="1000000" step="50" value="${c.price??''}" placeholder="Geen prijs" data-price-id="${esc(c.id)}" aria-label="Voorbeeldprijs ${esc(c.id)}"></label><label class="owner-state">Status<select data-state-id="${esc(c.id)}" aria-label="Status ${esc(c.id)}">${Object.entries(statusText).map(([v,t])=>`<option value="${v}" ${v===c.status?'selected':''}>${esc(t)}</option>`).join('')}</select></label></div>`).join('');
  }
  $('#owner-open').addEventListener('click',()=>{renderOwner();openDialog($('#owner-dialog'));});
  $('#owner-cars').addEventListener('change',event=>{
    const id=event.target.dataset.priceId||event.target.dataset.stateId;if(!validIds.has(id))return;
    const old=edits[id]||{};
    if(event.target.dataset.priceId){const value=Number(event.target.value);if(!Number.isFinite(value)||value<0||value>1000000){toast('Vul een geldige voorbeeldprijs in.');return;}edits[id]={...old,price:value};}
    else if(['available','reserved','sold'].includes(event.target.value))edits[id]={...old,status:event.target.value};
    storage.write('ayc-concept-stock-v1',edits);render();calculate();toast('Voorbeeld bijgewerkt op dit apparaat.');
  });
  $('#owner-reset').addEventListener('click',()=>{edits={};storage.write('ayc-concept-stock-v1',edits);renderOwner();render();calculate();toast('Oorspronkelijk referentieaanbod hersteld.');});
  document.addEventListener('click',event=>{
    const close=event.target.closest('[data-close]');if(close)closeDialog(document.getElementById(close.dataset.close));
    const open=event.target.closest('[data-open-car]');if(open)openCar(open.dataset.openCar);
    const save=event.target.closest('[data-save]');if(save){const id=save.dataset.save;if(!validIds.has(id))return;if(favorites.has(id)){favorites.delete(id);toast('Verwijderd uit je favorieten.');}else{favorites.add(id);toast('Bewaard in je favorieten.');}storage.write('ayc-concept-favorites-v1',[...favorites]);render();}
    const photo=event.target.closest('[data-photo]');if(photo)gallery(Number(photo.dataset.photo));
    const ask=event.target.closest('[data-enquiry]');if(ask)enquiry(ask.dataset.enquiry,ask.dataset.enquiryId||'');
    const calc=event.target.closest('[data-calc]');if(calc){closeDialog($('#vehicle-dialog'));$('#finance-car').value=calc.dataset.calc;calculate(true);$('#financieren').scrollIntoView({behavior:'smooth'});}
    const information=event.target.closest('[data-info]');if(information)showInfo(information.dataset.info);
  });
  const menu=$('#menu-toggle');function closeMenu(){menu.setAttribute('aria-expanded','false');$('#mobile-menu').hidden=true;}
  menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Sluit menu':'Open menu');$('#mobile-menu').hidden=!open;});
  $$('#mobile-menu a').forEach(link=>link.addEventListener('click',closeMenu));document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu();});
  window.addEventListener('scroll',()=>$('#header').classList.toggle('scrolled',scrollY>20),{passive:true});

  const media=matchMedia('(prefers-reduced-motion: reduce)');let paused=media.matches;let heroVisible=true;
  const hero=$('.hero'),motion=$('#motion-toggle');
  const film=$('#showroom-film'), sound=$('#sound-toggle');
  // Repeat the film at its original native speed.
  film.loop=true;
  film.defaultPlaybackRate=1;
  film.preservesPitch=true;
  film.muted=true;
  film.defaultMuted=true;
  function updateMotion(){
    const stopped=paused;
    hero.classList.toggle('motion-paused',stopped);
    motion.setAttribute('aria-pressed',String(stopped));
    motion.setAttribute('aria-label',stopped?'Speel showroomfilm af':'Pauzeer showroomfilm');
    motion.innerHTML=stopped?'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m5 3 7 5-7 5Z"/></svg>':'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3v10M11 3v10"/></svg>';
    if(stopped||!heroVisible||document.hidden){film.pause();return;}
    film.playbackRate=1;
    film.play().catch(()=>{
      if(!film.paused)return;
      paused=true;
      hero.classList.add('motion-paused');
      motion.setAttribute('aria-pressed','true');
      motion.setAttribute('aria-label','Speel showroomfilm af');
      motion.innerHTML='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m5 3 7 5-7 5Z"/></svg>';
    });
  }
  motion.addEventListener('click',()=>{paused=!paused;updateMotion();});
  sound.addEventListener('click',()=>{
    film.muted=!film.muted;film.volume=1;
    sound.setAttribute('aria-pressed',String(!film.muted));
    sound.setAttribute('aria-label',film.muted?'Schakel achtergrondgeluid in':'Schakel achtergrondgeluid uit');
    sound.innerHTML=film.muted?'Geluid aan <span aria-hidden="true">⌁</span>':'Geluid uit <span aria-hidden="true">⌁</span>';
    if(!film.muted){paused=false;updateMotion();}
  });
  if('IntersectionObserver' in window){new IntersectionObserver(entries=>{heroVisible=entries[0].isIntersecting;hero.classList.toggle('is-offscreen',!heroVisible);updateMotion();},{threshold:.05}).observe(hero);}
  document.addEventListener('visibilitychange',()=>{document.body.classList.toggle('page-hidden',document.hidden);updateMotion();});
  film.addEventListener('error',()=>{sound.hidden=true;motion.hidden=true;});
  updateMotion();
  if(!media.matches && 'IntersectionObserver' in window){document.documentElement.classList.add('js-motion');const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);} }),{threshold:.08});$$('.reveal').forEach(el=>observer.observe(el));}
  media.addEventListener?.('change',()=>{paused=media.matches;updateMotion();if(media.matches)document.documentElement.classList.remove('js-motion');});
  updateMotion();render();calculate(true);
})();
