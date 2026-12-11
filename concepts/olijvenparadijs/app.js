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
function openEnquiry(category,opener){openDialog(enquiry,opener);}
for(const button of document.querySelectorAll('[data-enquiry]'))button.addEventListener('click',()=>openEnquiry());
const categories={gemengde:{title:'Gemengde olijven',category:'Olijven',copy:'Bekijk de aangeleverde productfoto van deze olijvenmix. Neem contact op voor de exacte samenstelling en beschikbare verpakkingen.'},groene:{title:'Groene olijven',category:'Olijven',copy:'Bekijk de aangeleverde productfoto van deze groene olijven. Neem contact op voor de productinformatie en beschikbare verpakkingen.'},olijven:{title:'Olijven',copy:'Een vertrouwde favoriet in het delicatessenassortiment. Ontdek samen met Olijvenparadijs welke olijven bij uw onderneming passen.'},tapenades:{title:'Tapenades',copy:'Voor op brood, bij de borrel en om mee te variëren. Bespreek de mogelijkheden voor tapenades in uw onderneming.'}};
let selectedCategory='Olijven';
for(const button of document.querySelectorAll('[data-product]'))button.addEventListener('click',()=>{const item=categories[button.dataset.product];selectedCategory=item.category||item.title;document.querySelector('#product-title').textContent=item.title;document.querySelector('#product-copy').textContent=item.copy;openDialog(product);});
document.querySelector('#product-enquiry').addEventListener('click',()=>{const opener=focusTargets.get(product);product.close();openEnquiry(selectedCategory,opener);});
const menuToggle=document.querySelector('.menu-toggle');const menu=document.querySelector('#mobile-menu');
function closeMenu(){menu.hidden=true;menuToggle.setAttribute('aria-expanded','false');menuToggle.setAttribute('aria-label','Menu openen');}
menuToggle.addEventListener('click',()=>{const isOpen=menuToggle.getAttribute('aria-expanded')==='true';menu.hidden=isOpen;menuToggle.setAttribute('aria-expanded',String(!isOpen));menuToggle.setAttribute('aria-label',isOpen?'Menu openen':'Menu sluiten');});
for(const link of menu.querySelectorAll('a,button'))link.addEventListener('click',closeMenu);
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
const motion=matchMedia('(prefers-reduced-motion: reduce)');
if(!motion.matches && 'IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}}},{threshold:0.08});
 for(const el of document.querySelectorAll('.intro-grid,.taste-copy,.taste-gallery,.section-heading,.product-card,.retail-heading,.story-copy')){el.classList.add('reveal');observer.observe(el);}
 motion.addEventListener('change',()=>{if(motion.matches){document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'));observer.disconnect();}});
}

})();
