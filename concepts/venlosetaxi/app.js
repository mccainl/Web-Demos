(() => {
 'use strict';
 const $=s=>document.querySelector(s);
 const reduced=typeof matchMedia==='function'?matchMedia('(prefers-reduced-motion: reduce)'):{matches:true};
 const menu=$('#mobile-menu'),menuButton=$('.menu-button');
 function closeMenu(){if(menu&&menuButton){menu.hidden=true;menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Menu openen');}}
 if(menu&&menuButton){menuButton.addEventListener('click',()=>{const open=menu.hidden;menu.hidden=!open;menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Menu sluiten':'Menu openen');});menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){closeMenu();menuButton.focus();}});}
 const scene=$('.journey-scene'),pause=$('.motion-control');let paused=false,inView=true,pointerFrame=0;
 function syncMotion(){if(scene)scene.dataset.running=String(!paused&&!reduced.matches&&inView&&!document.hidden);}
 if(pause&&scene){pause.addEventListener('click',()=>{paused=!paused;pause.setAttribute('aria-pressed',String(paused));pause.lastChild.textContent=paused?'Beweging hervatten':'Beweging pauzeren';document.body.classList.toggle('motion-paused',paused);syncMotion();});scene.addEventListener('pointermove',e=>{if(reduced.matches||paused||e.pointerType!=='mouse'||pointerFrame)return;const x=e.clientX,y=e.clientY;pointerFrame=requestAnimationFrame(()=>{const b=scene.getBoundingClientRect();scene.style.setProperty('--scene-x',((x-b.left)/b.width-.5)*12+'px');scene.style.setProperty('--scene-y',((y-b.top)/b.height-.5)*9+'px');pointerFrame=0;});});scene.addEventListener('pointerleave',()=>{scene.style.setProperty('--scene-x','0px');scene.style.setProperty('--scene-y','0px');});document.addEventListener('visibilitychange',syncMotion);if('IntersectionObserver'in window)new IntersectionObserver(es=>{inView=es[0].isIntersecting;syncMotion();}).observe(scene);if(typeof reduced.addEventListener==='function')reduced.addEventListener('change',syncMotion);syncMotion();}
 if('IntersectionObserver'in window&&!reduced.matches){const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');obs.unobserve(e.target);}}),{threshold:.1});document.querySelectorAll('.intro-content,.section-title,.process-card,.closing-content').forEach(e=>{e.classList.add('reveal-ready');obs.observe(e);});}
 const form=$('#booking-form');if(!form)return;
 const fields=$('#booking-fields'),review=$('#booking-review'),summary=$('#booking-summary'),send=$('#booking-send'),error=$('#booking-error');
 const input=name=>form.elements.namedItem(name),date=input('date'),time=input('time'),type=input('service'),returnChoice=input('return'),returnFields=$('#return-fields');
 const allowedServices=new Map([...type.options].map(e=>[e.value,e.textContent]));
 function dutchNow(){const p=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Amsterdam',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date());const f=n=>p.find(x=>x.type===n).value;return f('year')+'-'+f('month')+'-'+f('day')+'T'+f('hour')+':'+f('minute');}
 function invalidate(){review.hidden=true;send.removeAttribute('href');summary.replaceChildren();error.hidden=true;time.setCustomValidity('');date.setCustomValidity('');input('return-date').setCustomValidity('');input('return-time').setCustomValidity('');}
 function syncReturn(){const yes=returnChoice.value==='yes';returnFields.hidden=!yes;['return-date','return-time'].forEach(n=>{input(n).disabled=!yes;input(n).required=yes;});}
 function setService(value){if(!allowedServices.has(value))return;type.value=value;document.querySelectorAll('[data-ride]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.ride===value)));const b=document.querySelector('[data-ride="'+value+'"]');if(b){$('#ride-title').textContent=b.dataset.title;$('#ride-copy').textContent=b.dataset.copy;$('#ride-label').textContent=b.dataset.label;}invalidate();}
 document.querySelectorAll('[data-ride]').forEach(b=>b.addEventListener('click',()=>setService(b.dataset.ride)));
 type.addEventListener('change',()=>setService(type.value));
 document.querySelectorAll('[data-count]').forEach(b=>b.addEventListener('click',()=>{input('passengers').value=b.dataset.count;document.querySelectorAll('[data-count]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));invalidate();}));
 input('passengers').addEventListener('change',()=>document.querySelectorAll('[data-count]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.count===input('passengers').value))));
 form.addEventListener('input',invalidate);form.addEventListener('change',invalidate);returnChoice.addEventListener('change',syncReturn);
 function fail(message,field){error.textContent=message;error.hidden=false;field.focus();}
 form.addEventListener('submit',e=>{
  e.preventDefault();invalidate();const now=dutchNow();date.min=now.slice(0,10);input('return-date').min=date.value||date.min;if(!form.reportValidity())return;
  const clean=n=>input(n).value.trim().replace(/\s+/gu,' ');const pickup=clean('pickup'),destination=clean('destination'),name=clean('name');
  if(!pickup)return fail('Vul je ophaaladres in.',input('pickup'));if(!destination)return fail('Vul je bestemming in.',input('destination'));if(!name)return fail('Vul je naam in.',input('name'));
  const start=date.value+'T'+time.value;if(start<=now){time.setCustomValidity('Kies een ophaalmoment in de toekomst (Nederlandse tijd).');time.reportValidity();return;}
  const passengers=clean('passengers');if(!/^(?:[1-8]|9\+)$/.test(passengers))return fail('Kies het aantal personen.',input('passengers'));if(!allowedServices.has(type.value))return fail('Kies een soort rit.',type);
  const pretty=(d,t)=>d.split('-').reverse().join('-')+' om '+t+' (Nederlandse tijd)';
  const rows=[['Ophaaladres',pickup],['Bestemming',destination],['Heenreis',pretty(date.value,time.value)],['Personen',passengers==='9+'?'9 of meer (afstemmen)':passengers],['Soort rit',allowedServices.get(type.value)],['Naam',name]];
  if(returnChoice.value==='yes'){const end=input('return-date').value+'T'+input('return-time').value;if(end<=start){input('return-time').setCustomValidity('Kies een terugrit na de heenreis.');input('return-time').reportValidity();return;}rows.push(['Terugrit',pretty(input('return-date').value,input('return-time').value)]);}else rows.push(['Terugrit','Niet aangevraagd']);
  rows.forEach(([label,value])=>{const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=label;dd.textContent=value;summary.append(dt,dd);});
  const message='Ritaanvraag via '+document.body.dataset.domain+'\n\n'+rows.map(([k,v])=>k+': '+v).join('\n')+'\n\nGraag ontvang ik de ritprijs en een bevestiging van beschikbaarheid en vervoersmogelijkheden. Deze aanvraag is nog geen bevestigde reservering.';
  send.href='https://wa.me/31687511403?text='+encodeURIComponent(message);review.hidden=false;$('#booking-review-title').focus();
 });
 $('#booking-edit').addEventListener('click',()=>{invalidate();input('pickup').focus();});
 // Attach handlers before enabling; a no-JS page must not submit trip details as URL parameters.
 date.min=dutchNow().slice(0,10);fields.disabled=false;syncReturn();
})();