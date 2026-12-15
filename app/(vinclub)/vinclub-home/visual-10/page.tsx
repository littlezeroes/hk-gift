"use client";
import {useEffect,useState} from "react";
import {Button} from "@vinclub/components/ui/button";
import {GoldHome} from "./gold-home";
import {SdkLoadingView} from "../../../(vinpay)/ui-templates/sumeria/vsp/sdk-loading";
import {visuals} from "./options";
import "./styles.css";
import V15PreviewPage from "../v15/page";
import "./revolut-20/gallery.css";
function Preview({id,layout}:{id:string;layout:number}){
 return <iframe title={`${id} layout ${layout}`} src={`/vinclub-home?tier=V%C3%A0ng&tierBg=0&user=member&homeLayout=${layout}&visual=${id}&embedded=1&launch=0&rev=lacquer-river-15`}/>;
}
export default function VisualGallery(){const [hydrated,setHydrated]=useState(false);const [layout,setLayout]=useState(1);const [selected,setSelected]=useState<string|null>(null);const [single,setSingle]=useState(false);
 const [desktopFrame,setDesktopFrame]=useState(false);
 const [playLaunch,setPlayLaunch]=useState(false);
 useEffect(()=>{const q=new URLSearchParams(location.search);/* /home trên desktop: hiện trong khung iPhone (iframe) như bản V15 localhost; mobile và khi đang nhúng thì render thẳng. */if(location.pathname==='/home'&&window.parent===window&&!matchMedia('(max-width:500px)').matches)setDesktopFrame(true);if(location.pathname==='/home'){if(!q.get('visual'))q.set('visual','V15');if(!q.get('layout'))q.set('layout','2');}setPlayLaunch(q.get("launch")==="1");setHydrated(true);setSingle(q.get('screen')==='1');setSelected(q.get('visual'));setLayout(Number(q.get('layout'))===3?3:Number(q.get('layout'))===2?2:1);},[]);
 if(!hydrated)return <div className="v10-route-loading" aria-busy="true">{/* GSM: màn chờ SDK ngay từ HTML đầu (CSS chỉ hiện khi html[data-brand=gsm]) */}<SdkLoadingView/></div>;
 if(desktopFrame)return <V15PreviewPage/>;
 if(selected==="V15"&&layout===2)return <GoldHome redShader classicBalance skipSplash={!playLaunch}/>;
 if((selected==="V11"||selected==="V14")&&layout===2)return <GoldHome redShader={selected==="V14"}/>;
 if(single)return <div className="v10-single"><Preview id={selected||'V01'} layout={layout}/></div>;
 return <main className="v10-gallery"><header><div><span>VINCLUB · VISUAL STUDY</span><h1>Liquid glass · Shader · Sheet sáng.</h1><p>V11–V13: card liquid glass trên background shader, sheet nội dung sáng.</p></div><div className="v10-toggle"><a className="v20-entry" href="/vinclub-home/visual-10/revolut-20">20 visual · Revolut ↗</a><Button variant={layout===1?'primary':'secondary'} onClick={()=>setLayout(1)}>Layout 1 · Thẻ đứng</Button><Button variant={layout===2?'primary':'secondary'} onClick={()=>setLayout(2)}>Layout 2 · Thẻ ngang</Button><Button variant={layout===3?'primary':'secondary'} onClick={()=>setLayout(3)}>Layout 3 · Gold perspective</Button></div></header><section className="v10-grid">{[...visuals.slice(10),...visuals.slice(0,10)].filter(v=>layout!==3||v.id==="V11").map(v=><article key={v.id}><button className="v10-preview" onClick={()=>setSelected(v.id)} aria-label={`Xem ${v.name}`}><img src={`/vinclub-visual-10/previews/${v.id}-${layout}.png?rev=lacquer-river-15`} alt={`${v.name}, layout ${layout}`}/></button><div className="v10-caption"><span>{v.id} / {visuals.length} · {v.material}</span><h2>{v.name}</h2><p>{v.description}</p><Button variant="secondary" onClick={()=>setSelected(v.id)}>Xem cả hai layout</Button></div></article>)}</section>{selected&&<div className="v10-modal" role="dialog" aria-modal="true"><div className="v10-modal-head"><h2>{selected} · {visuals.find(v=>v.id===selected)?.name}</h2><Button variant="secondary" onClick={()=>setSelected(null)}>Đóng</Button></div><div className="v10-pair"><div><p>Layout 1 · Thẻ đứng</p><Preview id={selected} layout={1}/></div><div><p>Layout 2 · Thẻ ngang</p><Preview id={selected} layout={2}/></div><div><p>Layout 3 · Gold perspective</p><Preview id={selected} layout={3}/></div></div></div>}</main>;
}
