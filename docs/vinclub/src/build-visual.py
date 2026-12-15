# Build docs/vinclub/visual-inventory.html — phân loại visual theo vai trò (chốt 04/11/2026)
import os
OUT=os.path.join(os.path.dirname(__file__),'..','visual-inventory.html')
P='../../public'; I='img'
a=lambda p:P+p
S='/ui-templates/sumeria/home/'
# (nhóm, [(loại, [màn], tag, [(src, caption, kind)])])  tag: "" | "Gộp" | "Đồng bộ" | "1 theme"
G=[
("Background",[
 ("Theo hạng",["Trang chủ"],"",[(I+'/bg-tier-0.png','Thành viên','tier'),(I+'/bg-tier-1.png','Bạc','tier'),(I+'/bg-tier-2.png','Vàng','tier'),(I+'/bg-tier-3.png','Bạch Kim','tier'),(I+'/bg-tier-4.png','Kim Cương','tier'),(I+'/bg-tier-5.png','Nhân viên','tier')]),
 ("Theo dịp",["Trang chủ","Tiện ích"],"",[(a(S+'occasions/tet-vinyl-v2.webp'),'Tết','tall'),(a(S+'occasions/vinclub-yellow-v2.webp'),'Vàng Landmark','tall')]),
 ("Theo mode",["Mọi màn"],"",[(I+'/bg-mode-light.png','Sáng','tall'),(I+'/bg-mode-dark.png','Tối','tall')]),
 ("Theo service",["Tiện ích","VinCare","Khám phá"],"",[(I+'/bg-utilities.png','Tiện ích','tall'),(I+'/bg-vincare.png','VinCare','tall'),(I+'/bg-events.png','Khám phá','tall')]),
]),
("Thẻ",[
 ("Thẻ hạng + Thẻ ví",["Trang chủ","Tiện ích","Hạng"],"Đồng bộ",[(I+'/card-tier.png','Thẻ hạng','wide'),(I+'/card-wallet.png','Thẻ ví','wide'),('SEP','chất liệu',''),(a('/vinclub-assets/tier-anodized/member.webp'),'Member','card'),(a('/vinclub-assets/tier-anodized/gold.webp'),'Gold','card'),(a('/vinclub-assets/tier-anodized/platinum.webp'),'Platinum','card'),(a('/vinclub-assets/tier-anodized/diamond.webp'),'Diamond','card'),(a('/vinclub-duo/voucher/glass.webp'),'Kính','card')]),
 ("Thẻ chỉ số",["Khám phá","VinCare"],"",[(I+'/card-stats.png','Vé / Yêu thích','wide'),(I+'/card-stats-vincare.png','VPoint / Ưu đãi','wide')]),
]),
("Icon",[
 ("Icon service",["Tiện ích","Trang chủ"],"Gộp",[(a(S+'gold/svc-bill.webp'),'gold',''),(a(S+'gold-sharp/svc-bill.webp'),'gold-sharp',''),(a(S+'gold-dark/svc-bill.webp'),'gold-dark',''),(a(S+'blue/svc-bill.webp'),'blue',''),(a(S+'navy/svc-bill.webp'),'navy',''),(a('/vinclub-assets/payment-icons/0/bill.webp'),'payment',''),(a(S+'icons/saving@3x.png'),'V-Smart',''),(a(S+'gold-sharp/wallet.webp'),'lợi ích',''),(a(S+'gold-sharp/svc-gift.webp'),'lợi ích',''),(I+'/icon-service-grid.png','Tiện ích','wide')]),
 ("Icon đặc quyền",["Trang chủ","Hạng"],"",[(a('/vinclub-december/sharp/rights-voucher-v1.webp'),'Voucher',''),(a('/vinclub-december/sharp/rights-points-v1.webp'),'VPoint',''),(a('/vinclub-december/sharp/welcome-gift-v1.webp'),'Quà chào',''),(a('/vinclub-december/sharp/rights-employee-v1.webp'),'Cán bộ',''),(a(S+'gold-sharp/svc-card.webp'),'BK (mượn)',''),(a('/vinclub-rank/membership/gold-check.webp'),'Hạng',''),(a('/vinclub-rank/celebration/glass-perk-1-v3.png'),'Lên hạng','')]),
 ("Icon thương hiệu",["VinCare","Hạng","Trang chủ"],"",[(a('/vinclub-vouchers/logos/winmart.jpg'),'WinMart',''),(a('/vinclub-vouchers/logos/vinwonders.png'),'VinWonders',''),(a('/vinclub-vouchers/logos/vinbus.png'),'VinBus',''),(a('/vinclub-rank/dls/brand-vinpearl.png'),'Vinpearl',''),(a('/vinclub-rank/dls/brand-vinmec.png'),'Vinmec',''),(a('/vinclub-rank/dls/brand-xanh-sm.png'),'Xanh SM',''),('MONO','Monogram','')]),
 ("Icon danh mục",["VinCare","Khám phá"],"",[(a('/vinclub-assets/icons-resin-color/stay.webp'),'Nghỉ dưỡng',''),(a('/vinclub-assets/icons-resin-color/food.webp'),'Ẩm thực',''),(a('/vinclub-assets/icons-resin-color/shop.webp'),'Mua sắm',''),(a('/vinclub-assets/icons-resin-color/home.webp'),'Nhà ở',''),('SEP','≠',''),(a('/vinclub-assets/icons-v2/hotel.webp'),'Nghỉ dưỡng',''),(a('/vinclub-assets/icons-v2/food.webp'),'Ẩm thực',''),(a('/vinclub-assets/icons-v2/shopping.webp'),'Mua sắm',''),(a('/vinclub-assets/icons-v2/home.webp'),'Nhà ở','')]),
 ("Icon việc cần làm",["Trang chủ","Tiện ích"],"",[(I+'/banner-smartotp.png','Smart OTP','wide')]),
 ("Icon hạng",["Trang chủ","Hạng"],"",[(a('/vinclub-duo/tier/bac@2x.png'),'Bạc',''),(a('/vinclub-duo/tier/vang@2x.png'),'Vàng',''),(a('/vinclub-duo/tier/bachkim@2x.png'),'Bạch Kim',''),(a('/vinclub-duo/tier/nhanvien@2x.png'),'Nhân viên',''),(a('/vinclub-rank/badges-v1/vinpay.webp'),'Huy hiệu',''),(a('/vinclub-rank/celebration/gold-medallion-v3.png'),'Huy chương','')]),
]),
("Illustration",[
 ("Voucher + Tin tập đoàn",["Trang chủ","VinCare"],"Gộp",[(a('/vinclub-vouchers/illustrations-v11/xanhsm.webp'),'v11',''),(a('/vinclub-vouchers/illustrations-v11/winmart.webp'),'v11',''),(a('/vinclub-vouchers/illustrations-v2/xanhsm.webp'),'v2',''),(a('/vinclub-vouchers/illustrations-v2/winmart.webp'),'v2',''),(a('/vinclub-vouchers/illustrations-v10/winmart.webp'),'v10',''),(a('/vinclub-assets/icons-v2/car.webp'),'nhà/xe',''),(a('/vinclub-assets/group-stories-3d/vinfast.webp'),'Story','photo'),(a('/vinclub-assets/group-news/vinfast-vinclub-v3.jpg'),'Hôm nay','photo')]),
 ("Quyền lợi + Sự kiện (image)",["Trang chủ","Khám phá","Hạng"],"Gộp",[(a('/vinclub-december/sharp/welcome-gift-v1.webp'),'Quà chào',''),(a('/vinclub-rank/celebration/glass-perk-0-v3.png'),'Lên hạng',''),(a('/vinclub-assets/events-v1/concert-v2.webp'),'Concert','photo'),(a('/vinclub-assets/events-v1/resort.webp'),'Resort','photo'),(a('/vinclub-duo/foryou/vinfast-day-v1.png'),'Lái thử','photo'),(a('/vinclub-assets/city/v2/serum.webp'),'Sản phẩm','')]),
 ("Onboarding",["Giới thiệu"],"",[(a('/vinclub-onboarding/ecosystem-anodized-v2.png'),'Hệ sinh thái','photo'),(a('/vinclub-onboarding/privileges-anodized-v2.png'),'Đặc quyền','photo')]),
 ("Dịp",["Trang chủ"],"",[(a('/vinclub-game/mo-cua-tet-fab-v1.png'),'Tết FAB',''),(a('/vinclub-december/dao-ngoc-don-xuan-v1.png'),'Đón Xuân','photo')]),
]),
("Banner",[
 ("Ưu đãi",["Trang chủ","VinCare"],"Đồng bộ",[(I+'/banner-foryou.png','Cho bạn','wide'),(I+'/banner-redeem.png','Đổi điểm','tall'),(I+'/banner-expiring.png','Sắp hết hạn','wide')]),
 ("Tin tập đoàn",["Trang chủ"],"",[(I+'/banner-vingroup.png','Vingroup hôm nay','wide')]),
 ("Sự kiện",["Trang chủ","Khám phá"],"",[(I+'/banner-event.png','Poster','tall')]),
]),
]
def thumb(t):
  src,cap,k=t
  if src=='MONO': inner='<span class="mono"></span>'
  elif src=='SEP': return f'<div class="sep">{cap}</div>'
  elif src=='DARK': inner='<span class="dark"></span>'
  else: inner=f'<img src="{src}" alt="">'
  return f'<figure class="{k}">{inner}<figcaption>{cap}</figcaption></figure>'
body=[]; total=0
for g,types in G:
  body.append(f'<h2>{g} <small>{len(types)} loại</small></h2><div class="grid">'); total+=len(types)
  for name,pages,tag,ths in types:
    n=sum(1 for t in ths if t[0]!='SEP')
    chips=''.join(f'<span>{p}</span>' for p in pages)
    tg=f'<i data-tag="{tag}">{tag}</i>' if tag else ''
    half=' class="half"' if n<=2 and not any(t[2]=='wide' and n>1 for t in ths) else ''
    body.append(f'<section{half}><header><b>{name}</b>{tg}<div class="pg">{chips}</div></header><div class="row">{"".join(thumb(t) for t in ths)}</div></section>')
  body.append('</div>')
html=f'''<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>VinClub — Visual theo vai trò</title>
<style>
*{{box-sizing:border-box}}body{{margin:0;background:#f6f4f1;color:#1a1714;font:14px/1.4 -apple-system,BlinkMacSystemFont,"SF Pro Text",sans-serif}}
.wrap{{max-width:1240px;margin:0 auto;padding:24px 24px 64px}}
nav{{display:flex;gap:8px;margin-bottom:20px}}nav a{{padding:8px 14px;border-radius:999px;background:#fff;color:#1a1714;text-decoration:none;font-size:13px;font-weight:600}}nav a[aria-current]{{background:#1a1714;color:#fff}}
h1{{font-size:28px;margin:0;letter-spacing:-.4px}}h1 small{{font-size:14px;font-weight:500;color:#8a837c;margin-left:8px}}
h2{{font-size:20px;margin:32px 0 12px}}h2 small{{font-size:13px;font-weight:500;color:#8a837c;margin-left:6px}}
.grid{{display:grid;grid-template-columns:1fr 1fr;gap:10px}}
section{{grid-column:span 2;background:#fff;border-radius:20px;padding:14px 16px 16px}}section.half{{grid-column:span 1}}
header{{display:flex;align-items:center;gap:8px;margin-bottom:12px;flex-wrap:wrap}}header b{{font-size:15px}}
header i{{font-style:normal;height:22px;padding:0 9px;display:inline-flex;align-items:center;border-radius:999px;font-size:11px;font-weight:700;color:#fff;background:#911c2a}}
header i[data-tag="Đồng bộ"]{{background:#0d3f9c}}header i[data-tag="1 theme"]{{background:#1a1714}}
.pg{{display:flex;gap:4px;margin-left:auto}}.pg span{{height:22px;padding:0 9px;display:inline-flex;align-items:center;border-radius:999px;background:#f1ede8;font-size:11px;font-weight:600}}
.row{{display:flex;gap:12px;overflow-x:auto;align-items:flex-end;padding-bottom:4px}}
figure{{margin:0;flex:none;display:flex;flex-direction:column;align-items:center;gap:6px}}
figure img{{width:84px;height:84px;object-fit:contain;border-radius:14px;background:#f6f4f1}}
figure.photo img{{width:140px;height:94px;object-fit:cover}}figure.card img{{width:140px;height:90px;object-fit:cover}}
figure.wide img{{width:auto;height:96px;max-width:340px;object-fit:contain;background:none}}figure.tier img{{width:auto;height:180px;object-fit:contain;background:none;border-radius:14px}}figure.tall img{{width:auto;height:220px;object-fit:contain;background:none}}
figcaption{{font-size:11px;color:#6b655e;font-weight:500;white-space:nowrap}}
.mono{{display:grid;place-items:center;width:84px;height:84px;border-radius:14px;background:#f6f4f1}}.mono::before{{content:"SM";display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:#0b5f64;color:#fff;font-weight:800;font-size:14px}}
.dark{{display:block;width:120px;height:220px;border-radius:20px;background:#080808}}
.sep{{flex:none;align-self:center;font-size:13px;font-weight:700;color:#911c2a;padding:0 6px}}
.legend{{display:flex;gap:8px;margin:8px 0 0;font-size:12px;color:#6b655e;align-items:center}}.legend i{{font-style:normal;height:20px;padding:0 8px;display:inline-flex;align-items:center;border-radius:999px;font-size:11px;font-weight:700;color:#fff;background:#911c2a}}.legend i:nth-of-type(2){{background:#0d3f9c}}
@media(max-width:800px){{section.half{{grid-column:span 2}}}}
</style></head><body><div class="wrap">
<nav><a href="home-user-needs.html">Block × User × Nội dung</a><a href="visual-inventory.html" aria-current>Visual theo vai trò</a><a href="user-needs.html">Là một user, tôi cần gì</a><a href="block-options.html">11 block × 10 option</a></nav>
<h1>Visual theo vai trò<small>{total} loại</small></h1>
<div class="legend"><i>Gộp</i>nhiều loại cũ thành 1<i>Đồng bộ</i>cùng một chất liệu / kiểu card</div>
{"".join(body)}
</div></body></html>'''
open(OUT,'w',encoding='utf-8').write(html)
print('ok',total)
