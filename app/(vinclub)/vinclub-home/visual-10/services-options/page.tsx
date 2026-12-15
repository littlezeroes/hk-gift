"use client";
/* Service layout study for Tiện ích: six ways to lay out the same 12 services (4 VinClub uses + 8 VinPay services), each rendered by the real wallet page via ?svcLayout=. */
const BASE="/ui-templates/sumeria/vsp?host=vinclub&header=glass&tint=blue&walletLook=midnight&reminders=6&embedded=1&hostBack=1&hostTab=1&mode=light";
const OPTIONS=[
 {id:"grid",name:"Hiện tại · lưới 4 cột",ref:"12 ô đều nhau, 3 hàng"},
 {id:"grouped",name:"Nhóm theo heading",ref:"Setel · Shopee · Binance"},
 {id:"tiles",name:"Ô tile có nền",ref:"Uber · Careem"},
 {id:"hybrid",name:"Hay dùng + danh sách",ref:"Gojek · Satispay"},
 {id:"rail",name:"Cuộn ngang 2 hàng",ref:"Grab · Fresha"},
 {id:"cards",name:"Card lớn 2 cột + lưới",ref:"Vivid · Everyday Rewards"},
 {id:"bento",name:"Bento · ô lớn + 2 ô + hàng 4, gom hóa đơn",ref:"Yandex Go (Pinterest ref)"},
];
export default function ServicesOptions(){
 return <main className="min-h-dvh bg-secondary text-foreground px-[22px] pt-[24px] pb-[32px]">
  <header className="pb-[12px]"><p className="text-[12px] tracking-[1.5px] text-foreground-secondary">VINCLUB · TIỆN ÍCH · SERVICE LAYOUT STUDY</p><h1 className="text-[28px] leading-[36px] font-semibold">7 cách bày 12 dịch vụ, cùng bộ icon</h1><p className="mt-[8px] text-[14px] leading-[20px] text-foreground-secondary">Mỗi khung là trang Tiện ích thật với <code>?svcLayout=</code>. Xem trong V15: <code>/vinclub-home/visual-10?visual=V15&layout=2&svcLayout=hybrid</code>.</p></header>
  <section className="grid gap-[24px] pt-[12px]" style={{gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))"}}>
   {OPTIONS.map((option,index)=><article key={option.id}><div className="relative mx-auto w-[300px] overflow-hidden rounded-28 bg-background" style={{height:650}}><iframe title={option.name} src={`${BASE}&svcLayout=${option.id}&scrollTo=services`} className="absolute left-0 top-0 border-0" style={{width:393,height:852,transform:"scale(0.763)",transformOrigin:"0 0"}}/></div><div className="mx-auto w-[300px] pt-[12px]"><p className="text-[12px] text-foreground-secondary">{String(index+1).padStart(2,"0")} · {option.ref}</p><h2 className="text-[16px] leading-[24px] font-semibold">{option.name}</h2></div></article>)}
  </section>
 </main>;
}
