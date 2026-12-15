"use client"

import { useEffect, useRef, useState } from "react"
import { BadgeCheck, BatteryFull, Pause, Play, QrCode, RotateCcw, Signal, Wifi } from "lucide-react"
import { Button } from "@vinclub/components/ui/button"
import { ACCENT, PIECES, cardPose, piecePose, track, type Point } from "./neon-motion"
import { STRINGS_GOLD, STRINGS_SMOKE, STRINGS_VIEWBOX, WORDMARK, WORDMARK_VIEWBOX } from "./strings-card"
import "./neon-card-flight.css"

const ASSET = "/nativecook/neon-card-flight/"
/** Strings · Card · Vàng (vinclub-design work/2026-11-05_card-catalogue.pen, board "Strings · cards" E · 01). Card is 334 × 210 like the master; the intro pose shows the back (QR), the flight shows the front. */
const STRINGS = ASSET + "strings/"
const CARD_W = 334, CARD_H = 210
/** Flying pieces: Anodized Glyph renders generated 2026-11-05 (Codex, style anchor + material refs from vinclub-design), one object each, alpha, sized to the source piece boxes at 2x. */
const PIECE = ASSET + "anodized/pieces/"
const LOOP = 8
const clamp = (n: number, min = 0, max = 1) => Math.max(min, Math.min(max, n))
const ease = (n: number) => n * n * (3 - 2 * n)
const segment = (t: number, a: number, b: number) => clamp((t - a) / (b - a))
const fract = (n: number) => n - Math.floor(n)

/** The source's exact quadrilateral projection, translated from Skia to CSS. */
function projection(p: Point[]) {
  const dx1=p[1].x-p[2].x,dx2=p[3].x-p[2].x,dy1=p[1].y-p[2].y,dy2=p[3].y-p[2].y
  const sx=p[0].x-p[1].x+p[2].x-p[3].x,sy=p[0].y-p[1].y+p[2].y-p[3].y,det=dx1*dy2-dx2*dy1
  const g=Math.abs(det)>.00001?(sx*dy2-dx2*sy)/det:0,h=Math.abs(det)>.00001?(dx1*sy-sx*dy1)/det:0
  const a=(p[1].x-p[0].x+g*p[1].x)/CARD_W,b=(p[1].y-p[0].y+g*p[1].y)/CARD_W,c=(p[3].x-p[0].x+h*p[3].x)/CARD_H,d=(p[3].y-p[0].y+h*p[3].y)/CARD_H
  return `matrix3d(${a},${b},0,${g/CARD_W},${c},${d},0,${h/CARD_H},0,0,1,0,${p[0].x},${p[0].y},0,1)`
}

function speedLines(ctx: CanvasRenderingContext2D,t: number) {
  if(t>=2.55)return
  const colors=["#bab3c4","#cf408f","#d8d3dd","#c5bdcc","#bdb5c9","#e2e800","#d5d2db","#bcb3c2","#c9c4d0","#a272ad","#c8c0cd","#d2cdd6","#c1bcc8","#f36b3f","#d8d3de","#c9c4cf"]
  ctx.save();ctx.beginPath();ctx.rect(0,198,393,654);ctx.clip();ctx.lineCap="round"
  for(let i=0;i<192;i++){
    const hash=fract(Math.sin(i*12.9898+3.2)*43758.5453),angle=i*2.399963+hash*.4,u=fract(hash+Math.max(t-.65,0)*(.95+hash*.3)),r=35+u**1.3*185,length=12+u**1.15*(115+200*Math.max(Math.sin(angle),0)),x=Math.cos(angle),y=Math.sin(angle),sx=196+x*r,sy=352+y*r,ex=196+x*(r+length),ey=352+y*(r+length),accent=i%4===1,alpha=(.35+.6*u)*(accent?.9:.85)
    const gradient=ctx.createLinearGradient(sx,sy,ex,ey);gradient.addColorStop(0,colors[i%16]+Math.round(alpha*.1*255).toString(16).padStart(2,"0"));gradient.addColorStop(1,colors[i%16]+Math.round(alpha*255).toString(16).padStart(2,"0"));ctx.strokeStyle=gradient;ctx.lineWidth=(accent?1:.8)+u**1.2*(accent?4.8:5.5);ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(ex,ey);ctx.stroke()
  }ctx.restore()
}

export default function NeonCardFlightPreview(){
  const container=useRef<HTMLDivElement>(null),stage=useRef<HTMLDivElement>(null),back=useRef<HTMLCanvasElement>(null),front=useRef<HTMLCanvasElement>(null),cards=useRef<(HTMLDivElement|null)[]>([])
  const clock=useRef({time:0,playing:true,reduced:false,drag:false,x:0,grab:0})
  const [playing,setPlaying]=useState(true),[reduced,setReduced]=useState(false),[ready,setReady]=useState(false),[time,setTime]=useState(0)
  const [message,setMessage]=useState("")
  useEffect(()=>{
    const wrapper=container.current,inner=stage.current;if(!wrapper||!inner)return
    const observer=new ResizeObserver(()=>{inner.style.transform=`scale(${wrapper.clientWidth/393})`});observer.observe(wrapper);return()=>observer.disconnect()
  },[])
  useEffect(()=>{
    const media=matchMedia("(prefers-reduced-motion: reduce)")
    const change=()=>{clock.current.reduced=media.matches;setReduced(media.matches);if(media.matches){clock.current.time=5.4;clock.current.playing=false;setPlaying(false)}}
    change();media.addEventListener("change",change);return()=>media.removeEventListener("change",change)
  },[])
  useEffect(()=>{
    let disposed=false,raf=0,last=0,lastUI=0,rendered=-1;const images:Record<string,HTMLImageElement>={}
    const names=[...new Set(PIECES.map(p=>p.name+"-final"))]
    const load=Promise.all(names.map(name=>new Promise<void>((resolve,reject)=>{const img=new Image();img.onload=()=>{images[name]=img;resolve()};img.onerror=()=>reject(Error(name));img.src=PIECE+name.replace("-final","")+".webp"})))
    function pieces(ctx:CanvasRenderingContext2D,t:number,foreground:boolean){for(const p of PIECES){if(p.foreground!==foreground)continue;const pose=piecePose(p,t),image=images[p.name+"-final"];if(!pose.alpha||!image)continue;ctx.save();ctx.translate(pose.x,pose.y);ctx.rotate(pose.roll*Math.PI/180);ctx.scale(pose.scale,pose.scale);ctx.transform(pose.a,pose.b,pose.c,pose.d,pose.tx,pose.ty);ctx.drawImage(image,-p.w/2,-p.h/2,p.w,p.h);ctx.restore()}}
    function accents(ctx:CanvasRenderingContext2D,t:number){const s=Math.max(t-.65,0);if(s<2.4)return;ctx.save();ctx.translate(track(s,ACCENT,1),track(s,ACCENT,2));ctx.rotate(track(s,ACCENT,3)*Math.PI/180);ctx.globalAlpha*=ease(segment(s,2.4,2.55));ctx.strokeStyle="#e8ff00";ctx.lineWidth=3.2;for(let i=0;i<3;i++){const x=(i-1)*20;ctx.beginPath();ctx.moveTo(x-8,-8);ctx.lineTo(x+2,0);ctx.lineTo(x-8,8);ctx.stroke()}ctx.restore()}
    function render(){
      const raw=clock.current.reduced?5.4:clock.current.time,reset=raw>=6.72,t=reset?0:raw,alpha=reset?ease(segment(raw,6.72,7.32)):1-ease(segment(raw,6.22,6.72)),b=back.current?.getContext("2d"),f=front.current?.getContext("2d");if(!b||!f)return
      const dpr=Math.min(devicePixelRatio||1,2);for(const ctx of [b,f]){const c=ctx.canvas,px=Math.round(393*dpr),py=Math.round(852*dpr);if(c.width!==px||c.height!==py){c.width=px;c.height=py}ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,c.width,c.height);ctx.setTransform(dpr,0,0,dpr,0,0);ctx.globalAlpha=alpha}
      speedLines(b,t);pieces(b,t,false);pieces(f,t,true);const s=Math.max(t-.65,0);accents(s>=3.35&&s<=4.05?f:b,t)
      const pose=cardPose(t),weights=Math.hypot(pose.trail.x,pose.trail.y)>.01?[.06,.10,.16,.25,1]:[0,0,0,0,1]
      cards.current.forEach((node,i)=>{if(!node)return;node.style.visibility=pose.visible&&weights[i]>0?"visible":"hidden";if(!pose.visible)return;const lag=4-i;node.style.opacity=String(weights[i]*alpha);node.style.zIndex=pose.behindForeground?"2":"4";node.style.transform=projection(pose.points.map(p=>({x:p.x-pose.trail.x*lag,y:p.y-pose.trail.y*lag})));node.dataset.intro=String(Boolean(pose.intro))})
    }
    const tick=(now:number)=>{if(disposed)return;const delta=last?Math.min((now-last)/1000,.08):0;last=now;if(clock.current.playing&&!clock.current.drag&&!clock.current.reduced&&!document.hidden)clock.current.time=(clock.current.time+delta)%LOOP;const next=clock.current.reduced?5.4:clock.current.time;if(next!==rendered){render();rendered=next}if(now-lastUI>80){setTime(clock.current.time);lastUI=now}raf=requestAnimationFrame(tick)}
    load.then(()=>{if(disposed)return;const dpr=Math.min(devicePixelRatio||1,2);for(const c of [back.current,front.current])if(c){c.width=393*dpr;c.height=852*dpr}setReady(true);raf=requestAnimationFrame(tick)}).catch(()=>setMessage("Không tải được artwork. Vui lòng tải lại trang."))
    return()=>{disposed=true;cancelAnimationFrame(raf)}
  },[])
  const seek=(value:number)=>{clock.current.time=value;clock.current.playing=false;setPlaying(false);setTime(value)}
  const finish=()=>{location.href="/ui-templates/sumeria/vsp?host=vinclub&header=glass&tint=blue&flow=F01-S02&mode=light"}
  return <main className="ncf-preview">
    <div ref={container} className="ncf-phone" aria-busy={!ready}>
      <div ref={stage} className="ncf-stage">
        <canvas ref={back} className="ncf-scene ncf-back" aria-hidden="true"/><canvas ref={front} className="ncf-scene ncf-front" aria-hidden="true"/>
        {[0,1,2,3,4].map(i=><div key={i} ref={el=>{cards.current[i]=el}} className="ncf-flight-card" aria-hidden="true">
          <div className="ncf-card-front"><svg className="ncf-card-strings" viewBox={STRINGS_VIEWBOX} preserveAspectRatio="none"><path d={STRINGS_GOLD} fillRule="evenodd" className="ncf-string-gold"/><path d={STRINGS_SMOKE} fillRule="evenodd" className="ncf-string-smoke"/></svg><span className="ncf-card-sheet"/><div className="ncf-card-text"><span className="ncf-card-kicker">THẺ VÀNG VINCLUB</span><span className="ncf-card-name">NGUYỄN MINH ANH</span><span className="ncf-card-tier">Vàng · thành viên từ 2026</span><span className="ncf-card-number">VC 2026 0814 3392</span></div><svg className="ncf-card-wordmark" viewBox={WORDMARK_VIEWBOX}><path d={WORDMARK} fillRule="evenodd"/></svg></div>
          <div className="ncf-card-back"><span className="ncf-card-band"/><span className="ncf-card-qr-caption">Quét để tích VPoint</span><QrCode className="ncf-card-qr" size={52} strokeWidth={1.75}/><span className="ncf-card-logos">{["vinfast","vinhomes","vinpearl","vinmec","vinschool","greensm"].map(k=><img key={k} src={STRINGS+"logo-"+k+"-ink.webp"} alt="" draggable={false}/>)}</span><span className="ncf-card-hotline">Hotline 1900 2323 89 · vinclub.vn</span></div>
        </div>) }
        <header className="ncf-header"><div className="ncf-status"><b>9:41</b><span><Signal size={16}/><Wifi size={16}/><BatteryFull size={22}/></span></div><div className="ncf-brand"><BadgeCheck size={20}/><span>VÍ VINPAY · VINCLUB</span></div><h1>Kích hoạt ví<br/>thành công</h1></header>
        <section className="ncf-gesture" aria-label="Ví VinPay đã kích hoạt — kéo ngang để xem chuyển động" onPointerDown={e=>{if(reduced)return;e.currentTarget.setPointerCapture(e.pointerId);clock.current.drag=true;clock.current.x=e.clientX;clock.current.grab=clock.current.time}} onPointerMove={e=>{if(!clock.current.drag)return;const scale=(container.current?.clientWidth??393)/393;clock.current.time=clamp(clock.current.grab+(e.clientX-clock.current.x)/scale/55,0,6.15)}} onPointerUp={()=>{clock.current.drag=false;clock.current.playing=false;setPlaying(false)}} onPointerCancel={()=>{clock.current.drag=false}}/>
        <footer className="ncf-fixed-bottom"><Button variant="primary" className="ncf-login" onClick={finish}>Nạp tiền vào ví</Button><Button variant="secondary" className="ncf-create" onClick={()=>{location.href="/vinclub-home/v15"}}>Về trang chủ</Button><div className="ncf-indicator"/></footer>
      </div>
    </div>
    <aside className="ncf-tools" aria-label="Điều khiển preview"><div><Button variant="secondary" size="32" disabled={reduced||!ready} onClick={()=>{clock.current.playing=!clock.current.playing;setPlaying(clock.current.playing)}} aria-label={playing?"Tạm dừng":"Phát"}>{playing?<Pause size={16}/>:<Play size={16}/>}</Button><Button variant="secondary" size="32" disabled={reduced||!ready} onClick={()=>{clock.current.time=0;clock.current.playing=true;setPlaying(true);setMessage("")}} aria-label="Phát lại"><RotateCcw size={16}/></Button><output>{time.toFixed(1)} / 8s</output></div><input aria-label="Tua chuyển động" type="range" min="0" max="7.99" step="0.01" disabled={reduced||!ready} value={time} onChange={e=>seek(Number(e.target.value))}/><p role="status">{message||(reduced?"Giảm chuyển động: giữ cảnh tĩnh.":ready?"Kéo ngang artwork để tua, hoặc dùng thanh thời gian.":"Đang tải artwork…")}</p><a href="https://nativecook.dev/blocks/neon-card-flight/" target="_blank" rel="noreferrer">NativeCook · Neon Card Flight ↗</a><small>Design reference: Julio Caggiano · bản chuyển thể web từ source NativeCook.</small></aside>
  </main>
}
