#!/usr/bin/env python3
"""Đồng bộ tour Đảo Ngọc từ dự án gốc sabanao-daongoc (bản Web, điện thoại) vào handoff.

Tour giữ nguyên thiết kế, hiệu ứng và component của index.html gốc. Script chỉ:
  1. ép chế độ nhúng + điện thoại (window.__EMBED, window.__EP = "phone"), bỏ khung review;
  2. đổi ảnh scene/*.jpg sang webp (nhẹ hơn ~40%);
  3. chèn cầu nối với app: nút X thoát + modal xác nhận, mở thẳng căn biệt thự (?start=villa),
     đặt lịch / để lại thông tin → form đặt lịch của app, lề trên theo status bar (?sat=<px>).

Chạy lại mỗi khi sửa bản gốc:
    python3 "app/(vinclub)/sa-ban/sync-daongoc.py" [đường-dẫn-sabanao-daongoc]
"""
import pathlib, re, sys

SRC = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else pathlib.Path.home() / "Desktop/sabanao-daongoc")
OUT = pathlib.Path(__file__).resolve().parents[3] / "public/sa-ban/daongoc"

STYLE = """
<style id="sb-app">
/* Điều hướng gọn và giữ điểm thông tin cách thanh đầu. */
body.phone .cta .nho { display:none; }
body.phone .cta .chu:has(.nho) .lon::before { content:"Tham quan "; }
body.phone .cta { min-height:48px; gap:8px; padding:0 18px; }

/* ===== Thêm cho app VinClub: nút thoát + modal xác nhận ===== */
/* Blur kính của các cụm component: giảm nhẹ (gốc 28.8px) */
:root:root{--g-blur:blur(20px) saturate(1.05) brightness(.82)}
/* Nút X: nền tối trong, không blur, để không nổi hơn cụm Lộ trình; căn giữa theo chiều dọc với cụm (52px ngoài trời, 60px trong căn) */
#sbThoat{position:fixed;z-index:9;top:calc(var(--sa-t) + var(--m,12px));right:calc(var(--sa-r) + var(--m,12px));width:44px;height:44px;display:grid;place-items:center;border-radius:50%;color:var(--dn-chu-2);background:rgba(0,0,0,.24)}
#sbThoat:active{background:rgba(0,0,0,.36);color:var(--dn-chu)}
body.villa #sbThoat{top:calc(var(--sa-t) + var(--m,12px) + 8px)}
#sbThoat svg{width:20px;height:20px}
body.phone.villa .ph-top{right:calc(var(--sa-r) + var(--m))}
body.phone.villa .ph-lui{background:transparent;color:var(--dn-chu)}
body.phone.villa .ph-gia{margin-left:8px}
body:has(#sheet:not([hidden])) #sbThoat,body.can-mo #sbThoat{visibility:hidden}
#sbXn{position:fixed;inset:0;z-index:90;display:grid;place-items:end center;padding:0 12px calc(var(--sa-b) + 12px);background:rgba(6,10,9,.5);font-family:var(--dn-font);animation:sbMo .2s ease-out}
#sbXn[hidden]{display:none}
#sbXn .hop{width:min(400px,100%);padding:24px 20px 16px;border-radius:28px;background:var(--g-nen-dam);backdrop-filter:var(--g-blur);-webkit-backdrop-filter:var(--g-blur);box-shadow:var(--g-anh),0 20px 50px rgba(0,0,0,.45);color:var(--dn-chu);text-align:center;animation:sbLen .28s cubic-bezier(.2,.8,.2,1)}
#sbXn .bieu{display:block;width:80px;height:80px;margin:-4px auto 8px;filter:drop-shadow(0 8px 14px rgba(0,0,0,.35))}
#sbXn h2{margin:0;font-size:20px;line-height:28px;font-weight:600}
#sbXn p{margin:8px 0 0;font-size:14px;line-height:21px;color:var(--dn-chu-2)}
#sbXn p b{color:var(--dn-vang);font-weight:600}
#sbXn .nut{display:flex;flex-direction:column;gap:8px;margin-top:20px}
#sbXn .nut button{height:52px;border-radius:999px;font-size:16px;font-weight:600}
#sbXn .o-lai{background:var(--g-vang);color:var(--g-vang-muc);box-shadow:var(--g-vang-bong)}
#sbXn .roi{background:rgba(255,255,255,.08);color:var(--dn-chu)}
#sbXn .roi:active{background:rgba(255,255,255,.14)}
/* Nút nổi đồng bộ điều khiển trong trải nghiệm. */
#sbXn .nut{gap:12px}
#sbXn .nut button{border-radius:1000px;min-height:48px;transition:transform .12s,box-shadow .12s}
#sbXn .o-lai{background:var(--vp-color-button-primary-background,#efbd67);color:var(--vp-color-button-primary-foreground,var(--g-vang-muc));box-shadow:0 4px 0 color-mix(in srgb,var(--vp-color-button-primary-background,#efbd67),#000 28%)}
#sbXn .roi{box-shadow:0 4px 0 rgba(0,0,0,.28)}
#sbXn .nut button:active{transform:translateY(4px);box-shadow:none}
@keyframes sbMo{from{opacity:0}}
@keyframes sbLen{from{opacity:0;transform:translateY(24px)}}
@media (prefers-reduced-motion:reduce){#sbXn,#sbXn .hop{animation:none}}
/* Huy 07/12 (O2O bước 5 Ghép căn): trạng thái căn khi chọn căn trên sa bàn */
#pop .sb-tt{display:inline-flex;margin-top:8px;padding:2px 10px;border-radius:999px;font-size:12.5px;line-height:20px;font-weight:600;background:rgba(255,255,255,.12);color:var(--dn-chu)}
#pop .sb-tt[data-tt=trong]{background:rgba(120,200,150,.22);color:#bfeccf}
#pop .sb-tt[data-tt=giu]{background:rgba(240,190,100,.2);color:#f3d9a6}
/* chọn căn: bỏ nút chặng tiếp của tour, thẻ căn gọn (giữ Đất, Hướng) */
.sb-mua #cta{display:none}
.sb-mua #pop .so-lieu>:nth-child(2),.sb-mua #pop .so-lieu>:nth-child(3){display:none}

.sb-mua .hs-info[data-tt=trong]{box-shadow:0 0 0 3px rgba(120,200,150,.85)}
.sb-xem #cta{display:none}
/* Huy 07/12 "cần simple lại, nhìn quá rối": xem căn chỉ giữ nút thoát + tên căn/phòng; bỏ chặng và chế độ xem */
.sb-xem .ph-vach,.sb-xem .ph-lt,.sb-xem #modeMenu,.sb-xem #modes{display:none!important}
.sb-xem #sbGio .moc{display:none}
/* Huy 07/12 "vẫn không simple": xem căn chỉ còn nút ✕ tròn ở góc; đổi chỗ xem bằng hàng chip của app ở dưới (bỏ viên tên phòng).
   Ở ban công, thanh giờ nằm cùng hàng với ✕. */
body.phone.villa.sb-xem .ph-top{left:16px;right:auto;width:44px;height:44px;padding:0;border-radius:50%;justify-content:center}
body.phone.villa.sb-xem .ph-gia{display:none}
body.phone.villa.sb-xem .ph-lui{width:44px;height:44px}
#sbGio .chon{display:none}
/* Huy 07/12: xem căn — thanh nút của app phủ lên đáy tour (chừa chỗ); loa + phụ đề lên góc phải trên; bản đồ nhỏ = ảnh 3D của căn */
body.sb-xem{--sa-b:132px}
body.dt-doc.sb-xem #sound{left:auto;right:calc(var(--sa-r) + var(--m));top:calc(var(--sa-t) + var(--m));bottom:auto}
body.dt-doc.sb-xem #ccBtn{left:auto;right:calc(var(--sa-r) + var(--m) + 52px);top:calc(var(--sa-t) + var(--m));bottom:auto}
body.phone.sb-xem #left .map.can{width:150px;height:100px;flex:none;min-height:0;background:url(scene/villa-3d.webp) center/cover;overflow:hidden}
body.phone.sb-xem #left .map.can > *{display:none}
.sb-xem #sbGio{top:calc(var(--sa-t,0px) + var(--m,12px));left:68px;right:auto;height:44px;box-sizing:border-box;display:flex;align-items:center;padding:0;border-radius:999px}
.sb-xem #sbGio[hidden]{display:none}
.sb-xem #sbGio .dong,.sb-xem #sbGio input{display:none}
.sb-xem #sbGio .chon{display:flex;align-items:center;gap:6px;height:44px;padding:0 16px;position:relative;font-size:14px;font-weight:600}
.sb-xem #sbGio select{appearance:none;-webkit-appearance:none;background:none;border:0;color:inherit;font:inherit;padding:0;outline:0}
.sb-xem #sbGio select option{color:#000}
.sb-xem #sbGio .ic{flex:none;pointer-events:none}
.sb-xem #ccBtn .cham-moi,.sb-xem #ldSheet,.sb-xem .loi-dan,.sb-xem #phuDe{display:none!important}
.sb-xem #sbGio select{cursor:pointer}
#sbGio{position:fixed;left:16px;right:16px;top:calc(var(--sa-t,0px) + 140px);z-index:40;padding:12px 16px 10px;border-radius:16px;color:var(--dn-chu)}
#sbGio .dong{display:flex;justify-content:space-between;font-size:13px;line-height:18px}#sbGio .dong b{font-weight:600}
#sbGio input{width:100%;margin:10px 0 4px;accent-color:#edbb62}
#sbGio .moc{display:flex;justify-content:space-between;font-size:11px;opacity:.7}
#pop .sb-tt-row{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:8px}#pop .sb-tt-row .sb-tt{margin-top:0}
#pop .sb-gia{font-size:15px;line-height:22px;font-weight:600;color:var(--dn-chu)}
#pop .sb-ai{margin-top:10px;padding:10px 12px;border-radius:12px;background:rgba(237,187,98,.14);font-size:13px;line-height:19px;color:var(--dn-chu)}
#pop .sb-ai b{display:block;font-size:12px;letter-spacing:.04em;text-transform:uppercase;color:#edbb62;margin-bottom:2px}
.sb-mua .hs-info[data-tt=ban],.sb-mua .hs-info[data-tt=giu]{opacity:.5}
</style>
"""

HTML = """
<button id="sbThoat" type="button" aria-label="Thoát tham quan"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6L6 18M6 6l12 12"/></svg></button>
<div id="sbXn" role="alertdialog" aria-modal="true" aria-labelledby="sbXnT" aria-describedby="sbXnD" hidden>
  <div class="hop">
    <img class="bieu" src="../icon-thoat/variant-a.webp" alt="" width="80" height="80" decoding="async">
    <h2 id="sbXnT">Dừng chuyến tham quan?</h2>
    <p id="sbXnD"></p>
    <div class="nut">
      <button type="button" class="o-lai" data-xn="o">Tiếp tục tham quan</button>
      <button type="button" class="roi" data-xn="roi">Thoát</button>
    </div>
  </div>
</div>
"""

BRIDGE = """
/* ===== Cầu nối app VinClub (sync-daongoc.py) ===== */
(function(){
  const q = new URLSearchParams(location.search), gui = m => parent.postMessage({ sb: m }, location.origin);
  const sat = Number(q.get('sat')); if(sat > 0) document.documentElement.style.setProperty('--sa-t', sat + 'px');
  /* Đặt lịch / để lại thông tin: dùng form đặt lịch của app thay popup web */
  moDl = on => { if(on) gui('book'); };
  const ketGoc = moKet; moKet = (on, dat) => { if(on) gui('book'); else ketGoc(false); };
  const xn = $('#sbXn'), nutX = $('#sbThoat');
  const loi = () => {
    const r = ROUTE[S.step], sau = ROUTE[S.step + 1];
    return r.villa
      ? `Bạn đang xem <b>${roomById(S.room).name}</b> của căn mẫu <span style="white-space:nowrap">${UNIT.code}</span>. Còn nhiều phòng đẹp đang chờ bạn ghé thăm.`
      : `Bạn đang ở chặng <b>${S.step + 1}/${ROUTE.length} · ${r.name}</b>.${sau ? ` Chặng tiếp theo là ${sau.name}, chỉ một chạm nữa thôi.` : ''}`;
  };
  const mo = on => { xn.hidden = !on; if(on){ $('#sbXnD').innerHTML = loi(); xn.querySelector('.o-lai').focus(); } else nutX.focus(); };
  nutX.addEventListener('click', () => mo(true));
  xn.addEventListener('click', e => {
    const b = e.target.closest('[data-xn]');
    if(e.target === xn || b?.dataset.xn === 'o') mo(false);
    else if(b?.dataset.xn === 'roi'){ mo(false); gui('exit'); }
  });
  addEventListener('keydown', e => { if(e.key === 'Escape' && !xn.hidden){ e.stopImmediatePropagation(); mo(false); } }, true);
  /* Khu demo: vào thẳng căn biệt thự mẫu */
  const villa = q.get('start') === 'villa';
  /* Huy 07/12 "bỏ cái này": xem căn đang mua (?can=) thì ẩn bản đồ nhỏ góc dưới */
  if(q.get('can')){ const st = document.createElement('style'); st.textContent = '.map,.map-gon{display:none!important}'; document.head.appendChild(st); }
  if(villa){ const i = ROUTE.findIndex(r => r.villa); S.visited.add(S.step); S.step = i; S.view = 0; S.room = 'truoc-cong'; }
  /* Tiếp tục chỗ đang xem dở: ?step=<chặng> (tour ngoài trời) hoặc ?room=<phòng> (căn mẫu) */
  const st = Number(q.get('step')), rm = q.get('room');
  if(!villa && Number.isInteger(st) && st >= 0 && st < ROUTE.length && q.has('step')){ S.step = st; S.view = 0; if(ROUTE[st].villa && rm && roomById(rm)) S.room = rm; }
  if(villa && rm && roomById(rm)) S.room = rm;
  /* Tiến độ: điểm đã qua = chặng (tour ngoài trời) hoặc phòng (căn mẫu); gửi về app sau mỗi lần vẽ lại. */
  const seen = new Set((q.get('seen') || '').split(',').filter(Boolean).map(x => villa ? x : Number(x)));
  let truoc = '';
  const ghi = () => {
    seen.add(villa ? S.room : S.step);
    const m = { sb:'progress', seen:[...seen], total: villa ? ROOMS.length : ROUTE.length, step: villa ? undefined : S.step, room: (villa || ROUTE[S.step].villa) ? S.room : undefined };
    const k = JSON.stringify(m); if(k === truoc) return; truoc = k;
    parent.postMessage(m, location.origin);
  };
  const veGoc = render; render = function(){ const r = veGoc.apply(this, arguments); try{ ghi(); }catch(e){} return r; };
  /* Huy 07/12 (O2O, Excel VINHOMES bước 5 Ghép căn: "phải chọn ở trong giao diện của Sa bàn ảo"):
     ?buy=1&tt={mã căn: trong|giu|ban} — mở chặng Dạo phố, mỗi căn hiện trạng thái; căn còn trống có nút Chọn căn này → app mở phiếu tính giá. */
  /* Huy 07/12 (O2O mua nhà, bản chốt): ?can=<mã> vào xem đúng căn đã chọn (nội thất dùng căn mẫu, nhãn đổi theo căn);
     app gửi {sbgo:<id chặng>} để đi xem xung quanh (hồ bơi, sân thể thao, cổng chào). */
  const CAN = q.get('can');
  if(CAN){ UNIT.code = CAN; document.body.classList.add('sb-xem');
    /* Huy 07/12 "bỏ lời dẫn, thành info căn nhà": nút lời dẫn đổi thành nút thông tin, bấm thì app mở thông tin căn. */
    try{ const cc = document.getElementById('ccBtn'); if(cc){ cc.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>'; cc.setAttribute('aria-label','Thông tin căn');
      cc.addEventListener('click', e => { e.stopImmediatePropagation(); e.preventDefault(); parent.postMessage({ sb:'info' }, location.origin); }, true); } }catch(e){}
    const veXem = render; render = function(){ const r = veXem.apply(this, arguments);
      try{ document.querySelectorAll('.ph-gia small, .unit small').forEach(el => { el.textContent = el.textContent.replace('Căn mẫu', 'Căn'); }); }catch(e){}
      return r; }; }
  addEventListener('message', e => { if(e.origin !== location.origin) return; const id = e.data && e.data.sbgo; if(!id) return;
    const i = ROUTE.findIndex(r => r.id === id); if(i >= 0 && i !== S.step) goStep(i); });
  /* Tờ trình QHSP PL1 khoảnh khắc 1: "Đi dạo trong khu, đứng ở ban công kéo thanh thời gian xem từ nắng sáng đến hoàng hôn".
     Ở phòng ban công hiện thanh giờ 6:00–18:00, ánh sáng cảnh đổi theo giờ. App gửi {sbroom:<id phòng>} để vào thẳng một phòng. */
  const GIO_NHAN = h => h < 9 ? 'Nắng sớm' : h < 15 ? 'Giữa trưa' : h < 17 ? 'Chiều' : 'Hoàng hôn';
  const gioLoc = h => { const t = (h - 6) / 12; const am = Math.max(0, 1 - t * 3), chieu = Math.max(0, (t - .6) / .4);
    return `brightness(${(1 - am * .12 - chieu * .18).toFixed(2)}) sepia(${(am * .2 + chieu * .55).toFixed(2)}) saturate(${(1 + chieu * .35).toFixed(2)}) hue-rotate(${(-chieu * 12).toFixed(0)}deg)`; };
  document.body.insertAdjacentHTML('beforeend', `<div id="sbGio" class="kinh" hidden><div class="dong"><span>Ánh sáng theo giờ</span><b id="sbGioNhan"></b></div>
    <input id="sbGioKeo" type="range" min="6" max="18" step="0.5" value="8" aria-label="Kéo để đổi giờ trong ngày"><div class="moc"><span>6:00</span><span>12:00</span><span>18:00</span></div></div>`);
  const datGio = () => { const h = +$('#sbGioKeo').value; $('#img').style.filter = gioLoc(h);
    $('#sbGioNhan').textContent = `${String(Math.floor(h)).padStart(2,'0')}:${h % 1 ? '30' : '00'}${document.body.classList.contains('sb-xem') ? '' : ` · ${GIO_NHAN(h)}`}`; };
  $('#sbGioKeo').addEventListener('input', datGio);
  /* Huy 07/12 "cái này dropdown thôi": xem căn chọn giờ bằng một ô thả xuống (giữ thanh kéo cho tour thường). */
  $('#sbGio').insertAdjacentHTML('beforeend', `<label class="chon"><svg class="ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg><select id="sbGioChon" aria-label="Chọn giờ trong ngày">${[[6,'06:00 · Bình minh'],[8,'08:00 · Nắng sớm'],[12,'12:00 · Giữa trưa'],[16,'16:00 · Chiều'],[18,'18:00 · Hoàng hôn']].map(([h,t]) => `<option value="${h}"${h===8?' selected':''}>${t}</option>`).join('')}</select><svg class="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></label>`);
  $('#sbGioChon').addEventListener('change', e => { $('#sbGioKeo').value = e.target.value; datGio(); });
  const veGio = render; render = function(){ const r = veGio.apply(this, arguments);
    try{ const o = document.body.classList.contains('sb-xem') || !!(ROUTE[S.step].villa && /^ban-cong/.test(S.room || '')); /* Huy 07/12: xem căn luôn có ô chọn giờ */ $('#sbGio').hidden = !o; if(o) datGio(); else $('#img').style.filter = ''; }catch(e){}
    return r; };
  addEventListener('message', e => { if(e.origin !== location.origin) return; const room = e.data && e.data.sbroom; if(!room) return;
    const v = ROUTE.findIndex(r => r.villa); if(v < 0) return;
    if(S.step !== v){ goStep(v); setTimeout(() => goRoom(room), 700); } else goRoom(room); });
  if(q.get('buy') === '1'){
    let TT = {}; try{ TT = JSON.parse(q.get('tt') || '{}'); }catch(e){}
    let AI = {}; try{ AI = JSON.parse(q.get('ai') || '{}'); }catch(e){}
    let GIA = {}; try{ GIA = JSON.parse(q.get('gia') || '{}'); }catch(e){}
    const TEN = { trong:'Còn trống', giu:'Đang giữ', ban:'Đã bán' };
    const dp = ROUTE.findIndex(r => r.id === 'dao-pho');
    if(dp >= 0){ S.visited.add(S.step); S.step = dp; S.view = 0;
      ROUTE[dp].caption = q.get('cap') || 'Bấm vào từng căn để xem còn trống hay không, căn còn trống thì vào xem ngay.'; }
    document.body.classList.add('sb-mua');
    const popGoc = openPop; openPop = function(btn){
      popGoc(btn);
      const p = ROUTE[S.step].info[+btn.dataset.info]; if(!p || !p.can) return;
      const t = TT[p.can.ma] || 'trong', pop = $('#pop');
      pop.querySelector('.loai').insertAdjacentHTML('afterend', `<div class="sb-tt-row">${t === 'trong' ? '' : `<span class="sb-tt" data-tt="${t}">${TEN[t]}</span>`}${GIA[p.can.ma] ? `<b class="sb-gia">${esc(GIA[p.can.ma])}</b>` : ''}</div>`);
      if(AI[p.can.ma]) pop.querySelector('.sb-tt-row').insertAdjacentHTML('afterend', `<p class="sb-ai"><b>Gợi ý AI</b>${esc(AI[p.can.ma])}</p>`);
      if(t === 'trong') pop.insertAdjacentHTML('beforeend', `<button class="xem-can sb-chon" type="button" data-chon="${esc(p.can.ma)}">Vào xem căn này</button>`);
      const r = btn.getBoundingClientRect(); pop.classList.add('duoi'); pop.style.top = r.bottom + 'px'; /* thẻ căn cao: mở phía dưới điểm căn, không che thanh lộ trình */
    };
    $('#pop').addEventListener('click', e => { const b = e.target.closest('[data-chon]'); if(b) parent.postMessage({ sb:'pick', ma:b.dataset.chon }, location.origin); });
    const mo = q.get('pop'); if(mo && dp >= 0) setTimeout(() => { const i = ROUTE[dp].info.findIndex(x => x.can && x.can.ma === mo); const b = document.querySelector(`.hs-info[data-info="${i}"]`); if(i >= 0 && b) openPop(b); }, 900);
    const veMua = render; render = function(){ const r = veMua.apply(this, arguments);
      try{ const sc = ROUTE[S.step]; document.querySelectorAll('.hs-info[data-info]').forEach(b => { const c = sc.info?.[+b.dataset.info]?.can; if(c) b.dataset.tt = TT[c.ma] || 'trong'; }); }catch(e){}
      return r; };
  }
})();
"""

s = (SRC / "index.html").read_text()
s = s.replace('style="left:${p.x}%;top:${p.y}%" data-info=', 'style="left:${p.x}%;top:max(calc(var(--sa-t) + 104px), ${p.y}%)" data-info=')
s = re.sub(r"(scene/[^'\"\)\s]*?)\.jpg", r"\1.webp", s)
s = s.replace("const anhPhong = x => (laMac() && ANH_MAC[x.id]) || x.img || '';", "const anhPhong = x => (laMac() && ANH_MAC[x.id]) || x.img || ANH_MAC[x.id] || '';")
# Huy 07/12 "icon phụ đề -> i info": khi xem căn (sb-xem) nút lời dẫn là nút thông tin căn
s = s.replace("""  b.innerHTML = I.cc + '<i class="cham-moi" aria-hidden="true"></i>';""", """  b.innerHTML = document.body.classList.contains('sb-xem') ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>' : I.cc + '<i class="cham-moi" aria-hidden="true"></i>';""", 1)
s = s.replace("<head>", '<head><script>window.__EMBED=1;window.__EP="phone"</script>', 1)
s = s.replace("</head>", STYLE + "</head>", 1)
s = re.sub(r"(<body[^>]*>)", lambda m: m.group(1) + HTML, s, count=1)
tail = "boTri();\nrender();\n}"
assert s.count(tail) == 1, "không tìm thấy điểm chèn cầu nối"
s = s.replace(tail, BRIDGE + tail)
OUT.mkdir(parents=True, exist_ok=True)
(OUT / "index.html").write_text(s)

try:
    from PIL import Image
    (OUT / "scene").mkdir(exist_ok=True)
    for f in sorted((SRC / "scene").glob("*.jpg")):
        dst = OUT / "scene" / (f.stem + ".webp")
        if dst.exists() and dst.stat().st_mtime >= f.stat().st_mtime: continue
        im = Image.open(f).convert("RGB")
        if im.width > 2400: im = im.resize((2400, round(im.height * 2400 / im.width)), Image.LANCZOS)
        im.save(dst, "WEBP", quality=80)
except ImportError:
    print("Thiếu Pillow: ảnh scene chưa được đổi sang webp")
print("OK →", OUT)
