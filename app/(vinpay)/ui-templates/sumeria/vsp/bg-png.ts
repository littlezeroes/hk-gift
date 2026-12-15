/* Page background variants for the wallet iteration. Some are CSS gradients, some are PNGs generated on a canvas
   (silk, marble, paper) at device resolution. Each has a light (Pearl) and a dark (Noir) recipe. */
export type WalletBg="flat"|"glow"|"warm"|"mesh"|"silk"|"marble"|"paper"|"photo"|"dawn"|"mist"|"halo"|"linen"|"ripple"|"guilloche"|"foil"|"bokeh"|"grain"|"aurora"|"dune"|"terrazzo"|"waves"|"topo"|"pinstripe"|"leak"|"velvet";
export const WALLET_BGS:{id:WalletBg;label:string}[]=[
 {id:"glow",label:"Quầng sáng"},{id:"flat",label:"Phẳng"},{id:"warm",label:"Ấm dần"},{id:"mesh",label:"Mesh màu"},
 {id:"silk",label:"Lụa"},{id:"marble",label:"Cẩm thạch"},{id:"paper",label:"Giấy"},{id:"photo",label:"Ảnh champagne"},
 {id:"dawn",label:"Bình minh"},{id:"mist",label:"Sương"},{id:"halo",label:"Vầng champagne"},
 {id:"linen",label:"Vải lanh"},{id:"ripple",label:"Sóng cát"},{id:"guilloche",label:"Hoa văn guilloche"},
 {id:"foil",label:"Ánh kim"},{id:"bokeh",label:"Bokeh"},{id:"grain",label:"Gradient hạt"},
 {id:"aurora",label:"Cực quang"},{id:"dune",label:"Đồi cát"},{id:"terrazzo",label:"Terrazzo"},{id:"waves",label:"Sóng lớp"},
 {id:"topo",label:"Đường đồng mức"},{id:"pinstripe",label:"Sọc mảnh"},{id:"leak",label:"Vệt sáng"},{id:"velvet",label:"Nhung"},
];

const W=393,H=852;
const cache=new Map<string,string>();
function rng(seed:number){return ()=>(seed=(seed*16807)%2147483647)/2147483647}
function canvas(dark:boolean,draw:(ctx:CanvasRenderingContext2D,rnd:()=>number)=>void,key:string){
 const hit=cache.get(key);if(hit)return hit;
 const dpr=Math.min(2,Math.max(1,window.devicePixelRatio||1));
 const c=document.createElement("canvas");c.width=W*dpr;c.height=H*dpr;const ctx=c.getContext("2d");if(!ctx)return "";
 ctx.scale(dpr,dpr);ctx.fillStyle=dark?"#070707":"#f4f1ec";ctx.fillRect(0,0,W,H);draw(ctx,rng(11)); /* dls-allow: hex-color — artwork: canvas-painted wallet background art */
 const url=`url("${c.toDataURL("image/png")}") center top/100% auto no-repeat`;cache.set(key,url);return url;
}
/* Silk: broad blurred sheen ribbons. */
const silk=(dark:boolean)=>canvas(dark,(ctx)=>{ctx.filter="blur(28px)";for(let i=0;i<5;i++){const y=60+i*170;const g=ctx.createLinearGradient(0,y-60,W,y+120);
 g.addColorStop(0,"rgba(255,255,255,0)");g.addColorStop(.5,dark?`rgba(214,186,140,${.10+i%2*.05})`:`rgba(255,255,255,${.75-i*.08})`);g.addColorStop(1,"rgba(255,255,255,0)");
 ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-40,y);ctx.bezierCurveTo(W*.3,y-90,W*.6,y+110,W+40,y-20);ctx.lineTo(W+40,y+50);ctx.bezierCurveTo(W*.6,y+170,W*.3,y-20,-40,y+70);ctx.closePath();ctx.fill();
 if(!dark){ctx.fillStyle=`rgba(190,170,140,${.10})`;ctx.beginPath();ctx.ellipse(W*(i%2?.2:.8),y+90,120,40,-.4,0,Math.PI*2);ctx.fill()}}ctx.filter="none"},`silk-${dark}`);
/* Marble: soft clouds + branching veins. */
const marble=(dark:boolean)=>canvas(dark,(ctx,rnd)=>{ctx.filter="blur(40px)";for(let i=0;i<9;i++){ctx.fillStyle=dark?`rgba(60,52,44,${.35*rnd()})`:`rgba(205,198,188,${.35*rnd()})`;ctx.beginPath();ctx.ellipse(rnd()*W,rnd()*H,80+rnd()*120,40+rnd()*80,rnd()*3,0,Math.PI*2);ctx.fill()}ctx.filter="none";
 const vein=(x:number,y:number,a:number,len:number,w:number,depth:number)=>{ctx.beginPath();ctx.moveTo(x,y);for(let s=0;s<len;s++){a+=(rnd()-.5)*.5;x+=Math.cos(a)*6;y+=Math.sin(a)*6;ctx.lineTo(x,y);if(depth<2&&rnd()<.012){const sx=x,sy=y,sa=a;ctx.stroke();vein(sx,sy,sa+(rnd()-.5)*1.4,len/2.4,w*.6,depth+1);ctx.beginPath();ctx.moveTo(sx,sy)}}ctx.lineWidth=w;ctx.stroke()};
 for(let i=0;i<5;i++){ctx.strokeStyle=dark?`rgba(201,169,106,${.18+.12*rnd()})`:`rgba(120,110,98,${.16+.12*rnd()})`;ctx.filter="blur(.6px)";vein(rnd()*W,-20,1.2+rnd()*.6,160,.6+rnd()*1.4,0)}ctx.filter="none"},`marble-${dark}`);
/* Paper: fine grain + faint fibres. */
const paper=(dark:boolean)=>canvas(dark,(ctx,rnd)=>{for(let i=0;i<W*H/5;i++){ctx.fillStyle=rnd()>.5?`rgba(255,255,255,${(dark?.035:.5)*rnd()})`:`rgba(${dark?"0,0,0":"110,95,75"},${(dark?.25:.07)*rnd()})`;ctx.fillRect(rnd()*W,rnd()*H,1,1)}
 for(let i=0;i<160;i++){ctx.strokeStyle=dark?`rgba(255,255,255,${.03*rnd()})`:`rgba(120,100,80,${.06*rnd()})`;ctx.lineWidth=.6;ctx.beginPath();const x=rnd()*W,y=rnd()*H,a=rnd()*Math.PI;ctx.moveTo(x,y);ctx.quadraticCurveTo(x+Math.cos(a)*10,y+Math.sin(a)*10+4,x+Math.cos(a)*22,y+Math.sin(a)*22);ctx.stroke()}},`paper-${dark}`);

/* Linen: fine warp/weft threads. */
const linen=(dark:boolean)=>canvas(dark,(ctx,rnd)=>{const ink=dark?"255,255,255":"110,92,70";for(let y=0;y<H;y+=2){ctx.fillStyle=`rgba(${ink},${(dark?.025:.05)*rnd()})`;ctx.fillRect(0,y,W,1)}for(let x=0;x<W;x+=2){ctx.fillStyle=`rgba(${ink},${(dark?.02:.045)*rnd()})`;ctx.fillRect(x,0,1,H)}
 const g=ctx.createRadialGradient(W/2,120,20,W/2,120,520);g.addColorStop(0,dark?"rgba(255,235,200,.06)":"rgba(255,255,255,.6)");g.addColorStop(1,"rgba(255,255,255,0)");ctx.fillStyle=g;ctx.fillRect(0,0,W,H)},`linen-${dark}`);
/* Ripple: sand-like contour lines. */
const ripple=(dark:boolean)=>canvas(dark,(ctx)=>{ctx.lineWidth=1;for(let k=-2;k<44;k++){ctx.strokeStyle=dark?`rgba(214,180,120,${.07+.05*Math.sin(k*.7)**2})`:`rgba(150,128,98,${.08+.06*Math.sin(k*.7)**2})`;ctx.beginPath();for(let x=0;x<=W;x+=4){const y=k*21+Math.sin(x/58+k*.32)*11+Math.sin(x/21+k)*2.5;if(x===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)}ctx.stroke()}},`ripple-${dark}`);
/* Guilloche: an engraved rosette behind the wallet, like banknote security print. */
const guilloche=(dark:boolean)=>canvas(dark,(ctx)=>{const cx=W/2,cy=230;ctx.lineWidth=.5;for(let i=0;i<30;i++){ctx.strokeStyle=dark?`rgba(214,180,120,${.09})`:`rgba(150,126,92,${.07})`;ctx.beginPath();for(let a=0;a<=Math.PI*2+.01;a+=.01){const r=150+i*8+18*Math.sin(12*a+i*.21)+8*Math.sin(5*a-i*.13);const x=cx+Math.cos(a)*r*1.05,y=cy+Math.sin(a)*r*.78;if(a===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)}ctx.stroke()}
 const g=ctx.createRadialGradient(cx,cy,60,cx,cy,520);g.addColorStop(0,"rgba(0,0,0,0)");g.addColorStop(1,dark?"rgba(13,12,11,.85)":"rgba(244,241,236,.85)");ctx.fillStyle=g;ctx.fillRect(0,0,W,H)},`guilloche-${dark}`);
/* Foil: soft brushed metallic gold with diagonal light. */
const foil=(dark:boolean)=>canvas(dark,(ctx,rnd)=>{ctx.fillStyle=dark?"#17120c":"#f1e6d2";ctx.fillRect(0,0,W,H); /* dls-allow: hex-color — artwork: canvas-painted wallet background art */
 const g=ctx.createLinearGradient(0,0,W,H*.7);[[0,dark?"rgba(120,90,50,.0)":"rgba(255,255,255,0)"],[.35,dark?"rgba(170,130,70,.35)":"rgba(255,255,255,.75)"],[.5,dark?"rgba(90,66,36,.1)":"rgba(214,188,140,.35)"],[.7,dark?"rgba(150,115,60,.25)":"rgba(255,255,255,.5)"],[1,"rgba(0,0,0,0)"]].forEach(([o,c])=>g.addColorStop(o as number,c as string));ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 for(let y=0;y<H;y+=1){ctx.fillStyle=`rgba(${dark?"255,220,160":"255,255,255"},${(dark?.03:.12)*rnd()})`;ctx.fillRect(0,y,W,1)}
 const f=ctx.createLinearGradient(0,H*.45,0,H);f.addColorStop(0,"rgba(0,0,0,0)");f.addColorStop(1,dark?"#070707":"#f5f3ef");ctx.fillStyle=f;ctx.fillRect(0,0,W,H)},`foil-${dark}`); /* dls-allow: hex-color — artwork: canvas-painted wallet background art */
/* Bokeh: soft out-of-focus lights; gives the glass something to blur. */
const bokeh=(dark:boolean)=>canvas(dark,(ctx,rnd)=>{const hues=dark?["255,190,110","120,170,220","220,150,120"]:["246,206,170","200,214,240","236,222,180"];ctx.filter="blur(16px)";
 for(let i=0;i<26;i++){const r=20+rnd()*70;ctx.fillStyle=`rgba(${hues[i%3]},${(dark?.22:.55)*(.4+rnd()*.6)})`;ctx.beginPath();ctx.arc(rnd()*W,rnd()*H*.62,r,0,Math.PI*2);ctx.fill()}ctx.filter="blur(2px)";
 for(let i=0;i<10;i++){ctx.strokeStyle=`rgba(${hues[i%3]},${dark?.25:.5})`;ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(rnd()*W,rnd()*H*.6,8+rnd()*18,0,Math.PI*2);ctx.stroke()}ctx.filter="none";
 const f=ctx.createLinearGradient(0,H*.4,0,H*.8);f.addColorStop(0,"rgba(0,0,0,0)");f.addColorStop(1,dark?"#080707":"#f4f1ec");ctx.fillStyle=f;ctx.fillRect(0,0,W,H)},`bokeh-${dark}`); /* dls-allow: hex-color — artwork: canvas-painted wallet background art */
/* Grain gradient: warm-to-cool gradient with heavy fine grain. */
const grain=(dark:boolean)=>canvas(dark,(ctx,rnd)=>{const g=ctx.createLinearGradient(0,0,W*.4,H*.6);g.addColorStop(0,dark?"#3a2a1c":"#f2dcc0");g.addColorStop(.5,dark?"#14110e":"#f6f2ec");g.addColorStop(1,dark?"#121820":"#e3e9f1");ctx.fillStyle=g;ctx.fillRect(0,0,W,H); /* dls-allow: hex-color — artwork: canvas-painted wallet background art */
 for(let i=0;i<W*H/2.2;i++){ctx.fillStyle=rnd()>.5?`rgba(255,255,255,${(dark?.06:.35)*rnd()})`:`rgba(0,0,0,${(dark?.3:.06)*rnd()})`;ctx.fillRect(rnd()*W,rnd()*H,1,1)}},`grain-${dark}`);

/* Aurora: soft curtains of colour near the top. */
const aurora=(dark:boolean)=>canvas(dark,(ctx,rnd)=>{ctx.filter="blur(34px)";const cols=dark?["60,140,120","90,80,160","150,110,60"]:["170,215,200","200,190,235","240,210,170"];
 for(let i=0;i<7;i++){ctx.fillStyle=`rgba(${cols[i%3]},${dark?.28:.6})`;ctx.beginPath();const x=rnd()*W;ctx.moveTo(x-60,-40);ctx.bezierCurveTo(x+80,120,x-90,220,x+40,360+rnd()*80);ctx.lineTo(x+110,360);ctx.bezierCurveTo(x,220,x+160,120,x+60,-40);ctx.closePath();ctx.fill()}ctx.filter="none";
 const f=ctx.createLinearGradient(0,260,0,560);f.addColorStop(0,"rgba(0,0,0,0)");f.addColorStop(1,dark?"#070707":"#f4f1ec");ctx.fillStyle=f;ctx.fillRect(0,0,W,H)},`aurora-${dark}`); /* dls-allow: hex-color — artwork: canvas-painted wallet background art */
/* Dune: layered sand hills with soft shading. */
const dune=(dark:boolean)=>canvas(dark,(ctx)=>{const tones=dark?["#1a140e","#140f0b","#0f0c09","#0b0908"]:["#efe0c6","#f3e8d6","#f6efe3","#f7f3ec"]; /* dls-allow: hex-color — artwork: canvas-painted wallet background art */
 tones.forEach((c,i)=>{const y=150+i*90;const g=ctx.createLinearGradient(0,y-60,0,y+200);g.addColorStop(0,c);g.addColorStop(1,dark?"#070707":"#f4f1ec");ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(0,y);ctx.bezierCurveTo(W*.3,y-70+i*14,W*.6,y+50,W,y-30+i*8);ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.closePath();ctx.fill(); /* dls-allow: hex-color — artwork: canvas-painted wallet background art */
 ctx.strokeStyle=dark?"rgba(214,180,120,.12)":"rgba(255,255,255,.8)";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,y);ctx.bezierCurveTo(W*.3,y-70+i*14,W*.6,y+50,W,y-30+i*8);ctx.stroke()})},`dune-${dark}`);
/* Terrazzo: scattered stone chips. */
const terrazzo=(dark:boolean)=>canvas(dark,(ctx,rnd)=>{const cols=dark?["58,50,42","90,72,48","40,44,52","120,96,60"]:["214,200,180","196,206,214","232,214,196","180,170,160"];
 for(let i=0;i<420;i++){ctx.fillStyle=`rgba(${cols[i%4]},${dark?.55:.7})`;ctx.beginPath();const x=rnd()*W,y=rnd()*H,r=1.5+rnd()*rnd()*9,n=5+Math.floor(rnd()*3);for(let k=0;k<n;k++){const a=k/n*Math.PI*2,rr=r*(.6+rnd()*.5);k?ctx.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr):ctx.moveTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}ctx.closePath();ctx.fill()}},`terrazzo-${dark}`);
/* Waves: stacked blurred bands. */
const waves=(dark:boolean)=>canvas(dark,(ctx)=>{ctx.filter="blur(10px)";for(let i=0;i<6;i++){const y=60+i*95;ctx.fillStyle=dark?`rgba(${40+i*8},${34+i*6},${28+i*4},.7)`:`rgba(${236-i*4},${226-i*3},${212-i*2},.8)`;ctx.beginPath();ctx.moveTo(-20,y);for(let x=-20;x<=W+20;x+=10)ctx.lineTo(x,y+Math.sin(x/70+i)*18);ctx.lineTo(W+20,H);ctx.lineTo(-20,H);ctx.closePath();ctx.fill()}ctx.filter="none";
 const f=ctx.createLinearGradient(0,380,0,640);f.addColorStop(0,"rgba(0,0,0,0)");f.addColorStop(1,dark?"#070707":"#f4f1ec");ctx.fillStyle=f;ctx.fillRect(0,0,W,H)},`waves-${dark}`); /* dls-allow: hex-color — artwork: canvas-painted wallet background art */
/* Topo: concentric terrain contours. */
const topo=(dark:boolean)=>canvas(dark,(ctx)=>{const peaks=[[W*.2,140],[W*.85,300],[W*.45,620]];ctx.lineWidth=.8;for(const [cx,cy] of peaks){for(let r=14;r<300;r+=14){ctx.strokeStyle=dark?`rgba(214,180,120,${.12-r/3600})`:`rgba(140,120,92,${.16-r/2400})`;ctx.beginPath();for(let a=0;a<=Math.PI*2+.02;a+=.04){const rr=r*(1+.12*Math.sin(3*a+r/40)+.06*Math.sin(7*a));const x=cx+Math.cos(a)*rr,y=cy+Math.sin(a)*rr*.8;a?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke()}}},`topo-${dark}`);
/* Pinstripe: fine vertical tailoring stripes with a top light. */
const pinstripe=(dark:boolean)=>canvas(dark,(ctx)=>{for(let x=6;x<W;x+=9){ctx.fillStyle=dark?"rgba(214,180,120,.07)":"rgba(140,120,92,.09)";ctx.fillRect(x,0,1,H)}const g=ctx.createRadialGradient(W/2,80,10,W/2,80,460);g.addColorStop(0,dark?"rgba(255,230,190,.08)":"rgba(255,255,255,.75)");g.addColorStop(1,"rgba(255,255,255,0)");ctx.fillStyle=g;ctx.fillRect(0,0,W,H)},`pinstripe-${dark}`);
/* Leak: diagonal light leaks, like sun through a window. */
const leak=(dark:boolean)=>canvas(dark,(ctx)=>{ctx.filter="blur(22px)";for(let i=0;i<4;i++){ctx.save();ctx.translate(W*.1+i*80,-40);ctx.rotate(.5);const g=ctx.createLinearGradient(0,0,60,0);g.addColorStop(0,"rgba(255,255,255,0)");g.addColorStop(.5,dark?`rgba(255,200,130,${.10+i%2*.06})`:`rgba(255,236,206,${.7-i*.1})`);g.addColorStop(1,"rgba(255,255,255,0)");ctx.fillStyle=g;ctx.fillRect(0,0,60+i*14,900);ctx.restore()}ctx.filter="none"},`leak-${dark}`);
/* Velvet: deep pile with a soft directional sheen and grain. */
const velvet=(dark:boolean)=>canvas(dark,(ctx,rnd)=>{const g=ctx.createRadialGradient(W*.3,120,10,W*.3,120,700);g.addColorStop(0,dark?"#2a1d1f":"#efe2e2");g.addColorStop(.6,dark?"#120c0d":"#f3ecea");g.addColorStop(1,dark?"#070707":"#f4f1ec");ctx.fillStyle=g;ctx.fillRect(0,0,W,H); /* dls-allow: hex-color — artwork: canvas-painted wallet background art */
 for(let i=0;i<W*H/3;i++){ctx.fillStyle=rnd()>.5?`rgba(255,255,255,${(dark?.03:.25)*rnd()})`:`rgba(0,0,0,${(dark?.2:.04)*rnd()})`;ctx.fillRect(rnd()*W,rnd()*H,1,1)}},`velvet-${dark}`);

/** CSS background value for a variant. PNG variants are generated on first use (client only). */
export function pageBackground(bg:WalletBg,dark:boolean):string{
 const flat=dark?"var(--vp-color-background-contextual-black)":"var(--vp-color-background-contextual-white)";
 if(typeof document==="undefined")return flat;
 switch(bg){
  case "flat":return flat;
  case "glow":return dark?"radial-gradient(110% 46% at 50% 0%,var(--vp-palette-wallet-scheme-d1-page) 0%,var(--vp-palette-wallet-scheme-d1-page-2) 55%,var(--vp-palette-reference-phantom-shortcut-ink) 100%) var(--vp-palette-reference-phantom-shortcut-ink)":"radial-gradient(110% 46% at 50% 0%,var(--vp-palette-ui-foundation-reserve-hero-end) 0%,var(--vp-palette-wallet-scheme-l1-page) 55%,var(--vp-palette-ui-foundation-decor-sand-subtle) 100%) var(--vp-palette-ui-foundation-decor-sand-subtle)";
  case "warm":return dark?"linear-gradient(180deg,var(--vp-palette-wallet-background-warm) 0%,var(--vp-palette-wallet-scene-tint-4) 55%) var(--vp-palette-wallet-scene-tint-4)":"linear-gradient(180deg,var(--vp-palette-wallet-background-warm-2) 0%,var(--vp-palette-wallet-background-warm-3) 55%) var(--vp-palette-wallet-background-warm-3)";
  case "mesh":return dark?"radial-gradient(60% 40% at 15% 8%,var(--vp-palette-wallet-scene-tint) 0,transparent 70%),radial-gradient(55% 40% at 90% 18%,var(--vp-palette-wallet-scene-tint-2) 0,transparent 70%),radial-gradient(70% 45% at 50% 55%,var(--vp-palette-wallet-scene-tint-3) 0,transparent 70%) var(--vp-palette-wallet-scene-tint-4)":"radial-gradient(60% 40% at 15% 8%,var(--vp-palette-wallet-scene-tint-5) 0,transparent 70%),radial-gradient(55% 40% at 90% 18%,var(--vp-palette-wallet-scene-tint-6) 0,transparent 70%),radial-gradient(70% 45% at 50% 55%,var(--vp-palette-wallet-scene-tint-7) 0,transparent 70%) var(--vp-palette-wallet-scene-tint-8)";
  case "silk":return `${silk(dark)},${flat}`;
  case "marble":return `${marble(dark)},${flat}`;
  case "paper":return `${paper(dark)},${flat}`;
  case "dawn":return dark?"linear-gradient(180deg,var(--vp-palette-wallet-background-dawn) 0%,var(--vp-palette-wallet-background-dawn-2) 45%,var(--vp-palette-wallet-scene-tint-4) 100%)":"linear-gradient(180deg,var(--vp-palette-wallet-background-dawn-3) 0%,var(--vp-palette-wallet-background-dawn-4) 45%,var(--vp-palette-vinclub-wallet-preview-ivory-shell-end) 100%)";
  case "mist":return dark?"linear-gradient(180deg,var(--vp-palette-wallet-background-mist) 0%,var(--vp-palette-wallet-background-mist-2) 50%,var(--vp-palette-wallet-scene-tint-4) 100%)":"linear-gradient(180deg,var(--vp-palette-wallet-background-mist-3) 0%,var(--vp-palette-vinclub-membership-tier-silver-highlight) 50%,var(--vp-palette-vinclub-wallet-preview-ivory-shell-end) 100%)";
  case "halo":return dark?"radial-gradient(80% 45% at 50% 0%,var(--vp-palette-wallet-scene-tint-9) 0%,var(--vp-palette-wallet-scene-tint-10) 62%,var(--vp-palette-wallet-scene-tint-4) 100%)":"radial-gradient(80% 45% at 50% 0%,var(--vp-palette-wallet-scene-tint-11) 0%,var(--vp-palette-vinclub-rank-ink) 62%,var(--vp-palette-vinclub-wallet-preview-ivory-shell-end) 100%)";
  case "linen":return `${linen(dark)},${flat}`;
  case "ripple":return `${ripple(dark)},${flat}`;
  case "guilloche":return `${guilloche(dark)},${flat}`;
  case "foil":return `${foil(dark)},${flat}`;
  case "bokeh":return `${bokeh(dark)},${flat}`;
  case "grain":return `${grain(dark)},${flat}`;
  case "aurora":return `${aurora(dark)},${flat}`;
  case "dune":return `${dune(dark)},${flat}`;
  case "terrazzo":return `${terrazzo(dark)},${flat}`;
  case "waves":return `${waves(dark)},${flat}`;
  case "topo":return `${topo(dark)},${flat}`;
  case "pinstripe":return `${pinstripe(dark)},${flat}`;
  case "leak":return `${leak(dark)},${flat}`;
  case "velvet":return `${velvet(dark)},${flat}`;
  case "photo":return dark?"linear-gradient(var(--vp-palette-wallet-background-photo),var(--vp-palette-wallet-background-photo)),var(--vp-palette-vinclub-gold) url('/vinclub-materials/option2/champagne-background-v3.webp') center top/100% auto no-repeat":"var(--vp-palette-vinclub-gold) url('/vinclub-materials/option2/champagne-background-v3.webp') center top/100% auto no-repeat";
 }
}
