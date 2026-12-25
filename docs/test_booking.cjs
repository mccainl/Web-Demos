const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
class Element {
  constructor(value = '') { this.value = value; this.hidden = true; this.listeners = {}; this.children = []; this.attributes = {}; this.customError = ''; }
  addEventListener(type, fn) { (this.listeners[type] ||= []).push(fn); }
  fire(type) { for (const fn of this.listeners[type] || []) fn({ preventDefault() {} }); }
  setCustomValidity(value) { this.customError = value; }
  reportValidity() { this.validityChecked = true; return !this.customError; }
  focus() { this.focused = true; }
  removeAttribute(key) { delete this.attributes[key]; if (key === 'href') this.href = undefined; }
  replaceChildren() { this.children = []; }
  append(...children) { this.children.push(...children); }
}
const inputs = Object.fromEntries(Object.entries({pickup:'Teststraat 1, Roermond',destination:'Station Roermond',date:'2027-01-15',time:'14:30',passengers:'2',service:'airport',name:'Test & <b>voorbeeld</b>'}).map(([k,v])=>[k,new Element(v)]));
const form = new Element();
form.elements = {namedItem: key => inputs[key]};
form.reportValidity = () => true;
const nodes = Object.fromEntries(['booking-form','booking-fields','booking-review','booking-summary','booking-send','booking-error','booking-edit','booking-review-title'].map(id=>['#'+id,new Element()]));
nodes['#booking-form'] = form;
const document = {querySelector:s=>nodes[s],querySelectorAll:()=>[],createElement:()=>new Element()};
class FixedDate extends Date { constructor(...args){ super(...(args.length?args:['2026-12-23T12:00:00Z'])); } }
const source = fs.readFileSync(process.argv[2] || __dirname+'/../clients/roermondsetaxi/app.js','utf8').split("\n(() => {\n  'use strict';\n  const $ =")[0];
vm.runInNewContext(source,{document,Date:FixedDate,Intl,Map,encodeURIComponent});
assert.equal(nodes['#booking-fields'].disabled,false);
assert.equal(inputs.date.min,'2026-12-23');
form.fire('submit');
assert.equal(nodes['#booking-review'].hidden,false);
assert.equal(nodes['#booking-summary'].children.length,12);
assert.equal(nodes['#booking-summary'].children[11].textContent,'Test & <b>voorbeeld</b>');
const url = new URL(nodes['#booking-send'].href);
assert.equal(url.origin,'https://wa.me');
assert.equal(url.pathname,'/31687511403');
assert.match(url.searchParams.get('text'),/Naam: Test & <b>voorbeeld<\/b>/);
assert.match(url.searchParams.get('text'),/nog geen bevestigde reservering/);
form.fire('input');
assert.equal(nodes['#booking-review'].hidden,true);
assert.equal(nodes['#booking-send'].href,undefined);
inputs.date.value='2026-12-23'; inputs.time.value='12:30';
form.fire('submit');
assert.match(inputs.time.customError,/toekomst/);
assert.equal(nodes['#booking-review'].hidden,true);
inputs.date.value='2027-01-15'; inputs.time.value='14:30'; inputs.pickup.value='   ';
form.fire('submit');
assert.equal(nodes['#booking-error'].hidden,false);
assert.match(nodes['#booking-error'].textContent,/ophaaladres/);
assert.equal(nodes['#booking-send'].href,undefined);
console.log('PASS: request review, encoded WhatsApp destination, safe text rendering, Amsterdam time validation, whitespace rejection and stale-link clearing. No message sent.');
