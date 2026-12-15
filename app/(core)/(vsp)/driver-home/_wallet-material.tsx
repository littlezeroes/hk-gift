"use client"

import { useEffect, useRef } from "react"
import css from "./kbank-home.module.css"

const vertexSource = `attribute vec2 a_position;
varying vec2 v_uv;
void main() { v_uv = a_position * .5 + .5; gl_Position = vec4(a_position, 0., 1.); }`
const fragmentSource = `precision mediump float;
varying vec2 v_uv;
uniform vec2 u_resolution;
uniform vec2 u_pointer;
uniform float u_time;
uniform vec3 u_base;
uniform vec3 u_light;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
void main() {
  vec2 uv = vec2(v_uv.x, 1. - v_uv.y);
  float aspect = u_resolution.x / u_resolution.y;
  vec2 point = (uv - u_pointer) * vec2(aspect, 1.);
  float halo = exp(-dot(point * vec2(.65, 1.1), point * vec2(.65, 1.1)) * 2.8);
  float diagonal = uv.x + uv.y * .45 - u_pointer.x - sin(u_time * .14) * .13;
  float reflection = exp(-diagonal * diagonal * 34.);
  float fineReflection = exp(-diagonal * diagonal * 320.);
  float grain = hash(floor(uv * u_resolution * vec2(1., .3)));
  float fibers = sin(uv.y * u_resolution.y * 2.1 + grain * .8) * .5 + .5;
  float engraving = .008 * grain + .008 * fibers;
  float light = .025 + halo * .065 + reflection * .08 + fineReflection * .025 + engraving;
  gl_FragColor = vec4(mix(u_base, u_light, light), 1.);
}`

/** Small, local brushed-metal shader. No React updates in the render loop. */
export function WalletMaterial() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const card = canvas?.parentElement
    if (!canvas || !card) return
    const gl = canvas.getContext("webgl", { alpha: false, antialias: false, depth: false, powerPreference: "low-power" })
    if (!gl) { canvas.dataset.materialState = "fallback"; return }
    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type)
      if (!shader) return null
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) { gl.deleteShader(shader); return null }
      return shader
    }
    const vertex = compile(gl.VERTEX_SHADER, vertexSource)
    const fragment = compile(gl.FRAGMENT_SHADER, fragmentSource)
    const program = gl.createProgram()
    if (!vertex || !fragment || !program) {
      if (vertex) gl.deleteShader(vertex)
      if (fragment) gl.deleteShader(fragment)
      if (program) gl.deleteProgram(program)
      canvas.dataset.materialState = "fallback"
      return
    }
    gl.attachShader(program, vertex)
    gl.attachShader(program, fragment)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program); gl.deleteShader(vertex); gl.deleteShader(fragment)
      canvas.dataset.materialState = "fallback"
      return
    }
    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, -1,1, 1,-1, 1,1]), gl.STATIC_DRAW)
    gl.useProgram(program)
    const position = gl.getAttribLocation(program, "a_position")
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
    const resolution = gl.getUniformLocation(program, "u_resolution")
    const pointer = gl.getUniformLocation(program, "u_pointer")
    const time = gl.getUniformLocation(program, "u_time")
    const tokens = getComputedStyle(document.documentElement)
    const color = (name: string) => {
      const value = tokens.getPropertyValue(name).trim().replace("#", "")
      const hex = value.length === 3 ? [...value].map(char => char + char).join("") : value
      return [0, 2, 4].map(index => parseInt(hex.slice(index, index + 2), 16) / 255)
    }
    gl.uniform3fv(gl.getUniformLocation(program, "u_base"), color("--surface-black"))
    gl.uniform3fv(gl.getUniformLocation(program, "u_light"), color("--surface-white"))
    let frame = 0, last = 0, visible = true, lost = false
    const target = { x: .75, y: .25 }, current = { ...target }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    const draw = (elapsed: number) => {
      current.x += (target.x - current.x) * .08
      current.y += (target.y - current.y) * .08
      gl.uniform2f(resolution, canvas.width, canvas.height)
      gl.uniform2f(pointer, current.x, current.y)
      gl.uniform1f(time, elapsed / 1000)
      gl.drawArrays(gl.TRIANGLES, 0, 6)
    }
    const tick = (now: number) => {
      if (now - last >= 1000 / 24) { draw(now); last = now }
      frame = requestAnimationFrame(tick)
    }
    const sync = () => {
      cancelAnimationFrame(frame)
      if (lost) return
      if (visible && !document.hidden && !reduced.matches) frame = requestAnimationFrame(tick)
      else draw(0)
    }
    const resize = () => {
      const bounds = card.getBoundingClientRect()
      const scale = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.max(1, Math.round(bounds.width * scale))
      canvas.height = Math.max(1, Math.round(bounds.height * scale))
      gl.viewport(0, 0, canvas.width, canvas.height)
      draw(0)
    }
    const move = (event: PointerEvent) => {
      if (reduced.matches) return
      const bounds = card.getBoundingClientRect()
      target.x = (event.clientX - bounds.left) / bounds.width
      target.y = (event.clientY - bounds.top) / bounds.height
    }
    const leave = () => { target.x = .75; target.y = .25 }
    const onLost = (event: Event) => { event.preventDefault(); lost = true; cancelAnimationFrame(frame); canvas.dataset.materialState = "fallback" }
    const sizeObserver = new ResizeObserver(resize)
    const visibilityObserver = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() })
    sizeObserver.observe(card)
    visibilityObserver.observe(card)
    card.addEventListener("pointermove", move)
    card.addEventListener("pointerleave", leave)
    canvas.addEventListener("webglcontextlost", onLost)
    document.addEventListener("visibilitychange", sync)
    reduced.addEventListener("change", sync)
    resize(); sync()
    canvas.dataset.materialState = "ready"
    return () => {
      cancelAnimationFrame(frame)
      sizeObserver.disconnect(); visibilityObserver.disconnect()
      card.removeEventListener("pointermove", move); card.removeEventListener("pointerleave", leave)
      canvas.removeEventListener("webglcontextlost", onLost)
      document.removeEventListener("visibilitychange", sync); reduced.removeEventListener("change", sync)
      gl.deleteBuffer(buffer); gl.deleteProgram(program); gl.deleteShader(vertex); gl.deleteShader(fragment)
    }
  }, [])
  return <canvas ref={ref} aria-hidden="true" className={css.materialCanvas} data-material-state="loading" />
}
