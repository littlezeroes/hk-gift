/** Zoom-only transitions measured from the supplied Revolut references.
 * A single composited layer avoids rescaling five live glass surfaces separately. */
export function playRevolutZoom(host:HTMLElement,kind:"profile"|"home"){
 if(matchMedia("(prefers-reduced-motion: reduce)").matches)return()=>{};
 const id=kind==="profile"?"revolut-profile-zoom":"revolut-onboarding-zoom";
 host.getAnimations().filter(animation=>animation.id===id).forEach(animation=>animation.cancel());
 const originalOrigin=host.style.transformOrigin,originalWillChange=host.style.willChange;
 const parent=host.parentElement,originalOverflow=parent?.style.overflow;
 const base=getComputedStyle(host).transform;
 const transform=base==="none"?"":base+" ";
 host.style.transformOrigin=kind==="profile"?"50% 35%":"50% 46%";
 host.style.willChange="transform, opacity";
 if(parent&&kind==="home")parent.style.overflow="hidden";
 const animation=host.animate([
  {transform:transform+"scale("+(kind==="profile"?1.42:1.28)+")",opacity:kind==="profile"?.16:1},
  {transform:transform+"scale(1)",opacity:1},
 ],{duration:kind==="profile"?640:680,easing:"cubic-bezier(.22,.61,.36,1)"});
 animation.id=id;
 const restore=()=>{host.style.transformOrigin=originalOrigin;host.style.willChange=originalWillChange;if(parent&&kind==="home")parent.style.overflow=originalOverflow??"";};
 animation.addEventListener("finish",restore,{once:true});
 animation.addEventListener("cancel",restore,{once:true});
 return()=>animation.cancel();
}
