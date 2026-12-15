"use client";
import {createElement,forwardRef,type HTMLAttributes,type MouseEvent,type ReactNode} from 'react';
export type WalletAssetCardProps=Omit<HTMLAttributes<HTMLElement>,'onClick'> & {as?:'div'|'button';label?:ReactNode;value?:ReactNode;note?:ReactNode;adornment?:ReactNode;onPress?:(event:MouseEvent<HTMLElement>)=>void};
export const WalletAssetCard=forwardRef<HTMLElement,WalletAssetCardProps>(function WalletAssetCard({as='div',label,value,note,adornment,children,onPress,...rest},ref){return createElement(as,{...rest,ref,onClick:onPress,...(as==='button'?{type:'button'}:{})},children??<><span>{label}</span>{value}{note&&<small>{note}</small>}{adornment}</>)});
