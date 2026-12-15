"use client"
/* Màn Đang xác thực — face scan giữa màn nền đen (Huy 10/12 "ở trên cao quá": bỏ Dynamic Island).
   Huy 10/12: bỏ mặt xoay ("nhìn xanh nhìn méo"), "đổi thành animation khác hoàn toàn, là face scan", ref Pinterest 7cd53d36 (FACE RECOGNITION):
   khuôn mặt nhìn thẳng dựng bằng lưới chấm xanh, khung 4 góc trắng bo tròn + vạch quét trắng chạy xuống/lên, rồi khung nở ra mờ đi, mặt tan
   thành hạt và tụ lại (Huy "tan luôn"). Không dấu check. Chu kỳ CYCLE ms dùng chung cho canvas (tan/tụ) và CSS (khung, vạch quét).
   Huy "không giống mặt con người": hình học = đầu người scan 3D thật "Infinite, 3D Head Scan" by Lee Perry-Smith (triplegangers.com / ir-ltd.net,
   CC BY 3.0, file mẫu three.js LeePerrySmith.glb) → lưới chấm nhìn thẳng tính sẵn ở /driver-care/activation/verifying/head-dots.json. */
import * as React from 'react'
import css from './face-scan.module.css'

const HEAD = '/driver-care/activation/verifying/head-dots.json'
const CYCLE = 2600 /* Huy 10/12 "nhanh hơn" */
const VS = `#version 300 es
in vec3 p; in vec3 r; uniform float disp; uniform float ps; out float z; out float k;
void main(){
 float ca=cos(-.16), sa=sin(-.16);
 vec3 v=vec3(p.x, p.y*ca-p.z*sa, p.y*sa+p.z*ca);
 v+=r*disp*(.35+.65*fract(r.x*37.+r.y*11.));
 float f=6./(6.-v.z); gl_Position=vec4(v.xy*f*1.02,0.,1.); gl_PointSize=ps*(.75+.35*clamp(p.z*.5+.5,0.,1.));
 z=p.z; k=fract(r.z*53.);
}`
const FS = `#version 300 es
precision mediump float; in float z; in float k; uniform highp float disp; uniform vec3 blue; uniform vec3 cyan; out vec4 o;
void main(){
 float r=length(gl_PointCoord-.5); if(r>.5) discard;
 float a=smoothstep(.5,.15,r)*(.35+.75*clamp(z*.6+.35,0.,1.));
 vec3 c=mix(blue,cyan,clamp(k*.5+disp*1.4,0.,1.));
 o=vec4(c*a,a);
}`

export function FaceScan(){
 const ref = React.useRef<HTMLCanvasElement>(null)
 React.useEffect(() => {
  const cv = ref.current; if (!cv) return
  const gl = cv.getContext('webgl2', { antialias: true, premultipliedAlpha: true }); if (!gl) return
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = cv.height = Math.round(cv.clientWidth * dpr)
  const sh = (t: number, src: string) => { const s = gl.createShader(t)!; gl.shaderSource(s, src); gl.compileShader(s); return s }
  const pr = gl.createProgram()!; gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr)
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return
  gl.useProgram(pr)
  const rgb = (name: string, fb: number[]) => { const a = getComputedStyle(cv).getPropertyValue(name).trim().split(/[ ,]+/).map(Number).map(x => x / 255); return a.length === 3 && a.every(x => !Number.isNaN(x)) ? a : fb }
  gl.uniform3fv(gl.getUniformLocation(pr, 'blue'), rgb('--dot-rgb', [.2, .45, 1])); gl.uniform3fv(gl.getUniformLocation(pr, 'cyan'), rgb('--dot2-rgb', [.4, .9, 1]))
  const u = (k: string) => gl.getUniformLocation(pr, k)
  let raf = 0, alive = true
  fetch(HEAD).then(r => r.json() as Promise<{ p: number[] }>).then(({ p: P }) => {
   if (!alive) return
   /* chấm = lưới đều nhìn thẳng trên đầu người scan 3D thật (tính sẵn từ LeePerrySmith.glb, mặt trước gần nhất mỗi ô; chỉ đầu + cổ, bỏ vai) */
   let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, R: number[] = []
   for (let i = 0; i < P.length; i += 3) { const th = rnd() * Math.PI * 2, ph = (rnd() - .5) * 1.4; R.push(Math.cos(th) * Math.cos(ph) * .9, Math.sin(ph) * .9, Math.sin(th) * .5 + .3) }
   const buf = (data: number[], name: string) => { gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW); const l = gl.getAttribLocation(pr, name); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 3, gl.FLOAT, false, 0, 0) }
   buf(P, 'p'); buf(R, 'r')
   gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.uniform1f(u('ps'), 2.4 * dpr) /* Huy "cái mặt ko rõ": chấm to + sáng hơn */
   const n = P.length / 3, t0 = performance.now()
   /* khung + vạch quét (CSS, cùng --cycle) chạy lại từ 0 đúng lúc mặt bắt đầu vẽ → tan/tụ khớp lúc khung nở ra */
   cv.parentElement?.querySelectorAll('span, b').forEach(el => el.getAnimations().forEach(a => { a.currentTime = 0 }))
   /* tan ra 0,66–0,78 chu kỳ, tụ lại 0,78–1 (ease) */
   const dispAt = (q: number) => q < .66 ? 0 : q < .78 ? Math.pow((q - .66) / .12, .6) : Math.pow(1 - (q - .78) / .22, 2.2)
   const draw = (now: number) => {
    const q = ((now - t0) % CYCLE) / CYCLE
    gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT)
    gl.uniform1f(u('disp'), still ? 0 : dispAt(q) * .55)
    gl.drawArrays(gl.POINTS, 0, n)
    if (!still) raf = requestAnimationFrame(draw)
   }
   raf = requestAnimationFrame(draw)
  }).catch(() => {})
  return () => { alive = false; cancelAnimationFrame(raf) }
 }, [])
 return <div className={css.island} aria-hidden="true" style={{ '--cycle': `${CYCLE}ms` } as React.CSSProperties}>
  <canvas ref={ref} className={css.gl}/>
  <span className={css.frame}><i/><i/><i/><i/><b className={css.scan}/></span>
 </div>
}
