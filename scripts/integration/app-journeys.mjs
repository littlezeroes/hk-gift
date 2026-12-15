import {chromium,devices} from 'playwright';
import {expect} from 'playwright/test';
import fs from 'node:fs';

const origin=process.env.APP_ORIGIN||'http://localhost:3355';
const out=process.env.JOURNEYS_OUT||'output/integration/journeys';fs.mkdirSync(out,{recursive:true});
const browser=await chromium.launch({channel:'chrome'});
const results=[];
async function visibleFrames(page){const frames=[];for(const frame of page.frames()){let parent=frame,visible=true;while(parent.parentFrame()){const el=await parent.frameElement();if(!await el.isVisible()){visible=false;break}parent=parent.parentFrame()}if(visible)frames.push(frame)}return frames.reverse()}
async function find(page,make,description,timeout=18000){const until=Date.now()+timeout;while(Date.now()<until){for(const f of await visibleFrames(page)){// Server-rendered payment controls can paint before their event handlers attach.
const workspace=f.locator('[data-core-workspace]').first();if(await workspace.count()&&!await workspace.getAttribute('data-core-ready')){const present=await workspace.evaluate(e=>e.hasAttribute('data-core-ready'));if(!present)continue}
const list=make(f);for(let i=0;i<await list.count();i++){const el=list.nth(i);if(await el.isVisible())return el}}await page.waitForTimeout(150)}throw Error('Không thấy '+description)}
const button=(p,name)=>find(p,f=>f.getByRole('button',{name,exact:typeof name==='string'}),'nút '+name);
const text=(p,t)=>find(p,f=>f.getByText(t,{exact:false}),'nội dung '+t);
const tap=async(p,name)=>{await(await button(p,name)).click();await p.waitForTimeout(150)};
async function utilities(p){await p.goto(origin+'/home?menus=1&launch=0&wallet=active');await p.locator('[data-vsp-glass-bar] button').filter({hasText:'Tiện ích'}).click();await button(p,'Nạp / Rút')}
async function amount(p,digits){for(const key of digits)await tap(p,key)}
async function authenticate(p){await tap(p,'Xác thực')}
async function run(id,fn){if(process.env.ONLY&&!id.includes(process.env.ONLY))return;const context=await browser.newContext(process.env.MOBILE_DEVICE?devices[process.env.MOBILE_DEVICE]:{viewport:{width:393,height:852}});const p=await context.newPage();p.setDefaultTimeout(12000);const errors=[];p.on('pageerror',e=>errors.push(e.message));const started=Date.now();try{await fn(p);expect(errors).toEqual([]);results.push({id,pass:true,ms:Date.now()-started});console.log('PASS',id)}catch(e){results.push({id,pass:false,error:e.message.split('\n')[0],errors,ms:Date.now()-started});console.log('FAIL',id,e.message.split('\n')[0])}finally{await p.screenshot({path:`${out}/${id}.png`}).catch(()=>{});await context.close()}}
try{
await run('home-notifications',async p=>{await p.goto(origin+'/home?menus=1&launch=0');await p.getByRole('button',{name:/Thông báo/}).first().click();await text(p,'Thông báo')});
await run('home-membership',async p=>{await p.goto(origin+'/home?menus=1&launch=0');await p.getByRole('button',{name:/Hạng Vàng/}).click();await text(p,'Vàng')});
await run('deposit-from-home',async p=>{await utilities(p);await tap(p,'Nạp / Rút');await amount(p,['5','000','0','0']);await tap(p,'Nạp tiền');await authenticate(p);await tap(p,'Mở Techcombank để xác thực');await tap(p,'Đã xác thực');await text(p,'Giao dịch thành công');await text(p,'500.000')});
await run('withdraw-from-home',async p=>{await utilities(p);await tap(p,'Nạp / Rút');const tab=await find(p,f=>f.getByRole('tab',{name:'Rút tiền',exact:true}),'tab Rút tiền');await tab.click();await amount(p,['2','000','0','0']);await tap(p,'Rút tiền');await authenticate(p);await text(p,'Giao dịch thành công');await text(p,'200.000')});
await run('transfer-wallet-from-home',async p=>{await utilities(p);await tap(p,'Chuyển');await tap(p,/Phạm Minh Nhật/);await amount(p,['1','000','0','0']);await tap(p,'Chuyển tiền');await authenticate(p);await text(p,'Giao dịch thành công');await text(p,'100.000')});
await run('qr-from-home',async p=>{await p.goto(origin+'/home?menus=1&launch=0&wallet=active');await tap(p,'Quét QR');const camera=await find(p,f=>f.locator('[data-core-phone][data-scenario]'),'khung camera');await camera.click({position:{x:190,y:320}});await text(p,'Số tiền');await tap(p,'Chuyển tiền');await authenticate(p);await text(p,'Giao dịch thành công')});
await run('history-from-home',async p=>{await utilities(p);await tap(p,'Lịch sử');await text(p,'Lịch sử giao dịch');const row=await find(p,f=>f.locator('[data-history-row], [data-history-transaction], [data-transaction-row]'),'giao dịch',4000).catch(()=>null);if(row){await row.click();await text(p,'Chi tiết giao dịch')}else{const entries=await text(p,/Vinpearl|Chuyển tiền đến|Nạp tiền từ/);await entries.click();await text(p,'Chi tiết giao dịch')}});
await run('insurance-entry-from-home',async p=>{await utilities(p);await tap(p,/Bảo hiểm/);await text(p,'Bảo hiểm');await button(p,/Mua|Khám phá|TNDS|Xe máy/)});
await run('loan-entry-from-home',async p=>{await utilities(p);await tap(p,/Quỹ dự phòng/);await text(p,/Vay|vay|khoản vay/);await tap(p,'Khám phá ngay');await text(p,/Vay|vay|khoản vay/)});
await run('vpoint-from-home',async p=>{await utilities(p);await tap(p,'VPoint');await text(p,'VPoint');await button(p,'Nạp')});
await run('earn-from-home',async p=>{await utilities(p);await tap(p,'Sinh lời');await text(p,/Sinh lời|Lợi nhuận/);await button(p,/Nạp|Bật sinh lời|Tiếp tục/)});
await run('shopping-from-home',async p=>{await p.goto(origin+'/home?menus=1&launch=0');await p.locator('[data-vsp-glass-bar] button').filter({hasText:'Mua sắm'}).click();await find(p,f=>f.locator('[data-shopping-screen="hub"]'),'hub Mua sắm');await tap(p,/8Wonder.*World Tour/);await find(p,f=>f.locator('[data-shopping-screen="detail"]'),'chi tiết sự kiện')});
}finally{fs.writeFileSync(`${out}/results${process.env.ONLY?'-'+process.env.ONLY:''}.json`,JSON.stringify({origin,results},null,2));await browser.close()}
console.log(JSON.stringify({passed:results.filter(r=>r.pass).length,total:results.length,failures:results.filter(r=>!r.pass)},null,2));
process.exitCode=results.every(r=>r.pass)?0:1;
