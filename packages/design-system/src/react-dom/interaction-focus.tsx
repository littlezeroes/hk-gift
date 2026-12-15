"use client";
import {useLayoutEffect} from "react";
import "./interaction-focus.css";
/** Shared interaction policy: automatic navigation focus is not keyboard focus. */
export function InteractionFocus(){
 useLayoutEffect(()=>{
  const html=document.documentElement;
  const pointer=()=>{html.dataset.uiFocus="pointer"};
  const keyboard=(event:KeyboardEvent)=>{if(event.key==="Tab"||event.key.startsWith("Arrow"))html.dataset.uiFocus="keyboard"};
  pointer();document.addEventListener("pointerdown",pointer,true);document.addEventListener("keydown",keyboard,true);
  return()=>{document.removeEventListener("pointerdown",pointer,true);document.removeEventListener("keydown",keyboard,true);delete html.dataset.uiFocus};
 },[]);
 return null;
}
