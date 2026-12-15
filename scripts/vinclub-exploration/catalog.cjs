const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../..');
const layouts = [
  ['L01','Nguyên bản','Mốc đối chiếu. Không đổi hình học.',''],
  ['L02','Thẻ rộng','Mở rộng vỏ thẻ; giữ thứ tự và nội dung.', '.vl-balance-top{padding-inline:14px!important}'],
  ['L03','Thẻ tập trung','Thu khung thẻ; tăng khoảng thở quanh thẻ.', '.vl-balance-top{padding-inline:32px!important}'],
  ['L04','Header gọn','Giảm khoảng trống trước thẻ; rail hiện sớm hơn.', '.vl-balance-top{padding-top:4px!important;margin-top:4px!important}.ma-area{padding-bottom:8px!important}'],
  ['L05','Header thoáng','Tăng khoảng nghỉ quanh thẻ; đánh đổi diện tích khám phá.', '.vl-balance-top{padding-top:20px!important;padding-bottom:12px!important}'],
  ['L06','Poster rộng','Rail một thẻ gần trọn chiều ngang; vẫn lộ thẻ kế.', '.vt-apple-card{flex-basis:calc(100cqw - 44px)!important;width:calc(100cqw - 44px)!important;min-width:calc(100cqw - 44px)!important}'],
  ['L07','Poster chọn nhanh','Thẻ rail hẹp hơn để nhìn thấy thêm lựa chọn.', '.vt-apple-card{flex-basis:272px!important;width:272px!important;min-width:272px!important}'],
  ['L08','Poster ngang','Giảm chiều cao poster; giữ ảnh, nhãn và footer.', '.vt-apple-card{height:330px!important;min-height:330px!important}.vt-apple-card .vt-apple-story{height:250px!important;min-height:250px!important}'],
  ['L09','Nhịp thoáng','Tăng khoảng cách giữa thẻ trong rail.', '.vt-exp-rail{gap:20px!important}.ss-event-anchor{margin-bottom:20px!important}'],
  ['L10','Nhịp gọn','Giảm khoảng cách rail, giữ trục ngoài và search.', '.vt-exp-rail{gap:8px!important}.ss-event-anchor{margin-bottom:8px!important}'],
].map(([id,name,hypothesis,rules])=>({id,name,hypothesis,rules}));
const white='var(--color-grey-00)'; const black='var(--color-grey-1000)'; const gold='var(--color-orange-200)';
const visuals = [
  ['V01','Nhận diện gốc','Giữ shader đỏ rượu, kim loại đen và paper trắng.','',null],
  ['V02','Carbon mờ','Giảm phản quang; kiểm tra độ rõ của thẻ.',`.vl-tier-panel[data-metal=member]{background-image:linear-gradient(145deg,var(--color-grey-850),var(--color-grey-1000))!important;background-blend-mode:normal!important}`,null],
  ['V03','Platinum trên đen','Vân chải bạc trầm, vẫn giữ nhãn trắng.',`.vl-tier-panel[data-metal=member]{background-image:repeating-linear-gradient(100deg,transparent 0 2px,color-mix(in srgb,${white} 5%,transparent) 3px 4px),linear-gradient(125deg,var(--color-grey-800),var(--color-grey-1000))!important;background-blend-mode:normal!important}`,null],
  ['V04','Viền champagne','Giữ thẻ đen; dùng ánh champagne để định khung.',`.vl-tier-panel[data-metal=member]{box-shadow:inset 0 0 0 1px color-mix(in srgb,${gold} 50%,transparent),0 12px 24px color-mix(in srgb,${black} 24%,transparent)!important}`,null],
  ['V05','Đen piano','Phản quang mềm, bề mặt liền; không thay chữ và chip.',`.vl-tier-panel[data-metal=member]{background-image:linear-gradient(125deg,var(--color-grey-1000) 20%,var(--color-grey-750) 47%,var(--color-grey-950) 65%)!important;background-blend-mode:normal!important}`,null],
  ['V06','Da oxblood','Chất liệu ấm với chiều sâu đỏ rượu dưới nền đen.',`.vl-tier-panel[data-metal=member]{background-image:radial-gradient(ellipse at 100% 0,color-mix(in srgb,var(--danger) 30%,${black}),${black} 78%)!important;background-blend-mode:normal!important}`,null],
  ['V07','Kính khói','Thử phản chiếu kính trên nền thẻ, không thay shader chuyển động.',`.vl-tier-panel[data-metal=member]{background-image:linear-gradient(135deg,color-mix(in srgb,${white} 18%,${black}),var(--color-grey-950) 60%,var(--color-grey-700))!important;background-blend-mode:normal!important;box-shadow:inset 0 0 0 1px color-mix(in srgb,${white} 20%,transparent),0 12px 24px color-mix(in srgb,${black} 24%,transparent)!important}`,null],
  ['V08','Titanium 3D','Texture graphite tạo bằng AI; kiểm tra độ tương phản thực.',`.vl-tier-panel[data-metal=member]{background-image:url(/vinclub-exploration/assets/graphite-generated.png)!important;background-size:cover!important;background-blend-mode:normal!important}`,'graphite-generated.png'],
  ['V09','Điêu khắc platinum 3D','Vật thể ribbon bên phải; chữ và biểu tượng hạng gốc vẫn giữ.',`.vl-tier-panel[data-metal=member]{background-image:url(/vinclub-exploration/assets/sculpture-generated.png)!important;background-size:cover!important;background-blend-mode:normal!important}`,'sculpture-generated.png'],
  ['V10','Điêu khắc phản quang','Cùng asset 3D, ánh champagne và bố trí crop khác.',`.vl-tier-panel[data-metal=member]{background-image:linear-gradient(120deg,color-mix(in srgb,${black} 35%,transparent),transparent),url(/vinclub-exploration/assets/sculpture-generated.png)!important;background-size:cover!important;background-position:70% center!important;background-blend-mode:normal!important;box-shadow:inset 0 0 0 1px color-mix(in srgb,${gold} 40%,transparent),0 12px 24px color-mix(in srgb,${black} 24%,transparent)!important}`,'sculpture-generated.png'],
].map(([id,name,hypothesis,rules,asset])=>({id,name,hypothesis,rules,asset}));
function scope(rules){return rules.replace(/(^|})\s*([^{}]+)\{/g,(_,end,selector)=>`${end}#vinclub-home .vk-phone ${selector}{`)}
const concepts=layouts.flatMap((layout,li)=>visuals.map((visual,vi)=>({id:`${layout.id}-${visual.id}`,number:li*10+vi+1,layout:layout.id,visual:visual.id,name:`${layout.name} · ${visual.name}`,hypothesis:`${layout.hypothesis} ${visual.hypothesis}`,asset:visual.asset,css:scope(layout.rules+visual.rules),status:li===0&&vi===0?'baseline':'candidate'})));
const catalog={version:2,source:'/vinclub-home?tier=Th%C3%A0nh+vi%C3%AAn&tierBg=0&user=member',constraints:['Giữ nguyên IA, nhãn và đích điều hướng','Giữ shader, thẻ lật, search morph, thanh điều hướng và reduced-motion','Không sửa DOM nội dung, không thay icon hoặc ảnh sự kiện','Mọi phương án chỉ là giả thuyết; không có điểm UX tự chấm'],layouts,visuals,concepts};
fs.writeFileSync(path.join(root,'public/vinclub-exploration/catalog.json'),JSON.stringify(catalog,null,2));
console.log(`Wrote ${concepts.length} concepts`);
