const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const {priceCents} = require('./taxi-fare-calculator.js');
const settings = require('./taxi-fare-settings.json');
assert.equal(settings.published, true);
assert.equal(settings.vatIncluded, true);
assert.deepEqual(settings.groups.local.sites, ['roermondsetaxi','taxihelden','taxisevenum','taxiarcen24','venraysetaxi','venlosetaxi']);
assert.deepEqual(settings.groups.group.sites, ['groepsvervoer24','uitgaansbusje']);
for(const [input,expected] of [['10',2200],['0.001',450],['0,5',538],['1',625],['20.5',4038],['2000',350450],[' 10,250 ',2244],['0.02',454]]) assert.equal(priceCents(input,450,175),expected,input);
for(const [input,expected] of [['10',3870],['0,5',1020],['20.5',7020],['0.005',872],['2000',600870]]) assert.equal(priceCents(input,870,300),expected,input);
for(const input of ['',0,'0','-1','1e2','Infinity','NaN','<script>','1,2.3','2.000,00','2000.001','3.1234']) assert.equal(priceCents(input,450,175),null,String(input));
for(const rates of [[undefined,175],[450,undefined],[-1,175],[450,0],[4.5,175],[450,'175'],[Infinity,300]]) assert.equal(priceCents('10',...rates),null,'No guessed tariff fallback');
class Node {
  constructor(){this.handlers={};this.hidden=true;this.textContent='';this.value='';this.attrs={};this.disabled=true;}
  addEventListener(name,fn){this.handlers[name]=fn;}
  fire(name){let prevented=false;this.handlers[name]({preventDefault(){prevented=true;}});return prevented;}
  getAttribute(name){return this.attrs[name];}
  setAttribute(name,value){this.attrs[name]=value;}
  focus(){this.focused=true;}
}
function browserFixture(start,rate,search='') {
  const nodes=Object.fromEntries(['input','fields','output','breakdown','error','request'].map(k=>[k,new Node()]));
  nodes.request.attrs.href='taxi-boeken.html';
  const form=new Node();form.dataset={startCents:start,perKmCents:rate};
  form.querySelector=s=>({'[name="distance"]':nodes.input,'fieldset':nodes.fields,'output':nodes.output,'.fare-breakdown':nodes.breakdown,'[role="alert"]':nodes.error,'.fare-request':nodes.request})[s];
  vm.runInNewContext(fs.readFileSync(require.resolve('./taxi-fare-calculator.js'),'utf8'),{document:{querySelectorAll:()=>[form]},location:{search},URLSearchParams,Intl,Number,String,module:{exports:{}}});
  return {form,...nodes};
}
for(const group of Object.values(settings.groups)) {
 const f=browserFixture(String(group.startCents),String(group.perKmCents));
 assert.equal(f.fields.disabled,false);
 f.input.value='10';assert.equal(f.form.fire('submit'),true,'Prevent native submission');
 const expected=new Intl.NumberFormat('nl-NL',{style:'currency',currency:'EUR'}).format(priceCents('10',group.startCents,group.perKmCents)/100);
 assert.equal(f.output.textContent,expected+' inclusief btw');assert.equal(f.output.hidden,false);
 assert.equal(f.request.attrs.href,'taxi-boeken.html?distance=10');
 f.input.value='12';f.input.fire('input');assert.equal(f.output.textContent,'');assert.equal(f.output.hidden,true);assert.equal(f.request.attrs.href,'taxi-boeken.html');
 f.input.value='<img onerror=alert(1)>';f.form.fire('submit');assert.equal(f.error.hidden,false);assert.equal(f.input.focused,true);assert.equal(f.output.textContent,'');
 f.input.value='10,25';f.form.fire('submit');assert.equal(f.error.hidden,true);assert.equal(f.request.attrs.href,'taxi-boeken.html?distance=10.25');
 const preset=browserFixture(String(group.startCents),String(group.perKmCents),'?distance=10');assert.equal(preset.output.hidden,false);assert.equal(preset.input.value,'10');
}
const bad=browserFixture(undefined,'300');assert.equal(bad.fields.disabled,true);assert.equal(bad.form.handlers.submit,undefined);
console.log('PASS: both VAT-inclusive tariffs, exact-cent rounding, bounds, no fallback rate, native-submit prevention, result/reset/error/recovery, safe input and distance handoff. No external request.');
