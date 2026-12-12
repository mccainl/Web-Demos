(function(){
'use strict';
const enquiry = document.querySelector('#enquiry-dialog');
const product = document.querySelector('#product-dialog');
const focusTargets=new WeakMap();
function openDialog(dialog,opener=document.activeElement){focusTargets.set(dialog,opener);dialog.showModal();document.body.classList.add('modal-open');}
function closeDialog(dialog){dialog.close();}
for(const dialog of document.querySelectorAll('dialog')){
 dialog.querySelector('.close').addEventListener('click',()=>closeDialog(dialog));
 dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDialog(dialog);}});
 dialog.addEventListener('close',()=>{if(!document.querySelector('dialog[open]')){document.body.classList.remove('modal-open');focusTargets.get(dialog)?.focus();}});
}
for(const button of document.querySelectorAll('[data-enquiry]'))button.addEventListener('click',()=>openDialog(enquiry,button));
if(document.querySelector('#product-data')){
const products=JSON.parse(document.querySelector('#product-data').textContent);
const byId=new Map(products.map(item=>[item.id,item]));
for(const button of document.querySelectorAll('[data-item]'))button.addEventListener('click',()=>{
 const item=byId.get(button.dataset.item);if(!item)return;
 document.querySelector('#product-title').textContent=item.name;
 document.querySelector('#product-category').textContent=item.category;
 const photo=document.querySelector('#product-photo');photo.src=item.fullImage||item.image;photo.alt=item.name+' van Olijvenparadijs';
 document.querySelector('#product-whatsapp').href='https://wa.me/31616270559?text='+encodeURIComponent('Hallo Olijvenparadijs, ik ontvang graag meer informatie over '+item.name+'.');
 document.querySelector('#product-email').href='mailto:olijvenparadijs@outlook.com?subject='+encodeURIComponent('Productinformatie: '+item.name)+'&body='+encodeURIComponent('Hallo Olijvenparadijs, ik ontvang graag meer informatie over '+item.name+'.');
 openDialog(product,button);
});
const cards=[...document.querySelectorAll('.catalogue-card')];
const filters=[...document.querySelectorAll('[data-filter]')];
const search=document.querySelector('#product-search');const more=document.querySelector('#load-products');
let activeFilter='all',visibleLimit=12;
function updateCatalogue(){
 const query=search.value.trim().toLocaleLowerCase('nl');let matched=0;
 for(const card of cards){const matches=(activeFilter==='all'||card.dataset.category===activeFilter)&&card.dataset.name.toLocaleLowerCase('nl').includes(query);if(matches)matched++;card.hidden=!matches||matched>visibleLimit;}
 document.querySelector('#catalogue-count').textContent=Math.min(matched,visibleLimit)+' van '+matched+' producten';
 document.querySelector('#catalogue-empty').hidden=matched!==0;more.hidden=matched<=visibleLimit;
}
for(const button of filters)button.addEventListener('click',()=>{activeFilter=button.dataset.filter;visibleLimit=12;for(const f of filters)f.setAttribute('aria-pressed',String(f===button));updateCatalogue();});
search.addEventListener('input',()=>{visibleLimit=12;updateCatalogue();});
more.addEventListener('click',()=>{const firstNew=cards.filter(c=>c.hidden&&(activeFilter==='all'||c.dataset.category===activeFilter)&&c.dataset.name.toLocaleLowerCase('nl').includes(search.value.trim().toLocaleLowerCase('nl')))[0];visibleLimit+=12;updateCatalogue();firstNew?.querySelector('button').focus({preventScroll:true});});
updateCatalogue();
}
const menuToggle=document.querySelector('.menu-toggle');const menu=document.querySelector('#mobile-menu');
function closeMenu(){menu.hidden=true;menuToggle.setAttribute('aria-expanded','false');menuToggle.setAttribute('aria-label','Menu openen');}
menuToggle.addEventListener('click',()=>{const isOpen=menuToggle.getAttribute('aria-expanded')==='true';menu.hidden=isOpen;menuToggle.setAttribute('aria-expanded',String(!isOpen));menuToggle.setAttribute('aria-label',isOpen?'Menu openen':'Menu sluiten');});
for(const link of menu.querySelectorAll('a,button'))link.addEventListener('click',closeMenu);
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
document.querySelector('#b2b-form')?.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.currentTarget);location.href='mailto:olijvenparadijs@outlook.com?subject='+encodeURIComponent('Contactaanvraag: '+(d.get('company')||d.get('name')))+'&body='+encodeURIComponent('Bedrijf: '+d.get('company')+'\nContactpersoon: '+d.get('name')+'\nE-mail: '+d.get('email')+'\n\n'+d.get('message'));});
const motion=matchMedia('(prefers-reduced-motion: reduce)');
if(!motion.matches && 'IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}}},{threshold:0.08});
 for(const el of document.querySelectorAll('.intro-grid,.taste-copy,.taste-gallery,.section-heading,.product-card,.retail-heading,.story-copy')){el.classList.add('reveal');observer.observe(el);}
 motion.addEventListener('change',()=>{if(motion.matches){document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'));observer.disconnect();}});
}

})();
