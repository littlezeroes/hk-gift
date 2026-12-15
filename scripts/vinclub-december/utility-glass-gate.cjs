/* Regression for the brown silhouette above the glass notch and responsive overflow.
 * Captures the real V15 embedded utility route; PNG pixels outside the glass must
 * match a capture with the front glass hidden. No payment calls are made. */
const {chromium}=require('playwright');
const {PNG}=require('pngjs');
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const origin=process.env.VCL_TEST_ORIGIN||'http://localhost:3300';
const out=process.env.VCL_GLASS_OUTPUT||'/tmp/v15-glass-harness';
fs.mkdirSync(out,{recursive:true});
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try {
  const page=await browser.newPage();
  await page.goto(`${origin}/ui-templates/sumeria/vsp?host=vinclub&header=glass&walletLook=whiteglass&homeUI=v15&reminders=0&embedded=1&hostBack=1&hostTab=1&mode=light&tier=V%C3%A0ng`);
  await page.locator('.vu-widgets').waitFor();
  await page.waitForTimeout(2200);
  await page.addStyleTag({content:'*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}'});
  for(const asset of ['front','back']) {
   const r=await page.request.get(`${origin}/vinclub-materials/option2/glass-wallet-${asset}-champagne-v3.png`);
   assert.equal(r.status(),200,`${asset} material loads`);
  }
  const actionSurface=await page.locator('.vh-actions').evaluate(e=>({background:getComputedStyle(e).backgroundColor,blur:getComputedStyle(e).backdropFilter}));
  assert.equal(actionSurface.background,'rgba(0, 0, 0, 0)','No extra white action capsule');
  assert.equal(actionSurface.blur,'none','No extra action blur');
  const report=[];
  for(const [width,height] of [[320,667],[375,667],[393,852],[440,956],[852,393]]) {
   await page.setViewportSize({width,height});
   await page.locator('.vh-scroll').evaluate(e=>e.scrollTop=0);
   await page.waitForTimeout(180);
   const layout=await page.evaluate(()=>{
    const rect=s=>document.querySelector(s).getBoundingClientRect();
    const w=rect('.vh-wallet'),c=rect('.vh-card-balance'),p=rect('.vh-pocket'),s=rect('.vh-host-tab-settings');
    return {overflow:document.documentElement.scrollWidth>innerWidth,cardInside:c.left>=w.left&&c.right<=w.right,settingsText:document.querySelector('.vh-host-tab-settings').innerText,settingsWidth:s.width,legacyShape:document.querySelectorAll('.vh-pocket svg').length,pocket:{x:p.x,y:p.y,width:p.width,height:p.height}};
   });
   assert.equal(layout.overflow,false,'No horizontal overflow');
   assert.equal(layout.cardInside,true,'Cards stay in wallet');
   assert.equal(layout.settingsText,'','Settings is icon only');
   assert.equal(layout.settingsWidth,44,'Settings hit target');
   assert.equal(layout.legacyShape,0,'No duplicate pocket SVG');
   const normal=PNG.sync.read(await page.screenshot({path:path.join(out,`${width}x${height}.png`)}));
   await page.locator('.vh-pocket').evaluate(e=>e.style.visibility='hidden');
   const without=PNG.sync.read(await page.screenshot());
   await page.locator('.vh-pocket').evaluate(e=>e.style.visibility='');
   // The central cutout must expose the unchanged black account card.
   let notchDelta=0;
   for(const fraction of [.43,.5,.57]) {
    const x=Math.round(layout.pocket.x+layout.pocket.width*fraction);
    const y=Math.round(layout.pocket.y+4);
    for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)for(let ch=0;ch<3;ch++) {
     const i=((y+dy)*normal.width+x+dx)*4+ch;
     notchDelta=Math.max(notchDelta,Math.abs(normal.data[i]-without.data[i]));
    }
   }
   assert.ok(notchDelta<=4,`No colored shape protrudes into notch: ${notchDelta}`);
   const bx=Math.round(layout.pocket.x+layout.pocket.width*.2),by=Math.round(layout.pocket.y+24);
   const bi=(by*normal.width+bx)*4;
   const bodyDelta=Math.max(...[0,1,2].map(ch=>Math.abs(normal.data[bi+ch]-without.data[bi+ch])));
   assert.ok(bodyDelta>15,`Glass body must be visibly rendered: ${bodyDelta}`);
   if(width===393) {
    const p=layout.pocket;
    await page.screenshot({path:path.join(out,'notch-detail.png'),clip:{x:p.x,y:p.y-12,width:p.width,height:54}});
    await page.locator('.vh-scroll').evaluate(e=>e.scrollTop=e.scrollHeight);
    await page.mouse.move(180,180);await page.mouse.wheel(0,-1600);await page.waitForTimeout(350);
    assert.equal(await page.locator('.vh-scroll').evaluate(e=>e.scrollTop),0,'Returns to scroll top');
    await page.screenshot({path:path.join(out,'scroll-return.png')});
   }
   report.push({width,height,notchDelta,bodyDelta,...layout});
  }
  fs.writeFileSync(path.join(out,'report.json'),JSON.stringify(report,null,2));
  console.log(`PASS: ${report.length} viewports, notch pixels, icon-only settings, no SVG shape or overflow. Evidence: ${out}`);
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});
