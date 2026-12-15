const assert = require('node:assert/strict');
const {chromium} = require('playwright');
const origin = process.env.REVIEW_ORIGIN || 'http://localhost:3355';
(async () => {
 const browser = await chromium.launch({channel:'chrome',headless:true});
 try {
  for (const width of [360,393,430]) {
   const page = await browser.newPage({viewport:{width,height:852}});
   const errors = [], documents = [];
   page.on('pageerror', error => errors.push(error.message));
   page.on('request', request => {if(request.isNavigationRequest())documents.push(request.url())});
   await page.goto(origin+'/shopping?screen=hub&state=default&brand=vsp',{waitUntil:'domcontentloaded'});
   await page.locator('.sm-hub-sheet').waitFor({timeout:90000});
   assert.deepEqual(await page.getByRole('tablist',{name:'Điều hướng chính'}).getByRole('tab').allTextContents(),['Trang chủ','Tiện ích','Mua sắm','VinCare']);
   const geometry = await page.evaluate(() => {
    const box = selector => document.querySelector(selector).getBoundingClientRect();
    const phone = box('.sm-phone');
    return {
     headingInset:box('.sm-hub-sheet h2').left-phone.left,
     gridInset:box('.sm-service-grid').left-phone.left,
     bridgeGap:box('.sm-hub-sheet h2').top-box('.sm-assets-bridge').bottom,
     cardPadding:getComputedStyle(document.querySelector('.sm-event-invitation')).padding,
     labelColor:getComputedStyle(document.querySelector('.sm-service-grid button')).color,
     overflow:document.documentElement.scrollWidth>innerWidth,
    };
   });
   assert.equal(geometry.headingInset,22);
   assert.equal(geometry.gridInset,22);
   assert.equal(geometry.bridgeGap,24);
   assert.equal(geometry.cardPadding,'0px');
   assert.equal(geometry.labelColor,'rgb(8, 8, 8)');
   assert.equal(geometry.overflow,false);
   // Let the idle warm-up finish, then prove tab taps never navigate or recreate either page.
   await page.waitForFunction(() => {
    const frame=document.querySelector('iframe[title="Tiện ích"]');
    return !!frame?.contentDocument?.querySelector('.vh-phone');
   },null,{timeout:90000});
   await page.locator('.sm-scroll').evaluate(node => {node.scrollTop=400;node._retained=true});
   await page.locator('iframe[title="Tiện ích"]').evaluate(frame => frame.contentWindow._retained=true);
   const before=documents.length;
   const timings=[];
   for(const name of ['Trang chủ','Tiện ích','Mua sắm','VinCare','Mua sắm']) {
    const ms=await page.getByRole('tab',{name,exact:true}).evaluate(button=>new Promise(resolve=>{
     const start=performance.now();button.click();requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(performance.now()-start)));
    }));
    assert.equal(await page.getByRole('tab',{name,exact:true}).getAttribute('aria-selected'),'true');
    timings.push({tab:name,ms:Math.round(ms)});
   }
   assert.deepEqual(documents.slice(before),[],'Changing app tabs must not navigate a document');
   assert.equal(await page.locator('.sm-scroll').evaluate(node=>node._retained&&node.scrollTop===400),true);
   assert.equal(await page.locator('iframe[title="Tiện ích"]').evaluate(frame=>frame.contentWindow._retained),true);
   await page.locator('.sm-scroll').evaluate(node=>node.scrollTop=0);
   await page.locator('.sm-editorial-hit').first().click();
   await page.locator('[data-shopping-screen="detail"]').waitFor();
   assert.equal(await page.locator('[data-vsp-glass-bar]').isHidden(),true,'Shopping subflows hide the app tab bar');
   assert.deepEqual(errors,[]);
   console.log('PASS',width+'px',JSON.stringify({geometry,timings,retained:true,newDocuments:0}));
   await page.close();
  }
 } finally {await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
