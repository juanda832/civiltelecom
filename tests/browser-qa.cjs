const {chromium}=require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_EXECUTABLE || undefined,headless:true});
 const base=(process.env.TEST_BASE_URL || 'http://127.0.0.1:8000/').replace(/\/?$/, '/');
 const pages=['index.html','quienes-somos.html','servicios.html','proyectos.html','contacto.html'];
 try{
 for(const width of [320,390,768,1024,1440]){
 const page=await browser.newPage({viewport:{width,height:900}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 for(const name of pages){
 await page.goto(base+name);
 assert.equal(await page.locator('h1').count(),1);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),name+' overflow '+width);
 assert.equal(await page.locator('img').evaluateAll(imgs=>imgs.filter(i=>i.complete&&!i.naturalWidth).length),0);
 }
 assert.deepEqual(errors,[]);
 if(width===390){await page.locator('[data-nav-toggle]').click();assert.equal(await page.locator('[data-nav-toggle]').getAttribute('aria-expanded'),'true');await page.keyboard.press('Escape');assert.equal(await page.locator('[data-nav-toggle]').getAttribute('aria-expanded'),'false');}
 await page.close();console.log('PASS five pages at '+width+'px');
 }
 const page=await browser.newPage();
 await page.goto(base+'servicios.html');
 assert.equal(await page.locator('.service-scope').count(),6);
 await page.locator('.service-scope summary').first().click();
 assert.equal(await page.locator('.service-scope').first().getAttribute('open'),'');
 await page.locator('[data-service-filter="fibra"]').click();
 assert.equal(await page.locator('[data-service-category]:visible').count(),1);
 assert.match(await page.locator('[data-service-status]').innerText(),/1 servicio/);
 await page.locator('[data-service-filter="all"]').click();
 assert.equal(await page.locator('[data-service-category]:visible').count(),6);
 await page.goto(base+'contacto.html?servicio=fibra#consulta');
 assert.equal(await page.locator('#service').inputValue(),'fibra');
 assert.match(await page.locator('[data-service-guide]').innerText(),/distancia aproximada/);
 await page.locator('#service').selectOption('civil');
 assert.match(await page.locator('[data-service-guide]').innerText(),/tipo de terreno/);
 await page.locator('#service').selectOption('fibra');
 await page.locator('button[type=submit]').click();assert.equal(await page.locator('[aria-invalid=true]').count(),4);
 for(const [id,value] of Object.entries({name:'Persona de prueba',email:'test@example.com',subject:'Prueba de fibra',message:'Consulta ficticia para verificar el formulario.'}))await page.locator('#'+id).fill(value);
 await page.locator('button[type=submit]').click();
 assert.match(await page.locator('#query-summary').inputValue(),/Fibra óptica/);
 const [download]=await Promise.all([page.waitForEvent('download'),page.locator('[data-download-query]').click()]);
 assert.equal(download.suggestedFilename(),'requerimiento-civiltelecom.txt');
 const downloaded=require('node:fs').readFileSync(await download.path(),'utf8');
 assert.match(downloaded,/Prueba de fibra/);
 assert.match(downloaded,/Fibra óptica/);
 assert.match(await page.locator('[data-whatsapp-query]').getAttribute('href'),/^https:\/\/wa.me\/59165607792\?text=/);
 await page.reload();assert.equal(await page.locator('#name').inputValue(),'Persona de prueba');
 await page.locator('[data-clear-draft]').click();await page.locator('[data-confirm-clear]').click();
 assert.equal(await page.locator('#name').inputValue(),'');
 assert.match(await page.locator('[data-service-guide]').innerText(),/Describe el objetivo/);
 await page.locator('summary').first().click();assert.equal(await page.locator('details').first().getAttribute('open'),'');
 console.log('PASS filters, form validation, draft, WhatsApp URL, FAQ; no message sent');
 const nojs=await browser.newPage({javaScriptEnabled:false});
 await nojs.goto(base+'servicios.html');assert.equal(await nojs.locator('[data-service-category]:visible').count(),6);assert.equal(await nojs.locator('.filter-controls').isVisible(),false);console.log('PASS no-JS fallback');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
