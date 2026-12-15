"use client";
import {useLayoutEffect,useRef} from 'react';
import { ClubButton as Button } from '@vsp/design-system/components/base/button/button';
import {v15Runtime} from './runtime';
export type DiscoveryBannerProps={tone:string;kind?:string;tag?:string;title:string;description?:string;image:string;brand:string;logo?:string;cta:string;onPress:()=>void};
/** Three independent zones: copy left, image focal area right, brand/action footer below. */
export function DiscoveryBanner({tone,kind,tag,title,description,image,brand,logo,cta,onPress}:DiscoveryBannerProps){
 const root=useRef<HTMLButtonElement>(null);
 useLayoutEffect(()=>{
  const node=root.current;if(!node)return;const copy=node.querySelector<HTMLElement>('.gold-poster-copy');if(!copy)return;
  const fit=()=>{for(const [size,leading] of v15Runtime.bannerTitleSizes){node.style.setProperty('--banner-title-size',`${size}px`);node.style.setProperty('--banner-title-leading',`${leading}px`);if(copy.scrollHeight<=copy.clientHeight+1)break;}node.dataset.safeZoneOverflow=String(copy.scrollHeight>copy.clientHeight+1)};
  const observer=new ResizeObserver(fit);observer.observe(node);fit();let live=true;void document.fonts.ready.then(()=>{if(live)fit()});return()=>{live=false;observer.disconnect()};
 },[tag,title,description]);
 return <Button ref={root} variant="secondary" className="gold-poster rounded-28" data-tone={tone} data-kind={kind} data-safe-zones="copy-art-footer" onClick={onPress} aria-label={`${title}, ${brand}, ${cta}`}><span className="gold-poster-image"><img src={image} alt="" loading="lazy"/><span className="gold-poster-copy">{tag&&<small>{tag}</small>}<strong>{title}</strong>{description&&<span className="gold-poster-description">{description}</span>}</span><span className="gold-poster-footer">{logo?<img src={logo} alt=""/>:kind?<i className="gold-poster-logo-placeholder" aria-hidden="true"/>:null}<span><strong>{brand}</strong></span><b>{cta}</b></span></span></Button>
}
