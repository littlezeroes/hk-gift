import { chromium, webkit, devices } from 'playwright';
import { expect } from 'playwright/test';
import { CTA_OPTIONS, CTA_COLOR_OPTIONS, CTA_COLOR_BASELINE } from '../../app/cta-options.ts';
import fs from 'node:fs';
const origin=process.env.APP_ORIGIN||'http://localhost:3355';
const out=process.env.CTA_OUT||'output/cta-demo-qa';fs.mkdirSync(out,{recursive:true});
const colorStudy=process.env.CTA_STUDY==='color';
const allOptions=colorStudy?[CTA_COLOR_BASELINE,...CTA_COLOR_OPTIONS]:CTA_OPTIONS;
const options=process.env.CTA_ONLY_MATERIAL?allOptions.filter(option=>option.id===process.env.CTA_ONLY_MATERIAL):allOptions;
if(!options.length)throw Error('Unknown material filter');
const section=colorStudy?'4 bảng màu CTA':'10 option button';
const route='/cta-demo?ctaMaterial='+options[0].id+(colorStudy?'&study=color':'&study=material');
const results=[];
const rgb=hex=>'rgb('+[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)).join(', ')+')';
const luminance=value=>{const channels=value.match(/[\d.]+/g).slice(0,3).map(Number).map(c=>{const x=c/255;return x<=.04045?x/12.92:((x+.055)/1.055)**2.4});return channels.reduce((n,x,i)=>n+x*[.2126,.7152,.0722][i],0)};
const contrast=(a,b)=>{const x=luminance(a),y=luminance(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const browser=await chromium.launch({channel:'chrome'});
const context=await browser.newContext({viewport:{width:1440,height:1100},reducedMotion:'reduce'});
const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
async function frameReady(frame,material){await frame.locator('html').evaluate((e,m)=>new Promise((resolve,reject)=>{const started=Date.now();const check=()=>{if(e.dataset.ctaMaterial===m)resolve();else if(Date.now()-started>12000)reject(Error('Material not inherited'));else setTimeout(check,50)};check()}),material);await frame.locator('.vsp-button[data-primary="true"]:not(:disabled)').first().waitFor({timeout:20000});}
try{
 await page.goto(origin+route,{waitUntil:'domcontentloaded',timeout:60000});
 await expect(page.locator(`[aria-label="${section}"] article`)).toHaveCount(colorStudy?4:10);
 for(const option of options){
  await page.getByLabel('Chọn option CTA',{exact:true}).selectOption(option.id);
  await page.locator('[aria-label="CTA trên 6 màn thật"]').scrollIntoViewIfNeeded();
  await expect(page.locator('iframe')).toHaveCount(6);
  for(const el of await page.locator('iframe').all()){
   await el.scrollIntoViewIfNeeded();let frame=await (await el.elementHandle()).contentFrame();
   for(let i=0;(!frame||!frame.url().includes(`ctaMaterial=${option.id}`))&&i<100;i++){await page.waitForTimeout(100);frame=await (await el.elementHandle()).contentFrame()}
   if(!frame)throw Error('No product frame');
   await frameReady(frame,option.id);
   const check=await frame.locator('.vsp-button[data-primary="true"]:not(:disabled)').first().evaluate(e=>{const s=getComputedStyle(e),bg=e.querySelector('.vsp-button-bg'),b=getComputedStyle(bg),r=e.getBoundingClientRect();return{text:e.innerText,color:s.color,material:getComputedStyle(e).getPropertyValue('--cta-surface').trim(),paint:b.backgroundImage,background:b.backgroundColor,shadow:b.boxShadow,radius:s.borderRadius,border:b.borderStyle,disabled:e.disabled,width:r.width,height:r.height,scale:r.width/e.offsetWidth,overflow:document.documentElement.scrollWidth>innerWidth+1}});
   expect(check.material).toBeTruthy();expect(check.border).toBe('solid');expect(check.height).toBeGreaterThanOrEqual(44);expect(Math.abs(check.scale-1)).toBeLessThan(.01);expect(check.overflow).toBe(false);
   if(colorStudy){expect(check.color).toBe(rgb(option.foreground));expect(check.background).toBe(rgb(option.background));expect(check.paint).toBe('none');expect(check.shadow).toBe('none');expect(contrast(check.color,check.background)).toBeGreaterThanOrEqual(4.5);check.contrast=Number(contrast(check.color,check.background).toFixed(2));}
   if(option.id==='bevel'){const layers=check.shadow.replace(/rgba?\([^)]*\)/g,'').split(',').map(s=>s.match(/-?[\d.]+px/g)?.map(Number.parseFloat)||[]);check.maxShadowOffset=Math.max(...layers.map(v=>Math.abs(v[1]||0)));check.maxShadowBlur=Math.max(...layers.map(v=>v[2]||0));expect(check.maxShadowOffset).toBeLessThanOrEqual(1);expect(check.maxShadowBlur).toBeLessThanOrEqual(2);}
   results.push({material:option.id,screen:new URL(frame.url()).pathname,pass:true,...check});
  }
  console.log('PASS',option.id,'on six product screens');
 }
 await page.getByRole('button',{name:'Hiện tại',exact:true}).click();
 await expect(page.locator('html')).not.toHaveAttribute('data-cta-material');
 await page.getByLabel('Chọn option CTA',{exact:true}).selectOption(options[0].id);
 await page.getByRole('button',{name:'Nền tối',exact:true}).click();
 await page.locator(`[aria-label="${section}"]`).screenshot({path:out+'/ten-dark.png'});
 await page.getByRole('button',{name:'Nền sáng',exact:true}).click();
 await page.locator(`[aria-label="${section}"]`).screenshot({path:out+'/ten-light.png'});
 for(const card of await page.locator('[aria-label="4 bố cục CTA"] article').all()){await card.locator('button[data-primary="true"]').click();await expect(card).toHaveAttribute('data-active','true');}
 await page.locator('[aria-label="4 bố cục CTA"]').screenshot({path:out+'/four-layouts.png'});
 expect(errors).toEqual([]);
 console.log('PASS compare, grounds, four layouts, no page errors');
}finally{await browser.close();}
const safari=await webkit.launch();
try{for(const name of ['iPhone SE','iPhone 13']){
 const c=await safari.newContext({...devices[name],reducedMotion:'reduce'});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(origin+route,{waitUntil:'domcontentloaded',timeout:60000});await expect(p.locator(`[aria-label="${section}"] article`)).toHaveCount(colorStudy?4:10);expect(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1)).toBe(false);
 for(const option of options){const button=p.getByRole('button',{name:option.id==='beige-control'?'Đối chiếu vàng be trước':`Dùng option ${(colorStudy?CTA_COLOR_OPTIONS:CTA_OPTIONS).indexOf(option)+1}: ${option.name}`,exact:true});await button.click();await expect(p.locator('html')).toHaveAttribute('data-cta-material',option.id);}
 await p.locator('[aria-label="Chọn màn demo"]').getByRole('button',{name:'Nạp tiền',exact:true}).click();await expect(p.locator('iframe')).toHaveCount(1);const el=p.locator('iframe');await el.scrollIntoViewIfNeeded();const frame=await (await el.elementHandle()).contentFrame();await frameReady(frame,options.at(-1).id);expect(await frame.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1)).toBe(false);
 await el.screenshot({path:out+'/'+name.replaceAll(' ','-')+'-deposit.png'});expect(errs).toEqual([]);results.push({device:name,pass:true,checks:`${options.length} selections, mobile overflow, mobile deposit iframe`});await c.close();console.log('PASS WebKit',name);
}}finally{await safari.close();}
fs.writeFileSync(out+'/results.json',JSON.stringify({origin,verifiedAt:new Date().toISOString(),cases:results.length,results,errors},null,2));
