const { chromium } = require('playwright');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve('concepts'),out=path.resolve('qa-results/dkg');fs.mkdirSync(out,{recursive:true});
const server=http.createServer((req,res)=>{const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);const file=path.resolve(root,'.'+pathname+(pathname.endsWith('/')?'index.html':''));if(!file.startsWith(root+path.sep)){res.writeHead(403).end();return}fs.readFile(file,(err,data)=>{if(err){res.writeHead(404).end();return}res.setHeader('Content-Type',file.endsWith('.html')?'text/html; charset=utf-8':file.endsWith('.webp')?'image/webp':'text/plain');res.end(data)})});
(async()=>{await new Promise(resolve=>server.listen(8765,'127.0.0.1',resolve));
const browser=await chromium.launch({headless:true});
const results=[];const errors=[];
for(const width of [360,390,768,1440]){
const context=await browser.newContext({viewport:{width,height:1000},reducedMotion:'reduce'});
const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
await page.goto('http://127.0.0.1:8765/dkg/',{waitUntil:'networkidle'});
await page.screenshot({path:path.join(out,`dkg-${width}.png`),fullPage:true});
const layout=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,images:[...document.images].every(i=>i.complete&&i.naturalWidth>0),h1:document.querySelector('h1').innerText,font:getComputedStyle(document.querySelector('h1')).fontFamily}));
if(layout.scroll>width) throw Error(`overflow ${width}: ${layout.scroll}`);
if(!layout.images)throw Error('Broken image');
if(width<761){await page.getByRole('button',{name:'Menu openen',exact:true}).click();await page.getByRole('link',{name:'Zo werkt het',exact:true}).click();if(await page.locator('#navigation').getAttribute('class')==='nav-links open')throw Error('menu stayed open')}
await page.locator('.service-item').nth(1).locator('summary').click();if(!(await page.locator('.service-item').nth(1).getAttribute('open')===''))throw Error('accordion failed');
for(const kind of ['opdrachtgever','uitvoerder']){
await page.locator(`[data-journey="${kind}"]`).first().click();
await page.locator('[name="name"]').fill('Demo');await page.locator('[name="company"]').fill('Voorbeeldbedrijf');await page.locator('[name="email"]').fill('voorbeeld@example.com');await page.locator('[name="message"]').fill('Test van de conceptaanvraag.');
const writes=[];page.on('request',req=>{if(req.method()!=='GET')writes.push(req.url())});
await page.getByRole('button',{name:'Bekijk de voorbeeldbevestiging'}).click();await page.locator('.form-status').waitFor({state:'visible'});
if(writes.length)throw Error('Unexpected data transmission');
await page.locator('#enquiry-dialog [data-close]').click();
}
await page.getByRole('button',{name:'Over deze preview',exact:true}).click();await page.locator('#privacy-dialog').waitFor({state:'visible'});await page.keyboard.press('Escape');
results.push({width,...layout,journeys:'passed'});await context.close();
}
await browser.close();server.close();if(errors.length)throw Error(JSON.stringify(errors));fs.writeFileSync(path.join(out,'results.json'),JSON.stringify({results,errors},null,2));console.log(JSON.stringify({results,errors},null,2));
})().catch(error=>{console.error(error);server.close();process.exit(1)});
