"use client";
import { TabBar } from "@vinclub/components/ui/header";
import { Button } from "@vinclub/components/ui/button";
import { BENEFITS_INITIAL_SUMMARY, readBenefitsSummary } from "./benefits";
import { useEffect, useRef, useState } from "react";
import { DetailsIcon, TopupIcon, WalletIcon, StarCircleIcon, VoucherIcon } from "./source-icons";
import { TierDetail, type FlyRect } from "./tier-detail";
import "./home-content-tabs.css";
import "./card-modes.css";
export type HomeContentTab="voucher"|"utilities"|"commerce"|"vinclub";
const open=(view:string)=>window.dispatchEvent(new CustomEvent("vinclub:release-open",{detail:view}));
export function HomeContentTabs({value,onChange}:{value:HomeContentTab;onChange:(value:HomeContentTab)=>void}){return <TabBar className="vl-content-tabs border-0" activeTab={value} onTabChange={v=>onChange(v as HomeContentTab)} tabs={[{value:"utilities",label:"Tiện ích"},{value:"commerce",label:"Thương mại"},{value:"vinclub",label:"VinCare"}]}/>}
/* Ảnh kim loại hạng — dùng chung cho TierCard và ô "Đặc quyền hạng" */
const tierArt=(tier?:string)=>tier==="Bạc"||tier==="Thành viên"?"bac":tier==="Bạch Kim"||tier==="Kim Cương"?"bachkim":tier==="Nhân viên"?"nhanvien":"vang";
/* Icon đặc quyền cùng chất liệu với thẻ hạng: Kim Cương dùng bản graphite riêng */
/* Icon quyền lợi: bản ngà-vàng gốc, cùng theme premium với icon dịch vụ (gold-sharp); không nhuộm theo hạng nữa. */
const rightsIcon=(name:string,_tier?:string)=>`/vinclub-december/sharp/${name}.webp`;
export function MemberBenefitsPanel({tier}:{tier?:string}){return <section className="vl-member-panel" aria-label="Đặc quyền VinClub"><div className="vl-member-launcher"><Button variant="secondary" className="vl-member-feature vl-vpoint-intro rounded-28" aria-label="VPoint là gì? Tìm hiểu VPoint" onClick={()=>open('point-topup')}><span><small>TÌM HIỂU VPOINT</small><strong>VPoint là gì?</strong><em className="vl-vpoint-desc">Điểm thưởng tích luỹ khi chi tiêu trong hệ sinh thái Vingroup</em></span><img src={rightsIcon("rights-points-v1",tier)} alt=""/></Button><div className="vl-member-shortcuts">{[{view:"point-topup",label:"Nạp điểm VPoint",image:rightsIcon("rights-points-v1",tier)},{view:"welcome",label:"Quà chào mừng",image:rightsIcon("welcome-gift-v1",tier)},{view:"tier",label:"Đặc quyền hạng",image:`/vinclub-duo/tier/${tierArt(tier)}@2x.png`},{view:"employee",label:"Quyền lợi cán bộ",image:rightsIcon("rights-employee-v1",tier)}].map(item=><Button key={item.view} variant="secondary" className="vl-member-shortcut" onClick={()=>open(item.view)}><img src={item.image} alt=""/><span>{item.label}</span></Button>)}</div></div></section>}

const PAY="/vinclub-assets/payment-icons/0/";
/* Shortcut pages, swiped sideways. Same ivory-gold payment icon set; each opens the closest existing flow. */
const SVC="/vinclub-visual/vinclub/icon-service/"; /* visual-system mode "vinclub": chrome bạc + kính xanh */
const UTIL_PAGES=[
 [{view:"earn",label:"Sinh lời",image:SVC+"saving.webp"},{view:"qr",label:"Thanh toán",image:SVC+"scan.webp"},{view:"bills",label:"Hóa đơn",image:SVC+"bill.webp"},{view:"points",label:"VPoint",image:SVC+"points.webp"}],
 [{view:"bills",label:"Điện",image:SVC+"electricity.webp"},{view:"bills",label:"Nước",image:SVC+"water.webp"},{view:"bills",label:"Internet",image:SVC+"internet.webp"},{view:"bills",label:"Bảo hiểm",image:SVC+"insurance.webp"}],
 [{view:"topup",label:"Chuyển tiền",image:SVC+"transfer.webp"},{view:"topup",label:"Rút tiền",image:SVC+"withdraw.webp"},{view:"topup",label:"Ngân hàng",image:SVC+"bank.webp"},{view:"topup",label:"Thẻ",image:SVC+"card.webp"}],
];
/* Tiện ích sub-tab: same launcher layout as the VinClub panel. The big card carries VinPay balance and VPoint, shortcuts open existing flows. Figures are sample data. */
/* Wallet balance lives above the sheet, on the header ground. */
export function BalanceCard(){return <div className="vl-balance-pair vl-balance-even"><Button variant="secondary" className="vl-balance-card rounded-14" aria-label="Số dư VinPay, 28.650.000 đồng" onClick={()=>open("topup")}><small><WalletIcon width={16} height={16}/>Số dư VinPay</small><strong className="vl-balance-amount">28.650.000<em>đ</em></strong></Button><Button variant="secondary" className="vl-balance-card rounded-14" aria-label="VPoint, 12.450 điểm" onClick={()=>open("points")}><small><StarCircleIcon width={16} height={16}/>VPoint</small><strong className="vl-balance-amount">12.450</strong></Button></div>}
/* Hạng là nội dung chính trên nền header; Số dư VinPay và VPoint lên header. Tiến trình là dữ liệu mẫu. */
export function TierCard({tier,onMember}:{tier:string;onMember?:()=>void}){const art=tierArt(tier);const metal=tier==="Thành viên"?"member":tier==="Bạc"||tier==="Bạch Kim"?"platinum":tier==="Kim Cương"?"diamond":"gold";/* Tiến độ lên hạng — dữ liệu mẫu: [hạng kế, %, VPoint còn thiếu] */const NEXT:Record<string,[string,number,string]>={"Thành viên":["Bạc",42,"1.160"],"Bạc":["Vàng",55,"2.550"],"Vàng":["Bạch Kim",68,"4.800"],"Bạch Kim":["Kim Cương",31,"13.800"],"Nhân viên":["Bạch Kim",46,"5.400"]};const [next,pct,left]=NEXT[tier]??[null,100,""];
  const holder="NGUYỄN VĂN MINH";
  const detail=onMember??(()=>window.dispatchEvent(new Event("vinclub:dev-note")));
  /* Sheet đè nửa dưới thẻ. Chạm thẻ (hoặc vuốt xuống) → thẻ bay lên, xoay 180° rồi đáp xuống trang trắng ở mặt sau (tiến trình); dưới là đặc quyền hạng.
     Nhãn nút bắt đầu bằng "Hạng " để qua guardLevel1 ở page.tsx. */
  const ref=useRef<HTMLDivElement>(null);const startY=useRef<number|null>(null);
  const [fly,setFly]=useState<{host:HTMLElement;from:FlyRect;closing:boolean}|null>(null);
  const go=()=>{if(fly)return;const el=ref.current,host=el?.closest(".vk-phone") as HTMLElement|null;if(!el||!host){detail();return}const h=host.getBoundingClientRect(),r=el.getBoundingClientRect(),k=h.width/host.offsetWidth||1;setFly({host,from:{x:(r.left-h.left)/k,y:(r.top-h.top)/k,w:r.width/k,h:r.height/k},closing:false})};
  const end=(y:number)=>{if(startY.current!==null&&y-startY.current>36)go();startY.current=null};
  useEffect(() => {
    const sheet = ref.current?.closest(".vr-stack")?.querySelector<HTMLElement>(".vl-tab-surface");
    if (!sheet || fly) return;
    const scroller = sheet.closest<HTMLElement>(".vk-scroll");
    let start: { x: number; y: number } | null = null;
    const begin = (x: number, y: number) => {
      start = !scroller || scroller.scrollTop <= 1 ? { x, y } : null;
    };
    const move = (x: number, y: number, event: Event) => {
      if (!start) return;
      const dy = y - start.y, dx = Math.abs(x - start.x);
      if (dy < -10 || dx > 24 && dx > Math.abs(dy)) { start = null; return; }
      if (dy > 10 && dy > dx && event.cancelable) event.preventDefault();
      if (dy > 44 && dy > dx * 1.4) { start = null; go(); }
    };
    const touchStart = (e: TouchEvent) => { if (e.touches.length === 1) begin(e.touches[0].clientX, e.touches[0].clientY); else start = null; };
    const touchMove = (e: TouchEvent) => { if (e.touches.length === 1) move(e.touches[0].clientX, e.touches[0].clientY, e); };
    const pointerDown = (e: PointerEvent) => { if (e.pointerType === "mouse" && e.button === 0) begin(e.clientX, e.clientY); };
    const pointerMove = (e: PointerEvent) => { if (e.pointerType === "mouse" && e.buttons === 1) move(e.clientX, e.clientY, e); };
    const reset = () => { start = null; };
    sheet.addEventListener("touchstart", touchStart, { passive: true });
    sheet.addEventListener("touchmove", touchMove, { passive: false });
    sheet.addEventListener("touchend", reset);
    sheet.addEventListener("touchcancel", reset);
    sheet.addEventListener("pointerdown", pointerDown);
    window.addEventListener("pointermove", pointerMove);
    window.addEventListener("pointerup", reset);
    return () => {
      sheet.removeEventListener("touchstart", touchStart);
      sheet.removeEventListener("touchmove", touchMove);
      sheet.removeEventListener("touchend", reset);
      sheet.removeEventListener("touchcancel", reset);
      sheet.removeEventListener("pointerdown", pointerDown);
      window.removeEventListener("pointermove", pointerMove);
      window.removeEventListener("pointerup", reset);
    };
  });

  const face=(live:boolean)=><section className="vl-tier-panel vl-tier-face" data-metal={metal} aria-label={`Hạng ${tier}, ${holder}`}>
    <div className="vl-tier-top"><Button variant="secondary" className="vl-tier-head vl-tier-flip-hit" tabIndex={live?undefined:-1} aria-label={`Hạng ${tier}.${next?` Còn ${left} VPoint lên ${next}.`:""} Xem tiến trình và đặc quyền hạng`} onClick={live?go:undefined}><img src={`/vinclub-duo/tier/${art}@2x.png`} alt=""/><span className="vl-tier-name"><small>Hạng hội viên</small><strong>{tier}</strong></span></Button></div>
    <p className="vl-tier-holder">{holder}<span className="vl-tier-next" aria-hidden="true">{next?<>Còn {left} VPoint lên {next}</>:"Hạng cao nhất"}<DetailsIcon width={14} height={14}/></span></p>
  </section>;
  const renderBack=(previewTier:string)=>{const tier=previewTier;const metal=tier==="Thành viên"?"member":tier==="Bạc"||tier==="Bạch Kim"?"platinum":tier==="Kim Cương"?"diamond":"gold";const [next,pct,left]=NEXT[tier]??[null,100,""];return <section className="vl-tier-panel vl-tier-face vl-tier-back" data-metal={metal} aria-label={`Tiến trình hạng ${tier}`}>
    <span className="vl-tier-goal">{next?<><small>V Point</small><strong>{left}</strong><small>để lên hạng {next}</small></>:<><small>Hạng cao nhất</small><strong>Kim Cương</strong></>}</span>
    <div className="vl-tier-card-progress vl-tier-back-progress">{next&&<span><b>{tier}</b><b>{next}</b></span>}<progress max={100} value={pct} aria-label={next?`Tiến trình lên hạng ${next}: ${pct}%`:"Đã đạt hạng cao nhất"}/></div>
  </section>;};
  const back=renderBack(tier);
  return <div ref={ref} className="vl-tier-flip" data-away={fly||undefined}
    onTouchStart={e=>{startY.current=e.touches[0].clientY}} onTouchEnd={e=>end(e.changedTouches[0].clientY)}
    onPointerDown={e=>{if(e.pointerType==="mouse")startY.current=e.clientY}} onPointerUp={e=>{if(e.pointerType==="mouse")end(e.clientY)}}>
  {face(true)}
  {fly&&<TierDetail host={fly.host} from={fly.from} tier={tier} front={face(false)} back={back} renderBack={renderBack} closing={fly.closing} onBack={()=>setFly(f=>f&&{...f,closing:true})} onClosed={()=>setFly(null)}/>}
</div>}
/* Tiện ích: 4×2 grid. Sinh lời is a 2×1 service card; six single services fill the rest. Rate is sample data. */
const WALLET_ICON="/ui-templates/sumeria/home/gold-sharp/";
const UTIL_GRID=[{view:"topup",label:"Data",art:"data"},{view:"topup",label:"Điện thoại",art:"svc-phone"},{view:"bills",label:"Hóa đơn",art:"svc-bill"},{view:"bills",label:"Điện",art:"svc-plug"},{view:"bills",label:"Nước",art:"water"},{view:"bills",label:"Internet/WiFi",art:"internet"}];
export function UtilitiesPanel(){return <section className="vl-member-panel vl-utilities-panel" aria-label="Tiện ích"><div className="vl-util-grid"><Button variant="secondary" className="vl-util-earn rounded-14" onClick={()=>open("earn")}><img src={WALLET_ICON+"saving.webp"} alt=""/><span className="vl-util-earn-copy"><strong>Sinh lời</strong><small>Đến 5,7%/năm</small></span></Button>{UTIL_GRID.map(item=><Button key={item.label} variant="secondary" className="vl-member-shortcut vl-util-cell" onClick={()=>open(item.view)}><img src={WALLET_ICON+item.art+".webp"} alt=""/><span>{item.label}</span></Button>)}</div></section>}

/* Ảnh Vingroup hôm nay đôi khi lỗi trước khi hydrate (onError không bắt được) → card trắng như đang loading.
   Sau mount: ảnh đã "complete" mà rộng 0 thì tải lại 1 lần với cache-buster. */
const retryBroken=(img:HTMLImageElement|null)=>{if(!img||img.dataset.retry||!img.complete||img.naturalWidth>0)return;img.dataset.retry="1";img.src=`${img.src.split("?")[0]}?r=${Date.now()}`};
/* Cuối Home: kênh để Ban Truyền thông kể thành tựu Tập đoàn. Nội dung và ảnh là mẫu, chờ bài thật từ Ban Truyền thông. */
const GROUP_NEWS=[
 {tag:"VinFast",title:"Hành trình xe điện Việt ra thế giới",image:"/vinclub-assets/group-news/vinfast-vinclub-v3.jpg"},
 {tag:"Vinhomes",title:"Đảo Ngọc, một thành phố biển mới thành hình",image:"/vinclub-assets/group-news/vinhomes-vinclub-v3.jpg"},
 {tag:"Vinpearl",title:"Điểm nghỉ dưỡng Việt trên bản đồ du lịch",image:"/vinclub-assets/group-news/vinpearl-vinclub-v3.jpg"},
];
export function GroupNews(){const rail=useRef<HTMLDivElement>(null);useEffect(()=>{const check=()=>rail.current?.querySelectorAll("img").forEach(retryBroken);const timers=[600,1800,4000].map(t=>window.setTimeout(check,t));return()=>timers.forEach(clearTimeout)},[]);return <section className="vl-group-news" aria-labelledby="vl-group-news-title"><div className="vl-home-head px-[22px] pt-[24px] pb-[12px]"><h2 id="vl-group-news-title" className="vl-home-h2">Vingroup hôm nay</h2></div><div className="vl-group-rail" ref={rail}>{GROUP_NEWS.map(n=><article key={n.title} className="vl-group-card rounded-28" data-tag={n.tag}><img src={n.image} alt="" loading="lazy" decoding="async" onError={e=>retryBroken(e.currentTarget)}/><span><small>{n.tag}</small><strong>{n.title}</strong></span></article>)}</div></section>}
