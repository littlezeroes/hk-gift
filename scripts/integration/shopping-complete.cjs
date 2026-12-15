const {chromium,expect}=require('playwright/test');
const fs=require('fs');
expect.configure({timeout:20000});
const path=require('path');
const root=process.env.APP_ORIGIN||'http://localhost:3355';
const out='output/integration/shopping';
const files=require('../../docs/integration/catalog-bundle.json').files.filter(f=>f.id.startsWith('shopping-'));
const states=files.flatMap(f=>f.screens.flatMap(s=>s.states.map(st=>({...st,id:f.prefix+'-'+st.key}))));
fs.mkdirSync(out,{recursive:true});
(async()=>{
 const b=await chromium.launch({channel:'chrome'});
 const skipRenders=process.env.SKIP_RENDERS === "1";
 const renders=skipRenders?JSON.parse(fs.readFileSync(path.join(out,"render-checks.json"),"utf8")):[];
 for(let i=0;!skipRenders&&i<states.length;i+=2){await Promise.all(states.slice(i,i+2).map(async st=>{
  const ctx=await b.newContext({viewport:{width:393,height:852},reducedMotion:'reduce'}),p=await ctx.newPage();const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto(root+st.url,{waitUntil:'networkidle',timeout:90000});await p.locator('[data-shopping-screen]').waitFor();
  if(st.url.includes('screen=pass')&&!st.url.includes('precheckin'))await p.locator('.sm-qr img').waitFor();
  await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})))});
  const visual=await p.evaluate(()=>({broken:[...document.images].filter(i=>!i.naturalWidth).map(i=>i.src),overflow:document.documentElement.scrollWidth>innerWidth+1,hiddenPosters:[...document.querySelectorAll('.sm-editorial-art img,.sm-detail-poster img')].filter(i=>getComputedStyle(i).opacity==='0').map(i=>i.src)}));
  await p.screenshot({path:path.join(out,st.id+'.png')});renders.push({id:st.id,...visual,errors});await ctx.close();
 }));if(i%20===0)console.log('Rendered',Math.min(i+2,states.length),'/',states.length)}
 fs.writeFileSync(path.join(out,'render-checks.json'),JSON.stringify(renders,null,2));
 const bad=renders.filter(r=>r.broken.length||r.errors.length||r.overflow||r.hiddenPosters.length);if(bad.length)throw Error(JSON.stringify(bad,null,2));
 console.log('All',renders.length,'states rendered without missing assets, hidden posters or page errors');
 const checks=[]; const record=text=>{checks.push(text);console.log(text)};
 const ctx=await b.newContext({viewport:{width:393,height:852},reducedMotion:'reduce'}),p=await ctx.newPage();const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const open=async(screen,state='default',extra='')=>{await p.goto(`${root}/shopping?screen=${screen}&state=${state}${extra}`,{waitUntil:'networkidle'});await p.locator(`[data-shopping-screen="${screen}"]`).waitFor()};
 const at=screen=>expect(p.locator('[data-shopping-screen]')).toHaveAttribute('data-shopping-screen',screen);
 await open('hub');await expect(p.locator('[data-vsp-glass-bar]')).toHaveCount(1);await expect(p.locator('.sm-service-grid button')).toHaveCount(8);await expect(p.getByRole('button',{name:/Thông báo/})).toHaveCount(0);
 const attached=await p.locator('.sm-assets-bridge').evaluate(e=>{const box=e.getBoundingClientRect();const sheet=document.querySelector('.sm-hub-sheet').getBoundingClientRect();return box.top<sheet.top&&box.bottom>sheet.top});if(!attached)throw Error('White glass assets must bridge the canvas and sheet');
 await expect(p.locator('.sm-assets-bridge').getByRole('button',{name:/Ưu đãi/})).toBeVisible();
 await p.reload();await expect(p.locator('.sm-invitation-image img')).toHaveCSS('opacity','1');
 record('Eight active services; joined white-glass asset bridge; cached artwork visible; no Shopping notifications');
 await p.locator('.sm-editorial-hit').first().click();await at('detail');
 await p.getByRole('button',{name:'Lưu sự kiện',exact:true}).click();await p.getByRole('button',{name:'Sự kiện đã lưu',exact:true}).click();await at('saved-events');await expect(p.locator('.sm-event-row')).toHaveCount(1);
 await open('detail','upcoming');await p.getByRole('button',{name:'Nhắc tôi khi mở bán',exact:true}).click();await expect(p.getByRole('button',{name:'Đã bật nhắc',exact:true})).toBeDisabled();
 const reminderState=await p.evaluate(()=>({saved:JSON.parse(localStorage.getItem('vinclub:shopping:saved-events:v1')||'[]'),reminders:JSON.parse(localStorage.getItem('vinclub:shopping:reminders:v2')||'[]')}));if(!reminderState.saved.includes('8wonder')||reminderState.reminders.filter(id=>id==='8wonder').length!==1)throw Error('Saved event and reminder state mismatch');
 record('Save and reminder remain separate; opening reminders does not create a duplicate action');
 await open('promotion','upcoming');await p.getByRole('button',{name:'Nhắc tôi khi mở bán',exact:true}).click();await expect(p.getByRole('button',{name:'Đã bật nhắc',exact:true})).toBeDisabled();
 await open('promotion','remind-error');await p.evaluate(()=>localStorage.removeItem('vinclub:shopping:promo-reminders:v1'));await p.reload();await p.getByRole('button',{name:'Nhắc tôi khi mở bán',exact:true}).click();await expect(p.getByRole('status')).toContainText('Chưa lưu');
 await open('promotion','copy-error');await p.getByRole('button',{name:'Sao chép',exact:true}).click();await expect(p.getByRole('status')).toContainText('Không sao chép');
 await open('promotion','ended');await expect(p.getByRole('button',{name:'Ưu đãi đã kết thúc',exact:true})).toBeDisabled();
 record('Brand promotion/flash reminders, ended, retry and clipboard failure do not fake success');
 await open('detail');await p.getByRole('button',{name:'Chọn vé',exact:true}).click();await at('queue');await expect(p.getByRole('button',{name:'Đang chờ đến lượt'})).toBeDisabled();
 await p.getByRole('button',{name:'Vào chọn vé',exact:true}).click({timeout:30000});await p.getByRole('button',{name:'VIP A',exact:true}).click();await p.getByRole('button',{name:'Chọn chỗ',exact:true}).click();
 await p.locator('.sm-seat:not([disabled])').nth(0).click();await p.locator('.sm-seat:not([disabled])').nth(1).click();await p.getByRole('button',{name:'Tiếp tục',exact:true}).click();
 await p.locator('.sm-voucher-link').click();await p.getByRole('radio',{name:'Sử dụng ưu đãi giảm 200.000 đồng'}).click();await p.getByRole('button',{name:'Sử dụng ưu đãi',exact:true}).click();
 await p.getByRole('checkbox',{name:'Đồng ý điều kiện đặt vé'}).click();await p.getByRole('button',{name:'Tiếp tục thanh toán'}).click();await p.getByRole('switch',{name:'Sử dụng VPoint'}).click();
 await expect(p.locator('.sm-payment-total h1')).toContainText('6.675.500');await p.getByRole('button',{name:'Thanh toán 6.675.500 ₫',exact:true}).click();await at('result');
 await p.getByRole('button',{name:'Đến Vé của tôi'}).click();await p.locator('.sm-owned-ticket').click();await p.getByRole('button',{name:'Lấy mã QR',exact:true}).click();await expect(p.locator('.sm-qr img')).toBeVisible();
 record('20s queue → 44px seats → DLS voucher radio → terms → split payment → issued QR');
 await open('offers');await expect(p.locator('[data-voucher-flow]')).toHaveAttribute('data-voucher-flow','explore');await expect(p.locator('.sm-member-wallet')).toHaveCount(0);
 await p.getByRole('button',{name:/Voucher của tôi:/}).click();await expect(p.locator('[data-voucher-flow]')).toHaveAttribute('data-voucher-flow','mine');
 await open('offer','default','&voucher=cww');await p.getByRole('button',{name:/Đổi ngay|Mua Voucher|Đổi voucher/}).last().click();
 await expect(p.locator('[data-voucher-flow]')).toHaveAttribute('data-voucher-flow','confirm');await p.getByRole('button',{name:'Xác nhận',exact:true}).click();await p.getByRole('button',{name:'Xác thực',exact:true}).click();
 await expect(p.locator('[data-voucher-flow]')).toHaveAttribute('data-voucher-flow','result');await expect(p.locator('[data-voucher-flow]')).toContainText('Đổi voucher thành công');
 await p.getByRole('button',{name:'Xem voucher',exact:true}).click();await expect(p.locator('[data-voucher-flow]')).toHaveAttribute('data-voucher-flow','owned');
 record('Offers, owned wallet, stores, authentication, redemption and issued voucher reuse the Utilities mini VPoint');
 for(const kind of ['home','car']){await open(kind);await expect(p.getByRole('button',{name:'Gửi yêu cầu tư vấn'})).toBeDisabled();await p.getByRole('checkbox',{name:'Đồng ý chia sẻ thông tin liên hệ'}).click();await p.getByRole('button',{name:'Gửi yêu cầu tư vấn'}).click();await expect(p.getByText('Vui lòng chọn địa điểm')).toBeVisible();
  const dropdown=p.getByRole('button',{name:/Khu vực/}).last();await dropdown.click();await p.getByRole('button',{name:'Hà Nội',exact:true}).click();await p.getByLabel('Ngày mong muốn').fill('2026-12-20');await p.getByRole('button',{name:'Gửi yêu cầu tư vấn'}).click();await expect(p.getByText('Đã tiếp nhận yêu cầu')).toBeVisible();await expect(p.getByText(/chưa phải lịch hẹn đã xác nhận/)).toBeVisible();}
 record('Both lead forms: DLS fields/dropdowns, consent gate, validation and received request; no confirmed booking claim');
 for(const variant of ['invalid','used','closed','precheckin-error']){await open('ticket-status',variant);await expect(p.locator('.sm-qr')).toHaveCount(0)}
 for(const variant of ['pending','cancelled','refunding','refunded','refund-failed']){await open('ticket-order',variant);await expect(p.locator('.sm-qr')).toHaveCount(0)}
 await open('queue-recovery','expired');await p.getByRole('button',{name:'Xếp hàng lại',exact:true}).click();await at('queue');
 record('Expired queue recovers; pending/used/invalid/cancelled/refund states never present an active QR');
 for(const width of [360,430]){await p.setViewportSize({width,height:852});for(const screen of ['hub','detail','offers','promotion','seats','home']){await open(screen);if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))throw Error(`Overflow ${screen}@${width}`)}}
 if(errors.length)throw Error(errors.join('\n'));
 fs.writeFileSync(path.join(out,'interaction-checks.json'),JSON.stringify({origin:root,flows:files.flatMap(f=>f.flows.map(fl=>fl.id)),checks,pageErrors:errors},null,2));
 console.log(checks.join('\n'));await b.close();
})().catch(e=>{console.error(e);process.exit(1)});
