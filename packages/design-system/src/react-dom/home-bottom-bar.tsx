"use client";
import {forwardRef} from 'react';
import { HomeGlassBar as GlassBar, type HomeGlassBarProps as GlassBarProps } from "../../components/composite/glass-bar/glass-bar";
import './styles/home/home-review.css';
/** Both options use the existing glass bar; only label visibility changes. */
export const HomeBottomBar=forwardRef<HTMLElement,GlassBarProps&{look:'labels'|'icons'}>(function HomeBottomBar({look,className='',...props},ref){
 return <GlassBar {...props} ref={ref} className={`home-bottom-bar ${className}`} data-bottom-bar-labels={look==='labels'?'visible':'hidden'}/>;
});
