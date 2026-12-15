import type {ReactNode} from 'react'
import s from './security-fixed-bottom.module.css'
/** VSP fixedBottom CTA Only / Indicator Only, canonical component metrics. */
export function HomeIndicator(){return <div className={s.indicator} aria-hidden="true"><i/></div>}
export function FixedBottom({children,className}:{children?:ReactNode;className?:string}){return <div className={[s.root,className].filter(Boolean).join(' ')} data-slot="fixed-bottom"><div className={s.cta}>{children}</div><HomeIndicator/></div>}
