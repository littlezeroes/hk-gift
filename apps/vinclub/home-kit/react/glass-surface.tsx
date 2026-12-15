"use client";

import {useId, type CSSProperties, type HTMLAttributes} from "react";
import lens from "./glass-lens.json";
import styles from "./glass-bar.module.css";

/** Uses the same lens, tint, blur and edge highlights as GlassBar. */
export function GlassSurface({children,className="",style,...props}:HTMLAttributes<HTMLDivElement>){
 const id=`surface${useId().replace(/[^a-zA-Z0-9]/g,"")}`;
 return <div {...props} data-vsp-glass-surface className={`${styles.surface} ${className}`} style={{"--glass-surface":"var(--vsp-v15-material-ffffff)","--glass-lens":`url(#${id})`,WebkitBackdropFilter:"blur(8px) saturate(1.08)",backdropFilter:`url(#${id}) blur(8px) saturate(1.08)`,...style} as CSSProperties}>
  <svg width="0" height="0" aria-hidden="true" focusable="false" className={styles.defs}><defs dangerouslySetInnerHTML={{__html:lens.filter.replace('__GLASS_LENS_ID__',id)}}/></svg>
  {children}
 </div>;
}
