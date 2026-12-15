"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@vinclub/components/ui/button";
import { previewStyles } from "./styles";
import "./review.css";

const OPTIONS = [
  { id:"signature", name:"Signature", tag:"01 / BRAND FIRST", title:"Đậm chất VinClub.", note:"Đỏ thương hiệu, khoảng thở rộng hơn cho thẻ hội viên. Card trải nghiệm lớn, tiêu đề rõ ngay khi vuốt.", details:["Card swipe 318 × 364", "Nhấn vào hạng và trải nghiệm", "Typography mạnh, gọn"] },
  { id:"pearl", name:"Pearl", tag:"02 / QUIET LUXURY", title:"Chậm lại. Tận hưởng.", note:"Cảm hứng từ một tạp chí nghỉ dưỡng. Nền giấy ấm, chữ serif và ảnh rộng để từng trải nghiệm có không gian riêng.", details:["Card dọc 346 × 352", "Danh sách cuộn theo chiều dọc", "Tên đối tác trên nền sáng"] },
  { id:"pop", name:"Color Pop", tag:"03 / PLAYFUL COLOR", title:"Một ngày nhiều màu.", note:"Màu đối tác thành những mảng rõ ràng. Card gọn, chữ đậm và chiều sâu kiểu poster cho một Home trẻ trung hơn.", details:["Card swipe 290 × 352", "Màu đối tác và chân card đen", "Nhịp nhanh, nhiều nội dung hơn"] },
  { id:"cinema", name:"Cinema", tag:"04 / IMMERSIVE", title:"Trải nghiệm lên hình.", note:"Sheet tối đưa hình ảnh thành tâm điểm. Card gần trọn bề ngang, tiêu đề như bìa phim và logo đối tác luôn rõ.", details:["Card swipe 346 × 410", "Ảnh lớn, nền sheet tối", "Chân card tương phản cao"] },
  { id:"editorial", name:"Editorial", tag:"05 / DAILY EDIT", title:"Chọn điều đáng đi.", note:"Ảnh giữ nguyên màu, không phủ gradient. Tiêu đề chuyển xuống nền trắng, thông tin gọn như một mục tuyển chọn mỗi ngày.", details:["Card swipe 310 × 384", "Ảnh nguyên màu, chữ ngoài ảnh", "Serif và metadata mono"] },
] as const;
const BASE="/vinclub-home?tier=Th%C3%A0nh+vi%C3%AAn&tierBg=0&game=scratch";

export default function HomeDirections(){
  const [selected,setSelected]=useState(0);
  const [loaded,setLoaded]=useState(false);
  const frame=useRef<HTMLIFrameElement>(null);
  const selectedRef=useRef(0);
  const apply=useCallback(()=>{
    const doc=frame.current?.contentDocument;
    const root=doc?.querySelector<HTMLElement>("#vinclub-home");
    if(!doc||!root)return;
    let style=doc.getElementById("home-review-style") as HTMLStyleElement|null;
    if(!style){style=doc.createElement("style");style.id="home-review-style";doc.head.append(style);}
    style.textContent=previewStyles;
    root.dataset.designOption=OPTIONS[selectedRef.current].id;
    root.querySelectorAll<HTMLElement>(".vk-scroll,.vt-exp-rail").forEach(el=>{el.scrollTop=0;el.scrollLeft=0;});
    setLoaded(root.dataset.ready==="true");
  },[]);
  useEffect(()=>{const q=new URLSearchParams(location.search);const index=Number(q.get("option"));if(index>=1&&index<=5){selectedRef.current=index-1;setSelected(index-1);}},[]);
  useEffect(()=>{selectedRef.current=selected;apply();const u=new URL(location.href);u.searchParams.set("option",String(selected+1));history.replaceState(null,"",u);},[selected,apply]);
  const onLoad=()=>{apply();const doc=frame.current?.contentDocument;if(!doc)return;const observer=new MutationObserver(()=>{const root=doc.querySelector<HTMLElement>("#vinclub-home");if(root&&!root.dataset.designOption)apply();if(root?.dataset.ready==="true")setLoaded(true);});observer.observe(doc.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:["data-ready"]});};
  const current=OPTIONS[selected];
  return <main className="hd-review bg-background text-foreground">
    <header className="hd-header"><a href={BASE} className="hd-wordmark">VinClub<span>Design explorations</span></a><a className="hd-original" href={BASE} target="_blank" rel="noreferrer">Mở Home hiện tại<ArrowUpRight size={16}/></a></header>
    <div className="hd-workspace">
      <aside className="hd-sidebar"><p className="hd-eyebrow">HOME / 5 DIRECTIONS</p><h1>Một Home.<br/>Năm cách cảm nhận.</h1><p className="hd-lede">Cùng thẻ hội viên, cùng trải nghiệm.<br/>Khám phá năm cách trình bày.</p>
        <nav className="hd-options" aria-label="Chọn thiết kế Home">{OPTIONS.map((o,i)=><Button key={o.id} variant="secondary" className="hd-option rounded-14" aria-pressed={selected===i} onClick={()=>setSelected(i)}><span className="hd-option-number">0{i+1}</span><span className="hd-option-label">{o.name}</span>{selected===i?<Check size={16}/>:<ChevronRight size={16}/>}</Button>)}</nav>
        <a className="hd-source" href="https://github.com/madebymustafa/design-taste" target="_blank" rel="noreferrer">Design Taste · typography & composition<ArrowUpRight size={13}/></a>
      </aside>
      <section className="hd-stage" aria-label={`Xem trước ${current.name}`}><div className="hd-preview-label"><span>0{selected+1} — {current.name}</span><span>LIVE PREVIEW</span></div><div className="hd-device" data-loaded={loaded}><iframe ref={frame} onLoad={onLoad} src={`${BASE}&embedded=1&launch=0`} title={`Home VinClub — ${current.name}`}/></div><div className="hd-pager"><Button variant="secondary" size="32" aria-label="Option trước" onClick={()=>setSelected(i=>(i+4)%5)}><ChevronLeft size={16}/></Button><span>{selected+1} / 5</span><Button variant="secondary" size="32" aria-label="Option tiếp theo" onClick={()=>setSelected(i=>(i+1)%5)}><ChevronRight size={16}/></Button></div></section>
      <aside className="hd-description" key={current.id}><p className="hd-eyebrow">{current.tag}</p><h2>{current.title}</h2><p>{current.note}</p><ul>{current.details.map(d=><li key={d}>{d}</li>)}</ul><div className="hd-preserved"><span className="hd-dot"/>Preview tương tác</div><p className="hd-footnote">Chạm thẻ, vuốt card và thử tìm kiếm ngay trong bản xem trước.</p></aside>
    </div>
  </main>;
}
