"use client";

import { Component, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { Group, ShaderMaterial, Shape } from "three";

// A local GLSL field, actual geometry and studio reflections. No remote models or HDRs.
const vertex = `varying vec2 vUv;
void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const fragment = `varying vec2 vUv; uniform float uTime;
void main(){
  vec2 p=vUv-.5;
  float wave=sin(p.x*12.+sin(p.y*8.+uTime*.3)*1.4+uTime*.2);
  float silk=pow(.5+.5*wave,12.);
  float fade=1.-smoothstep(.2,.65,length(p));
  vec3 gold=mix(vec3(.63,.42,.16),vec3(1.,.91,.68),silk);
  gl_FragColor=vec4(gold,fade*(.07+silk*.16));
}`;

function Medallion({ reduced }: { reduced: boolean }) {
  const group = useRef<Group>(null);
  const shader = useRef<ShaderMaterial>(null);
  const elapsed = useRef(0);
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);
  const v = useMemo(() => {
    const shape = new Shape();
    shape.moveTo(-.42, .35); shape.lineTo(-.17, .35);
    shape.lineTo(.02, -.1); shape.lineTo(.26, .35);
    shape.lineTo(.48, .35); shape.lineTo(.08, -.39);
    shape.lineTo(-.08, -.39); shape.closePath();
    return shape;
  }, []);
  useFrame((state, delta) => {
    elapsed.current = Math.min(2.4, elapsed.current + Math.min(delta, .05));
    const progress = reduced ? 1 : 1 - Math.pow(1 - elapsed.current / 2.4, 3);
    if (group.current) {
      group.current.rotation.set(.15, -.46 + (1 - progress) * .55, -.2);
      group.current.position.y = -.06 + (1 - progress) * -.16;
    }
    if (shader.current) shader.current.uniforms.uTime.value = progress * 3;
    if (!reduced && elapsed.current < 2.4) state.invalidate();
  });
  return <>
    <mesh position={[0, 0, -1.2]}>
      <planeGeometry args={[5, 5]} />
      <shaderMaterial ref={shader} vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms} transparent depthWrite={false} />
    </mesh>
    <group ref={group} rotation={[.15, -.46, -.2]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[.91, .91, .19, 80]} />
        <meshPhysicalMaterial color="#e5bc76" metalness={.68} roughness={.3} clearcoat={.3} />
      </mesh>
      <mesh position={[0, 0, .111]}>
        <torusGeometry args={[.81, .028, 12, 80]} />
        <meshStandardMaterial color="#ffe0a1" metalness={1} roughness={.18} />
      </mesh>
      <mesh position={[-.03, 0, .108]}>
        <extrudeGeometry args={[v, { depth: .055, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: .025, bevelThickness: .02 }]} />
        <meshPhysicalMaterial color="#ffe8bb" metalness={.65} roughness={.24} />
      </mesh>
      <mesh position={[0, 0, -.3]} rotation={[.2, .25, -.12]}>
        <torusGeometry args={[1.22, .025, 12, 100]} />
        <meshStandardMaterial color="#a87b35" metalness={1} roughness={.27} />
      </mesh>
    </group>
    <Environment resolution={64} frames={1}>
      <color attach="background" args={["#383028"]} />
      <Lightformer intensity={5} position={[-3, 4, 4]} scale={[3, 5, 1]} />
      <Lightformer intensity={3} position={[4, 0, 3]} scale={[1, 6, 1]} />
      <Lightformer intensity={2} position={[0, -4, 2]} scale={[4, 1, 1]} />
    </Environment>
    <ambientLight intensity={1.2} />
    <directionalLight position={[-3, 4, 5]} intensity={3} color="#fff1d8" />
  </>;
}

class SceneBoundary extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onError(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function PointsSculpture() {
  const host = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [supported, setSupported] = useState(false);
  useEffect(() => {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2");
    setSupported(Boolean(context));
    context?.getExtension("WEBGL_lose_context")?.loseContext();
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReduced(media.matches);
    syncMotion(); media.addEventListener("change", syncMotion);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .05 });
    if (host.current) observer.observe(host.current);
    return () => { observer.disconnect(); media.removeEventListener("change", syncMotion); };
  }, []);
  return <div className="ur-sculpture" ref={host} aria-hidden="true">
    <span className="ur-sculpture-fallback">V</span>
    {supported && <SceneBoundary onError={() => { if (host.current) host.current.dataset.rendered = "false"; }}><Canvas
      frameloop={visible ? "demand" : "never"}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5], fov: 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        if (host.current) host.current.dataset.rendered = "true";
        gl.domElement.addEventListener("webglcontextlost", () => setSupported(false), { once: true });
      }}
    ><Medallion reduced={reduced} /></Canvas></SceneBoundary>}
  </div>;
}
