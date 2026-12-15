/* Glass PNG generator for the wallet iteration (see leather-wallet.tsx).
   Renders a glass panel (tint, frost grain, sheen, inner glow, bright rim, top specular) into a canvas at device
   resolution and returns a PNG data URL. The panel's shape lives in the PNG alpha, so the pocket notch needs no
   clip-path and no backdrop-filter (which some engines do not clip by clip-path: that caused the blurred notch). */
export type GlassMaterial="frosted"|"clear"|"smoked"|"milk"|"champagne"|"liquid"|"onyx"|"v4";
type Look={tint:string;alpha:number;grain:number;rim:number;glow:number;sheen:number;shade:number;bevel?:number};

const isDark=(hex:string)=>{const v=hex.replace("#","");const n=parseInt(v.length===3?v.split("").map(c=>c+c).join(""):v,16);return ((n>>16&255)*299+(n>>8&255)*587+(n&255)*114)/1000<90};
const mix=(a:string,b:string,t:number)=>{const p=(h:string)=>{const v=h.replace("#","");const n=parseInt(v.length===3?v.split("").map(c=>c+c).join(""):v,16);return [n>>16&255,n>>8&255,n&255]};const x=p(a),y=p(b);return `rgb(${x.map((c,i)=>Math.round(c*(1-t)+y[i]*t)).join(",")})`}; /* dls-allow: hex-color — artwork: generated glass panel material */

/* Per material: tint colour + opacity, frost grain, rim brightness, inner glow, diagonal sheen, bottom shade. */
function lookOf(material:GlassMaterial,base:string):Look{
 switch(material){
  /* v4: the current app's glass material (glass-v4), regenerated for this layout. Body alpha is set per panel below. */
  /* v4 on a dark tint becomes smoked glass: see-through body, thin bright rim, faint glints. */
  case "v4":return isDark(base)?{tint:base,alpha:.55,grain:0,rim:.04,glow:0,sheen:0,shade:0}:{tint:mix(base,"#ffffff",.85),alpha:.07,grain:.008,rim:.95,glow:.5,sheen:0,shade:0}; /* dls-allow: hex-color — artwork: generated glass panel material */
  case "onyx":return {tint:base,alpha:1,grain:0,rim:.07,glow:0,sheen:.025,shade:0};
  case "smoked":return {tint:base,alpha:.94,grain:.02,rim:.09,glow:.04,sheen:.07,shade:.3};
  case "milk":return {tint:mix(base,"#ffffff",.8),alpha:.8,grain:.02,rim:1,glow:.55,sheen:.34,shade:.05,bevel:1}; /* dls-allow: hex-color — artwork: generated glass panel material */
  case "frosted":return {tint:base,alpha:.62,grain:.06,rim:.75,glow:.3,sheen:.22,shade:.1};
  case "clear":return {tint:base,alpha:.2,grain:0,rim:.85,glow:.22,sheen:.28,shade:.05};
  case "champagne":return {tint:mix(base,"#d4b47a",.6),alpha:.74,grain:.04,rim:.8,glow:.3,sheen:.3,shade:.12}; /* dls-allow: hex-color — artwork: generated glass panel material */
  case "liquid":return {tint:base,alpha:.12,grain:0,rim:1,glow:.55,sheen:.4,shade:.04};
 }
}

/* Same notch geometry as the pocket path in leather-wallet.tsx. */
function trace(ctx:CanvasRenderingContext2D,w:number,h:number,r:number,notch:{width:number;depth:number}|null){
 ctx.beginPath();
 if(notch&&notch.depth>0){const c=w/2,nw=notch.width,d=notch.depth,s=Math.min(36,nw/3);
  ctx.moveTo(0,0);ctx.lineTo(c-nw/2-22,0);ctx.bezierCurveTo(c-nw/2+2,0,c-nw/2+8,d,c-nw/2+s,d);ctx.lineTo(c+nw/2-s,d);ctx.bezierCurveTo(c+nw/2-8,d,c+nw/2-2,0,c+nw/2+22,0);ctx.lineTo(w,0);
  const rr=Math.min(r,h/2);ctx.arcTo(w,h,w-rr,h,rr);ctx.arcTo(0,h,0,h-rr,rr);ctx.closePath();
 }else{const rr=Math.min(r,h/2,w/2);ctx.moveTo(rr,0);ctx.arcTo(w,0,w,h,rr);ctx.arcTo(w,h,0,h,rr);ctx.arcTo(0,h,0,0,rr);ctx.arcTo(0,0,w,0,rr);ctx.closePath()}
 /* Circular corners (arcTo) match CSS border-radius; the pocket's bottom corners match the shell. */
}

const cache=new Map<string,string>();
/* Panels survive iframe reloads (the Tiện ích frame is re-created on every tab open); storage may be missing or full. */
const STORE="vsp-glass:v2:";
/** Renders one glass panel to a PNG data URL. notch = pocket (notched top edge); null = plain rounded panel. */
export function glassPng(opts:{width:number;height:number;radius:number;material:GlassMaterial;base:string;notch:{width:number;depth:number}|null;dim?:number;opacity?:number}):string{
 if(typeof document==="undefined")return "";
 const dpr=Math.min(3,Math.max(1,window.devicePixelRatio||1));
 const key=JSON.stringify({...opts,dpr});let hit=cache.get(key);if(!hit){try{hit=localStorage.getItem(STORE+key)??undefined}catch{}}if(hit){cache.set(key,hit);return hit}
 const {width:w,height:h,radius:r,notch}=opts,look=lookOf(opts.material,opts.base),dim=(opts.dim??1)*(opts.opacity??1);
 const canvas=document.createElement("canvas");canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
 const ctx=canvas.getContext("2d");if(!ctx)return "";
 ctx.scale(dpr,dpr);
 trace(ctx,w,h,r,notch);ctx.save();ctx.clip();
 /* Body: tint. */
 ctx.globalAlpha=look.alpha*dim;ctx.fillStyle=look.tint;ctx.fillRect(0,0,w,h);ctx.globalAlpha=1;
 /* Vertical light: brighter top, slight shade at the bottom. */
 let g=ctx.createLinearGradient(0,0,0,h);g.addColorStop(0,`rgba(255,255,255,${.22*look.sheen/.3})`);g.addColorStop(.45,"rgba(255,255,255,0)");g.addColorStop(1,`rgba(0,0,0,${look.shade})`);ctx.fillStyle=g;ctx.fillRect(0,0,w,h); /* dls-allow: hex-color — artwork: generated glass panel material */
 /* Diagonal sheen band. */
 g=ctx.createLinearGradient(0,0,w,h*.6);g.addColorStop(.25,"rgba(255,255,255,0)");g.addColorStop(.42,`rgba(255,255,255,${look.sheen})`);g.addColorStop(.5,`rgba(255,255,255,${look.sheen*.2})`);g.addColorStop(.62,"rgba(255,255,255,0)");ctx.fillStyle=g;ctx.fillRect(0,0,w,h); /* dls-allow: hex-color — artwork: generated glass panel material */
 /* Frost grain (deterministic, so every render of the same panel is identical). */
 if(look.grain>0){let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;const n=Math.round(w*h/9);for(let i=0;i<n;i++){ctx.fillStyle=rnd()>.5?`rgba(255,255,255,${look.grain*rnd()*2})`:`rgba(0,0,0,${look.grain*rnd()*1.4})`;ctx.fillRect(rnd()*w,rnd()*h,1,1)}} /* dls-allow: hex-color — artwork: generated glass panel material */
 /* Inner glow along the edge. */
 ctx.filter="blur(7px)";ctx.lineWidth=14;ctx.strokeStyle=`rgba(255,255,255,${look.glow})`;trace(ctx,w,h,r,notch);ctx.stroke();ctx.filter="none"; /* dls-allow: hex-color — artwork: generated glass panel material */
 /* Bright rim (inner half of a 2px stroke, clipped) + a sharper top specular. */
 ctx.lineWidth=2.2;ctx.strokeStyle=`rgba(255,255,255,${look.rim})`;trace(ctx,w,h,r,notch);ctx.stroke(); /* dls-allow: hex-color — artwork: generated glass panel material */
 g=ctx.createLinearGradient(0,0,0,Math.max(10,notch?.depth??0)+10);g.addColorStop(0,`rgba(255,255,255,${Math.min(1,look.rim+(look.rim<.1?.03:.1))})`);g.addColorStop(1,"rgba(255,255,255,0)");ctx.lineWidth=3;ctx.strokeStyle=g;trace(ctx,w,h,r,notch);ctx.stroke(); /* dls-allow: hex-color — artwork: generated glass panel material */
 /* v4 material: clear back (lens-like, darker centre, wide bright edge), milky pocket; curved corner glints. */
 if(opts.material==="v4"){
  const pocket=!!notch,dk=isDark(opts.base);
  if(pocket){ctx.fillStyle=dk?`rgba(0,0,0,${.6*dim})`:`rgba(255,253,250,${.72*dim})`;ctx.fillRect(0,0,w,h)} /* dls-allow: hex-color — artwork: generated glass panel material */
  const e=ctx.createRadialGradient(w/2,h*.55,Math.min(w,h)*(pocket?.2:.42),w/2,h*.55,Math.max(w,h)*.72);e.addColorStop(0,"rgba(255,255,255,0)");e.addColorStop(1,`rgba(255,255,255,${(pocket?.35:.42)*(dk?0:1)})`);ctx.fillStyle=e;ctx.fillRect(0,0,w,h); /* dls-allow: hex-color — artwork: generated glass panel material */
  const glint=(cx:number,cy:number,rad:number,a0:number,a1:number,alpha:number,width:number)=>{ctx.save();ctx.filter="blur(2.5px)";ctx.lineCap="round";ctx.lineWidth=width;ctx.strokeStyle=`rgba(255,255,255,${alpha*(dk?.08:1)})`;ctx.beginPath();ctx.arc(cx,cy,rad,a0,a1);ctx.stroke();ctx.restore()}; /* dls-allow: hex-color — artwork: generated glass panel material */
  const top=notch?0:0;
  glint(r+10,top+r+10,r+2,Math.PI*1.05,Math.PI*1.62,.95,pocket?3:4);
  glint(w*.18,top+h*.9,w*.42,Math.PI*1.25,Math.PI*1.5,pocket?.55:.4,2);
  glint(w-r-10,h-r-10,r+2,Math.PI*.05,Math.PI*.45,.7,2.5);
  if(!pocket)glint(w*.72,h*.15,w*.5,Math.PI*.35,Math.PI*.55,.35,1.6);
 }
 /* Thickness (white glass): a crisp specular streak
    along the top edge and a soft inner shade at the bottom, so the panel reads as a slab of glass, not a flat sheet. */
 if(look.bevel){
  const top=Math.max(0,notch?.depth??0);
  g=ctx.createLinearGradient(w*.08,0,w*.7,0);g.addColorStop(0,"rgba(255,255,255,0)");g.addColorStop(.35,`rgba(255,255,255,${.95*look.bevel})`);g.addColorStop(1,"rgba(255,255,255,0)"); /* dls-allow: hex-color — artwork: generated glass panel material */
  ctx.fillStyle=g;ctx.fillRect(w*.08,notch?0:1.5,w*.62,1.4);
  g=ctx.createLinearGradient(0,h*.6,0,h);g.addColorStop(0,"rgba(0,0,0,0)");g.addColorStop(1,`rgba(60,50,40,${.07*look.bevel})`);ctx.fillStyle=g;ctx.fillRect(0,h*.6,w,h*.4); /* dls-allow: hex-color — artwork: generated glass panel material */
  ctx.filter="blur(18px)";ctx.fillStyle=`rgba(255,255,255,${.35*look.bevel})`;ctx.beginPath();ctx.ellipse(w*.28,top+h*.18,w*.3,h*.12,-.25,0,Math.PI*2);ctx.fill();ctx.filter="none"; /* dls-allow: hex-color — artwork: generated glass panel material */
 }
 ctx.restore();
 const url=canvas.toDataURL("image/png");cache.set(key,url);try{localStorage.setItem(STORE+key,url)}catch{}return url;
}
