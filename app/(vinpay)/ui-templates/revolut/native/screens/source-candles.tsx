/* Geometry read from ee690326 @DPR3. Values are screen-local CSS coordinates,
   not market data. Occluded portions are reconstructed; source remains immutable. */
const bodies = [
[30.7,45.3,17.3,91.3,1],[31,32,4,69,1],[32,53,13.3,72,0],[47.3,52,41.3,73,1],
[48,95,42.7,155.7,0],[80.7,95.7,74,125.7,1],[80.7,86.3,63.3,114,1],
[28,86.3,24,94.7,1],[28.3,41.7,20.7,88,1],[41.7,79.7,18,87,0],
[79.7,120.3,73,138,0],[121,164.3,113.3,233,0],[113,152.3,67.3,162,1],
[114,143,104,174.3,1],[146,147.3,114.7,180,1],[120.3,148.3,116,185.7,1],
[123,174.3,118.3,181,0],[174,175,154,181,1],[142.3,173.3,140,196,1],
[156,162,135.7,175.3,1],[161,189.7,157,202.3,0],[180,181,145,194,1],
[180.7,183.3,168.7,196,1],[166,173.7,149,188.7,1],[167.7,179.7,165.7,180,0],
[177.3,179,175,197,0],[179,197.3,178.7,204.7,0],[189.3,197.3,178.7,229.7,1],
[181,194,165,198,1],[182.3,183.7,176.7,184,1],
];
export function SourceCandles(){
 return <svg className="rev-source-candles" width="393" height="240" viewBox="0 0 393 240" aria-hidden="true">
  <defs><filter id="rev-native-candle-glow" x="-600%" y="-300%" width="1300%" height="700%"><feGaussianBlur stdDeviation="7"/></filter></defs>
  <path d="M21 45.5H303" stroke="var(--rev-fg-2)" strokeWidth="1" strokeDasharray="1 5"/>
  {bodies.map(([y0,y1,hi,lo,up],i)=>{const x=20.67+9.58*i;return <g key={i}>
   <line x1={x} x2={x} y1={hi} y2={lo} stroke="var(--rev-source-wick)" strokeWidth="1"/>
   <rect x={x-3} y={y0} width="6" height={Math.max(1,y1-y0)} rx="1" fill={up?'var(--rev-source-green-glow)':'var(--rev-source-red-glow)'} filter="url(#rev-native-candle-glow)" opacity=".9"/>
   <rect x={x-1.5} y={y0} width="3" height={Math.max(1,y1-y0)} rx=".5" fill={up?'var(--rev-source-green-core)':'var(--rev-source-red-core)'}/>
  </g>})}
  <rect x="21" y="54" width="78" height="27" rx="3" fill="var(--rev-bg)" opacity=".75"/>
  <text x="28" y="72" fill="var(--rev-fg-2)" fontSize="12" fontFamily="var(--rev-font)">141,406.21</text>
 </svg>
}
