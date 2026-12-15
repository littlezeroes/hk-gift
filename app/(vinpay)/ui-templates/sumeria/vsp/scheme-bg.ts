import { color as dlsColors } from "../../../../../packages/tokens/generated/color"
/* Generated background images per colour scheme (wallet-schemes.ts). Each scheme has a palette; every style is drawn
   on a canvas from that palette (393 × 852 at device resolution) and returned as a PNG data URL, so backgrounds stay
   in the scheme's colours instead of a generic ivory/black. Exported copies live in public/vinclub-materials/wallet-bg/. */
export type SceneStyle="glow"|"silk"|"marble"|"bokeh"|"dune"|"guilloche"|"aura"|"foil"|"terrazzo"|"old"|"old-soft"|"old-deep"|"old-mirror"|"old-zoom"|"old-fade"|"old-grain"|"old-hi"|"pearl"|"caustic"|"ribbon"|"frost"|"linen"|"satin"|"calm"|"beam";
/* Developed from the current wallet's background photo (champagne-background-v3), recoloured per scheme. */
export const OLD_SCENE_STYLES:{id:SceneStyle;label:string}[]=[
 {id:"old",label:"Ví cũ · gốc"},{id:"old-soft",label:"Ví cũ · mờ mềm"},{id:"old-deep",label:"Ví cũ · tương phản sâu"},{id:"old-mirror",label:"Ví cũ · đối xứng"},
 {id:"old-zoom",label:"Ví cũ · cận chất liệu"},{id:"old-fade",label:"Ví cũ · tan dần"},{id:"old-grain",label:"Ví cũ · có hạt"},{id:"old-hi",label:"Ví cũ · sáng bừng"},
];
export const SCENE_STYLES:{id:SceneStyle;label:string}[]=[
 {id:"glow",label:"Quầng sáng"},{id:"silk",label:"Lụa"},{id:"marble",label:"Cẩm thạch"},{id:"bokeh",label:"Bokeh"},
 {id:"dune",label:"Đồi cát"},{id:"guilloche",label:"Guilloche"},{id:"aura",label:"Quầng màu"},{id:"foil",label:"Ánh kim"},{id:"terrazzo",label:"Terrazzo"},
 {id:"calm",label:"Champagne mịn"},{id:"beam",label:"Dải sáng cắt chéo"},{id:"satin",label:"Lụa satin đen"},{id:"pearl",label:"Ánh ngọc trai"},{id:"caustic",label:"Vân nước"},{id:"ribbon",label:"Dải lụa"},{id:"frost",label:"Kính sương"},{id:"linen",label:"Vải lanh"},
];
type Palette={base:string;hi:string;lo:string;accent:string;dark:boolean;beam?:[string,string,string]};
export const SCENE_PALETTES:Record<string,Palette>={
 l7:{base:"#f1e5cf",hi:"#fffaf0",lo:"#d8bd8e",accent:"#b08d52",dark:false}, /* dls-allow: hex-color — artwork: generated scheme background palette */
 l8:{base:"#e5e2dd",hi:"#f9f8f6",lo:"#c6c1b9",accent:"#7f7a72",dark:false}, /* dls-allow: hex-color — artwork: generated scheme background palette */
 /* l6 (Trắng · Bạc) sits on a gold page: same palette as champagne. */
 l6:{base:"#f1e5cf",hi:"#fffaf0",lo:"#d8bd8e",accent:"#b08d52",dark:false}, /* dls-allow: hex-color — artwork: generated scheme background palette */
 d1:{base:"#060606",hi:"#24211c",lo:"#000000",accent:"#b08d52",dark:true}, /* dls-allow: hex-color — artwork: generated scheme background palette */
 d11:{base:"#000000",hi:"#2a2621",lo:"#000000",accent:"#c2a06a",dark:true}, /* dls-allow: hex-color — artwork: generated scheme background palette */
 /* Tiện ích GreenSM: cùng kiểu d11 (đen + dải sáng chéo), dải sáng tông cyan GreenSM; user "đừng để bg sáng": nền gần đen.
    Màu = token component wallet-gsm-scene-* (DLS). */
 get gsmd(){return gsmPalette()},
};

const W=393,H=852;
/* GreenSM scene palette from DLS component tokens (canvas needs literal values → generated color.ts). */
const gsmColor=(n:string)=>dlsColors["vp-light"][`color-component-wallet-gsm-${n}` as keyof (typeof dlsColors)["vp-light"]]
function gsmPalette():Palette{return {base:gsmColor("scene-base"),hi:gsmColor("scene-highlight"),lo:dlsColors["vp-light"]["color-foreground-black"],accent:dlsColors["vp-light"]["color-component-vinclub-partner-accent-greensm"],dark:true,beam:[gsmColor("scene-beam-glow"),gsmColor("scene-beam-band"),gsmColor("scene-beam-line")]}}
const cache=new Map<string,string>();
const rgba=(hex:string,a:number)=>{const n=parseInt(hex.slice(1),16);return `rgba(${n>>16&255},${n>>8&255},${n&255},${a})`}; /* dls-allow: hex-color — artwork: generated scheme background palette */
function rng(seed:number){return ()=>(seed=(seed*16807)%2147483647)/2147483647}
/* Grain in one pass: random 1px dots written into an ImageData, then drawn once. Same density/look as the old
   per-dot fillRect loop (~40k canvas calls, ~150ms on a phone) at a fraction of the cost. */
function grain(ctx:CanvasRenderingContext2D,r:()=>number,count:number,pick:()=>[number,number]){
 const g=document.createElement("canvas");g.width=W;g.height=H;const gx=g.getContext("2d");if(!gx)return;
 const img=gx.createImageData(W,H),d=img.data;
 for(let i=0;i<count;i++){const [v,a]=pick();const o=((r()*H|0)*W+(r()*W|0))*4;d[o]=d[o+1]=d[o+2]=v;d[o+3]=Math.round(a*255)}
 gx.putImageData(img,0,0);ctx.drawImage(g,0,0,W,H);
}
/* Generated scenes survive iframe reloads: the Tiện ích frame is re-created each time the tab opens. Opaque art → JPEG
   (much smaller and faster to encode than PNG). Storage can be missing or full; then we just regenerate. */
const STORE="vsp-scene:v2:";
const stored=(key:string)=>{try{return localStorage.getItem(STORE+key)??undefined}catch{return undefined}};
const store=(key:string,url:string)=>{try{localStorage.setItem(STORE+key,url)}catch{}};
const encode=(c:HTMLCanvasElement)=>c.toDataURL("image/jpeg",.92);
const idle=()=>new Promise<void>(res=>{const w=window as Window&{requestIdleCallback?:(cb:()=>void,o?:{timeout:number})=>number};if(w.requestIdleCallback)w.requestIdleCallback(()=>res(),{timeout:1500});else setTimeout(res,300)});
function fadeBottom(ctx:CanvasRenderingContext2D,p:Palette,from=.42,to=.82){const f=ctx.createLinearGradient(0,H*from,0,H*to);f.addColorStop(0,rgba(p.base,0));f.addColorStop(1,p.base);ctx.fillStyle=f;ctx.fillRect(0,0,W,H)} /* dls-allow: hex-color — artwork: generated scheme background palette */

const DRAW:Record<Exclude<SceneStyle,`old${string}`>,(ctx:CanvasRenderingContext2D,p:Palette,r:()=>number)=>void>={
 glow:(ctx,p)=>{const g=ctx.createRadialGradient(W/2,0,10,W/2,0,H*.7);g.addColorStop(0,p.hi);g.addColorStop(1,p.base);ctx.fillStyle=g;ctx.fillRect(0,0,W,H)},
 silk:(ctx,p)=>{ctx.filter="blur(26px)";for(let i=0;i<5;i++){const y=50+i*150;const g=ctx.createLinearGradient(0,y-60,W,y+120);g.addColorStop(0,rgba(p.hi,0));g.addColorStop(.5,rgba(i%2?p.hi:p.lo,p.dark?.5:.85));g.addColorStop(1,rgba(p.hi,0));ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-40,y);ctx.bezierCurveTo(W*.3,y-90,W*.6,y+110,W+40,y-20);ctx.lineTo(W+40,y+60);ctx.bezierCurveTo(W*.6,y+180,W*.3,y-10,-40,y+80);ctx.closePath();ctx.fill()}ctx.filter="none";fadeBottom(ctx,p)}, /* dls-allow: hex-color — artwork: generated scheme background palette */
 marble:(ctx,p,r)=>{ctx.filter="blur(40px)";for(let i=0;i<9;i++){ctx.fillStyle=rgba(i%2?p.lo:p.hi,.5*r()+.2);ctx.beginPath();ctx.ellipse(r()*W,r()*H*.7,80+r()*120,40+r()*80,r()*3,0,Math.PI*2);ctx.fill()}ctx.filter="blur(.6px)"; /* dls-allow: hex-color — artwork: generated scheme background palette */
  const vein=(x:number,y:number,a:number,len:number,w:number,d:number)=>{ctx.beginPath();ctx.moveTo(x,y);for(let s=0;s<len;s++){a+=(r()-.5)*.5;x+=Math.cos(a)*6;y+=Math.sin(a)*6;ctx.lineTo(x,y);if(d<2&&r()<.012){ctx.stroke();vein(x,y,a+(r()-.5)*1.4,len/2.4,w*.6,d+1);ctx.beginPath();ctx.moveTo(x,y)}}ctx.lineWidth=w;ctx.stroke()};
  for(let i=0;i<5;i++){ctx.strokeStyle=rgba(p.accent,p.dark?.35:.3);vein(r()*W,-20,1.2+r()*.6,150,.6+r()*1.4,0)}ctx.filter="none";fadeBottom(ctx,p,.55,.9)}, /* dls-allow: hex-color — artwork: generated scheme background palette */
 bokeh:(ctx,p,r)=>{ctx.filter="blur(16px)";for(let i=0;i<24;i++){ctx.fillStyle=rgba(i%3?p.hi:p.accent,(p.dark?.25:.5)*(.4+r()*.6));ctx.beginPath();ctx.arc(r()*W,r()*H*.6,18+r()*64,0,Math.PI*2);ctx.fill()}ctx.filter="blur(1.5px)"; /* dls-allow: hex-color — artwork: generated scheme background palette */
  for(let i=0;i<9;i++){ctx.strokeStyle=rgba(p.accent,p.dark?.4:.35);ctx.lineWidth=1.1;ctx.beginPath();ctx.arc(r()*W,r()*H*.55,8+r()*16,0,Math.PI*2);ctx.stroke()}ctx.filter="none";fadeBottom(ctx,p)}, /* dls-allow: hex-color — artwork: generated scheme background palette */
 dune:(ctx,p)=>{for(let i=0;i<4;i++){const y=150+i*90;const g=ctx.createLinearGradient(0,y-60,0,y+220);g.addColorStop(0,i%2?p.lo:p.hi);g.addColorStop(1,p.base);ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(0,y);ctx.bezierCurveTo(W*.3,y-70+i*14,W*.6,y+50,W,y-30+i*8);ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.closePath();ctx.fill();
  ctx.strokeStyle=rgba(p.dark?p.accent:p.hi,p.dark?.35:.95);ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,y);ctx.bezierCurveTo(W*.3,y-70+i*14,W*.6,y+50,W,y-30+i*8);ctx.stroke()}}, /* dls-allow: hex-color — artwork: generated scheme background palette */
 guilloche:(ctx,p)=>{const cx=W/2,cy=230;ctx.lineWidth=.55;for(let i=0;i<30;i++){ctx.strokeStyle=rgba(p.accent,p.dark?.22:.2);ctx.beginPath();for(let a=0;a<=Math.PI*2+.01;a+=.01){const rr=150+i*8+18*Math.sin(12*a+i*.21)+8*Math.sin(5*a-i*.13);const x=cx+Math.cos(a)*rr*1.05,y=cy+Math.sin(a)*rr*.78;a?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke()} /* dls-allow: hex-color — artwork: generated scheme background palette */
  const g=ctx.createRadialGradient(cx,cy,60,cx,cy,520);g.addColorStop(0,rgba(p.base,0));g.addColorStop(1,rgba(p.base,.85));ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}, /* dls-allow: hex-color — artwork: generated scheme background palette */
 aura:(ctx,p,r)=>{ctx.filter="blur(60px)";const cols=[p.hi,p.lo,p.accent,p.hi];for(let i=0;i<5;i++){ctx.fillStyle=rgba(cols[i%4],p.dark?(i%4===2?.35:.5):(i%4===2?.35:.9));ctx.beginPath();ctx.ellipse(r()*W,60+r()*360,120+r()*80,90+r()*60,r()*3,0,Math.PI*2);ctx.fill()}ctx.filter="none";fadeBottom(ctx,p,.38,.75)}, /* dls-allow: hex-color — artwork: generated scheme background palette */
 foil:(ctx,p,r)=>{const g=ctx.createLinearGradient(0,0,W,H*.7);g.addColorStop(0,p.base);g.addColorStop(.35,p.dark?p.hi:p.hi);g.addColorStop(.5,p.lo);g.addColorStop(.7,p.dark?p.hi:p.hi);g.addColorStop(1,p.base);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  for(let y=0;y<H;y++){ctx.fillStyle=rgba(p.dark?p.accent:"#ffffff",(p.dark?.05:.18)*r());ctx.fillRect(0,y,W,1)}fadeBottom(ctx,p,.45,.85)}, /* dls-allow: hex-color — artwork: generated scheme background palette */
 /* Beam: a plain dark field with one light cutting diagonally across: a crisp thin core inside a soft wide glow. */
 beam:(ctx,p,r)=>{ctx.save();ctx.translate(W*.5,H*.2);ctx.rotate(-.42);
  ctx.filter="blur(38px)";let g=ctx.createLinearGradient(0,-90,0,90);g.addColorStop(0,"rgba(255,255,255,0)");g.addColorStop(.5,p.beam?.[0]??(p.dark?"rgba(214,190,150,.20)":"rgba(255,255,255,.8)"));g.addColorStop(1,"rgba(255,255,255,0)");ctx.fillStyle=g;ctx.fillRect(-W*1.2,-90,W*2.4,180); /* dls-allow: hex-color — artwork: generated scheme background palette */
  ctx.filter="blur(6px)";g=ctx.createLinearGradient(0,-14,0,14);g.addColorStop(0,"rgba(255,255,255,0)");g.addColorStop(.5,p.beam?.[1]??(p.dark?"rgba(240,224,196,.32)":"rgba(255,255,255,.95)"));g.addColorStop(1,"rgba(255,255,255,0)");ctx.fillStyle=g;ctx.fillRect(-W*1.2,-14,W*2.4,28); /* dls-allow: hex-color — artwork: generated scheme background palette */
  ctx.filter="blur(.6px)";const c=ctx.createLinearGradient(-W*1.2,0,W*1.2,0);c.addColorStop(0,"rgba(255,255,255,0)");c.addColorStop(.45,p.beam?.[2]??(p.dark?"rgba(255,246,230,.55)":"rgba(255,255,255,1)"));c.addColorStop(1,"rgba(255,255,255,0)");ctx.fillStyle=c;ctx.fillRect(-W*1.2,-.6,W*2.4,1.2); /* dls-allow: hex-color — artwork: generated scheme background palette */
  ctx.restore();ctx.filter="none";
  grain(ctx,r,W*H/8,()=>[255,(p.dark?.018:.1)*r()])},
 /* Calm: one soft warm gradient, a gentle light from the top-left, faint vignette, near-invisible grain. No pattern. */
 calm:(ctx,p,r)=>{const g=ctx.createLinearGradient(0,0,0,H*.75);g.addColorStop(0,p.dark?"#1a1713":"#e8d3ac");g.addColorStop(.45,p.dark?"#0c0b09":"#f2e6d0");g.addColorStop(1,p.base);ctx.fillStyle=g;ctx.fillRect(0,0,W,H); /* dls-allow: hex-color — artwork: generated scheme background palette */
  const l=ctx.createRadialGradient(W*.18,-40,10,W*.18,-40,W*1.1);l.addColorStop(0,p.dark?"rgba(255,230,190,.10)":"rgba(255,252,244,.85)");l.addColorStop(1,"rgba(255,255,255,0)");ctx.fillStyle=l;ctx.fillRect(0,0,W,H); /* dls-allow: hex-color — artwork: generated scheme background palette */
  const v=ctx.createRadialGradient(W/2,H*.32,W*.35,W/2,H*.32,W*1.25);v.addColorStop(0,"rgba(0,0,0,0)");v.addColorStop(1,p.dark?"rgba(0,0,0,.5)":"rgba(120,90,50,.10)");ctx.fillStyle=v;ctx.fillRect(0,0,W,H); /* dls-allow: hex-color — artwork: generated scheme background palette */
  grain(ctx,r,W*H/6,()=>r()>.5?[255,(p.dark?.02:.12)*r()]:[0,(p.dark?.15:.025)*r()])},
 /* Satin: deep folds of fabric catching soft light, a hairline of champagne on the crests, fine grain. */
 satin:(ctx,p,r)=>{const folds=[[60,-.35],[230,.25],[420,-.2],[600,.3]];
  for(const [y,tilt] of folds){ctx.save();ctx.translate(W/2,y);ctx.rotate(tilt);const g=ctx.createLinearGradient(0,-90,0,90);
   g.addColorStop(0,rgba(p.dark?"#000000":p.base,0));g.addColorStop(.42,p.dark?"rgba(70,66,60,.55)":rgba(p.hi,.9));g.addColorStop(.5,p.dark?"rgba(150,140,125,.42)":"rgba(255,255,255,.95)");g.addColorStop(.58,p.dark?"rgba(40,38,34,.5)":rgba(p.lo,.6));g.addColorStop(1,rgba(p.dark?"#000000":p.base,0)); /* dls-allow: hex-color — artwork: generated scheme background palette */
   ctx.filter="blur(14px)";ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-W,-40);ctx.bezierCurveTo(-W*.3,-110,W*.3,60,W,-30);ctx.lineTo(W,80);ctx.bezierCurveTo(W*.3,170,-W*.3,-10,-W,90);ctx.closePath();ctx.fill();
   ctx.filter="blur(1px)";ctx.strokeStyle=rgba(p.accent,p.dark?.32:.4);ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-W,22);ctx.bezierCurveTo(-W*.3,-48,W*.3,112,W,24);ctx.stroke();ctx.restore()} /* dls-allow: hex-color — artwork: generated scheme background palette */
  ctx.filter="none";for(let i=0;i<W*H/4;i++){ctx.fillStyle=r()>.5?`rgba(255,255,255,${(p.dark?.025:.2)*r()})`:`rgba(0,0,0,${(p.dark?.35:.05)*r()})`;ctx.fillRect(r()*W,r()*H,1,1)} /* dls-allow: hex-color — artwork: generated scheme background palette */
  const v=ctx.createRadialGradient(W/2,H*.25,40,W/2,H*.3,H*.8);v.addColorStop(0,"rgba(0,0,0,0)");v.addColorStop(1,p.dark?"rgba(0,0,0,.75)":rgba(p.base,.6));ctx.fillStyle=v;ctx.fillRect(0,0,W,H);fadeBottom(ctx,p,.55,.9)}, /* dls-allow: hex-color — artwork: generated scheme background palette */
 pearl:(ctx,p)=>{const g=ctx.createLinearGradient(0,0,W,H*.6);[["#fdf3f6",0],["#f3f6fd",.25],["#f6fbf3",.5],["#fdf8ef",.75],[p.hi,1]].forEach(([c,o])=>g.addColorStop(o as number,p.dark?rgba(p.hi,.5):c as string));ctx.fillStyle=g;ctx.fillRect(0,0,W,H); /* dls-allow: hex-color — artwork: generated scheme background palette */
  ctx.filter="blur(30px)";for(let i=0;i<4;i++){ctx.fillStyle=rgba("#ffffff",p.dark?.06:.6);ctx.beginPath();ctx.ellipse(W*(.2+i*.22),120+i*70,140,36,-.5,0,Math.PI*2);ctx.fill()}ctx.filter="none";fadeBottom(ctx,p,.45,.85)}, /* dls-allow: hex-color — artwork: generated scheme background palette */
 caustic:(ctx,p,r)=>{ctx.lineWidth=1.4;ctx.filter="blur(1.2px)";for(let i=0;i<70;i++){ctx.strokeStyle=rgba(p.dark?p.accent:"#ffffff",p.dark?.18:.85);ctx.beginPath();const x=r()*W,y=r()*H*.6;ctx.moveTo(x,y);ctx.bezierCurveTo(x+20+r()*30,y-10,x+30,y+30*r(),x+50+r()*30,y+8);ctx.stroke()}ctx.filter="blur(22px)";ctx.fillStyle=rgba(p.lo,.35);ctx.fillRect(0,H*.1,W,H*.25);ctx.filter="none";fadeBottom(ctx,p,.5,.85)}, /* dls-allow: hex-color — artwork: generated scheme background palette */
 ribbon:(ctx,p)=>{for(let i=0;i<3;i++){const y=90+i*120;const g=ctx.createLinearGradient(0,y,W,y+120);g.addColorStop(0,rgba(p.hi,0));g.addColorStop(.5,rgba(p.dark?p.accent:"#ffffff",p.dark?.25:.95));g.addColorStop(1,rgba(p.lo,.4));ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-20,y);ctx.bezierCurveTo(W*.35,y-80,W*.55,y+120,W+20,y+10);ctx.lineTo(W+20,y+46);ctx.bezierCurveTo(W*.55,y+150,W*.35,y-46,-20,y+30);ctx.closePath();ctx.fill()}fadeBottom(ctx,p,.45,.82)}, /* dls-allow: hex-color — artwork: generated scheme background palette */
 frost:(ctx,p,r)=>{const g=ctx.createLinearGradient(0,0,0,H*.6);g.addColorStop(0,p.hi);g.addColorStop(1,p.base);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.filter="blur(6px)";for(let i=0;i<40;i++){ctx.fillStyle=rgba(p.dark?p.hi:"#ffffff",p.dark?.12:.7);ctx.fillRect(r()*W,r()*H*.6,1.5+r()*3,30+r()*120)}ctx.filter="none";fadeBottom(ctx,p,.5,.85)}, /* dls-allow: hex-color — artwork: generated scheme background palette */
 linen:(ctx,p,r)=>{for(let y=0;y<H;y+=2){ctx.fillStyle=rgba(p.dark?p.hi:p.lo,(p.dark?.25:.18)*r());ctx.fillRect(0,y,W,1)}for(let x=0;x<W;x+=2){ctx.fillStyle=rgba(p.dark?p.hi:p.lo,(p.dark?.2:.15)*r());ctx.fillRect(x,0,1,H)}const g=ctx.createRadialGradient(W/2,80,10,W/2,80,520);g.addColorStop(0,rgba(p.hi,.8));g.addColorStop(1,rgba(p.hi,0));ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}, /* dls-allow: hex-color — artwork: generated scheme background palette */
 terrazzo:(ctx,p,r)=>{const cols=[p.lo,p.accent,p.hi,p.lo];for(let i=0;i<380;i++){ctx.fillStyle=rgba(cols[i%4],p.dark?.55:.75);ctx.beginPath();const x=r()*W,y=r()*H,rr=1.5+r()*r()*9,n=5+Math.floor(r()*3);for(let k=0;k<n;k++){const a=k/n*Math.PI*2,q=rr*(.6+r()*.5);k?ctx.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q):ctx.moveTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}ctx.closePath();ctx.fill()}fadeBottom(ctx,p,.55,.95)}, /* dls-allow: hex-color — artwork: generated scheme background palette */
};

/* The old wallet photo, recoloured per scheme with canvas filters. */
const OLD_SRC="/vinclub-materials/option2/champagne-background-v3.webp";
const OLD_FILTER:Record<string,string>={l7:"brightness(1.04)",l8:"grayscale(1) sepia(.18) brightness(1.18) contrast(.88)",l6:"brightness(1.04)",d1:"brightness(.34) contrast(1.25) saturate(.85)",d11:"grayscale(1) brightness(.28) contrast(1.25)"};
let oldImg:Promise<HTMLImageElement>|null=null;
const loadOld=()=>oldImg??=new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=OLD_SRC});
function drawOld(ctx:CanvasRenderingContext2D,img:HTMLImageElement,scheme:string,style:SceneStyle,p:Palette,r:()=>number){
 const f=OLD_FILTER[scheme]??"none";const ih=img.height*W/img.width;
 const extra=style==="old-soft"?" blur(14px)":style==="old-deep"?" contrast(1.3)":style==="old-hi"?" brightness(1.25) contrast(.85) saturate(.9)":"";
 ctx.filter=f+extra;
 if(style==="old-zoom"){const z=2.2;ctx.drawImage(img,img.width*(.5-.5/z),0,img.width/z,img.height/z,0,0,W,ih)}
 else if(style==="old-mirror"){ctx.drawImage(img,0,0,img.width/2,img.height,0,0,W/2,ih);ctx.save();ctx.translate(W,0);ctx.scale(-1,1);ctx.drawImage(img,0,0,img.width/2,img.height,0,0,W/2,ih);ctx.restore()}
 else if(style==="old-soft")ctx.drawImage(img,-30,-30,W+60,ih+60); /* overscan so the blur has no hard edge */
 else ctx.drawImage(img,0,0,W,ih);
 ctx.filter="none";
 if(p.dark&&scheme==="d1"){/* tint the surface toward the palette */ctx.fillStyle=rgba(p.base,.25);ctx.fillRect(0,0,W,ih)} /* dls-allow: hex-color — artwork: generated scheme background palette */
 if(style==="old-deep"){const v=ctx.createRadialGradient(W/2,ih*.35,ih*.1,W/2,ih*.35,ih*.9);v.addColorStop(0,"rgba(0,0,0,0)");v.addColorStop(1,p.dark?"rgba(0,0,0,.6)":"rgba(0,0,0,.18)");ctx.fillStyle=v;ctx.fillRect(0,0,W,ih)} /* dls-allow: hex-color — artwork: generated scheme background palette */
 if(style==="old-grain")for(let i=0;i<W*H/3;i++){ctx.fillStyle=r()>.5?`rgba(255,255,255,${(p.dark?.06:.22)*r()})`:`rgba(0,0,0,${(p.dark?.25:.07)*r()})`;ctx.fillRect(r()*W,r()*ih,1,1)} /* dls-allow: hex-color — artwork: generated scheme background palette */
 /* Blend the photo's lower edge into the scheme base. */
 const from=style==="old-fade"?.12:style==="old-soft"?.35:.55;const g=ctx.createLinearGradient(0,ih*from,0,ih);g.addColorStop(0,rgba(p.base,0));g.addColorStop(1,p.base);ctx.fillStyle=g;ctx.fillRect(0,0,W,ih+1); /* dls-allow: hex-color — artwork: generated scheme background palette */
 if(style==="old-fade"){const t=ctx.createLinearGradient(0,0,0,ih*.4);t.addColorStop(0,rgba(p.base,0));t.addColorStop(1,rgba(p.base,.35));ctx.fillStyle=t;ctx.fillRect(0,0,W,ih*.4)} /* dls-allow: hex-color — artwork: generated scheme background palette */
}
const isOld=(style:SceneStyle)=>style.startsWith("old");

/** PNG data URL of one style for one scheme (client only). Photo-based styles need sceneBackgroundAsync. */
export function scenePng(scheme:string,style:SceneStyle):string{
 const p=SCENE_PALETTES[scheme];if(!p||typeof document==="undefined")return "";
 const dpr=Math.min(2,Math.max(1,window.devicePixelRatio||1));
 const key=`${scheme}-${style}-${dpr}`;const hit=cache.get(key)??stored(key);if(hit){cache.set(key,hit);return hit}
 const c=document.createElement("canvas");c.width=W*dpr;c.height=H*dpr;const ctx=c.getContext("2d");if(!ctx)return "";
 ctx.scale(dpr,dpr);ctx.fillStyle=p.base;ctx.fillRect(0,0,W,H);if(isOld(style))return "";DRAW[style as keyof typeof DRAW](ctx,p,rng(11+style.length));
 const url=encode(c);cache.set(key,url);store(key,url);return url;
}
/** CSS background for a scheme + style. */
export const sceneBackground=(scheme:string,style:SceneStyle)=>{const p=SCENE_PALETTES[scheme];const url=scenePng(scheme,style);return url?`url("${url}") center top/100% auto no-repeat ${p.base}`:p?.base??""};

/** Async background for any style (photo-based styles load the old wallet photo first). */
export async function sceneBackgroundAsync(scheme:string,style:SceneStyle):Promise<string>{
 const p=SCENE_PALETTES[scheme];if(!p||typeof document==="undefined")return p?.base??"";
 const dpr=Math.min(2,Math.max(1,window.devicePixelRatio||1));
 /* Not cached yet: wait until the page has painted and gone idle, so drawing never competes with the first frames. */
 if(!isOld(style)){const k=`${scheme}-${style}-${dpr}`;if(!cache.has(k)&&!stored(k))await idle();return sceneBackground(scheme,style)}
 const key=`${scheme}-${style}-${dpr}`;let url=cache.get(key)??stored(key);
 if(!url){await idle();const img=await loadOld();const c=document.createElement("canvas");c.width=W*dpr;c.height=H*dpr;const ctx=c.getContext("2d");if(!ctx)return p.base;
  ctx.scale(dpr,dpr);ctx.fillStyle=p.base;ctx.fillRect(0,0,W,H);drawOld(ctx,img,scheme,style,p,rng(29));url=encode(c);store(key,url)}
 cache.set(key,url);
 return `url("${url}") center top/100% auto no-repeat ${p.base}`;
}
