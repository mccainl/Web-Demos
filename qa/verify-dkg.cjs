const { chromium, webkit } = require('playwright');
const http = require('node:http'), fs = require('node:fs'), path = require('node:path');
const root = path.resolve(process.env.DKG_QA_ROOT || 'concepts');
const out = path.resolve(process.env.DKG_QA_OUTPUT || 'qa-results/dkg');
fs.mkdirSync(out, { recursive: true });
const mime = { '.html':'text/html; charset=utf-8', '.webp':'image/webp', '.png':'image/png', '.css':'text/css', '.js':'text/javascript' };
const server = http.createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  const file = path.resolve(root, '.' + pathname + (pathname.endsWith('/') ? 'index.html' : ''));
  if (!file.startsWith(root + path.sep)) return res.writeHead(403).end();
  fs.readFile(file, (err, data) => {
    if (err) return res.writeHead(404).end();
    res.setHeader('Content-Type', mime[path.extname(file)] || 'text/plain');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.end(data);
  });
});
function assert(value, message) { if (!value) throw Error(message); }
(async () => {
  // Regression: never hide an emoji with CSS. There must be no symbol to reappear on mobile.
  const source = ['index.html','styles.css','app.js'].map(name => fs.readFileSync(path.join(root,'dkg',name),'utf8')).join('\n');
  assert(!/[\u2190-\u21ff\u2713\u2736\u2630]|\p{Emoji_Presentation}/u.test(source), 'Text-symbol or emoji icon found');
  assert(!source.includes('connection-icon') && !source.includes('class="arrow"'), 'Old icon implementation remains');
  await new Promise(resolve => server.listen(8765, '127.0.0.1', resolve));
  const results = [], errors = [];
  for (const [engineName, engine, widths] of [['chromium',chromium,[320,360,390,768,1024,1440]],['webkit',webkit,[390,1440]]]) {
    const browser = await engine.launch({ headless:true });
    for (const width of widths) {
      const context = await browser.newContext({ viewport:{width,height:1000}, reducedMotion:'reduce', hasTouch:width<761, isMobile:width<761 });
      const page = await context.newPage();
      const writes = [];
      page.on('pageerror', error => errors.push(`${engineName} ${width}: ${error.message}`));
      page.on('request', req => { if (!['GET','HEAD'].includes(req.method())) writes.push(req.url()); });
      await page.goto('http://127.0.0.1:8765/dkg/', { waitUntil:'networkidle' });
      await page.screenshot({path:path.join(out,`dkg-${engineName}-${width}.png`),fullPage:true});
      const layout = await page.evaluate(() => ({
        width:innerWidth, scroll:document.documentElement.scrollWidth,
        images:[...document.images].every(image=>image.complete && image.naturalWidth>0),
        h1:document.querySelector('h1').innerText,
        headingOverflow:[...document.querySelectorAll('h1,h2,h3')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent),
        closeIcons:[...document.querySelectorAll('[data-close] svg')].every(e=>e.getAttribute('viewBox')==='0 0 24 24')
      }));
      assert(layout.scroll<=width, `${engineName} horizontal overflow ${width}: ${layout.scroll}`);
      assert(layout.images, `${engineName} broken image`);
      assert(await page.locator('.brand .approved-logo').count()===2,'Approved logo missing from header or footer');
      assert(layout.headingOverflow.length===0, `${engineName} clipped heading: ${layout.headingOverflow}`);
      assert(layout.closeIcons, 'Close icons must use inline SVG');
      if (await page.getByRole('button',{name:'Menu openen',exact:true}).isVisible()) {
        await page.getByRole('button',{name:'Menu openen',exact:true}).click();
        await page.getByRole('link',{name:'Zo werkt het',exact:true}).click();
        assert(await page.locator('.menu-button').getAttribute('aria-expanded')==='false','Menu stayed open');
      }
      await page.locator('.service-item').nth(1).locator('summary').click();
      assert(await page.locator('.service-item').nth(1).getAttribute('open')!==null,'Accordion failed');
      for (const step of ['0','2','1']) {
        await page.locator(`[data-stage="${step}"]`).click();
        assert(await page.locator('.connection-studio').getAttribute('data-active')===step,'3D stage selection failed');
        assert(await page.locator('[data-stage][aria-pressed="true"]').count()===1,'Ambiguous stage selection');
        const frontVisible=await page.evaluate(step=>{
          const names=['slab-client','slab-dkg','slab-partner'];
          const slab=document.querySelector('.'+names[Number(step)]);
          const box=slab.querySelector('.slab-face').getBoundingClientRect();
          const hit=document.elementFromPoint(box.x+box.width/2,box.y+box.height/2);
          return hit?.closest('.spatial-slab')===slab;
        },step);
        assert(frontVisible,`${engineName} ${width}: selected 3D plane is obscured at stage ${step}`);
      }
      for (const journey of ['opdrachtgever','uitvoerder']) {
        const trigger = page.locator(`[data-journey="${journey}"]`).first();
        await trigger.click();
        await page.locator('#enquiry-form [name="name"]').fill('Demo');
        await page.locator('#enquiry-form [name="company"]').fill('Voorbeeldbedrijf');
        await page.locator('#enquiry-form [name="email"]').fill('voorbeeld@example.com');
        await page.locator('#enquiry-form [name="message"]').fill('Test van de conceptaanvraag.');
        await page.locator('#enquiry-form [type="submit"]').click();
        await page.locator('.form-status').waitFor({state:'visible'});
        const draft=await page.locator('.form-status a').getAttribute('href');
        assert(draft.startsWith('mailto:Dkg_bv@outlook.com?'), 'Wrong draft recipient');
        assert(decodeURIComponent(draft).includes('Voorbeeldbedrijf'), 'Contact details missing from draft');
        assert(writes.length===0,'Unexpected data transmission');
        await page.keyboard.press('Escape');
        await page.locator('#enquiry-dialog').waitFor({state:'hidden'});
        await page.waitForFunction(()=>document.querySelector('#enquiry-form [name="name"]').value==='');
        assert(await page.locator('#enquiry-form [name="name"]').inputValue()==='', 'Form data was not cleared');
        assert(await trigger.evaluate(e=>document.activeElement===e), 'Focus was not returned to trigger');
      }
      await page.getByRole('button',{name:/^(Over deze preview|Privacy en contact)$/}).click();
      await page.locator('#privacy-dialog').waitFor({state:'visible'});
      await page.keyboard.press('Escape');
      assert(await page.locator('a[href^="tel:"],a[href*="wa.me"],.whatsapp-float').count() === 0, 'Removed phone or WhatsApp contact remains');
      assert(!/57129850|whatsapp/i.test(await page.locator('body').innerText()), 'Removed contact details remain visible');
      assert(await page.locator('#hero-photo img').getAttribute('src') === 'hero-business.webp', 'General business photo missing');
      assert(await page.locator('a[href="mailto:Dkg_bv@outlook.com"]').count() >= 1, 'Direct email link missing');
      const contact=page.locator('#contact-form');
      await contact.locator('[name="name"]').fill('Demo');
      await contact.locator('[name="company"]').fill('Voorbeeldbedrijf');
      await contact.locator('[name="email"]').fill('voorbeeld@example.com');
      await contact.locator('[name="message"]').fill('Contactformulier test');
      await contact.locator('[type="submit"]').click();
      const contactDraft=await contact.locator('.contact-status a').getAttribute('href');
      assert(contactDraft.startsWith('mailto:Dkg_bv@outlook.com?'), 'Wrong contact-form recipient');
      assert(decodeURIComponent(contactDraft).includes('Contactformulier test'), 'Contact message missing from draft');
      const contrast=await contact.locator('.contact-status').evaluate(el=>{
        const st=getComputedStyle(el);
        const lum=rgb=>rgb.match(/[\d.]+/g).slice(0,3).map(Number).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0);
        const a=lum(st.color),b=lum(st.backgroundColor);return(Math.max(a,b)+.05)/(Math.min(a,b)+.05);
      });
      assert(contrast>=4.5,`Confirmation text contrast ${contrast} below 4.5`);
      assert(writes.length===0,'Unexpected data transmission');
      await page.getByRole('link',{name:'DKG B.V. — start',exact:true}).click();
      await page.locator('h1').scrollIntoViewIfNeeded();
      // Screenshots with static motion preference include every content section.
      await page.screenshot({path:path.join(out,`dkg-${engineName}-${width}.png`),fullPage:true});
      if (width===1440) {
        await page.emulateMedia({reducedMotion:'no-preference'});
        await page.reload({waitUntil:'networkidle'});
        await page.locator('.connection-studio').scrollIntoViewIfNeeded();
        await page.waitForFunction(()=>getComputedStyle(document.querySelector('.connection-studio')).opacity==='1');
        await page.locator('[data-stage="2"]').click();
        await page.waitForTimeout(1100);
        const first=await page.locator('.slab-client').evaluate(e=>getComputedStyle(e).transform);
        const last=await page.locator('.slab-partner').evaluate(e=>getComputedStyle(e).transform);
        assert(first!==last, '3D layers are not distinct');
        await page.screenshot({path:path.join(out,`dkg-${engineName}-3d.png`)});
      }
      results.push({engine:engineName,...layout,journeys:'passed',stageControls:'passed',outboundWrites:writes.length});
      await context.close();
    }
    await browser.close();
  }
  server.close();
  assert(!errors.length, JSON.stringify(errors));
  fs.writeFileSync(path.join(out,'results.json'),JSON.stringify({results,errors},null,2));
  console.log(JSON.stringify({results,errors},null,2));
})().catch(error=>{console.error(error);server.close();process.exit(1)});
