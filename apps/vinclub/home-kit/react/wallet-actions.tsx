"use client";
import type {HTMLAttributes,ReactNode,MouseEvent} from 'react';
export type WalletAction={label:string;icon:ReactNode;subtitle?:string;onPress:(event:MouseEvent<HTMLButtonElement>)=>void};
export function WalletActions({items,...props}:HTMLAttributes<HTMLElement>&{items:WalletAction[]}){return <nav {...props} className="vh-actions">{items.map(item=><button type="button" key={item.label} onClick={item.onPress}>{item.icon}<strong>{item.label}</strong>{item.subtitle&&<small className="vp-action-sub">{item.subtitle}</small>}</button>)}</nav>}
