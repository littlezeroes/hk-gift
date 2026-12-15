import type {ReactNode} from 'react';
export function ServiceItem({icon,title,onPress}:{icon:ReactNode;title:string;onPress?:()=>void}){return <button type="button" onClick={onPress}>{icon}<small>{title}</small></button>}
