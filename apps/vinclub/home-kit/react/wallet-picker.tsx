"use client";
import {useEffect,useLayoutEffect,useRef,type ReactNode} from 'react';
export function WalletPicker({children,onClose,closeIcon}:{children:ReactNode;onClose:()=>void;closeIcon:ReactNode}){
 const dialog=useRef<HTMLDivElement>(null);
 const closing=useRef(false);
 useLayoutEffect(()=>{
  const node=dialog.current;
  if(!node?.closest('[data-home-ui="v15"]')||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const options={duration:240,easing:'cubic-bezier(.2,.8,.2,1)'};
  node.querySelector('.vh-wallet-sheet-scrim')?.animate([{opacity:0},{opacity:1}],options);
  node.querySelectorAll('.vh-sheet-card,.vh-wallet-sheet-head').forEach(el=>el.animate([{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'translateY(0)'}],options));
  return()=>node.getAnimations({subtree:true}).forEach(animation=>animation.cancel());
 },[]);
 const close=()=>{
  if(closing.current)return;
  closing.current=true;
  const node=dialog.current;
  if(!node?.closest('[data-home-ui="v15"]')||matchMedia('(prefers-reduced-motion: reduce)').matches){onClose();return}
  const animation=node.animate([{opacity:1},{opacity:0}],{duration:160,easing:'ease-out',fill:'forwards'});
  void animation.finished.then(onClose,()=>{});
 };
 useEffect(()=>{const previous=document.activeElement as HTMLElement|null;dialog.current?.focus({preventScroll:true});return()=>{if(previous?.isConnected)previous.focus({preventScroll:true})}},[]);
 return <div ref={dialog} tabIndex={-1} className="vh-wallet-sheet" role="dialog" aria-modal="true" aria-label="Ví của bạn" onKeyDown={event=>{
  if(event.key==='Escape'){event.preventDefault();event.stopPropagation();close();return}
  if(event.key!=='Tab')return;
  const items=Array.from(dialog.current?.querySelectorAll<HTMLElement>('button:not(.vh-wallet-sheet-scrim),a[href],[tabindex="0"]')??[]).filter(el=>el.offsetParent!==null);
  const first=items[0],last=items[items.length-1];
  if(!first)return;
  if(event.shiftKey&&(document.activeElement===first||document.activeElement===dialog.current)){event.preventDefault();last.focus()}
  else if(!event.shiftKey&&(document.activeElement===last||document.activeElement===dialog.current)){event.preventDefault();first.focus()}
 }}><button type="button" className="vh-wallet-sheet-scrim" aria-label="Đóng ví" onClick={close}/><div className="vh-wallet-sheet-head"><b>Ví của bạn</b><button type="button" aria-label="Đóng ví" onClick={close}>{closeIcon}</button></div>{children}</div>;
}
