import * as THREE from "three"
import { OrbitControls } from "three/addons/controls/OrbitControls.js"
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js"
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js"

export type Place = "world" | "gate" | "robot" | "stay" | "rewards"
export type WorldEngine = { focus: (id: Place) => void; setPlaying: (v: boolean) => void; setOrbit: (v: boolean) => void; setDay: (v: boolean) => void; setReduced: (v: boolean) => void; zoom: (direction: number) => void; dispose: () => void }
type Options = { reduced: boolean; onSelect: (id: Place) => void; onInteract: () => void; onReady: () => void; onError: () => void }

export function createWorld(host: HTMLElement, options: Options): WorldEngine {
  const tokens = getComputedStyle(host)
  const color = (token: string) => new THREE.Color(tokens.getPropertyValue(token).trim())
  const C = { orange: color("--world-orange"), deepOrange: color("--world-orange-deep"), lightOrange: color("--world-orange-light"), blue: color("--world-blue"), deepBlue: color("--world-blue-deep"), sky: color("--world-sky"), lilac: color("--world-lilac"), cream: color("--world-cream"), white: color("--world-white"), ink: color("--world-ink"), mint: color("--world-mint"), green: color("--world-green"), metal: color("--world-metal"), cyan: color("--world-cyan") }
  const mobile = host.clientWidth < 700
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" })
  renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.5 : 1.75))
  renderer.setSize(host.clientWidth, host.clientHeight)
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = .95
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  renderer.domElement.setAttribute("aria-label", "Thế giới VinClub 3D. Kéo để xoay; dùng các nút để khám phá từng khu.")
  renderer.domElement.setAttribute("role", "img")
  renderer.domElement.style.touchAction = "none"
  host.appendChild(renderer.domElement)
  const scene = new THREE.Scene()
  scene.background = C.sky
  const camera = new THREE.PerspectiveCamera(38, host.clientWidth / host.clientHeight, .1, 240)
  const controls = new OrbitControls(camera, renderer.domElement)
  controls.enableDamping = true; controls.dampingFactor = .075
  controls.minDistance = 5; controls.maxDistance = 80; controls.maxPolarAngle = 1.42; controls.minPolarAngle = .3
  controls.enablePan = false; controls.autoRotate = !options.reduced; controls.autoRotateSpeed = .32
  const root = new THREE.Group(); scene.add(root)
  const room = new RoomEnvironment(); const pmrem = new THREE.PMREMGenerator(renderer)
  const env = pmrem.fromScene(room, .04); scene.environment = env.texture; scene.environmentIntensity = .45
  const ambient = new THREE.HemisphereLight(C.cream, C.deepBlue, 2.1); scene.add(ambient)
  const sun = new THREE.DirectionalLight(C.cream, 4.1); sun.position.set(-12, 20, 8); sun.castShadow = true
  sun.shadow.mapSize.set(mobile ? 1024 : 2048, mobile ? 1024 : 2048)
  Object.assign(sun.shadow.camera, { left: -15, right: 15, top: 15, bottom: -15, near: .5, far: 65 })
  sun.shadow.bias = -.00035; sun.shadow.normalBias = .035; sun.shadow.radius = 3; scene.add(sun)
  const rim = new THREE.DirectionalLight(C.lilac, 2); rim.position.set(8, 6, -12); scene.add(rim)
  const skyMat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { top: { value: C.sky.clone() }, bottom: { value: C.lilac.clone() }, sunColor: { value: C.lightOrange.clone() } }, vertexShader: "varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "uniform vec3 top;uniform vec3 bottom;uniform vec3 sunColor;varying vec3 p;void main(){vec3 d=normalize(p);float h=smoothstep(-.65,.7,d.y);vec3 c=mix(bottom,top,h);float glow=pow(max(0.,dot(d,normalize(vec3(-.6,.1,-1.)))),16.);c=mix(c,sunColor,glow*.25);gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}" })
  const skyDome = new THREE.Mesh(new THREE.SphereGeometry(150, 32, 16), skyMat); scene.add(skyDome)
  const mat = (c: THREE.Color, roughness = .7, metalness = .08) => new THREE.MeshStandardMaterial({ color: c, roughness, metalness })
  const orange = mat(C.orange,.58,.12), orangeDark = mat(C.deepOrange,.7), orangeLight = mat(C.lightOrange,.62)
  const blue = mat(C.blue,.67,.12), blueDark = mat(C.deepBlue,.75), cream = mat(C.cream,.76), mint = mat(C.mint,.8), green = mat(C.green,.88)
  const black = mat(C.ink,.55), metal = mat(C.metal,.33,.78)
  const glass = new THREE.MeshPhysicalMaterial({ color: C.ink, metalness: .35, roughness: .06, clearcoat: 1, clearcoatRoughness: .06 })
  const lightMat = new THREE.MeshStandardMaterial({ color: C.cream, emissive: C.orange, emissiveIntensity: .28, roughness: .4 })
  const cyan = new THREE.MeshStandardMaterial({ color: C.cyan, emissive: C.cyan, emissiveIntensity: .6, roughness: .15 })
  const sphereGeo = new THREE.SphereGeometry(1, 20, 14)
  const boxGeo = new THREE.BoxGeometry(1, 1, 1)
  const cylGeo = new THREE.CylinderGeometry(1,1,1,20)
  function mesh(geo: THREE.BufferGeometry, material: THREE.Material, parent: THREE.Object3D, x=0,y=0,z=0) { const m = new THREE.Mesh(geo,material); m.position.set(x,y,z); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m }
  function box(parent: THREE.Object3D, x:number,y:number,z:number,w:number,h:number,d:number, material:THREE.Material, round=0) { const m = mesh(round ? new RoundedBoxGeometry(w,h,d,2,round) : boxGeo,material,parent,x,y,z); if(!round)m.scale.set(w,h,d);return m }
  function sphere(parent: THREE.Object3D,x:number,y:number,z:number,rx:number,ry:number,rz:number,material:THREE.Material) { const m=mesh(sphereGeo,material,parent,x,y,z);m.scale.set(rx,ry,rz);return m }
  function cylinder(parent:THREE.Object3D,x:number,y:number,z:number,r:number,h:number,material:THREE.Material) { const m=mesh(cylGeo,material,parent,x,y,z);m.scale.set(r,h,r);return m }
  function beam(parent:THREE.Object3D,a:THREE.Vector3,b:THREE.Vector3,r:number,material:THREE.Material) { const m=cylinder(parent,0,0,0,r,a.distanceTo(b),material);m.position.copy(a).lerp(b,.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),b.clone().sub(a).normalize());return m }
  function ring(parent:THREE.Object3D,x:number,y:number,z:number,r:number,tube:number,material:THREE.Material) { return mesh(new THREE.TorusGeometry(r,tube,8,48),material,parent,x,y,z) }
  function vShape(size:number,depth:number,material:THREE.Material,parent:THREE.Object3D) { const sh=new THREE.Shape();sh.moveTo(-.5,.48);sh.lineTo(-.2,.48);sh.lineTo(0,-.1);sh.lineTo(.2,.48);sh.lineTo(.5,.48);sh.lineTo(.17,-.5);sh.lineTo(-.17,-.5);sh.closePath();const g=new THREE.ExtrudeGeometry(sh,{depth,bevelEnabled:true,bevelSize:depth*.15,bevelThickness:depth*.15,bevelSegments:3,curveSegments:8});const m=mesh(g,material,parent);m.scale.set(size,size,1);return m }
  function textPlane(text:string,w:number,h:number,fg:THREE.Color,bg:THREE.Color|null,fontSize=64) { const canvas=document.createElement("canvas");canvas.width=1024;canvas.height=Math.max(128,Math.round(1024*h/w));const ctx=canvas.getContext("2d")!;if(bg){ctx.fillStyle=bg.getStyle();ctx.fillRect(0,0,canvas.width,canvas.height)}ctx.fillStyle=fg.getStyle();ctx.font=`600 ${fontSize}px 'Be Vietnam Pro', sans-serif`;ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(text,512,canvas.height/2);const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;return new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:tex,transparent:!bg,roughness:.8,side:THREE.DoubleSide})) }
  let seed=37
  function random(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
  function island(radius:number,height:number,material:THREE.Material,x:number,y:number,z:number) { const sh=new THREE.Shape();for(let i=0;i<=96;i++){const a=i/96*Math.PI*2;const r=radius*(1+.045*Math.sin(a*5)+.025*Math.cos(a*9));const px=Math.cos(a)*r,pz=Math.sin(a)*r*.85;if(i===0)sh.moveTo(px,pz);else sh.lineTo(px,pz)}sh.closePath();const geo=new THREE.ExtrudeGeometry(sh,{depth:height,bevelEnabled:true,bevelSize:.16,bevelThickness:.16,bevelSegments:3,curveSegments:8});geo.rotateX(-Math.PI/2);return mesh(geo,material,root,x,y,z) }
  const water = cylinder(root,0,-.85,0,12,.18,blueDark); water.receiveShadow=true
  island(9,.7,blue,0,-.65,0); island(8.25,.23,blueDark,0,.06,0); island(7.95,.2,blue,0,.29,0)
  const waterRings:THREE.Mesh[]=[]
  for(let i=0;i<4;i++){const r=ring(root,0,-.72,0,12.4+i*.55,.016,blue);r.rotation.x=-Math.PI/2;r.scale.z=.85;waterRings.push(r)}
  // Cobalt rocks and islands create a physical silhouette around the waterfront.
  const rockGeo=new THREE.IcosahedronGeometry(1,1)
  const rocks=new THREE.InstancedMesh(rockGeo,blue,100);const transform=new THREE.Object3D()
  for(let i=0;i<100;i++){const a=random()*Math.PI*2;const r=7.2+random()*1.2;const scale=.14+random()*.42;transform.position.set(Math.cos(a)*r,.36+scale*.35,Math.sin(a)*r*.83);transform.scale.set(scale,scale*(.7+random()),scale);transform.rotation.set(random(),random(),random());transform.updateMatrix();rocks.setMatrixAt(i,transform.matrix)}rocks.castShadow=true;rocks.receiveShadow=true;root.add(rocks)
  const features:THREE.Group[]=[]
  function feature(id:Place,x:number,y:number,z:number){const g=new THREE.Group();g.position.set(x,y,z);g.userData.place=id;root.add(g);features.push(g);return g}
  // Hero V gateway, with a cobalt inner layer, brass fasteners and an inset floor.
  const gate=feature("gate",-3.2,.58,-1.2);gate.rotation.y=.12
  const portal=vShape(5.55,.83,orange,gate);portal.position.y=2.78
  const portalBack=vShape(5.72,.1,blueDark,gate);portalBack.position.set(0,2.78,-.14)
  box(gate,0,-.02,.28,4.2,.22,2.5,orangeDark,.1)
  box(gate,0,.12,.65,2.5,.12,1.25,cream,.05)
  for(const side of [-1,1]) for(let i=0;i<5;i++){const y=.7+i*.9;const x=side*(.5+y*.38);const screw=cylinder(gate,x,y,.91,.035,.024,metal);screw.rotation.x=Math.PI/2}
  const portalLabel=textPlane("VINCLUB",1.65,.24,C.cream,C.deepOrange,86);portalLabel.position.set(0,.27,1.15);gate.add(portalLabel)
  // Terraced hotel: warm stone slabs, cobalt windows, pools and lush roof planting.
  const stay=feature("stay",3.1,.55,-2.2);stay.rotation.y=-.17
  box(stay,0,.12,0,4.8,.24,3.3,orangeDark,.12)
  for(let tower=0;tower<3;tower++){
    const x=(tower-1)*1.25, levels= tower===1?7:tower===0?5:4
    for(let floor=0;floor<levels;floor++){
      const z=-floor*.08;box(stay,x,.4+floor*.43,z,1.15,.35,1.55,cream,.04)
      box(stay,x,.46+floor*.43,z+.79,1.03,.19,.025,blueDark)
      box(stay,x,.26+floor*.43,z+.84,1.24,.06,.28,cream)
      for(let k=0;k<3;k++)box(stay,x-.33+k*.33,.46+floor*.43,z+.815,.025,.2,.03,orange)
    }
    box(stay,x,.42+levels*.43,-levels*.08,1.2,.15,1.6,mint,.03)
  }
  box(stay,0,.32,1.45,3.5,.15,1.1,cream,.1)
  box(stay,0,.42,1.45,2.85,.07,.73,blue,.12)
  for(let i=0;i<4;i++){cylinder(stay,-1.4+i*.9,.52,2.25,.25,.05,orangeLight);const parasol=mesh(new THREE.ConeGeometry(.28,.12,16),orange,stay,-1.4+i*.9,1.02,2.25);cylinder(stay,parasol.position.x,.78,2.25,.018,.45,metal)}
  const stayLabel=textPlane("VINPEARL / WORLD OF MORE",2.9,.24,C.cream,C.deepOrange,50);stayLabel.position.set(0,.7,2.7);stay.add(stayLabel)
  // A complete concierge robot assembled from physical shells, joints, lenses and wings.
  const robot=feature("robot",-.5,.68,4.35);robot.rotation.y=.15
  sphere(robot,0,1.08,0,.67,.9,.52,orange)
  sphere(robot,0,1.43,.39,.56,.43,.18,cream)
  for(const side of [-1,1]){
    sphere(robot,side*.245,1.48,.56,.195,.205,.07,orangeDark)
    sphere(robot,side*.245,1.48,.615,.158,.169,.09,glass)
    sphere(robot,side*.245-.04,1.54,.694,.049,.04,.018,cyan)
    sphere(robot,side*.245+.048,1.43,.694,.015,.012,.009,lightMat)
    const bolt=cylinder(robot,side*.48,1.73,.485,.027,.02,metal);bolt.rotation.x=Math.PI/2
    cylinder(robot,side*.34,.18,0,.12,.24,metal)
    box(robot,side*.34,.06,.1,.4,.19,.63,blue,.065)
    box(robot,side*.34,-.025,.1,.4,.05,.63,black,.03)
  }
  const beak=mesh(new THREE.ConeGeometry(.12,.21,4),orangeLight,robot,0,1.25,.68);beak.rotation.x=Math.PI/2;beak.rotation.z=Math.PI/4
  const chest=vShape(.3,.025,mint,robot);chest.position.set(0,.88,.525)
  for(let i=0;i<3;i++)sphere(robot,-.31,.81-i*.105,.488,.022,.022,.011,i===0?cyan:black)
  for(let i=0;i<5;i++)sphere(robot,-.18+i*.085,.48,.43,.018,.018,.01,black)
  const wings:THREE.Group[]=[]
  for(const side of [-1,1]){
    const joint=cylinder(robot,side*.68,1.02,0,.16,.18,black);joint.rotation.z=Math.PI/2
    const ax=cylinder(robot,side*.78,1.02,0,.13,.12,metal);ax.rotation.z=Math.PI/2
    const wing=new THREE.Group();wing.position.set(side*.78,1.03,0);wing.rotation.z=side*.3;robot.add(wing);wings.push(wing)
    box(wing,side*.23,-.16,0,.52,.58,.17,blue,.07)
    for(let i=0;i<3;i++){const feather=box(wing,side*(.25+i*.1),-.34-i*.07,.08,.3,.13,.14,blue,.05);feather.rotation.z=side*.3}
    const wb=cylinder(wing,side*.12,-.12,.12,.035,.025,metal);wb.rotation.x=Math.PI/2
  }
  const ticket=box(robot,-.93,.85,.33,.74,.46,.05,cream,.045);ticket.rotation.z=-.2
  for(let i=0;i<4;i++)sphere(robot,-1.21,.72+i*.08,.365,.009,.009,.009,orangeDark)
  const robotBadge=textPlane("VIN—01",.45,.1,C.ink,null,95);robotBadge.position.set(0,.62,.515);robot.add(robotBadge)
  // Member-value kiosk, collectible tokens and a fully modelled mechanical display.
  const rewards=feature("rewards",4.3,.58,3.25);rewards.rotation.y=-.35
  box(rewards,0,.15,0,2,.3,1.6,blueDark,.12)
  box(rewards,0,1.12,0,1.6,1.8,.45,orange,.12)
  box(rewards,0,1.31,.255,1.32,.75,.075,black,.06)
  const meter=textPlane("0 1 2 5 0 0",1.15,.4,C.cream,C.ink,110);meter.position.set(0,1.31,.3);rewards.add(meter)
  for(let i=0;i<5;i++)box(rewards,-.42+i*.21,1.31,.31,.012,.48,.02,metal)
  const kioskV=vShape(.3,.02,cream,rewards);kioskV.position.set(0,1.87,.27)
  const memberLabel=textPlane("VPOINT / MEMBER VALUE",1.15,.11,C.ink,null,65);memberLabel.position.set(0,.62,.257);rewards.add(memberLabel)
  for(const side of [-1,1])for(const y of [.42,1.83]){const b=cylinder(rewards,side*.64,y,.27,.027,.022,metal);b.rotation.x=Math.PI/2}
  for(let j=0;j<3;j++){const coin=cylinder(rewards,.95,.22+j*.16,.1,.29,.12,j===1?orange:mint);const logo=vShape(.2,.01,cream,rewards);logo.rotation.x=-Math.PI/2;logo.position.set(.95,coin.position.y+.067,.1)}
  // A raised rail with supporting piers and animated articulated passenger pods.
  const curve=new THREE.CatmullRomCurve3([new THREE.Vector3(-8,.8,4.1),new THREE.Vector3(-5,1.12,5.4),new THREE.Vector3(-1,1.3,5.9),new THREE.Vector3(3,1.65,5.7),new THREE.Vector3(7.3,2.1,3.4),new THREE.Vector3(7.9,2.2,-.5),new THREE.Vector3(4.6,1.7,-5.7),new THREE.Vector3(-1,1.1,-6.1),new THREE.Vector3(-7,.8,-3.3)],true,"catmullrom",.25)
  const railGeo=new THREE.TubeGeometry(curve,160,.13,8,true)
  const rail=mesh(railGeo,blueDark,root);rail.scale.y=1
  const lineGeo=new THREE.TubeGeometry(curve,160,.045,6,true);const railLight=mesh(lineGeo,cream,root);railLight.position.y=.14
  for(let i=0;i<17;i++){const p=curve.getPointAt(i/17);cylinder(root,p.x,(p.y+.35)/2,p.z,.09,p.y-.1,blueDark);cylinder(root,p.x,.43,p.z,.19,.14,orangeDark)}
  const pods:THREE.Group[]=[]
  for(let j=0;j<3;j++){const pod=new THREE.Group();box(pod,0,.25,0,.55,.46,1.1,orange,.16);box(pod,0,.38,.05,.47,.21,.75,glass,.09);box(pod,0,.09,0,.58,.12,1.13,blueDark,.04);for(const side of [-1,1])box(pod,side*.24,.38,.04,.022,.22,.04,orange);root.add(pod);pods.push(pod)}
  // Instancing keeps the dense planted landscape affordable on mobile GPUs.
  const treeGeo=new THREE.ConeGeometry(.32,2.2,9,2), trees=new THREE.InstancedMesh(treeGeo,blueDark,65)
  const bushes=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.28,1),green,140)
  for(let i=0;i<65;i++){let x=0,z=0;do{const a=random()*Math.PI*2,r=5.6+random()*2.3;x=Math.cos(a)*r;z=Math.sin(a)*r*.8}while(z>1.5&&x>-4.5&&x<4.8);const size=.55+random()*.7;transform.position.set(x,.5+1.05*size,z);transform.scale.set(.7+random()*.5,size,.7+random()*.5);transform.rotation.set(0,random()*6,.025*(random()-.5));transform.updateMatrix();trees.setMatrixAt(i,transform.matrix)}trees.castShadow=true;trees.receiveShadow=true;root.add(trees)
  for(let i=0;i<140;i++){const a=random()*Math.PI*2,r=4.8+random()*2.6;transform.position.set(Math.cos(a)*r,.55,Math.sin(a)*r*.81);const size=.45+random()*1.4;transform.scale.set(size,size*.65,size);transform.rotation.set(0,random()*6,0);transform.updateMatrix();bushes.setMatrixAt(i,transform.matrix)}bushes.castShadow=true;bushes.receiveShadow=true;root.add(bushes)
  // Repeating terraces and a little marina ground the world in everyday places.
  for(let i=0;i<3;i++){cylinder(root,-6.3,.58+i*.15,1.7,1.25-i*.18,.15,i%2?orange:cream)}
  const pool=cylinder(root,-6.3,1.06,1.7,.68,.025,blue);pool.receiveShadow=true
  for(let i=0;i<6;i++){const a=i/6*Math.PI*2;cylinder(root,-6.3+Math.cos(a)*.93,1.08,1.7+Math.sin(a)*.93,.1,.04,orangeLight)}
  // Gift drones: four independently spinning rotors, a gimballed body and a parcel.
  const drones:{group:THREE.Group;rotors:THREE.Group[];base:THREE.Vector3;phase:number}[]=[]
  for(let i=0;i<3;i++){
    const g=new THREE.Group(),rotors:THREE.Group[]=[]
    sphere(g,0,0,0,.24,.13,.22,cream);sphere(g,0,-.01,.21,.065,.065,.035,glass)
    for(const x of [-.37,.37])for(const z of [-.31,.31]){beam(g,new THREE.Vector3(0,0,0),new THREE.Vector3(x,0,z),.027,blue);cylinder(g,x,.025,z,.05,.1,orange);const rotor=new THREE.Group();rotor.position.set(x,.095,z);box(rotor,0,0,0,.44,.009,.037,black,.01);box(rotor,0,0,0,.037,.009,.44,black,.01);g.add(rotor);rotors.push(rotor)}
    beam(g,new THREE.Vector3(-.1,-.1,0),new THREE.Vector3(-.1,-.5,0),.008,metal);beam(g,new THREE.Vector3(.1,-.1,0),new THREE.Vector3(.1,-.5,0),.008,metal)
    box(g,0,-.48,0,.32,.3,.32,orange,.015);box(g,0,-.48,.165,.05,.3,.006,cream);box(g,0,-.325,0,.05,.012,.32,cream)
    const base=new THREE.Vector3(i===0?-5:i===1?5.5:1,6.8+i*.5,i===0?2:i===1?-1:-6);g.position.copy(base);root.add(g);drones.push({group:g,rotors,base,phase:i*2.1})
  }
  const markerMat=new THREE.MeshBasicMaterial({color:C.cream,transparent:true,opacity:.45,depthWrite:false})
  const marker=new THREE.Mesh(new THREE.RingGeometry(.5,.52,64),markerMat);marker.rotation.x=-Math.PI/2;marker.visible=false;root.add(marker)
  const flyTo:Record<Place,{pos:number[];target:number[]}>={
    world:{pos:mobile?[33,28,43]:[18,13,21],target:mobile?[0,3.2,0]:[0,1.7,0]},
    gate:{pos:[3,6.5,10],target:[-3,2.8,-.6]},
    robot:{pos:[3.6,3.1,9.5],target:[-.5,1.7,4.35]},
    stay:{pos:[11,6.8,8],target:[3,2,-1.5]},
    rewards:{pos:[8,3.8,8.5],target:[4.3,1.5,3.25]},
  }
  camera.position.fromArray(flyTo.world.pos);controls.target.fromArray(flyTo.world.target);controls.update()
  const desiredPosition=camera.position.clone(),desiredTarget=controls.target.clone()
  let flying=false, playing=!options.reduced, disposed=false, selected:Place="world", userDown={x:0,y:0}, frame=0,elapsed=0,last=0,needsResize=true
  const focus=(id:Place)=>{selected=id;const small=host.clientWidth<700;const preset=id==="world"?{pos:small?[33,28,43]:[18,13,21],target:small?[0,3.2,0]:[0,1.7,0]}:flyTo[id];desiredPosition.fromArray(preset.pos);desiredTarget.fromArray(preset.target);flying=true;controls.autoRotate=false;marker.visible=id!=="world";const f=features.find(f=>f.userData.place===id);if(f){marker.position.set(f.position.x,.68,f.position.z);marker.scale.setScalar(id==="gate"?2.8:id==="stay"?3:1.5)}host.dataset.focus=id}
  const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2()
  function pointerDown(e:PointerEvent){userDown={x:e.clientX,y:e.clientY}}
  function pointerUp(e:PointerEvent){if(Math.hypot(e.clientX-userDown.x,e.clientY-userDown.y)>6)return;const r=host.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);raycaster.setFromCamera(pointer,camera);let object:THREE.Object3D|null=raycaster.intersectObjects(features,true)[0]?.object??null;while(object&&!object.userData.place)object=object.parent;if(object?.userData.place){host.dataset.picked=object.userData.place;focus(object.userData.place);options.onSelect(object.userData.place)}}
  const interaction=()=>{flying=false;controls.autoRotate=false;options.onInteract()}
  controls.addEventListener("start",interaction)
  renderer.domElement.addEventListener("pointerdown",pointerDown);renderer.domElement.addEventListener("pointerup",pointerUp)
  const contextLost=(e:Event)=>{e.preventDefault();options.onError()};renderer.domElement.addEventListener("webglcontextlost",contextLost)
  const observer=new ResizeObserver(()=>{needsResize=true});observer.observe(host)
  const intersection=new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting??true},{threshold:0});let visible=true;intersection.observe(host)
  function draw(ms:number){if(disposed)return;frame=requestAnimationFrame(draw);if(!visible||document.hidden){last=ms;return}const realDelta=Math.min((ms-(last||ms))/1000,.4);const delta=Math.min(realDelta,.05);last=ms;if(playing)elapsed+=delta
    if(needsResize){const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h);camera.aspect=w/h;if(selected==="world")camera.setViewOffset(w,h,w>760?-w*.12:0,w<700?-h*.08:0,w,h);else camera.clearViewOffset();camera.updateProjectionMatrix();needsResize=false}
    controls.enableDamping=!flying
    if(flying){const a=options.reduced?1:1-Math.exp(-realDelta*4.3);camera.position.lerp(desiredPosition,a);controls.target.lerp(desiredTarget,a);if(camera.position.distanceTo(desiredPosition)<.015){flying=false;camera.position.copy(desiredPosition);controls.target.copy(desiredTarget)}if(selected!=="world"){camera.clearViewOffset();camera.updateProjectionMatrix()}else{const w=host.clientWidth,h=host.clientHeight;camera.setViewOffset(w,h,w>760?-w*.12:0,w<700?-h*.08:0,w,h)}}
    controls.update()
    robot.position.y=.68+(playing?Math.sin(elapsed*1.7)*.045:0);wings[1].rotation.z=.3+(playing?Math.sin(elapsed*1.7)*.055:0)
    for(let i=0;i<pods.length;i++){const t=(elapsed*.014+i/3)%1,p=curve.getPointAt(t),tangent=curve.getTangentAt(t);pods[i].position.copy(p);pods[i].rotation.y=Math.atan2(tangent.x,tangent.z)}
    drones.forEach(d=>{d.group.position.copy(d.base);d.group.position.x+=Math.sin(elapsed*.23+d.phase)*.6;d.group.position.y+=Math.sin(elapsed*1.2+d.phase)*.18;d.group.rotation.z=Math.sin(elapsed*.6+d.phase)*.04;d.rotors.forEach(r=>r.rotation.y=elapsed*30)})
    markerMat.opacity=.3+Math.sin(elapsed*2)*.12
    renderer.render(scene,camera);host.dataset.rendered="true";host.dataset.triangles=String(renderer.info.render.triangles);host.dataset.drawcalls=String(renderer.info.render.calls);host.dataset.flying=String(flying);host.dataset.camera=camera.position.toArray().map(n=>n.toFixed(2)).join(",")
  }
  draw(0);host.dataset.focus="world";options.onReady()
  return {
    focus,
    setPlaying(v){playing=v&&!options.reduced;if(!playing)controls.autoRotate=false},
    setOrbit(v){controls.autoRotate=v&&!options.reduced;flying=false},
    setDay(v){skyMat.uniforms.top.value.copy(v?C.blue:C.sky);skyMat.uniforms.bottom.value.copy(v?C.sky:C.lilac);sun.intensity=v?4.5:4.1;ambient.intensity=v?2.5:2.1;rim.intensity=v?1:2;renderer.toneMappingExposure=v?1.05:.95;host.dataset.day=v?"true":"false"},
    setReduced(v){options.reduced=v;if(v){playing=false;controls.autoRotate=false}},
    zoom(direction){const offset=camera.position.clone().sub(controls.target);const d=THREE.MathUtils.clamp(offset.length()*(direction>0?.82:1.2),controls.minDistance,controls.maxDistance);offset.setLength(d);desiredPosition.copy(controls.target).add(offset);desiredTarget.copy(controls.target);flying=true;controls.autoRotate=false},
    dispose(){disposed=true;cancelAnimationFrame(frame);observer.disconnect();intersection.disconnect();controls.dispose();renderer.domElement.removeEventListener("pointerdown",pointerDown);renderer.domElement.removeEventListener("pointerup",pointerUp);renderer.domElement.removeEventListener("webglcontextlost",contextLost);const geometries=new Set<THREE.BufferGeometry>(),materials=new Set<THREE.Material>(),textures=new Set<THREE.Texture>();scene.traverse(o=>{if(o instanceof THREE.Mesh){geometries.add(o.geometry);for(const m of Array.isArray(o.material)?o.material:[o.material]){materials.add(m);for(const value of Object.values(m))if(value instanceof THREE.Texture)textures.add(value)}}});geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());env.dispose();pmrem.dispose();room.dispose();renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove()},
  }
}
