// Web host of Native Cook's use-prism-motion.ts. Geometry and timeline remain upstream code.
import {mat3AxisAngle,mat3Identity,mat3Multiply,type Mat3} from './prism-math';
import {prismPose} from './prism-pose';
import {ANTICIPATION,BURST,LOOP,TUMBLE,CLOCK_WRAP,modulo,prismAge,prismSinceTouch,prismTimeline,prismTrackball,prismTranspose,prismReturn,prismIdleLight,easeOutCubic} from './prism-timeline';
function enter(u:number){const x=Math.max(0,Math.min(1,u));let lo=0,hi=1;for(let i=0;i<15;i++){const t=(lo+hi)/2,v=3*(1-t)*(1-t)*t*.23+3*(1-t)*t*t*.32+t*t*t;if(v<x)lo=t;else hi=t}const t=(lo+hi)/2;return 3*(1-t)*(1-t)*t+3*(1-t)*t*t+t*t*t}
export function createPrismMotion(autoPlay:boolean,reduced:boolean){
 let offset:Mat3=mat3Identity(),velocity=[0,0],down=false,dragging=false,lastX=0,lastY=0,lastTouch=-100,heldAt=0,dragAt=-1,relaxAt=-1,relaxCharge=0,burstAt=0,burstGain=1,releaseCharge=1,surge=false,scripted=false,last=0,now=0,lastUnwrapped=0,rotation=mat3Identity(),lightOffset=[0,0],lightRelease=-1,heldCharge=0;
 const fire=(gain:number,compression:number)=>{surge=true;scripted=false;burstAt=now;burstGain=reduced?.5:gain;releaseCharge=compression;heldCharge=0;relaxAt=-1;try{navigator.vibrate?.(12)}catch{}};
 const catchSpin=()=>{offset=mat3Multiply(rotation,prismTranspose(prismPose(reduced?.58:modulo(now,TUMBLE)/TUMBLE).rotation));velocity=[0,0];surge=false;scripted=false};
 return {
  frame(unwrapped:number){
   const dt=last?Math.min(unwrapped-last,.1):0,previous=lastUnwrapped;last=unwrapped;lastUnwrapped=unwrapped;now=modulo(unwrapped,CLOCK_WRAP);
   if(down)lastTouch=now;
   if(surge&&!scripted&&prismAge(now,burstAt)>10)surge=false;
   if(scripted&&Math.floor(previous/LOOP)!==Math.floor(unwrapped/LOOP)){surge=false;scripted=false}
   const crossed=Math.floor((previous-ANTICIPATION)/LOOP)!==Math.floor((unwrapped-ANTICIPATION)/LOOP),at=Math.floor((unwrapped-ANTICIPATION)/LOOP)*LOOP+ANTICIPATION;
   if(autoPlay&&!reduced&&crossed&&!down&&prismSinceTouch(modulo(at,CLOCK_WRAP),lastTouch)>=3.5){burstAt=modulo(at+BURST-ANTICIPATION,CLOCK_WRAP);burstGain=1;releaseCharge=1;surge=true;scripted=true}
   if(!down){const speed=Math.hypot(...velocity);if(!reduced&&speed>=.02){const decay=Math.exp(-dt/.85);offset=prismTrackball(offset,velocity[0]*.85*(1-decay),velocity[1]*.85*(1-decay),1);velocity=speed*decay<.02?[0,0]:velocity.map(v=>v*decay)}const since=prismSinceTouch(now,lastTouch);if(autoPlay&&!reduced&&since>=3.5){velocity=[0,0];offset=prismReturn(offset,Math.min(dt,since-3.5))}if(since>=10)lastTouch=-100}
   if(down)heldCharge=dragging?relaxCharge*(1-easeOutCubic(prismAge(now,dragAt)/.2)):easeOutCubic(prismAge(now,heldAt)/.55);
   else if(relaxAt>=0){heldCharge=relaxCharge*(1-easeOutCubic(prismAge(now,relaxAt)/.2));if(heldCharge<=0)relaxAt=-1}
   const pose=prismPose(reduced?.58:modulo(now,TUMBLE)/TUMBLE),values=prismTimeline(now,pose.fan,surge?prismAge(now,burstAt)+.55:-1,burstGain,reduced,down||relaxAt>=0?heldCharge:-1,prismAge(now,heldAt),releaseCharge);
   rotation=mat3Multiply(offset,mat3Multiply(pose.rotation,mat3AxisAngle(0,1,0,values.spin)));
   const age=lightRelease<0?0:prismAge(now,lightRelease),w=Math.sqrt(39),g=lightRelease<0?1:Math.exp(-9*age)*(Math.cos(w*age)+9/w*Math.sin(w*age)),idle=reduced?[0,0]:prismIdleLight(now);
   return {...values,rotation,clock:now,sceneClock:reduced?0:now,moteClock:reduced?0:now,light:idle.map((v,i)=>v*(1-g)+lightOffset[i]*g),burstAge:reduced||!surge?-1:prismAge(now,burstAt),burstGain,canvasOpacity:Math.min(1,unwrapped/.6),headlineOpacity:enter((unwrapped-.1)/.7),headlineTravel:reduced?1:enter((unwrapped-.1)/.7),scale:values.scale*(.94+.06*(reduced?1:enter(unwrapped/.8)))};
  },
  begin(x:number,y:number,radius:number){catchSpin();down=true;dragging=false;lastX=0;lastY=0;lastTouch=now;heldAt=now;heldCharge=0;lightOffset=[Math.max(-1,Math.min(1,x/radius)),Math.max(-1,Math.min(1,y/radius))];lightRelease=-1},
  move(dx:number,dy:number,x:number,y:number,radius:number,k:number){if(!down)return;lastTouch=now;lightOffset=[Math.max(-1,Math.min(1,x/radius)),Math.max(-1,Math.min(1,y/radius))];if(!dragging&&Math.hypot(dx,dy)>=8*k){dragging=true;dragAt=now;relaxCharge=heldCharge}if(dragging&&!reduced){offset=prismTrackball(offset,dx-lastX,dy-lastY,radius);lastX=dx;lastY=dy}},
  end(vx:number,vy:number,radius:number,cancelled=false){if(!down)return;down=false;lastTouch=now;if(!cancelled&&!dragging)fire(.85+.15*heldCharge,heldCharge);else{velocity=cancelled||reduced?[0,0]:[vx/radius,vy/radius];relaxAt=now;relaxCharge=heldCharge}lightRelease=now},
  activate(){catchSpin();lastTouch=now;down=false;fire(.85,0);lightRelease=now},
 };
}
export type PrismFrame=ReturnType<ReturnType<typeof createPrismMotion>['frame']>;
