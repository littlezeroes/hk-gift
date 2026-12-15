"use client"

import { useEffect, useRef } from "react"
import css from "./hero.module.css"

const vertex = `attribute vec2 p; varying vec2 uv;
void main(){uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}`
const fragment = `precision mediump float;
varying vec2 uv; uniform float t; uniform vec3 a,b,c,d;
void main(){
 vec2 q=uv;
 q.x+=sin(q.y*3.8+t*.12)*.19;
 q.y+=sin(q.x*4.1-t*.09)*.14;
 float f=sin(q.x*3.4+q.y*2.7+t*.08)*.5+.5;
 float h=sin(q.x*2.8-q.y*4.2-t*.1)*.5+.5;
 vec3 color=mix(mix(a,b,f),mix(c,d,h),smoothstep(.15,.95,f*h+.15));
 gl_FragColor=vec4(color,1.);
}`

/** Small WebGL fallback for browsers where the WebGPU renderer cannot start. */
export function BrandShaderFallback({ colors }: { colors: string[] }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const palette = colors.join("|")
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const gl = canvas.getContext("webgl", { alpha: false, antialias: false, depth: false, powerPreference: "low-power" })
    if (!gl) return
    const compile = (kind: number, source: string) => {
      const shader = gl.createShader(kind)!
      gl.shaderSource(shader, source); gl.compileShader(shader)
      return shader
    }
    const vs = compile(gl.VERTEX_SHADER, vertex), fs = compile(gl.FRAGMENT_SHADER, fragment)
    const program = gl.createProgram()!
    gl.attachShader(program, vs); gl.attachShader(program, fs); gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program); gl.deleteShader(vs); gl.deleteShader(fs)
      return
    }
    gl.useProgram(program)
    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]), gl.STATIC_DRAW)
    const position = gl.getAttribLocation(program, "p")
    gl.enableVertexAttribArray(position); gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
    palette.split("|").forEach((hex, index) => gl.uniform3fv(gl.getUniformLocation(program, ["a","b","c","d"][index]), [1,3,5].map(offset => parseInt(hex.slice(offset, offset+2),16)/255)))
    const time = gl.getUniformLocation(program, "t")
    let frame = 0, last = 0, visible = true, lost = false
    const draw = (now: number) => { gl.uniform1f(time, now / 1000); gl.drawArrays(gl.TRIANGLES,0,6) }
    const tick = (now: number) => {
      if (now-last >= 1000/24) { draw(now); last=now }
      frame=requestAnimationFrame(tick)
    }
    const sync = () => {
      cancelAnimationFrame(frame)
      if (visible && !document.hidden && !lost) frame=requestAnimationFrame(tick)
    }
    const resize = () => {
      const bounds=canvas.getBoundingClientRect()
      canvas.width=Math.max(1,Math.round(bounds.width)); canvas.height=Math.max(1,Math.round(bounds.height))
      gl.viewport(0,0,canvas.width,canvas.height); draw(0)
    }
    const onLost = (event: Event) => { event.preventDefault(); lost=true; cancelAnimationFrame(frame) }
    const size=new ResizeObserver(resize)
    const visibility=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()})
    size.observe(canvas);visibility.observe(canvas)
    document.addEventListener("visibilitychange",sync)
    canvas.addEventListener("webglcontextlost",onLost)
    resize();sync();canvas.dataset.brandShader="ready"
    return () => {
      cancelAnimationFrame(frame);size.disconnect();visibility.disconnect()
      document.removeEventListener("visibilitychange",sync);canvas.removeEventListener("webglcontextlost",onLost)
      gl.deleteBuffer(buffer);gl.deleteProgram(program);gl.deleteShader(vs);gl.deleteShader(fs)
    }
  },[palette])
  return <canvas ref={ref} aria-hidden className={css.shaderCanvas} data-brand-shader="loading" />
}
