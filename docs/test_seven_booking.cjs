const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const sites=JSON.parse(fs.readFileSync(__dirname+'/seven-concept-content.json','utf8'));
class E{constructor(value=''){this.value=value;this.hidden=true;this.listeners={};this.children=[];this.customError='';}addEventListener(t,f){(this.listeners[t]||=[]).push(f);}fire(t){for(const f of this.listeners[t]||[])f({preventDefault(){}});}setCustomValidity(v){this.customError=v;}reportValidity(){return !this.customError;}focus(){this.focused=true;}removeAttribute(k){if(k==='href')this.href=undefined;}replaceChildren(){this.children=[];}append(...x){this.children.push(...x);}}
class FixedDate extends Date{constructor(...a){super(...(a.length?a:['2026-12-23T12:00:00Z']));}}
for(const s of sites){
 const values={pickup:'Teststraat 1',destination:'Testbestemming',date:'2027-01-15',time:'19:30',passengers:s.theme==='groep'?'9+':'2',service:s.services[0][0],return:'no','return-date':'','return-time':'',name:'Test & <b>voorbeeld</b>'};
 const fields=Object.fromEntries(Object.entries(values).map(([k,v])=>[k,new E(v)]));
 fields.service.options=s.services.map(([value,textContent])=>({value,textContent}));
 const ids=['booking-form','booking-fields','booking-review','booking-summary','booking-send','booking-error','booking-edit','booking-review-title','return-fields'];
 const nodes=Object.fromEntries(ids.map(n=>['#'+n,new E()]));const form=nodes['#booking-form'];form.elements={namedItem:n=>fields[n]};form.reportValidity=()=>true;
 const document={querySelector:n=>nodes[n]||null,querySelectorAll:()=>[],body:{dataset:{domain:s.slug+'.nl'}} ,createElement:()=>new E()};
 vm.runInNewContext(fs.readFileSync(__dirname+'/../clients/'+s.slug+'/app.js','utf8'),{document,window:{},Date:FixedDate,Intl,Map,encodeURIComponent});
 assert.equal(nodes['#booking-fields'].disabled,false);
 assert.equal(fields['return-date'].disabled,true);
 form.fire('submit');assert.equal(nodes['#booking-review'].hidden,false);
 const u=new URL(nodes['#booking-send'].href);assert.equal(u.origin,'https://wa.me');assert.equal(u.pathname,'/31687511403');assert.match(u.searchParams.get('text'),new RegExp(s.slug+'\\.nl'));
 assert.equal(nodes['#booking-summary'].children[11].textContent,'Test & <b>voorbeeld</b>');
 form.fire('input');assert.equal(nodes['#booking-send'].href,undefined);assert.equal(nodes['#booking-review'].hidden,true);
 fields.return.value='yes';fields.return.fire('change');assert.equal(fields['return-date'].disabled,false);assert.equal(fields['return-date'].required,true);
 fields['return-date'].value='2027-01-15';fields['return-time'].value='18:00';form.fire('submit');assert.match(fields['return-time'].customError,/na de heenreis/);assert.equal(nodes['#booking-send'].href,undefined);
 fields['return-date'].value='2027-01-16';fields['return-time'].value='02:00';form.fire('submit');assert.equal(nodes['#booking-review'].hidden,false);assert.match(new URL(nodes['#booking-send'].href).searchParams.get('text'),/16-01-2027 om 02:00/);
 fields.date.value='2026-12-23';fields.time.value='12:00';form.fire('submit');assert.match(fields.time.customError,/toekomst/);
 fields.date.value='2027-01-15';fields.time.value='19:30';fields.pickup.value='   ';form.fire('submit');assert.equal(nodes['#booking-error'].hidden,false);assert.equal(nodes['#booking-send'].href,undefined);
 console.log(s.slug+': PASS review, fixed recipient, encoding, literal text, edit invalidation, return-trip validation, future Dutch time and whitespace rejection.');
}
console.log('Synthetic fixtures only. No WhatsApp messages or other outbound submissions.');
