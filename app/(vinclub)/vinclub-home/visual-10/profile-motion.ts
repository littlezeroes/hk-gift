/** Profile reference: a left-hand reveal with a shared avatar, never a full-screen zoom. */
export function playProfileTransition(root:HTMLElement,scene:HTMLElement,closing=false,onFinish?:()=>void){
 const avatar=root.querySelector<HTMLElement>(".gp-avatar");
 const source=root.parentElement?.querySelector<HTMLElement>('.gold-header button[aria-label="Hồ sơ cá nhân"]');
 const closeButton=root.querySelector<HTMLElement>(".gp-close");
 const elements=[root,scene,avatar,closeButton].filter((element):element is HTMLElement=>Boolean(element));
 const current=new Map(elements.map(element=>[element,{transform:getComputedStyle(element).transform,opacity:getComputedStyle(element).opacity}]));
 elements.forEach(element=>element.getAnimations().filter(animation=>animation.id.startsWith("profile-")).forEach(animation=>animation.cancel()));
 if(matchMedia("(prefers-reduced-motion: reduce)").matches){onFinish?.();return()=>{};}
 const width=scene.offsetWidth;
 const rootRect=root.getBoundingClientRect();
 const target=avatar?{x:rootRect.x+avatar.offsetLeft,y:rootRect.y+avatar.offsetTop,width:avatar.offsetWidth,height:avatar.offsetHeight}:undefined;
 const origin=(source?.querySelector("svg")??source)?.getBoundingClientRect();
 const dx=target&&origin?origin.x+origin.width/2-target.x-target.width/2:0;
 const dy=target&&origin?origin.y+origin.height/2-target.y-target.height/2:0;
 const scale=origin?origin.width/40:1;
 // The avatar lives above the scrolling scene, so its path stays visible during the slide.
 const avatarFrom=`translate3d(${dx}px,${dy}px,0) scale(${scale})`;
 const slideFrom=`translate3d(${-width*.24}px,0,0) scale(1.04)`;
 const duration=closing?280:520,easing="cubic-bezier(.22,.8,.25,1)";
 const animations:Animation[]=[];
 const styles=elements.map(element=>({element,willChange:element.style.willChange}));
 const animate=(element:HTMLElement,name:string,frames:Keyframe[],options:KeyframeAnimationOptions)=>{
  element.style.willChange="transform, opacity";
  const animation=element.animate(frames,{duration,easing,fill:"both",...options});
  animation.id=`profile-${name}`;animations.push(animation);return animation;
 };
 const start=(element:HTMLElement)=>current.get(element)??{transform:"none",opacity:"1"};
 animate(scene,"slide",closing?[start(scene),{transform:slideFrom,opacity:0}]:[{transform:slideFrom,opacity:0},{transform:"translate3d(0,0,0) scale(1)",opacity:1}],{});
 if(avatar)animate(avatar,"avatar",closing?[start(avatar),{transform:avatarFrom}]:[{transform:avatarFrom},{transform:"translate3d(0,0,0) scale(1)"}],{});
 if(closeButton)animate(closeButton,"close",closing?[{opacity:start(closeButton).opacity},{opacity:0}]:[{opacity:0,offset:0},{opacity:0,offset:.55},{opacity:1}],{});
 const fade=animate(root,"backdrop",closing?[{opacity:start(root).opacity,offset:0},{opacity:0}]:[{opacity:0},{opacity:1}],{duration:closing?duration:180,easing:"linear"});
 const restore=()=>styles.forEach(({element,willChange})=>{element.style.willChange=willChange;});
 const completion=closing?fade:animations[0];
 completion.onfinish=()=>{restore();if(closing)onFinish?.();else animations.forEach(animation=>animation.cancel());};
 return()=>{animations.forEach(animation=>{animation.onfinish=null;animation.cancel();});restore();};
}
