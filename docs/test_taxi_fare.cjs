const assert = require('node:assert/strict');
const {priceCents} = require('./taxi-fare-calculator.js');
for(const [input,expected] of [['10',2200],['0.001',450],['0,5',538],['1',625],['20.5',4038],['2000',350450],[' 10,250 ',2244]]) assert.equal(priceCents(input),expected,input);
for(const input of ['',0,'0','-1','1e2','Infinity','NaN','<script>','1,2.3','2.000,00','2000.001','3.1234']) assert.equal(priceCents(input),null,String(input));
console.log('PASS: one-way tariff arithmetic, cent rounding, decimal comma and invalid/bounded inputs; no external request or fare publication.');
