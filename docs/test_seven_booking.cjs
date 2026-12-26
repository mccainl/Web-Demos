/* Synthetic fixtures only; no browser, network or third-party packages. */
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
class Element {
  constructor(value='') { this.value=value;this.hidden=false;this.disabled=false;this.listeners={};this.children=[];this.attributes={};this.customError=''; }
  addEventListener(type,fn){(this.listeners[type] ||= []).push(fn);}
  fire(type){for(const fn of this.listeners[type]||[])fn({preventDefault(){}});}
  setCustomValidity(value){this.customError=value;}
  reportValidity(){return !this.customError;}
  focus(){this.focused=true;}
  setAttribute(key,value){this.attributes[key]=value;}
  removeAttribute(key){delete this.attributes[key];if(key==='href')this.href=undefined;}
  replaceChildren(){this.children=[];}
  append(...children){this.children.push(...children);}
}
const sites=JSON.parse(fs.readFileSync(__dirname+'/seven-concept-content.json','utf8'));
for(const site of sites) {
const inputs=Object.fromEntries(Object.entries({pickup:'Teststraat 1, Roermond',destination:'Schiphol',date:'2027-01-15',time:'14:30',passengers:'2',service:'airport',name:'Test & <b>voorbeeld</b>',return:'no','return-date':'','return-time':''}).map(([k,v])=>[k,new Element(v)]));
inputs.service.value=site.services[0][0];
inputs.service.options=site.services.map(([value,textContent])=>({value,textContent}));
inputs.passengers.options=Array.from({length:8},(_,i)=>({value:String(i+1)}));
if(['groep','nacht'].includes(site.theme)) inputs.passengers.options.push({value:'9+'});
const ids=['booking-form','booking-fields','route-step','details-step','booking-review','booking-summary','booking-send','booking-error','booking-next','progress-route','progress-details','progress-review','details-route','booking-review-title','booking-back','booking-edit','swap-route','passengers-less','passengers-more','return-fields'];
const nodes=Object.fromEntries(ids.map(id=>['#'+id,new Element()]));
const form=nodes['#booking-form'];form.elements={namedItem:name=>inputs[name]};form.dataset={domain:site.slug+'.nl'};
const document={querySelector:s=>nodes[s],createElement:()=>new Element()};
class FixedDate extends Date {constructor(...args){super(...(args.length?args:['2026-12-26T12:00:00Z']));}}
vm.runInNewContext(fs.readFileSync(__dirname+'/../clients/'+site.slug+'/app.js','utf8'),{document,Date:FixedDate,Intl,Map,Number,String,encodeURIComponent});
assert.equal(nodes['#booking-fields'].disabled,false);
assert.equal(nodes['#route-step'].hidden,false);
assert.equal(nodes['#details-step'].disabled,true);
assert.equal(inputs.date.min,'2026-12-26');
form.fire('submit');
assert.equal(nodes['#route-step'].hidden,true);
assert.equal(nodes['#details-step'].hidden,false);
assert.equal(nodes['#details-step'].disabled,false);
assert.equal(nodes['#booking-send'].href,undefined);
assert.equal(nodes['#details-route'].textContent,'Teststraat 1, Roermond — Schiphol');
form.fire('submit');
assert.equal(form.hidden,true);
assert.equal(nodes['#booking-review'].hidden,false);
assert.equal(nodes['#booking-summary'].children.length,12);
assert.equal(nodes['#booking-summary'].children[11].textContent,'Test & <b>voorbeeld</b>');
const url=new URL(nodes['#booking-send'].href);
assert.equal(url.origin,'https://wa.me');assert.equal(url.pathname,'/31687511403');
assert.match(url.searchParams.get('text'),/nog geen bevestigde reservering/);
assert.match(url.searchParams.get('text'),/Naam: Test & <b>voorbeeld<\/b>/);
nodes['#booking-edit'].fire('click');
assert.equal(form.hidden,false);assert.equal(nodes['#route-step'].hidden,false);
assert.equal(nodes['#details-step'].disabled,true);assert.equal(nodes['#booking-send'].href,undefined);
nodes['#swap-route'].fire('click');
assert.equal(inputs.pickup.value,'Schiphol');assert.equal(inputs.destination.value,'Teststraat 1, Roermond');
inputs.return.value='yes';inputs.return.fire('change');assert.equal(inputs['return-date'].required,true);
inputs['return-date'].value='2027-01-15';inputs['return-time'].value='13:00';form.fire('submit');assert.match(inputs['return-time'].customError,/na de heenreis/);
inputs['return-date'].value='2027-01-16';inputs['return-time'].value='02:00';form.fire('input');
if(['groep','nacht'].includes(site.theme))inputs.passengers.value='9+';
form.fire('submit');form.fire('submit');
assert.equal(nodes['#booking-review'].hidden,false);
assert.match(new URL(nodes['#booking-send'].href).searchParams.get('text'),/16-01-2027 om 02:00/);
if(['groep','nacht'].includes(site.theme))assert.match(new URL(nodes['#booking-send'].href).searchParams.get('text'),/Personen: 9\+/);
assert.match(new URL(nodes['#booking-send'].href).searchParams.get('text'),new RegExp(site.slug+'\\.nl'));
nodes['#booking-edit'].fire('click');inputs.return.value='no';inputs.return.fire('change');assert.equal(inputs['return-date'].disabled,true);
inputs.date.value='2026-12-26';inputs.time.value='12:30';form.fire('submit');
assert.match(inputs.time.customError,/toekomst/);assert.equal(nodes['#details-step'].hidden,true);
inputs.date.value='2027-01-15';inputs.time.value='14:30';inputs.pickup.value='   ';form.fire('input');form.fire('submit');
assert.match(nodes['#booking-error'].textContent,/ophaaladres/);assert.equal(nodes['#booking-send'].href,undefined);
inputs.pickup.value='Teststraat 2';form.fire('input');form.fire('submit');
inputs.name.value='   ';form.fire('input');form.fire('submit');
assert.match(nodes['#booking-error'].textContent,/naam/);assert.equal(nodes['#booking-send'].href,undefined);
inputs.name.value='Test';inputs.date.value='2026-12-26';inputs.time.value='12:30';form.fire('input');form.fire('submit');
assert.equal(nodes['#route-step'].hidden,false);assert.equal(nodes['#details-step'].disabled,true);
console.log(site.slug+' PASS: route → details → review, safe summary, encoded fixed WhatsApp handoff, editing, swap, passenger selections, later return, group9+, invalid/past data, expiry while editing and no request sent.');

}
