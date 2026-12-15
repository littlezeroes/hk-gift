/** Editable approximation of the native metal/sphere illustration. */
export function InvestArt(){return <svg viewBox="0 0 160 180" className="rev-invest-source-art" aria-hidden="true">
 <defs>
  <linearGradient id="rev-metal-face" x1="0" x2="1" y1="0" y2="1"><stop stopColor="var(--rev-metal-1)"/><stop offset=".3" stopColor="var(--rev-metal-2)"/><stop offset=".5" stopColor="var(--rev-metal-3)"/><stop offset=".7" stopColor="var(--rev-metal-2)"/><stop offset="1" stopColor="var(--rev-metal-4)"/></linearGradient>
  <linearGradient id="rev-metal-edge"><stop stopColor="var(--rev-metal-4)"/><stop offset=".5" stopColor="var(--rev-metal-1)"/><stop offset="1" stopColor="var(--rev-metal-3)"/></linearGradient>
  <radialGradient id="rev-blue-sphere" cx=".35" cy=".23" r=".8"><stop stopColor="var(--rev-sphere-white)"/><stop offset=".25" stopColor="var(--rev-sphere-blue)"/><stop offset=".6" stopColor="var(--rev-sphere-dark)"/><stop offset=".85" stopColor="var(--rev-sphere-blue)"/><stop offset="1" stopColor="var(--rev-sphere-white)"/></radialGradient>
 </defs>
 <path d="M11 85Q37 41 91 16l15 22Q54 59 27 99Z" fill="url(#rev-metal-face)" stroke="var(--rev-metal-4)"/>
 <path d="m11 85 5 8 11 6-4-11 77-61 6 11-15-22Q37 41 11 85Z" fill="url(#rev-metal-edge)" opacity=".8"/>
 <path d="m112 10 15-1 16 16-6 9-18-14-10-1Z" fill="url(#rev-metal-face)" stroke="var(--rev-metal-4)"/>
 <path d="M113 34q26 6 31 23 11 40-72 90l-10-18q67-35 63-66-2-13-17-20Z" fill="url(#rev-metal-face)" stroke="var(--rev-metal-4)"/>
 <path d="M126 43q22 39-64 86l10 18q83-50 72-90Z" fill="url(#rev-metal-edge)"/>
 <circle cx="82" cy="89" r="17" fill="url(#rev-blue-sphere)"/>
 <path d="M29 91q-17 28 8 51l12-7q-25-18-10-36Z" fill="url(#rev-metal-edge)" stroke="var(--rev-metal-4)"/>
 <path d="M10 136q15 22 43 12l9 20q-26 16-52-24Z" fill="url(#rev-metal-face)" stroke="var(--rev-metal-4)"/>
 <path d="m53 148 9 20 7-5-9-18Z" fill="var(--rev-sphere-blue)"/>
 </svg>}
