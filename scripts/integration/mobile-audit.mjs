import {chromium,webkit,devices} from 'playwright';
import fs from 'node:fs';

const origin=process.env.APP_ORIGIN||'https://huykieu-design.vercel.app';
const out=process.env.AUDIT_OUT||'output/mobile-audit';fs.mkdirSync(out,{recursive:true});
const browserName=process.env.BROWSER||'chromium';
const browser=await(browserName==='webkit'?webkit:chromium).launch(browserName==='webkit'?{headless:true}:{channel:'chrome',headless:true});
const deviceList=process.env.DEVICES?.split(',')||['iPhone SE','iPhone 13','iPhone 15 Pro','Pixel 7','iPhone 15 Pro Max'];
const samples=[
 ['home','/home?menus=1&launch=0&wallet=active'],
 ['shopping','/home?menus=1&launch=0&wallet=active','Mua sắm'],
 ['utilities','/home?menus=1&launch=0&wallet=active','Tiện ích'],
 ['deposit','/home?menus=1&launch=0&wallet=active','Tiện ích','Nạp / Rút'],
 ['transfer','/home?menus=1&launch=0&wallet=active','Tiện ích','Chuyển'],
 ['qr','/home?menus=1&launch=0&wallet=active',null,'Quét QR'],
 ['history','/home?menus=1&launch=0&wallet=active','Tiện ích','Lịch sử'],
 ['insurance','/insurance?embedded=1&hostCanvas=sumeria&brand=vsp'],
 ['loan','/cash-loan/external/onboarding-intro?embedded=1&hostCanvas=sumeria&brand=vsp'],
 ['event','/shopping?embedded=1&screen=detail&state=default'],
 ['voucher','/core-wallet/voucher?embedded=1&hostCanvas=sumeria&brand=vsp'],
 ['vpoint','/core-wallet/vpoint?embedded=1&hostCanvas=sumeria&brand=vsp'],
 ['activation','/driver-care/activate?embedded=1&wallet=1&hostCanvas=sumeria&brand=vsp&theme=light'],
];
async function visibleFrames(page){const frames=[];for(const f of page.frames()){let parent=f,visible=true;while(parent.parentFrame()){const e=await parent.frameElement();if(!await e.isVisible()){visible=false;break}parent=parent.parentFrame()}if(visible)frames.push(f)}return frames}
async function button(page,name){const end=Date.now()+25000;while(Date.now()<end){for(const f of(await visibleFrames(page)).reverse()){const core=f.locator('[data-core-workspace]');if(await core.count()&&!await core.first().evaluate(e=>e.hasAttribute('data-core-ready')))continue;const buttons=f.getByRole('button',{name,exact:true});for(let i=0;i<await buttons.count();i++)if(await buttons.nth(i).isVisible())return buttons.nth(i)}await page.waitForTimeout(150)}throw Error('Missing button '+name)}
async function ready(page,id) {
 const selectors={shopping:'[data-shopping-screen="hub"]',deposit:'[data-core-workspace][data-core-ready]',transfer:'[data-quick-transfer]',qr:'[data-core-phone][data-scenario]'};
 if(selectors[id]){const end=Date.now()+60000;let found=false;while(Date.now()<end){for(const f of await visibleFrames(page)){const node=f.locator(selectors[id]).first();if(await node.isVisible()){found=true;break}}if(found)break;await page.waitForTimeout(200)}if(!found)throw Error('Screen not ready: '+id)}
 await page.waitForTimeout(900);
 for(const f of await visibleFrames(page)){
 await f.waitForLoadState('load',{timeout:30000});
 // React can mount an embedded screen after the document's load event.
 await f.evaluate(()=>Promise.race([
  Promise.all([...document.images].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.height&&r.right>0&&r.left<innerWidth&&r.bottom>0&&r.top<innerHeight&&getComputedStyle(e).visibility==='visible'}).map(e=>e.complete?Promise.resolve():new Promise(resolve=>{e.addEventListener('load',resolve,{once:true});e.addEventListener('error',resolve,{once:true})}))),
  new Promise(resolve=>setTimeout(resolve,10000))
 ]));
}
}
async function measure(page){const frames=[];for(const f of await visibleFrames(page)){
 const metrics=await f.evaluate(()=>{
  const visible=e=>{const b=e.getBoundingClientRect(),s=getComputedStyle(e);if(!b.width||!b.height||s.display==='none'||s.visibility!=='visible'||Number(s.opacity)===0||b.right<=0||b.left>=innerWidth||b.bottom<=0||b.top>=innerHeight)return false;for(let p=e.parentElement;p;p=p.parentElement){const c=getComputedStyle(p);if(c.visibility!=='visible'||c.display==='none'||Number(c.opacity)===0||p.hidden)return false}return true};
  const geometry=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return{tag:e.tagName,classes:String(e.className).slice(0,140),x:Math.round(r.x),y:Math.round(r.y),width:Math.round(r.width),height:Math.round(r.height),offsetWidth:e.offsetWidth,scale:e.offsetWidth?Number((r.width/e.offsetWidth).toFixed(3)):null,transform:s.transform,zoom:s.zoom}};
  const statuses=[...document.querySelectorAll('[data-status-bar],.gold-status,.vh-status,.vk-status,.sm-status')].filter(visible).map(e=>({...geometry(e),text:e.innerText?.trim()}));
  const clocks=[...document.querySelectorAll('span,b,strong,div')].filter(e=>e.childElementCount===0&&/^9:41$/.test(e.textContent.trim())&&visible(e)).map(geometry);
  const shells=[...document.querySelectorAll('.gold-phone,.vh-phone,.sm-phone,[data-core-phone],iframe,main[data-core-workspace]')].filter(visible).filter(e=>!e.closest('#vinclub-onboarding-wallet')).map(geometry);
  const images=[...document.images].filter(visible).map(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);const ratio=e.naturalWidth&&e.naturalHeight?(r.width/r.height)/(e.naturalWidth/e.naturalHeight):1;return{src:new URL(e.currentSrc||e.src,location.href).pathname,...geometry(e),natural:[e.naturalWidth,e.naturalHeight],fit:s.objectFit,distortion:Number(ratio.toFixed(3)),broken:!e.complete||!e.naturalWidth,stretched:s.objectFit==='fill'&&Math.abs(Math.log(ratio))>.12}});
  const overflow=[...document.querySelectorAll('main,section,iframe,header,[role=dialog]')].filter(visible).filter(e=>{const r=e.getBoundingClientRect();return r.left< -1||r.right>innerWidth+1}).map(geometry);
  return{viewport:[innerWidth,innerHeight],bodyWidth:document.documentElement.scrollWidth,horizontalOverflow:document.documentElement.scrollWidth>innerWidth+1,statuses,clocks,shells,images,overflow,scrollAreas:[...document.querySelectorAll("[data-core-scroll]")].map(geometry)};
 });frames.push({url:f.url(),...metrics});
 }return frames}
const results=[];
try{for(const device of deviceList){const config=devices[device];if(!config)throw Error('Unknown device '+device);const context=await browser.newContext({...config,defaultBrowserType:undefined,reducedMotion:'reduce'});const page=await context.newPage();page.setDefaultTimeout(20000);const errors=[];page.on('pageerror',e=>errors.push(e.message));
for(const[id,path,tab,action]of samples){if(process.env.ONLY&&!id.includes(process.env.ONLY))continue;errors.length=0;try{await page.goto(origin+path,{waitUntil:'load',timeout:60000});if(tab){await page.locator('[data-vsp-glass-bar] button').filter({hasText:tab}).click();if(tab==='Tiện ích')await button(page,'Nạp / Rút');else await page.waitForTimeout(700)}if(action)await(await button(page,action)).click();await ready(page,id);const frames=await measure(page);const result={device,browser:browserName,id,errors:[...errors],frames};await page.screenshot({path:`${out}/${browserName}-${device.replaceAll(' ','-')}-${id}.png`,scale:'css'});if(id==='qr'){
 const upload=await button(page,'Tải ảnh lên');await upload.scrollIntoViewIfNeeded();await upload.click();
 let opened=false;for(const f of await visibleFrames(page))if(await f.getByText('Chọn ảnh mã QR',{exact:true}).isVisible())opened=true;
 if(!opened)throw Error('QR upload sheet did not open');
}result.errors=[...errors];results.push(result);console.log(JSON.stringify({device,id,errors:errors.length,clocks:frames.reduce((n,f)=>n+f.clocks.length,0),status:frames.reduce((n,f)=>n+f.statuses.length,0),overflow:frames.filter(f=>f.horizontalOverflow).map(f=>f.url),scales:frames.flatMap(f=>f.shells.filter(s=>s.scale&&Math.abs(s.scale-1)>.01)),stretched:frames.flatMap(f=>f.images.filter(i=>i.stretched||i.broken).map(i=>({src:i.src,fit:i.fit,distortion:i.distortion,broken:i.broken}))) }));}catch(e){results.push({device,browser:browserName,id,error:e.message,errors:[...errors]});console.log('ERROR',device,id,e.message.split('\n')[0])}}
await context.close();}}finally{await browser.close();fs.writeFileSync(`${out}/${browserName}-results.json`,JSON.stringify({origin,results},null,2))}

const failures=results.flatMap(r=>{
 const issues=[];
 if(r.error)issues.push(r.error);
 if(r.errors?.length)issues.push('JavaScript errors');
 for(const f of r.frames||[]){
  const mobile=f.viewport[0]<=500&&!r.device.startsWith('Desktop');
  if(mobile&&f.clocks.length)issues.push('Mock status clock visible');
  if(f.horizontalOverflow)issues.push('Horizontal overflow');
  if(f.images.some(i=>i.broken||i.stretched))issues.push('Broken or distorted image');
  if(f.shells.some(s=>s.scale&&Math.abs(s.scale-1)>.01))issues.push('Scaled screen shell');
  if(r.id==='deposit'&&f.scrollAreas?.some(s=>s.height<48))issues.push('Amount area clipped');
 }
 return issues.length?[{device:r.device,id:r.id,issues}]:[];
});
fs.writeFileSync(`${out}/${browserName}-summary.json`,JSON.stringify({origin,total:results.length,passed:results.length-failures.length,failures},null,2));
console.log(JSON.stringify({total:results.length,failures}));
process.exitCode=failures.length?1:0;
