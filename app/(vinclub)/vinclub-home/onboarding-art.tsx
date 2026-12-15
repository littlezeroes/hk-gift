"use client";
/** Full campaign artwork stays at its original aspect ratio; do not feed the
 * entire portrait through the square bank rig, which scales it into the copy. */
export function OnboardingArt({src,alt}:{src:string;alt:string}){
 return <figure className="vc-story-art"><img src={src} alt={alt} draggable={false}/></figure>;
}
