'use strict';
const enquiry = document.querySelector('#enquiry-dialog');
const product = document.querySelector('#product-dialog');
let returnFocus;
function openDialog(dialog){returnFocus=document.activeElement;dialog.showModal();document.body.classList.add('modal-open');}
function closeDialog(dialog){dialog.close();}
for(const dialog of document.querySelectorAll('dialog')){
 dialog.querySelector('.close').addEventListener('click',()=>closeDialog(dialog));
 dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDialog(dialog);}});
 dialog.addEventListener('close',()=>{if(!document.querySelector('dialog[open]'))document.body.classList.remove('modal-open');returnFocus?.focus();});
}
function openEnquiry(category){document.querySelector('#form-view').hidden=false;document.querySelector('#success-view').hidden=true;if(category){for(const input of document.querySelectorAll('[name="interest"]'))input.checked=input.value===category;}openDialog(enquiry);}
for(const button of document.querySelectorAll('[data-enquiry]'))button.addEventListener('click',()=>openEnquiry());
const categories={olijven:{title:'Olijven',copy:'Een vertrouwde favoriet in het delicatessenassortiment. Ontdek samen met Olijvenparadijs welke olijven bij uw winkel passen.'},tapenades:{title:'Tapenades',copy:'Voor op brood, bij de borrel en om mee te variëren. Bespreek de mogelijkheden voor tapenades in uw winkel.'}};
let selectedCategory='Olijven';
for(const button of document.querySelectorAll('[data-product]'))button.addEventListener('click',()=>{const item=categories[button.dataset.product];selectedCategory=item.title;document.querySelector('#product-title').textContent=item.title;document.querySelector('#product-copy').textContent=item.copy;openDialog(product);});
document.querySelector('#product-enquiry').addEventListener('click',()=>{product.close();openEnquiry(selectedCategory);});
document.querySelector('#enquiry-form').addEventListener('submit',e=>{e.preventDefault();const data=new FormData(e.target);const interests=data.getAll('interest');document.querySelector('#summary').textContent=`${data.get('name')} van ${data.get('company')} wil graag kennismaken${interests.length?' over '+interests.join(' en ').toLowerCase():''}. Reactieadres: ${data.get('email')}.${data.get('message')?' Vraag: '+data.get('message'):''}`;document.querySelector('#form-view').hidden=true;document.querySelector('#success-view').hidden=false;enquiry.scrollTop=0;document.querySelector('#edit-enquiry').focus();});
document.querySelector('#edit-enquiry').addEventListener('click',()=>{document.querySelector('#form-view').hidden=false;document.querySelector('#success-view').hidden=true;document.querySelector('[name="company"]').focus();});
const menuToggle=document.querySelector('.menu-toggle');const menu=document.querySelector('#mobile-menu');
function closeMenu(){menu.hidden=true;menuToggle.setAttribute('aria-expanded','false');menuToggle.setAttribute('aria-label','Menu openen');}
menuToggle.addEventListener('click',()=>{const isOpen=menuToggle.getAttribute('aria-expanded')==='true';menu.hidden=isOpen;menuToggle.setAttribute('aria-expanded',String(!isOpen));menuToggle.setAttribute('aria-label',isOpen?'Menu openen':'Menu sluiten');});
for(const link of menu.querySelectorAll('a,button'))link.addEventListener('click',closeMenu);
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
const motion=matchMedia('(prefers-reduced-motion: reduce)');
if(!motion.matches&&matchMedia('(hover:hover) and (pointer:fine)').matches){for(const card of document.querySelectorAll('.product-card')){card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect();card.style.transform=`rotateX(${-(e.clientY-r.top-r.height/2)/r.height*3}deg) rotateY(${(e.clientX-r.left-r.width/2)/r.width*4}deg)`;});card.addEventListener('pointerleave',()=>card.style.transform='');}const hero=document.querySelector('.hero');const photo=document.querySelector('.hero-img');let pending=false;hero.addEventListener('pointermove',e=>{if(pending)return;pending=true;requestAnimationFrame(()=>{const r=hero.getBoundingClientRect();photo.style.transform=`scale(1.035) translate(${(e.clientX-r.left-r.width/2)/r.width*10}px,${(e.clientY-r.top-r.height/2)/r.height*6}px)`;pending=false;});});hero.addEventListener('pointerleave',()=>photo.style.transform='scale(1.025)');}
