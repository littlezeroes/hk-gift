/* Xe 3D vẽ bằng code cho mini app Ô tô (user 04/12 — bản demo để sếp duyệt hướng animation, trước khi có file 3D thật).
   · Dáng thân: đường viền nóc/gầm lấy từ ảnh nghiêng thật của từng mẫu (vinfast-car-shapes.ts) + kích thước công bố,
     dựng thành khối thân liền (loft theo các lát cắt), có vai xe, cụm kính đen, nóc, ốp nhựa gầm + vòm bánh,
     dải đèn chữ V phía trước, dải đèn hậu, gương, tay nắm, mâm đa chấu.
   · Nhịp chuyển động bê nguyên từ ref vinfast-flow-review-v2.html: tư thế S0 (nghiêng, ở thẻ danh sách) → S1 (3/4 trước, chi tiết)
     → Kc (gần nghiêng, cạnh trụ sạc) theo cuộn; xe chạy khỏi khung, bánh lăn; kéo ngang để xoay 360°.
   · Khi có file GLB thật: thay buildCar() bằng model nạp vào, giữ nguyên phần cảnh + chuyển động. */
import * as THREE from "three"
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js"
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js"
import { CAR_SHAPES, type CarShape } from "./vinfast-car-shapes"

export type Pose = { yaw: number; pitch: number; ty: number; d: number; tx: number }
export type Box = { x: number; y: number; w: number; h: number }
/* tư thế camera (đơn vị cảnh, như ref) */
export const S0: Pose = { yaw: 0, pitch: 0.03, ty: 0.6, d: 7.24, tx: 0 }
export const S1: Pose = { yaw: 0.62, pitch: 0.14, ty: 0.55, d: 7.64, tx: 0 } /* user 04/12: xe to hơn ref 10% */
const KC: Pose = { yaw: 0.12, pitch: 0.1, ty: 0.8, d: 8.7, tx: -0.6 } /* user 04/12: cụm trụ sạc + xe to hơn ~15% */
export const CW = 390, CH = 300 /* khung vẽ cố định như ref: 390 × 300, CSS co giãn theo hộp */
const SCALE = 0.72 /* mét → đơn vị cảnh (để dùng nguyên tư thế camera của ref) */

const cl = (v: number) => Math.max(0, Math.min(1, v)), sm = (v: number) => v * v * (3 - 2 * v)
const ease = (u: number) => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2
const lerpPose = (a: Pose, b: Pose, e: number): Pose => ({ yaw: a.yaw + (b.yaw - a.yaw) * e, pitch: a.pitch + (b.pitch - a.pitch) * e, ty: a.ty + (b.ty - a.ty) * e, d: a.d + (b.d - a.d) * e, tx: a.tx + (b.tx - a.tx) * e })

/* ── Dựng xe ── */
type Mats = { paint: THREE.MeshPhysicalMaterial; body: THREE.MeshPhysicalMaterial; glass: THREE.Material; black: THREE.Material; trim: THREE.Material; chrome: THREE.Material; white: THREE.Material; head: THREE.Material; tail: THREE.Material; tire: THREE.Material; rimFace: THREE.Material; rim: THREE.Material; liner: THREE.Material }
const ROOF: Record<string, "black" | "body" | "white"> = { vf3: "white", vf2: "body", minio: "body", limo: "body", mpv7: "body" }
const TWO_DOOR = new Set(["vf3", "vf2", "minio"])
/* Model 3D thật (user 04/12): Meshy AI từ ảnh, đã chuẩn hoá trong Blender — mét, đầu xe +X, 4 bánh tách (Wheel_FL/FR/RL/RR),
   một material có texture (sơn nằm trong texture → đổi màu theo vùng màu sơn gốc). Chưa tải xong / lỗi → dùng xe vẽ bằng code. */
/* key: màu sơn gốc trong texture (tỉ lệ G/R, B/R tuyến tính) + ngưỡng — xe có key nhận vùng sơn theo khoảng cách màu;
   VF 5 (cam) giữ bộ lọc cũ. roof: nóc gốc tối (VF 6, VF 3) → nhận nóc theo hình học (mặt phẳng trên cùng), độ sáng chuẩn hoá theo lum */
type GlbDef = { url: string; ref: number; key?: [number, number, number]; roof?: { lum: number; top: number } }
const GLB: Record<string, GlbDef> = {
  vf5: { url: "/vinclub-car/vf5/model.glb", ref: .323 /* kênh R tuyến tính trung vị của sơn cam gốc */ },
  /* user 04/12: model Meshy VF 6 (sơn vàng đồng) + VF 3 (sơn be), đo trên texture gốc */
  vf6: { url: "/vinclub-car/vf6/model.glb", ref: .468, key: [.609, .137, .2], roof: { lum: .03, top: .1 } },
  vf3: { url: "/vinclub-car/vf3/model.glb", ref: .533, key: [.756, .473, .13], roof: { lum: .03, top: .1 } },
}
export const hasModel = (id: string) => id in GLB

function profile(sh: CarShape) {
  const { L, H, R } = sh, n = sh.top.length
  /* làm mượt viền nóc (nhiễu điểm ảnh) */
  let top = sh.top.map(v => v / 100)
  for (let k = 0; k < 14; k++) top = top.map((v, i) => (top[Math.max(0, i - 1)] + 2 * v + top[Math.min(n - 1, i + 1)]) / 4)
  const mid = sh.bot.filter((v, i) => v != null && i > n * .3 && i < n * .7).map(v => v! / 100).sort((a, b) => a - b)
  const sill = Math.max(mid.length ? mid[mid.length >> 1] : 0, R * .62)
  const at = (arr: number[], x: number) => { const f = cl(x / L) * (n - 1), i = Math.floor(f), t = f - i; return arr[i] + (arr[Math.min(n - 1, i + 1)] - arr[i]) * t }
  let bot = sh.bot.map((v, i) => { const x = i / (n - 1) * L; return v == null || sh.wheels.some(w => Math.abs(x - w) < R * 1.6) ? sill : Math.max(sill, v / 100) })
  for (let k = 0; k < 8; k++) bot = bot.map((v, i) => (bot[Math.max(0, i - 1)] + 2 * v + bot[Math.min(n - 1, i + 1)]) / 4)
  const ra = R + .06
  const topAt = (x: number) => at(top, x)
  const botAt = (x: number) => {
    let b = at(bot, x)
    for (const w of sh.wheels) { const dx = x - w, rr = ra + .02; if (Math.abs(dx) < rr) b = Math.max(b, R + .02 + Math.sqrt(rr * rr - dx * dx) * .96) }
    return Math.min(b, topAt(x) - .12)
  }
  const pickup = H > 1.8
  const beltAt = (x: number) => pickup ? H * .64 : H * (.655 + .045 * (1 - x / L))
  return { topAt, botAt, beltAt, sill, ra }
}

function buildCar(id: string, M: Mats) {
  const sh = CAR_SHAPES[id] ?? CAR_SHAPES.vf6, { L, W, H, R } = sh
  const P = profile(sh), g = new THREE.Group()
  const roofMat = ROOF[id] === "white" ? M.white : ROOF[id] === "body" ? M.paint : M.black
  const SL = 280, HALF = 42 /* nhiều lát cắt hơn → vòm bánh, đầu/đuôi xe mịn, không gãy khúc */
  const plan = (x: number) => { const u = 2 * x / L - 1, k = u > 0 ? 3.4 : 3.8; return W / 2 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(u), k)), 1 / k) }
  const ghAt = (x: number) => P.topAt(x) > P.beltAt(x) + .06
  /* vùng cụm kính */
  const xs = Array.from({ length: SL }, (_, i) => L * (1 - Math.cos(Math.PI * i / (SL - 1))) / 2)
  const ghX = xs.filter(ghAt), xa = ghX.length ? Math.max(...ghX) : L * .7, xc = ghX.length ? Math.min(...ghX) : L * .2
  const [xr, xf] = sh.wheels, xb = xr + .55 * (xf - xr)
  const cw = id === "limo" || id === "mpv7" ? .12 : TWO_DOOR.has(id) ? .1 : .22

  type Slice = { x: number; yb: number; yt: number; belt: number; pw: number; gh: boolean; g: (y: number) => number; ring: [number, number][] }
  const mkSlice = (x: number): Slice => {
    const yt = P.topAt(x), yb = P.botAt(x), belt = P.beltAt(x), pw = plan(x), gh = yt > belt + .06, h = yt - yb
    const g = (y: number) => {
      if (y <= belt) return pw * (.965 + .035 * Math.sin(Math.PI * cl((y - P.sill) / Math.max(.05, belt - P.sill))))
      if (y <= belt + .035) return pw * (.985 - .07 * (y - belt) / .035)
      return pw * (.915 - .24 * cl((y - belt - .035) / Math.max(.1, H - belt)))
    }
    const rb = Math.min(.06, h * .2), ylo = yb + rb
    const crown = gh ? .018 : .03
    const rty0 = gh ? .085 : Math.min(.15, h * .3)
    let yhi = yt - crown - rty0
    if (gh) yhi = Math.max(yhi, belt + .045)
    yhi = Math.max(yhi, ylo + .01)
    const ys: number[] = []
    { const yB = Math.min(belt, yhi), yS = Math.min(belt + .035, yhi); for (let k = 0; k < 12; k++) ys.push(ylo + (yB - ylo) * k / 11); ys.push(yS); for (let k = 1; k <= 11; k++) ys.push(yS + (yhi - yS) * k / 11) }
    const half: [number, number][] = []
    const gLo = g(ylo), rbz = Math.min(.1, gLo * .4), czb = gLo - rbz
    for (const t of [0, .5, 1]) half.push([czb * t, yb])
    for (let k = 1; k <= 4; k++) { const f = -Math.PI / 2 + k / 5 * Math.PI / 2; half.push([czb + rbz * Math.cos(f), ylo + rb * Math.sin(f)]) }
    for (const y of ys) half.push([g(y), y])
    const gHi = g(yhi), rtz = Math.min(gh ? .16 : .24, gHi * .45), czt = gHi - rtz, rty = yt - crown - yhi
    for (let k = 1; k <= 7; k++) { const f = k / 7 * Math.PI / 2; half.push([czt + rtz * Math.cos(f), yhi + rty * Math.sin(f)]) }
    for (let k = 1; k <= 4; k++) { const z = czt * (1 - k / 4); half.push([z, yt - crown * (czt > 0 ? (z / czt) ** 2 : 0)]) }
    const ring = [...half, ...half.slice(1, -1).reverse().map(([z, y]) => [-z, y] as [number, number])]
    return { x, yb, yt, belt, pw, gh, g, ring }
  }
  const slices = xs.map(mkSlice)
  const RN = slices[0].ring.length
  const pos: number[] = []
  for (const s of slices) for (const [z, y] of s.ring) pos.push(s.x - L / 2, y, z)
  const halfIdx = (r: number) => r < HALF ? r : 2 * HALF - 2 - r
  const groups: number[][] = [[], [], [], [], [], []] /* paint, glass, black, trim, roof */
  for (let i = 0; i < SL - 1; i++) {
    const s = slices[i], s2 = slices[i + 1], x = (s.x + s2.x) / 2
    const slope = Math.abs(P.topAt(x + .06) - P.topAt(x - .06)) / .12
    for (let j = 0; j < RN; j++) {
      const j2 = (j + 1) % RN, q = Math.min(halfIdx(j), halfIdx(j2))
      const y = (s.ring[j][1] + s.ring[j2][1] + s2.ring[j][1] + s2.ring[j2][1]) / 4
      let m = 0
      if (s.gh && s2.gh && q >= 19) {
        if (q >= 30) m = slope < .32 ? 4 : q <= 33 ? 2 : 1
        else if (x > xa - .08 || x < xc + cw || Math.abs(x - xb) < .045 || y > s.yt - .07) m = 2
        else m = 1
      } /* ốp nhựa gầm + vòm bánh: không chia theo ô lưới nữa (gây răng cưa) — shader của thân xe tự pha theo từng điểm ảnh */
      const a = i * RN + j, b = i * RN + j2, c = (i + 1) * RN + j, d = (i + 1) * RN + j2
      groups[m].push(a, c, b, b, c, d)
    }
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3))
  /* aBand: hàng điểm thuộc dải ốp gầm (≤7) · aLow: hàng điểm dưới vai xe (≤18, nơi có ốp vòm bánh) */
  const band: number[] = [], low: number[] = []
  for (let i = 0; i < SL; i++) for (let r = 0; r < RN; r++) { const h = halfIdx(r); band.push(h <= 7 ? 1 : 0); low.push(h <= 18 ? 1 : 0) }
  geo.setAttribute("aBand", new THREE.Float32BufferAttribute(band, 1)); geo.setAttribute("aLow", new THREE.Float32BufferAttribute(low, 1))
  const idx: number[] = [], mats = [M.body, M.glass, M.black, M.trim, roofMat]
  groups.slice(0, 5).forEach((gr, k) => { geo.addGroup(idx.length, gr.length, k); idx.push(...gr) })
  geo.setIndex(idx); geo.computeVertexNormals()
  /* làm mượt pháp tuyến dọc thân xe (theo từng hàng của vòng cắt): bỏ gợn/lồi lõm khi phản chiếu ánh sáng */
  { const nr = geo.getAttribute("normal") as THREE.BufferAttribute, a = nr.array as Float32Array
    for (let pass = 0; pass < 6; pass++) { const b = a.slice()
      for (let i = 1; i < SL - 1; i++) for (let r = 0; r < RN; r++) { const k = (i * RN + r) * 3, p0 = k - RN * 3, p1 = k + RN * 3
        for (let c = 0; c < 3; c++) a[k + c] = (b[p0 + c] + 2 * b[k + c] + b[p1 + c]) / 4 } }
    for (let k = 0; k < a.length; k += 3) { const l = Math.hypot(a[k], a[k + 1], a[k + 2]) || 1; a[k] /= l; a[k + 1] /= l; a[k + 2] /= l }
    nr.needsUpdate = true }
  const body = new THREE.Mesh(geo, mats); body.castShadow = true; g.add(body)

  /* điểm trên bề mặt đầu / đuôi xe tại độ cao y, ngang z */
  const surfX = (y: number, z: number, front: boolean) => {
    const order = front ? [...slices].reverse() : slices
    for (const s of order) if (y >= s.yb && y <= s.yt && s.g(y) >= Math.abs(z)) return s.x - L / 2 + (front ? .006 : -.006)
    return front ? L / 2 : -L / 2
  }
  const tube = (pts: THREE.Vector3[], r: number, mat: THREE.Material) => { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 64, r, 8, false), mat); g.add(m); return m }
  /* dải đèn chữ V phía trước (nhận diện VinFast) */
  const yL = P.topAt(L - .06) - .05, fw = plan(L * .93) * .9
  const fpts: THREE.Vector3[] = []
  for (let k = 0; k <= 24; k++) { const z = -fw + 2 * fw * k / 24, y = yL - .055 * cl(1 - Math.abs(z) / .2); fpts.push(new THREE.Vector3(surfX(y, z, true), y, z)) }
  tube(fpts, .011, M.head)
  /* logo V */
  const vx = surfX(yL - .07, 0, true) + .004
  for (const s of [-1, 1]) { const b = new THREE.Mesh(new THREE.BoxGeometry(.012, .085, .02), M.chrome); b.position.set(vx, yL - .085, s * .022); b.rotation.x = s * .45; g.add(b) }
  /* cụm đèn phụ hai bên, thấp hơn */
  for (const s of [-1, 1]) { const y = Math.max(P.botAt(L - .1) + .16, yL - .2), pts = [0, 1, 2, 3].map(k => { const z = s * (fw * .62 + fw * .3 * k / 3); return new THREE.Vector3(surfX(y, z, true), y, z) }); tube(pts, .016, M.black); tube(pts.map(p => p.clone().setX(p.x + .004)), .006, M.head) }
  /* dải đèn hậu liền */
  const yT = Math.min(P.topAt(.08) - .09, P.beltAt(0) + .02), tw = plan(L * .06) * .92
  const tpts: THREE.Vector3[] = []
  for (let k = 0; k <= 20; k++) { const z = -tw + 2 * tw * k / 20; tpts.push(new THREE.Vector3(surfX(yT, z, false), yT + .012 * Math.cos(z / tw * Math.PI / 2), z)) }
  tube(tpts, .014, M.tail)
  /* nẹp chrome chân kính */
  if (!TWO_DOOR.has(id)) for (const s of [-1, 1]) {
    const pts: THREE.Vector3[] = []
    for (let k = 0; k <= 16; k++) { const x = xc + .06 + (xa - .1 - xc - .06) * k / 16, sl = mkSlice(x); pts.push(new THREE.Vector3(x - L / 2, sl.belt + .012, s * (sl.g(sl.belt + .012) + .002))) }
    tube(pts, .006, M.chrome)
  }
  /* gương chiếu hậu */
  for (const s of [-1, 1]) {
    const x = xa - .14, sl = mkSlice(x), y = sl.belt + .075, z = sl.g(sl.belt) + .07
    const mir = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 12), M.paint); mir.scale.set(.11, .06, .085); mir.position.set(x - L / 2, y, s * z); mir.castShadow = true; g.add(mir)
    const arm = new THREE.Mesh(new THREE.BoxGeometry(.06, .025, .08), M.trim); arm.position.set(x - L / 2 + .02, y - .04, s * (z - .06)); g.add(arm)
  }
  /* tay nắm cửa âm */
  const handles = TWO_DOOR.has(id) ? [xb - .05] : [xb + .38, xb - .5]
  for (const s of [-1, 1]) for (const hx of handles) { const sl = mkSlice(hx), y = sl.belt - .075, b = new THREE.Mesh(new THREE.BoxGeometry(.16, .022, .012), M.chrome); b.position.set(hx - L / 2, y, s * (sl.g(y) + .003)); g.add(b) }

  /* khe cửa: đường mảnh tối chạy theo mặt hông */
  const seams = TWO_DOOR.has(id) ? [xf - P.ra - .1, xb - .05] : [xf - P.ra - .1, xb, xr + P.ra + .14]
  for (const s of [-1, 1]) for (const sx of seams) {
    const sl = mkSlice(sx), y0 = sl.yb + .14, pts: THREE.Vector3[] = []
    for (let k = 0; k <= 10; k++) { const y = y0 + (sl.belt - .012 - y0) * k / 10; pts.push(new THREE.Vector3(sx - L / 2, y, s * (sl.g(y) + .0015))) }
    tube(pts, .0035, M.liner)
  }
  /* bánh xe: lốp bo tròn, mâm đa chấu kép hai tông, vòm bánh tối */
  const tw2 = TWO_DOOR.has(id) ? .17 : .23, Rr = R * .66
  const lathe = new THREE.LatheGeometry([[Rr, -tw2 / 2], [R - .03, -tw2 / 2], [R - .004, -tw2 / 2 + .03], [R, 0], [R - .004, tw2 / 2 - .03], [R - .03, tw2 / 2], [Rr, tw2 / 2]].map(([a, b]) => new THREE.Vector2(a, b)), 48)
  lathe.rotateX(Math.PI / 2)
  const barrel = new THREE.CylinderGeometry(Rr, Rr, tw2 * .9, 40, 1, true); barrel.rotateX(Math.PI / 2)
  const face = new THREE.CircleGeometry(Rr * .98, 40)
  const lip = new THREE.TorusGeometry(Rr - .008, .01, 8, 48)
  const spoke = new THREE.BoxGeometry(R * .085, Rr * .86, .018); spoke.translate(0, Rr * .5, 0)
  const hub = new THREE.CylinderGeometry(R * .14, R * .16, .03, 24); hub.rotateX(Math.PI / 2)
  const liner = new THREE.CylinderGeometry(P.ra + .045, P.ra + .045, W - .12, 28, 1, true, Math.PI / 2 - .35, Math.PI + .7); liner.rotateX(Math.PI / 2)
  const wheels: THREE.Group[] = []
  for (const wx of sh.wheels) {
    const ln = new THREE.Mesh(liner, M.liner); ln.position.set(wx - L / 2, R + .02, 0); g.add(ln)
    /* vách trong hốc bánh: che không cho nhìn xuyên sang bánh bên kia */
    for (const s of [-1, 1]) { const wall = new THREE.Mesh(new THREE.CircleGeometry(P.ra + .05, 28), M.liner); wall.position.set(wx - L / 2, R + .02, s * (W / 2 - .3)); g.add(wall) }
    for (const s of [-1, 1]) {
      const wg = new THREE.Group(); wg.position.set(wx - L / 2, R, s * (W / 2 - .165)); if (s < 0) wg.rotation.y = Math.PI
      const spin = new THREE.Group(); spin.userData.s = s; wg.add(spin)
      const t = new THREE.Mesh(lathe, M.tire); t.castShadow = true; spin.add(t)
      spin.add(new THREE.Mesh(barrel, M.rimFace))
      const f = new THREE.Mesh(face, M.rimFace); f.position.z = tw2 / 2 - .03; spin.add(f)
      const lp = new THREE.Mesh(lip, M.rim); lp.position.z = tw2 / 2 - .006; spin.add(lp)
      for (let k = 0; k < 5; k++) for (const o of [-.13, .13]) { const sp = new THREE.Mesh(spoke, M.rim); sp.rotation.z = k * Math.PI * 2 / 5 + o; sp.position.z = tw2 / 2 - .016; spin.add(sp) }
      const hb = new THREE.Mesh(hub, M.black); hb.position.z = tw2 / 2 - .012; spin.add(hb)
      g.add(wg); wheels.push(spin)
    }
  }
  g.scale.setScalar(SCALE)
  const pickup = H > 1.8
  const trimU = { wheels: [xr - L / 2, xf - L / 2] as [number, number], R, ra: P.ra, L, beltA: pickup ? H * .64 : H * .655, beltB: pickup ? 0 : H * .045 }
  return { group: g, wheels, R: R * SCALE, L: L * SCALE, W: W * SCALE, H: H * SCALE, beltRear: P.beltAt(.4) * SCALE, trimU }
}

/* ── Cảnh + vòng lặp ── */
const GLASS = new THREE.MeshPhysicalMaterial({ color: 0x10161c, metalness: .1, roughness: .05, clearcoat: 1, clearcoatRoughness: .03, envMapIntensity: 1.5, transparent: true, opacity: .86 })
function buildGlb(root: THREE.Object3D, skin: THREE.Material) {
  const src = root.clone(true)
  /* user 04/12: model Meshy không có mặt kính (nhìn xuyên vào ghế) → tấm kính dựng thêm trong Blender (mesh "Glass"), kính tối phản chiếu */
  src.traverse(o => { const m = o as THREE.Mesh; if (!m.isMesh) return
    if (/^Glass/.test(m.name) || /^Glass/.test(m.parent?.name ?? "")) { m.material = GLASS; m.castShadow = false; m.receiveShadow = false; m.renderOrder = 2; return }
    m.material = skin; m.castShadow = true; m.receiveShadow = true })
  src.updateMatrixWorld(true)
  const box = new THREE.Box3().setFromObject(src)
  const L = box.max.x - box.min.x, H = box.max.y - box.min.y
  const wheels: THREE.Group[] = [], xs: number[] = []
  let R = .35, Wt = 0
  for (const n of ["Wheel_FL", "Wheel_FR", "Wheel_RL", "Wheel_RR"]) {
    const w = src.getObjectByName(n); if (!w || !w.parent) continue
    const spin = new THREE.Group(); spin.position.copy(w.position); spin.userData.s = 1 /* trục bánh là Z của cảnh, mọi bánh cùng chiều */; spin.userData.near = w.position.z > 0 ? 1 : -1 /* phía camera ở tư thế S0 */
    R = w.position.y; xs.push(w.position.x); Wt = Math.max(Wt, Math.abs(w.position.z))
    w.parent.add(spin); spin.add(w); w.position.set(0, 0, 0); wheels.push(spin)
  }
  const g = new THREE.Group(); g.add(src); g.scale.setScalar(SCALE)
  const W = Math.min(box.max.z - box.min.z, (Wt + .12) * 2) /* bỏ gương */
  const xr = Math.min(...xs), xf = Math.max(...xs)
  const trimU = { wheels: [xr, xf] as [number, number], R, ra: R + .06, L, beltA: H * .6, beltB: 0 }
  return { group: g, wheels, R: R * SCALE, L: L * SCALE, W: W * SCALE, H: H * SCALE, beltRear: H * .52 * SCALE, trimU }
}

export type CarGL = ReturnType<typeof create>
let inst: CarGL | null | undefined
export function getCarGL(): CarGL | null {
  if (inst !== undefined) return inst
  if (typeof window === "undefined") return null
  try { inst = create() } catch { inst = null }
  return inst
}

function create() {
  const canvas = document.createElement("canvas")
  canvas.className = "vf-gl"
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: false })
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  r.setPixelRatio(dpr); r.setSize(CW, CH, false)
  r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = .95
  r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap
  const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(24, CW / CH, .1, 100)
  /* studio: hộp sáng có vài tấm đèn để sơn và kính có phản chiếu (như ref) */
  const es = new THREE.Scene(); es.add(new THREE.Mesh(new THREE.SphereGeometry(20, 32, 16), new THREE.MeshBasicMaterial({ color: 0xc4c8ce, side: THREE.BackSide })))
  const pnl = (x: number, y: number, z: number, w: number, h: number, k: number) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(k, k, k), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); es.add(m) }
  pnl(0, 12, 0, 18, 6, 6); pnl(-12, 4, 6, 6, 10, 3); pnl(12, 4, -6, 6, 10, 3); pnl(0, 3, 14, 14, 3, 2)
  /* sàn tối phía dưới: hông xe phản chiếu tối dần xuống như chụp studio thật */
  { const fl = new THREE.Mesh(new THREE.CircleGeometry(19, 48), new THREE.MeshBasicMaterial({ color: 0x2a2c30, side: THREE.DoubleSide })); fl.rotation.x = -Math.PI / 2; fl.position.y = -1.2; es.add(fl) }
  const pm = new THREE.PMREMGenerator(r); sc.environment = pm.fromScene(es, .04).texture
  sc.add(new THREE.HemisphereLight(0xffffff, 0xb8bcc4, .5))
  const sun = new THREE.DirectionalLight(0xffffff, 1.4); sun.position.set(2.5, 7, 3.5); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 6
  Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 20 }); sc.add(sun)
  const gr = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), new THREE.ShadowMaterial({ opacity: .14 })); gr.rotation.x = -Math.PI / 2; gr.receiveShadow = true; sc.add(gr)
  const gcv = document.createElement("canvas"); gcv.width = gcv.height = 128; const gx = gcv.getContext("2d")!; const rg = gx.createRadialGradient(64, 64, 0, 64, 64, 64)
  rg.addColorStop(0, "rgba(14,15,18,0.5)"); rg.addColorStop(1, "rgba(14,15,18,0)"); gx.fillStyle = rg; gx.fillRect(0, 0, 128, 128)
  const contact = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(gcv), transparent: true, depthWrite: false })); contact.rotation.x = -Math.PI / 2; contact.position.y = .002; sc.add(contact)
  /* user 04/12: sàn studio dưới xe ở đầu trang chi tiết — mặt sàn sáng loang mờ ra (vân bê tông rất nhẹ) + bóng tiếp đất đậm sát gầm,
     để xe như đang đậu chứ không lơ lửng; mờ đi khi cuộn sang cảnh sạc */
  const floorTex = (() => { const c = document.createElement("canvas"); c.width = c.height = 512; const x = c.getContext("2d")!
    const g = x.createRadialGradient(256, 256, 0, 256, 256, 256); g.addColorStop(0, "rgba(255,255,255,.95)"); g.addColorStop(.45, "rgba(255,255,255,.75)"); g.addColorStop(.75, "rgba(255,255,255,.3)"); g.addColorStop(1, "rgba(255,255,255,0)")
    x.fillStyle = g; x.fillRect(0, 0, 512, 512)
    x.globalCompositeOperation = "source-atop"; for (let i = 0; i < 2600; i++) { const r = Math.random() * 1.6 + .3; x.fillStyle = `rgba(150,155,165,${(Math.random() * .07).toFixed(3)})`; x.beginPath(); x.arc(Math.random() * 512, Math.random() * 512, r, 0, 7); x.fill() }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t })()
  const floorM = new THREE.MeshBasicMaterial({ map: floorTex, transparent: true, depthWrite: false, opacity: 0 })
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), floorM); floor.rotation.x = -Math.PI / 2; floor.position.y = .001; floor.renderOrder = -1; floor.visible = false; sc.add(floor)
  const aoCv = document.createElement("canvas"); aoCv.width = aoCv.height = 128; { const x = aoCv.getContext("2d")!; const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, "rgba(10,11,14,.6)"); g.addColorStop(.55, "rgba(10,11,14,.35)"); g.addColorStop(1, "rgba(10,11,14,0)"); x.fillStyle = g; x.fillRect(0, 0, 128, 128) }
  const aoM = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(aoCv), transparent: true, depthWrite: false, opacity: 0 })
  const ao = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), aoM); ao.rotation.x = -Math.PI / 2; ao.position.y = .003; ao.visible = false; sc.add(ao)
  /* trụ sạc nhanh DC VinFast (user 04/12, theo ảnh trụ thật): tủ xám đậm, mặt trước xanh có logo V + chữ VINFAST,
     ô đen chứa màn hình, 2 đèn xanh lá, 2 súng sạc cắm trong hốc, dây sạc thả xuống cuộn trên sàn, đế xanh */
  const charger = new THREE.Group()
  const dark = new THREE.MeshStandardMaterial({ color: 0x1b1c20, roughness: .5 })
  const cab = new THREE.MeshStandardMaterial({ color: 0x3b3e43, roughness: .55, metalness: .3 })
  const blue = new THREE.MeshPhysicalMaterial({ color: 0x4f8cf4, roughness: .32, metalness: .1, clearcoat: .6 })
  const inset = new THREE.MeshStandardMaterial({ color: 0x17181b, roughness: .4 })
  const add = (geo: THREE.BufferGeometry, m: THREE.Material, x: number, y: number, z: number) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; charger.add(o); return o }
  const CWd = .62, CD = .5, CHt = 1.72, fz = CD / 2
  add(new THREE.BoxGeometry(CWd * .86, .14, CD * .84), blue, 0, .07, 0) /* đế */
  add(new THREE.BoxGeometry(CWd, CHt - .14, CD), cab, 0, .14 + (CHt - .14) / 2, 0) /* tủ */
  add(new THREE.BoxGeometry(CWd + .006, CHt - .14, .024), blue, 0, .14 + (CHt - .14) / 2, fz + .012) /* mặt trước xanh */
  add(new THREE.BoxGeometry(.42, .74, .014), inset, 0, .86, fz + .03) /* ô đen */
  add(new THREE.PlaneGeometry(.17, .13), new THREE.MeshStandardMaterial({ color: 0x2a3038, emissive: 0x3a4656, emissiveIntensity: .5, roughness: .2 }), 0, 1.08, fz + .038) /* màn hình */
  const led = new THREE.MeshStandardMaterial({ color: 0x2bd98a, emissive: 0x2bd98a, emissiveIntensity: 1.8 })
  for (const x of [-.045, .045]) add(new THREE.BoxGeometry(.06, .008, .004), led, x, .95, fz + .04)
  for (const x of [-.15, .15]) add(new THREE.BoxGeometry(.045, .035, .004), new THREE.MeshStandardMaterial({ color: 0x4a4e55, roughness: .4 }), x, 1, fz + .04) /* nút */
  /* 2 súng sạc trong hốc */
  const plugs: THREE.Vector3[] = []
  for (const x of [-.065, .065]) {
    add(new THREE.BoxGeometry(.12, .17, .09), dark, x, .7, fz + .08)
    const gun = add(new THREE.BoxGeometry(.06, .16, .07), new THREE.MeshStandardMaterial({ color: 0x0e0f11, roughness: .35 }), x, .64, fz + .135); gun.rotation.x = .35
    plugs.push(new THREE.Vector3(x, .55, fz + .16))
  }
  /* logo V + chữ VINFAST trên mặt xanh */
  { const cv = document.createElement("canvas"); cv.width = 256; cv.height = 256; const c = cv.getContext("2d")!
    c.strokeStyle = "#fff"; c.lineWidth = 5; c.lineJoin = "round"
    for (let k = 0; k < 3; k++) { const o = k * 10; c.beginPath(); c.moveTo(78 + o, 40); c.lineTo(128, 150 - o * 1.6); c.lineTo(178 - o, 40); c.stroke() }
    c.fillStyle = "#fff"; c.font = "600 30px sans-serif"; c.textAlign = "center"; c.letterSpacing = "8px"; c.fillText("VINFAST", 132, 205)
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace
    const lg = new THREE.Mesh(new THREE.PlaneGeometry(.3, .3), new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false })); lg.position.set(0, 1.42, fz + .026); charger.add(lg) }
  /* hông tủ: lá thông gió + 2 tay nắm cửa; móc cẩu trên nóc */
  for (let k = 0; k < 7; k++) add(new THREE.BoxGeometry(.004, .012, .2), dark, -CWd / 2 - .002, 1.12 + k * .022, -.05)
  for (const z of [.02, .1]) add(new THREE.BoxGeometry(.012, .14, .025), dark, -CWd / 2 - .006, .9, z - .12)
  for (const x of [-.22, .22]) { const r2 = add(new THREE.TorusGeometry(.022, .006, 6, 16), new THREE.MeshStandardMaterial({ color: 0xc9ccd0, metalness: .9, roughness: .3 }), x, CHt + .02, 0); r2.rotation.y = Math.PI / 2 }
  /* dây sạc: từ súng thả xuống, cuộn một vòng trên sàn hai bên */
  const cord = (from: THREE.Vector3, s: number) => {
    const pts = [from, new THREE.Vector3(from.x + s * .05, .25, from.z + .12), new THREE.Vector3(from.x + s * .25, .03, from.z + .35), new THREE.Vector3(from.x + s * .6, .02, from.z + .25),
      new THREE.Vector3(from.x + s * .7, .02, from.z - .05), new THREE.Vector3(from.x + s * .45, .02, from.z - .2), new THREE.Vector3(from.x + s * .3, .02, from.z + .05), new THREE.Vector3(from.x + s * .5, .02, from.z + .3)]
    const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 80, .016, 8, false), dark); m.castShadow = true; charger.add(m)
  }
  cord(plugs[0], -1); cord(plugs[1], 1)
  charger.visible = false; sc.add(charger)
  let chargerX = 0
  /* cảnh kích thước (nhìn từ trên) — user 04/12: mặt đường có vạch kẻ chạy như xe đang chạy + vòng sóng cảm biến lan ra quanh xe */
  const road = new THREE.Group(); road.visible = false; sc.add(road)
  const roadMats: THREE.MeshBasicMaterial[] = []
  const tex = (w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) => { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d")!); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t }
  const flat = (w: number, d: number, m: THREE.MeshBasicMaterial, y: number, z = 0) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); o.rotation.x = -Math.PI / 2; o.position.set(0, y, z); o.renderOrder = 1; road.add(o); roadMats.push(m); return o }
  /* mặt đường: dải xám nhạt mờ dần hai mép */
  const asphalt = tex(4, 64, c => { const g = c.createLinearGradient(0, 0, 0, 64); g.addColorStop(0, "rgba(196,200,208,0)"); g.addColorStop(.2, "rgba(196,200,208,1)"); g.addColorStop(.8, "rgba(196,200,208,1)"); g.addColorStop(1, "rgba(196,200,208,0)"); c.fillStyle = g; c.fillRect(0, 0, 4, 64) })
  flat(40, 1, new THREE.MeshBasicMaterial({ map: asphalt, transparent: true, opacity: 0, depthWrite: false }), .0008)
  /* vạch giữa đứt quãng (chạy) + vạch liền hai bên */
  const dash = tex(128, 8, c => { c.fillStyle = "#ffffff"; c.fillRect(0, 0, 64, 8) }); dash.wrapS = THREE.RepeatWrapping; dash.repeat.set(40 / 1.6, 1)
  const dashM = new THREE.MeshBasicMaterial({ map: dash, transparent: true, opacity: 0, depthWrite: false })
  flat(40, .09, dashM, .0012)
  const sideM = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false })
  const sideL = flat(40, .07, sideM, .0012), sideR = flat(40, .07, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false }), .0012)
  /* vòng sóng cảm biến */
  const ringM: THREE.MeshBasicMaterial[] = [], rings: THREE.Mesh[] = []
  /* user 04/12: sóng dạng dải sáng nhoè (blur), không phải nét vòng */
  const haze = tex(256, 256, c => { const g = c.createRadialGradient(128, 128, 0, 128, 128, 128)
    g.addColorStop(0, "rgba(34,184,200,0)"); g.addColorStop(.55, "rgba(34,184,200,.05)"); g.addColorStop(.8, "rgba(34,184,200,.55)"); g.addColorStop(.9, "rgba(34,184,200,.35)"); g.addColorStop(1, "rgba(34,184,200,0)")
    c.fillStyle = g; c.fillRect(0, 0, 256, 256) })
  for (let i = 0; i < 3; i++) { const m = new THREE.MeshBasicMaterial({ map: haze, transparent: true, opacity: 0, depthWrite: false }); const o = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); o.rotation.x = -Math.PI / 2; o.position.y = .0016; o.renderOrder = 1; road.add(o); rings.push(o); ringM.push(m) }
  let roadW = 2
  /* sóng màu khi đổi màu (dùng chung kết cấu nhoè của vòng cảm biến) */
  const hazeW = tex(256, 256, c => { const g = c.createRadialGradient(128, 128, 0, 128, 128, 128)
    g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(.5, "rgba(255,255,255,.06)"); g.addColorStop(.8, "rgba(255,255,255,.7)"); g.addColorStop(.9, "rgba(255,255,255,.4)"); g.addColorStop(1, "rgba(255,255,255,0)")
    c.fillStyle = g; c.fillRect(0, 0, 256, 256) })
  const rippleM = new THREE.MeshBasicMaterial({ map: hazeW, transparent: true, opacity: 0, depthWrite: false })
  const ripple = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), rippleM); ripple.rotation.x = -Math.PI / 2; ripple.position.y = .003; ripple.renderOrder = 1; ripple.visible = false; sc.add(ripple)
  let paintSwing = 0
  /* user 04/12: khối nhà 3D tối giản hai bên đường (ref ảnh thành phố trắng), chạy lùi theo vạch → xe như đang chạy */
  const city = new THREE.Group(); road.add(city)
  const bldM = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: .32, roughness: .9, metalness: 0 }) /* user 04/12: nhà trắng trên nền xám */
  const winM = new THREE.MeshStandardMaterial({ color: 0xdfe3e9, emissive: 0xffffff, emissiveIntensity: .12, roughness: .6, metalness: 0 })
  const treeM = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: .28, roughness: .9 })
  /* user 04/12 (nhà lặp lại, ref "White City"): dải phố dài hơn + 10 kiểu khối, hai khối liền nhau không trùng kiểu, cao thấp xen kẽ */
  const SPAN = 60 /* chiều dài dải thành phố (lặp vòng) */
  const blocks: THREE.Object3D[] = []
  /* lưới cửa sổ vẽ một lần, mỗi nhà lặp theo kích thước mặt */
  const gridTex = (() => { const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d")!
    x.fillStyle = "#fff"; x.fillRect(0, 0, 64, 64); x.fillStyle = "#d9dde3"; x.fillRect(6, 8, 52, 44); x.fillStyle = "#fff"; x.fillRect(30, 8, 4, 44)
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t })()
  const gridM = (w: number, h: number, cell = .34) => { const t = gridTex.clone(); t.needsUpdate = true; t.repeat.set(Math.max(1, Math.round(w / cell)), Math.max(1, Math.round(h / (cell * 1.15)))); return new THREE.MeshStandardMaterial({ map: t, color: 0xffffff, emissive: 0xffffff, emissiveIntensity: .22, roughness: .85 }) }
  const lampM = new THREE.MeshStandardMaterial({ color: 0xf4f5f7, emissive: 0xffffff, emissiveIntensity: .25, roughness: .6 })
  { let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    const KINDS = 10
    for (const side of [-1, 1]) {
      let x = -SPAN / 2, recent: number[] = [], lastTall = false
      while (x < SPAN / 2) {
        let kind = Math.floor(rnd() * KINDS); for (let k = 0; k < 8 && recent.includes(kind); k++) kind = Math.floor(rnd() * KINDS)
        recent = [kind, ...recent].slice(0, 2)
        const tallKinds = [0, 3, 7, 9], isTall: boolean = tallKinds.includes(kind) && !lastTall; lastTall = isTall
        const w = 1.1 + rnd() * 1.9, d = 1.4 + rnd() * 1.6
        const h = isTall ? 4.4 + rnd() * 3.2 : [5, 8].includes(kind) ? .9 + rnd() * .9 : 1.6 + rnd() * 3
        const g = new THREE.Group(), face = -side /* mặt hướng ra đường */
        const add = (geo: THREE.BufferGeometry, m: THREE.Material, x: number, y: number, z: number) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o }
        const box = (bw: number, bh: number, bd: number, m: THREE.Material, bx: number, by: number, bz: number) => add(new THREE.BoxGeometry(bw, bh, bd), m, bx, by, bz)
        let top = h
        if (kind === 0) { /* tháp lưới cửa sổ */
          box(w, h, d, gridM(w, h), 0, h / 2, 0); box(w * 1.04, .1, d * 1.04, bldM, 0, h + .05, 0); top = h + .1
        } else if (kind === 1) { /* khối vây đứng */
          box(w, h, d, bldM, 0, h / 2, 0)
          for (let fx = -w / 2 + .18; fx < w / 2 - .1; fx += .26) box(.05, h - .3, .12, winM, fx, h / 2, face * (d / 2 + .06))
        } else if (kind === 2) { /* giật cấp, mỗi tầng có lưới */
          let y = 0, ww = w, dd = d; for (const k of [.45, .32, .23]) { const hh = h * k; box(ww, hh, dd, gridM(ww, hh), 0, y + hh / 2, 0); y += hh; ww *= .78; dd *= .8 } top = y
        } else if (kind === 3) { /* tháp trụ tròn, vành ngang */
          const r = Math.min(w, d) * .46; add(new THREE.CylinderGeometry(r, r, h, 28), bldM, 0, h / 2, 0)
          for (let fy = .5; fy < h - .2; fy += .55) add(new THREE.CylinderGeometry(r + .03, r + .03, .06, 28), winM, 0, fy, 0)
        } else if (kind === 4) { /* đế thấp + tháp mảnh lệch */
          const ph = .7 + rnd() * .5; box(w, ph, d, bldM, 0, ph / 2, 0)
          const tw = w * .5, td = d * .55; box(tw, h, td, gridM(tw, h), (rnd() - .5) * (w - tw), ph + h / 2, -face * d * .15); top = ph + h
        } else if (kind === 5) { /* nhà xưởng mái răng cưa */
          box(w, h, d, bldM, 0, h / 2, 0); box(w * .9, .1, .02, winM, 0, h * .55, face * (d / 2 + .005))
          const n = Math.max(2, Math.round(w / .55)), tw = w / n
          for (let k = 0; k < n; k++) { const tooth = add(new THREE.CylinderGeometry(.001, tw * .62, d * .96, 3, 1), bldM, -w / 2 + tw * (k + .5), h + tw * .25, 0); tooth.rotation.x = Math.PI / 2; tooth.rotation.y = Math.PI / 2 }
          top = h + tw * .5
        } else if (kind === 6) { /* khối chữ L */
          box(w, h, d * .45, gridM(w, h), 0, h / 2, -face * d * .27); const h2 = h * (.5 + rnd() * .3); box(w * .45, h2, d, bldM, -w * .27, h2 / 2, 0)
        } else if (kind === 7) { /* tháp đôi trên đế chung */
          const ph = .5; box(w, ph, d, bldM, 0, ph / 2, 0)
          const tw = w * .38, h2 = h * (.7 + rnd() * .2); box(tw, h, d * .6, gridM(tw, h, .3), -w * .26, ph + h / 2, 0); box(tw, h2, d * .6, gridM(tw, h2, .3), w * .26, ph + h2 / 2, 0); top = ph + h
        } else if (kind === 8) { /* nhà thấp, máy lạnh trên mái, mái hiên */
          box(w, h, d, bldM, 0, h / 2, 0); box(w * .92, .05, .35, winM, 0, h * .5, face * (d / 2 + .17))
          for (let k = 0; k < 2 + Math.floor(rnd() * 3); k++) box(.22, .16, .22, winM, (rnd() - .5) * w * .7, h + .08, (rnd() - .5) * d * .6)
        } else { /* tháp có chóp + ăng-ten */
          box(w * .8, h, d * .8, gridM(w * .8, h, .28), 0, h / 2, 0); box(w * .55, .5, d * .55, bldM, 0, h + .25, 0)
          add(new THREE.CylinderGeometry(.02, .02, .9, 6), winM, 0, h + .95, 0); top = h + 1.4
        }
        if ([0, 1, 6].includes(kind) && rnd() > .5) box(w * .35, .3, d * .35, bldM, (rnd() - .5) * w * .3, top + .15, 0) /* khối kỹ thuật trên mái */
        g.userData = { side, d, x }; city.add(g); blocks.push(g)
        /* vỉa hè: cây tròn hoặc cột đèn, xen kẽ */
        const r = rnd()
        if (r > .3) { const tr = new THREE.Group()
          if (r > .62) { const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.025, .03, .35, 6), treeM); trunk.position.y = .175; tr.add(trunk)
            const crown = new THREE.Mesh(new THREE.SphereGeometry(.16 + rnd() * .08, 14, 10), treeM); crown.scale.y = 1.2 + rnd() * .3; crown.position.y = .55; crown.castShadow = true; tr.add(crown) }
          else { const pole = new THREE.Mesh(new THREE.CylinderGeometry(.018, .022, 1.5, 8), lampM); pole.position.y = .75; tr.add(pole)
            const arm = new THREE.Mesh(new THREE.BoxGeometry(.03, .03, .32), lampM); arm.position.set(0, 1.48, -side * .15); tr.add(arm)
            const head = new THREE.Mesh(new THREE.BoxGeometry(.08, .03, .14), lampM); head.position.set(0, 1.46, -side * .3); tr.add(head) }
          tr.userData = { side, d: -1, x: x + w / 2 }; city.add(tr); blocks.push(tr) }
        x += w + .25 + rnd() * .6
      }
    } }
  /* user 04/12: bối cảnh trạm sạc phía sau (cảnh sạc) — cùng phong cách trắng tối giản với phố, để chuyển sang cảnh đường phố hợp lý:
     mái che + cột, tường nền có dải sáng, một trụ sạc hàng sau, sàn bãi đỗ có vạch ô. Công trình mọc lên khi vào cảnh, hạ xuống khi lên phố */
  const station = new THREE.Group(); station.visible = false; sc.add(station)
  const stBuild: THREE.Object3D[] = []
  let ch2: THREE.Object3D | null = null
  const stPadMats: THREE.MeshBasicMaterial[] = []
  const blueM = new THREE.MeshStandardMaterial({ color: 0x4f8cf4, emissive: 0x4f8cf4, emissiveIntensity: .55, roughness: .4, transparent: true })
  const stBldM = bldM.clone(), stWinM = winM.clone(); stBldM.transparent = stWinM.transparent = true
  const stFade = [stBldM, stWinM, blueM]
  { const box = (w: number, h: number, d: number, m: THREE.Material, x: number, y: number, z: number, par: THREE.Object3D) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.receiveShadow = true; par.add(o); return o } /* không đổ bóng: bối cảnh mờ dần thì bóng cũng phải mất */
    /* tường nền */
    const wall = new THREE.Group(); wall.position.z = -3.4; station.add(wall); stBuild.push(wall)
    box(14, 2.6, .3, stBldM, 0, 1.3, 0, wall)
    for (const y of [.75, 1.35, 1.95]) box(13.2, .05, .02, stWinM, 0, y, .16, wall)
    /* mái che: tấm mỏng trên 3 cột phía sau, mép trước có dải đèn xanh */
    const canopy = new THREE.Group(); canopy.position.z = -1.2; station.add(canopy); stBuild.push(canopy)
    box(11, .14, 3.6, stBldM, 0, 2.75, .3, canopy)
    box(11, .05, .05, blueM, 0, 2.66, 2.1, canopy)
    for (const x of [-4.2, -.6, 3]) box(.16, 2.7, .16, stBldM, x, 1.35, -1.2, canopy)
    /* trụ sạc hàng sau */
    ch2 = charger.clone(true); ch2.visible = true; ch2.position.set(1.6, 0, -2.3); ch2.rotation.y = .15; ch2.scale.setScalar(.92); station.add(ch2)
    /* sàn bãi đỗ + vạch ô (mờ dần theo cảnh, không co giãn) */
    const pad = new THREE.Group(); station.add(pad)
    const padM = new THREE.MeshBasicMaterial({ color: 0xdfe2e7, transparent: true, opacity: 0, depthWrite: false }); stPadMats.push(padM)
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(14, 6.4), padM); fl.rotation.x = -Math.PI / 2; fl.position.set(0, .0005, -.6); fl.renderOrder = 0; pad.add(fl)
    const lineM = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false }); stPadMats.push(lineM)
    for (const x of [-5.6, -2.4, .8, 4]) { const ln = new THREE.Mesh(new THREE.PlaneGeometry(.06, 4.2), lineM); ln.rotation.x = -Math.PI / 2; ln.position.set(x, .001, -.2); ln.renderOrder = 1; pad.add(ln) }
    const stop = new THREE.Mesh(new THREE.PlaneGeometry(12, .06), lineM); stop.rotation.x = -Math.PI / 2; stop.position.set(0, .001, -2.3); stop.renderOrder = 1; pad.add(stop) }
  /* user 04/12: cảnh có đường → khung vẽ cao thêm (giữ cỡ xe, nới đều trên dưới) để thấy đường dài hơn */
  /* user 04/12 (giật khi sang cảnh phố): độ cao khung đổi liên tục theo cuộn (0 → 1) thay vì bật/tắt một phát */
  const TALL = 1.7; let tall = 0
  const setTall = (on: boolean | number) => {
    const t = typeof on === "number" ? Math.round(on * 100) / 100 : on ? 1 : 0
    if (tall === t) return; tall = t; const k = 1 + (TALL - 1) * t
    r.setSize(CW, Math.round(CH * k), false); cam.aspect = CW / (CH * k)
    cam.fov = 2 * Math.atan(Math.tan(12 * Math.PI / 180) * k) * 180 / Math.PI; cam.updateProjectionMatrix()
    if (canvas.dataset.mode === "dock") Object.assign(canvas.style, { top: `${(-(k - 1) / 2 * 100).toFixed(2)}%`, height: `${(k * 100).toFixed(2)}%` })
  }


  let cable: THREE.Mesh | null = null

  const M: Mats = {
    paint: new THREE.MeshPhysicalMaterial({ color: 0x222222, metalness: .45, roughness: .32, clearcoat: 1, clearcoatRoughness: .05, envMapIntensity: .75 }),
    body: new THREE.MeshPhysicalMaterial({ metalness: .45, roughness: .32, clearcoat: 1, clearcoatRoughness: .05, envMapIntensity: .75 }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0x1b2631, metalness: .2, roughness: .04, clearcoat: 1, envMapIntensity: 1.3 }),
    black: new THREE.MeshPhysicalMaterial({ color: 0x08090a, metalness: .05, roughness: .3, clearcoat: 1, clearcoatRoughness: .1, envMapIntensity: .5 }),
    trim: new THREE.MeshStandardMaterial({ color: 0x1c1d21, roughness: .72 }),
    chrome: new THREE.MeshStandardMaterial({ color: 0xd6dadf, metalness: 1, roughness: .18 }),
    white: new THREE.MeshPhysicalMaterial({ color: 0xf1f1ee, roughness: .3, clearcoat: 1 }),
    head: new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 1.4 }),
    tail: new THREE.MeshStandardMaterial({ color: 0x8a1016, emissive: 0xff2030, emissiveIntensity: .7 }),
    tire: new THREE.MeshStandardMaterial({ color: 0x141518, roughness: .88 }),
    rimFace: new THREE.MeshStandardMaterial({ color: 0x1e2024, metalness: .6, roughness: .45 }),
    rim: new THREE.MeshStandardMaterial({ color: 0xbfc4ca, metalness: .9, roughness: .22 }),
    liner: new THREE.MeshStandardMaterial({ color: 0x0b0b0c, roughness: 1, side: THREE.DoubleSide }),
  }
  /* thân xe: sơn + ốp nhựa đen pha theo từng điểm ảnh (mép ốp vòm bánh / dải gầm mịn, khử răng cưa bằng fwidth) */
  const TU = { uWheels: { value: new THREE.Vector2() }, uR: { value: .34 }, uRa: { value: .4 }, uL: { value: 4 }, uBeltA: { value: 1 }, uBeltB: { value: 0 }, uTrim: { value: new THREE.Color(0x1c1d21) } }
  M.body.color = M.paint.color
  /* đổi màu như ref: màu mới phủ dần từ nóc xuống gầm, mép chuyển màu mềm và hơi sáng lên (1,45s) */
  const SK = { uNew: { value: new THREE.Color() }, uH: { value: 99 }, uBand: { value: .3 }, uOn: { value: 0 }, uGlow: { value: 0 }, uGlowCol: { value: new THREE.Color() }, uLine: { value: 0 } }
  const skinV = (v: string) => "varying float vSkinY; varying float vSkinNy;\n" + v.replace("#include <begin_vertex>", "#include <begin_vertex>\nvSkinY = (modelMatrix * vec4(transformed, 1.0)).y; vSkinNy = normalize(mat3(modelMatrix) * objectNormal).y;")
  /* nóc xe theo màu (VF 5 model thật: nóc trong texture màu trắng): A = nóc cũ, B = nóc mới, chuyển theo dải quét màu; w = 0 giữ nóc gốc */
  const RF = { uRoofA: { value: new THREE.Vector4(0, 0, 0, 0) }, uRoofB: { value: new THREE.Vector4(0, 0, 0, 0) }, uRoofMin: { value: 9 }, uRoofTop: { value: 9 } }
  /* nóc trắng: VF 5 giữ nóc trắng sẵn trong texture; model nóc gốc tối (VF 6, VF 3) phải tô trắng Infinity Blanc */
  const roofVec = (roof: string | undefined, col: THREE.Color) => roof === "white" && GLB[carId]?.roof ? new THREE.Vector4(.86, .86, .85, 1) : roof === "black" ? new THREE.Vector4(.012, .013, .015, 1) : roof === "body" ? new THREE.Vector4(col.r, col.g, col.b, 1) : new THREE.Vector4(0, 0, 0, 0)
  const skinF = (f: string) => "uniform vec3 uNew; uniform float uH; uniform float uBand; uniform float uOn; uniform float uGlow; uniform vec3 uGlowCol; uniform float uLine; varying float vSkinY;\n" + f
    .replace("#include <color_fragment>", "#include <color_fragment>\nfloat skM = smoothstep(uH - uBand, uH + uBand, vSkinY) * uOn;\ndiffuseColor.rgb = mix(diffuseColor.rgb, uNew, skM);")
    .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\nfloat skG = (exp(-pow((vSkinY - uH) / (uBand * .55), 2.)) * uGlow + exp(-pow((vSkinY - uH) / (uBand * .07), 2.)) * uLine) * uOn;\ntotalEmissiveRadiance += uGlowCol * skG;")
  M.paint.onBeforeCompile = sh => { Object.assign(sh.uniforms, SK); sh.vertexShader = skinV(sh.vertexShader); sh.fragmentShader = skinF(sh.fragmentShader) }
  M.body.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, TU, SK)
    sh.vertexShader = skinV(sh.vertexShader)
    sh.vertexShader = "attribute float aBand; attribute float aLow; varying float vBand; varying float vLow; varying vec3 vObj;\n" + sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvBand = aBand; vLow = aLow; vObj = position;")
    sh.fragmentShader = skinF(sh.fragmentShader).replace("totalEmissiveRadiance += uGlowCol * skG;", "totalEmissiveRadiance += uGlowCol * skG * (1. - tM);").replace("diffuseColor.rgb = mix(diffuseColor.rgb, uNew, skM);", "diffuseColor.rgb = mix(diffuseColor.rgb, uNew, skM * (1. - tM));") /* ốp nhựa đen không sáng lên khi đổi màu */
    sh.fragmentShader = `uniform vec2 uWheels; uniform float uR; uniform float uRa; uniform float uL; uniform float uBeltA; uniform float uBeltB; uniform vec3 uTrim;
varying float vBand; varying float vLow; varying vec3 vObj;
float aaStep(float e, float v) { float w = max(fwidth(v), 1e-4); return clamp((v - e) / w + .5, 0., 1.); }
float trimMask() {
  float b = aaStep(.5, vBand);
  float belt = uBeltA + uBeltB * (1. - (vObj.x + uL * .5) / uL);
  float a = 0.;
  for (int i = 0; i < 2; i++) { float wx = i == 0 ? uWheels.x : uWheels.y; float d = length(vec2(vObj.x - wx, vObj.y - uR - .02)); a = max(a, 1. - aaStep(uRa + .09, d)); }
  a *= aaStep(uR * .5, vObj.y) * (1. - aaStep(belt - .09, vObj.y)) * aaStep(.5, vLow);
  return max(b, a);
}
` + sh.fragmentShader
      .replace("#include <color_fragment>", "#include <color_fragment>\nfloat tM = trimMask(); diffuseColor.rgb = mix(diffuseColor.rgb, uTrim, tM);")
      .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, .72, tM);")
      .replace("#include <metalnessmap_fragment>", "#include <metalnessmap_fragment>\nmetalnessFactor = mix(metalnessFactor, 0., tM);")
      .replace("#include <lights_physical_fragment>", "#include <lights_physical_fragment>\n#ifdef USE_CLEARCOAT\nmaterial.clearcoat *= 1. - tM;\n#endif")
  }
  const cache = new Map<string, ReturnType<typeof buildCar>>()
  /* model GLB: tải sẵn ngay khi tạo engine; xong thì thay xe vẽ bằng code nếu đang hiển thị */
  const glbScene = new Map<string, THREE.Object3D>(), glbSkin = new Map<string, THREE.Material>(), glbWait = new Map<string, Promise<void>>()
  const skinFor = (id: string, map: THREE.Texture | null) => {
    const m = new THREE.MeshPhysicalMaterial({ map, roughness: .5, metalness: 0, clearcoat: 1, clearcoatRoughness: .08, envMapIntensity: .8 })
    const D = GLB[id]
    const U = { uPaint: { value: M.paint.color }, uRef: { value: D.ref }, uKey: { value: new THREE.Vector4(...(D.key ?? [0, 0, 0]), D.key ? 1 : 0) }, uRoofG: { value: new THREE.Vector3(D.roof?.lum ?? 0, D.roof?.top ?? .2, D.roof ? 1 : 0) } }
    m.onBeforeCompile = sh => {
      Object.assign(sh.uniforms, SK, U, RF)
      sh.vertexShader = skinV(sh.vertexShader)
      sh.fragmentShader = "uniform vec3 uPaint; uniform float uRef; uniform vec3 uNew; uniform float uH; uniform float uBand; uniform float uOn; uniform float uGlow; uniform vec3 uGlowCol; uniform float uLine; uniform vec4 uRoofA; uniform vec4 uRoofB; uniform float uRoofMin; uniform vec4 uKey; uniform vec3 uRoofG; uniform float uRoofTop; varying float vSkinY; varying float vSkinNy; float pM;\n" + sh.fragmentShader
        .replace("#include <color_fragment>", `#include <color_fragment>
vec3 tx = diffuseColor.rgb; float mxc = max(tx.r, max(tx.g, tx.b)), mnc = min(tx.r, min(tx.g, tx.b));
float sat = (mxc - mnc) / max(mxc, 1e-4), gr = tx.g / max(tx.r, 1e-4);
pM = smoothstep(.72, .88, sat) * smoothstep(.06, .12, gr) * (1. - smoothstep(.34, .48, gr)) * step(tx.b, tx.g) * step(tx.g, tx.r);
if (uKey.w > .5) { float dk = length(vec2(gr, tx.b / max(tx.r, 1e-4)) - uKey.xy); pM = (1. - smoothstep(uKey.z * .55, uKey.z, dk)) * smoothstep(.006, .03, mxc); }
float shd = min(tx.r / uRef, 1.5);
float skM = smoothstep(uH - uBand, uH + uBand, vSkinY) * uOn;
vec3 pc = mix(uPaint, uNew, skM);
/* user 04/12: tông sơn đậm như xe thật — tăng bão hoà + hạ sáng nhẹ (ánh sáng môi trường + clearcoat làm sơn bạc màu) */
float pl = dot(pc, vec3(.2126, .7152, .0722)); pc = max(mix(vec3(pl), pc, 1.3), 0.) * mix(.8, .95, step(.75, pl));
diffuseColor.rgb = mix(tx, pc * shd, pM);
float lumT = dot(tx, vec3(.2126, .7152, .0722));
float rM = smoothstep(.3, .55, abs(vSkinNy)) * smoothstep(uRoofMin, uRoofMin + .04, vSkinY) * smoothstep(.12, .26, lumT) * (1. - pM);
float rL = lumT / .82;
if (uRoofG.z > .5) { rM = smoothstep(.8, .92, vSkinNy) * smoothstep(uRoofTop, uRoofTop + .03, vSkinY) * (1. - pM); rL = clamp(lumT / uRoofG.x, .55, 1.25); }
vec4 rf = mix(uRoofA, uRoofB, skM);
diffuseColor.rgb = mix(diffuseColor.rgb, rf.rgb * min(rL, 1.25), rM * rf.w);`)
        .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nroughnessFactor = mix(.62, .3, pM);")
        .replace("#include <metalnessmap_fragment>", "#include <metalnessmap_fragment>\nmetalnessFactor = mix(0., .35, pM);")
        .replace("#include <lights_physical_fragment>", "#include <lights_physical_fragment>\n#ifdef USE_CLEARCOAT\nmaterial.clearcoat *= pM * .7;\n#endif")
        .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\ntotalEmissiveRadiance += uGlowCol * (exp(-pow((vSkinY - uH) / (uBand * .55), 2.)) * uGlow + exp(-pow((vSkinY - uH) / (uBand * .07), 2.)) * uLine) * uOn * pM;")
    }
    return m
  }
  {
    const draco = new DRACOLoader().setDecoderPath("/vinclub-car/draco/")
    const loader = new GLTFLoader().setDRACOLoader(draco)
    for (const [id, { url }] of Object.entries(GLB)) glbWait.set(id, loader.loadAsync(url).then(gl => {
      let map: THREE.Texture | null = null
      gl.scene.traverse(o => { const m = (o as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined; if (m?.map) map = m.map })
      glbScene.set(id, gl.scene); glbSkin.set(id, skinFor(id, map))
      cache.delete(id); shots.forEach((_, k) => { if (k.startsWith(id + "|")) shots.delete(k) }); parts.forEach((_, k) => { if (k.startsWith(id + "|")) parts.delete(k) })
      if (carId === id && car) { const x = car.group.position.x; sc.remove(car.group); carId = ""; use(id); car.group.position.x = x; draw() }
    }).catch(e => { console.warn("[vinfast-3d] không tải được model", id, e) }))
  }
  const build = (id: string) => { const g = glbScene.get(id); return g ? buildGlb(g, glbSkin.get(id)!) : buildCar(id, M) }
  let car: ReturnType<typeof buildCar> | null = null, carId = ""
  const use = (id: string) => {
    if (carId === id && car) return
    if (car) sc.remove(car.group)
    car = cache.get(id) ?? build(id); cache.set(id, car); carId = id
    { const t = car.trimU; TU.uWheels.value.set(t.wheels[0], t.wheels[1]); TU.uR.value = t.R; TU.uRa.value = t.ra; TU.uL.value = t.L; TU.uBeltA.value = t.beltA; TU.uBeltB.value = t.beltB }
    car.group.position.x = 0; sc.add(car.group)
    { const bb = new THREE.Box3().setFromObject(car.group), h = bb.max.y - bb.min.y; RF.uRoofMin.value = bb.max.y - h * .2; RF.uRoofTop.value = bb.max.y - h * (GLB[id]?.roof?.top ?? .2) }
    contact.scale.set(car.L * 1.25, car.W * 1.5, 1); contact.position.x = 0; floor.scale.set(car.L * 2.3, car.L * 1.35, 1); ao.scale.set(car.L * 1.02, car.W * 1.12, 1)
    const rx = -car.L / 2
    chargerX = rx - .8; charger.position.set(chargerX, 0, car.W / 2 + .3); charger.rotation.y = .5 /* user 04/12: mặt xanh quay sang phải (về phía xe), hông tủ xám bên trái như ảnh trụ thật */
    roadW = car.W * 2.9; road.children[0].scale.y = roadW; blocks.forEach(o => { const { side, d } = o.userData as { side: number; d: number }; o.position.z = d < 0 ? side * (roadW / 2 + .2) : side * (roadW / 2 + .5 + d / 2) }); sideL.position.z = -roadW * .42; sideR.position.z = roadW * .42
    if (cable) sc.remove(cable)
    const a0 = new THREE.Vector3(rx - .6, .8, car.W / 2 + .67), a3 = new THREE.Vector3(rx + .34, car.beltRear - .05, car.W / 2 - .01)
    const curve = new THREE.CubicBezierCurve3(a0, new THREE.Vector3(a0.x, .05, a0.z + .3), new THREE.Vector3(a3.x - .3, .05, a3.z + .4), a3)
    cable = new THREE.Mesh(new THREE.TubeGeometry(curve, 40, .025, 8, false), dark); cable.visible = false; sc.add(cable)
  }
  let paintT = 1, skTop = 2, skBot = 0
  const endSkin = () => { if (paintT < 1 || SK.uOn.value) { M.paint.color.copy(SK.uNew.value); RF.uRoofA.value.copy(RF.uRoofB.value); SK.uOn.value = 0; SK.uGlow.value = 0; SK.uLine.value = 0; paintT = 1 } paintSwing = 0; ripple.visible = false }
  const setPaint = (spec: string, animate = false) => {
    endSkin()
    const [hex, roof] = spec.split("/"), rv = roofVec(roof, new THREE.Color(hex))
    RF.uRoofB.value.copy(rv)
    if (!animate || !car) { M.paint.color.set(hex); RF.uRoofA.value.copy(rv); return }
    const box = new THREE.Box3().setFromObject(car.group)
    SK.uNew.value.set(hex); SK.uGlowCol.value.copy(SK.uNew.value).lerp(new THREE.Color(1, 1, 1), .35)
    skTop = box.max.y + .35; skBot = box.min.y - .35; SK.uH.value = skTop; SK.uOn.value = 1; paintT = 0
  }

  let pose: Pose = { ...S0 }
  /* khung cảnh trụ sạc: xe ngắn (VF 3) giữ cỡ to, xe dài lùi máy ra cho vừa cả trụ lẫn mũi xe */
  const kcD = () => Math.max(KC.d, 2.25 * ((car?.L ?? 2.3) + 1.2))
  const draw = () => {
    const cp = Math.cos(pose.pitch), tx = pose.tx
    cam.position.set(tx + Math.sin(pose.yaw) * cp * pose.d, pose.ty + Math.sin(pose.pitch) * pose.d, Math.cos(pose.yaw) * cp * pose.d); cam.lookAt(tx, pose.ty, 0)
    r.render(sc, cam)
  }
  const resetDrive = () => { floor.visible = ao.visible = false; if (!car) return; car.wheels.forEach(w => { w.rotation.z = 0 }) /* user 04/12: mâm về góc gốc — khớp ảnh thẻ danh sách khi xe bay về */; car.group.position.x = 0; contact.position.x = 0; charger.visible = false; charger.position.x = chargerX; if (cable) cable.visible = false; road.visible = false; station.visible = false; canvas.style.maskImage = ""; canvas.style.setProperty("-webkit-mask-image", ""); setTall(false); (M.head as THREE.MeshStandardMaterial).emissiveIntensity = 1.4; canvas.style.opacity = "1" }

  /* ảnh tĩnh tư thế S0 cho thẻ danh sách / thẻ thông tin (cùng engine nên khớp từng điểm ảnh khi chuyển cảnh) */
  const shots = new Map<string, string>()
  const paintNow = (spec: string) => { const [h, r] = spec.split("/"); M.paint.color.set(h); const v = roofVec(r, M.paint.color); RF.uRoofA.value.copy(v); RF.uRoofB.value.copy(v) }
  const shot = (id: string, hex: string) => {
    const key = `${id}|${hex}`, hit = shots.get(key); if (hit) return hit
    const prev = { id: carId, pose, color: M.paint.color.clone(), ra: RF.uRoofA.value.clone(), rb: RF.uRoofB.value.clone(), x: car?.group.position.x ?? 0, ch: charger.visible, chx: charger.position.x, cab: cable?.visible ?? false }
    const skOn = SK.uOn.value; SK.uOn.value = 0
    use(id); paintNow(hex); pose = { ...S0 }; resetDrive(); draw()
    let url = canvas.toDataURL("image/webp", .92); if (!url.startsWith("data:image/webp")) url = canvas.toDataURL("image/png")
    shots.set(key, url)
    if (prev.id) { use(prev.id); M.paint.color.copy(prev.color); RF.uRoofA.value.copy(prev.ra); RF.uRoofB.value.copy(prev.rb); pose = prev.pose; if (car) { car.group.position.x = prev.x; contact.position.x = prev.x } charger.visible = prev.ch; charger.position.x = prev.chx; if (cable) cable.visible = prev.cab; SK.uOn.value = skOn; draw() }
    else SK.uOn.value = skOn
    return url
  }

  /* ảnh tách lớp cho xe trên thẻ thông tin (user 04/12: bánh phải lăn khi xe chạy): thân xe không bánh + từng bánh phía gần,
     kèm tâm/bán kính bánh theo tỉ lệ khung 390:300 để đặt chồng và xoay bằng CSS */
  type Parts = { body: string; wheels: { url: string; x: number; y: number; r: number }[] }
  const parts = new Map<string, Parts>()
  const shotParts = (id: string, hex: string): Parts => {
    const key = `${id}|${hex}`, hit = parts.get(key); if (hit) return hit
    const prev = { id: carId, pose, color: M.paint.color.clone(), ra: RF.uRoofA.value.clone(), rb: RF.uRoofB.value.clone(), x: car?.group.position.x ?? 0, ch: charger.visible, chx: charger.position.x }
    const skOn = SK.uOn.value; SK.uOn.value = 0
    use(id); paintNow(hex); pose = { ...S0 }; resetDrive()
    const c = car!, near = c.wheels.filter(w => (w.userData.near ?? w.userData.s) > 0)
    c.wheels.forEach(w => { w.visible = false }); draw()
    const body = canvas.toDataURL("image/png")
    /* chỉ vẽ bánh: ẩn mọi thứ khác */
    c.wheels.forEach(w => { w.visible = true })
    const hidden: THREE.Object3D[] = []
    sc.traverse(o => { if ((o as THREE.Mesh).isMesh && o.visible && !near.some(w => { let q: THREE.Object3D | null = o; while (q) { if (q === w) return true; q = q.parent } return false })) { o.visible = false; hidden.push(o) } })
    draw()
    const W = canvas.width, H = canvas.height, v = new THREE.Vector3(), v2 = new THREE.Vector3()
    const wheels = near.map(w => {
      w.getWorldPosition(v); v2.copy(v).add(new THREE.Vector3(0, c.R, 0))
      v.project(cam); v2.project(cam)
      const cx = (v.x + 1) / 2 * W, cy = (1 - v.y) / 2 * H, r = Math.hypot((v2.x - v.x) / 2 * W, (v2.y - v.y) / 2 * H) * 1.04
      const cv = document.createElement("canvas"); cv.width = cv.height = Math.ceil(r * 2)
      cv.getContext("2d")!.drawImage(canvas, cx - r, cy - r, r * 2, r * 2, 0, 0, r * 2, r * 2)
      return { url: cv.toDataURL("image/png"), x: cx / W, y: cy / H, r: r / W }
    }).sort((a, b) => a.x - b.x)
    hidden.forEach(o => { o.visible = true })
    const out = { body, wheels }; parts.set(key, out)
    if (prev.id) { use(prev.id); M.paint.color.copy(prev.color); RF.uRoofA.value.copy(prev.ra); RF.uRoofB.value.copy(prev.rb); pose = prev.pose; if (car) { car.group.position.x = prev.x; contact.position.x = prev.x } charger.visible = prev.ch; charger.position.x = prev.chx }
    SK.uOn.value = skOn; draw()
    return out
  }

  /* ── vòng lặp: bay (chuyển cảnh) hoặc chi tiết (theo cuộn + kéo xoay) ── */
  type Fly = { t0: number; dur: number; from: Box; to: Box; p0: Pose; p1: Pose; place: (b: Box) => void; done: () => void }
  let fly: Fly | null = null, mode: "idle" | "fly" | "detail" = "idle", raf = 0, last = 0
  let scroller: HTMLElement | null = null, host: HTMLElement | null = null
  let side = 1, dragYaw = 0, dragPitch = 0, vel = 0, drag = false, px = 0, py = 0, lastOff = 0, scrollY = 0
  const tick = (now: number) => {
    raf = 0
    const dt = Math.min(.05, (now - (last || now)) / 1000); last = now
    if (paintT < 1) { paintT = Math.min(1, paintT + dt / 1.45); const e = .5 - .5 * Math.cos(Math.PI * paintT); SK.uH.value = skTop + (skBot - skTop) * e; /* user 04/12 "ấn tượng hơn, như html": mép sáng như html + tia quét mảnh; ốp nhựa không sáng nên không nháy viền */
      const sw = Math.sin(Math.PI * paintT); SK.uGlow.value = .38 * sw * (1 - .5 * paintT); SK.uLine.value = 1.1 * sw * (1 - .6 * paintT)
      /* user 04/12: xe đứng yên khi đổi màu (bỏ xoay khoe màu) */
      /* sóng màu mới lan trên mặt đất */
      if (car) { const u = cl((paintT - .42) / .58); ripple.visible = u > 0 && u < 1; /* lan ra sau khi màu đã quét gần hết xe */ ripple.position.x = car.group.position.x; ripple.scale.setScalar(Math.max(car.L, car.W * 1.6) * (.7 + .75 * (1 - Math.pow(1 - u, 3)))); rippleM.opacity = .75 * Math.sin(Math.PI * u); rippleM.color.copy(SK.uGlowCol.value) /* màu mới pha sáng: màu tối không thành vệt bóng đen */ }
      if (paintT >= 1) endSkin() }
    if (mode === "fly" && fly) {
      floor.visible = ao.visible = false
      const u = cl((now - fly.t0) / fly.dur), e = ease(u), f = fly
      pose = lerpPose(f.p0, f.p1, e)
      f.place({ x: f.from.x + (f.to.x - f.from.x) * e, y: f.from.y + (f.to.y - f.from.y) * e, w: f.from.w + (f.to.w - f.from.w) * e, h: f.from.h + (f.to.h - f.from.h) * e })
      draw()
      if (u >= 1) { fly = null; mode = "idle"; f.done() }
    } else if (mode === "detail" && car) {
      const y = scroller?.scrollTop ?? 0
      if (y > 0 && (dragYaw || dragPitch)) { pose.yaw -= Math.round((pose.yaw - S1.yaw) / (Math.PI * 2)) * Math.PI * 2; dragYaw = 0; dragPitch = 0; vel = 0; drag = false }
      if (!drag && Math.abs(vel) > .0001) { dragYaw += vel; vel *= .92 }
      scrollY = y
      /* user 04/12: 4 cảnh thông số — sạc (trụ sạc) → nhìn từ trên (kích thước) → chính diện (công suất) → ngang hông (không gian),
         rồi xe chạy đi, thẻ giá hiện lên. Mốc cuộn khớp với CarDetail (SCENE_Y) */
      const p1 = sm(cl(y / 170)), pc = sm(cl((y - 30) / 150)), pco = sm(cl((y - 450) / 130))
      { const fv = 1 - sm(cl(y / 110)); floor.visible = ao.visible = fv > .001; floorM.opacity = fv; aoM.opacity = fv; floor.position.x = ao.position.x = car.group.position.x }
      const q1 = sm(cl((y - 470) / 170)), q2 = sm(cl((y - 880) / 170))
      const p2 = cl((y - 1420) / 170), fade = sm(cl((y - 1540) / 80)), k = Math.min(1, dt * 6)
      const kc = { ...KC, d: kcD() }
      /* user 04/12 (ref ý tưởng): cảnh kích thước nhìn từ trên, xe dựng dọc, đầu xe hướng xuống; cảnh sức mạnh góc 3/4 trước */
      const TOP: Pose = { yaw: Math.PI / 2, pitch: 1.2, ty: .25, d: Math.max(10.5, car.L * 4.3), tx: 0 }
      const Q34: Pose = { yaw: .82, pitch: .16, ty: .78, d: Math.max(6.4, car.L * 2.15), tx: 0 }
      const mix = (a: Pose, b: Pose, t: number): Pose => ({ yaw: a.yaw + (b.yaw - a.yaw) * t, pitch: a.pitch + (b.pitch - a.pitch) * t, ty: a.ty + (b.ty - a.ty) * t, d: a.d + (b.d - a.d) * t, tx: a.tx + (b.tx - a.tx) * t })
      const hero: Pose = { yaw: S1.yaw + dragYaw + paintSwing * (1 - p1), pitch: Math.max(.02, Math.min(.5, S1.pitch + dragPitch)), ty: S1.ty, d: S1.d, tx: 0 }
      let tg = mix(hero, kc, p1)
      if (q1 > 0) tg = mix(tg, TOP, q1)
      if (q2 > 0) tg = mix(tg, Q34, q2)
      /* xe chạy đi: camera về lại góc ngang để xe chạy ra bên phải */
      const q3 = sm(cl((y - 1250) / 180)); /* user 04/12 (giật khi cuộn lên): xoay camera trải dài hơn */ if (q3 > 0) tg = mix(tg, { ...kc, tx: 0, d: Math.max(7.6, car.L * 2.5) }, q3)
      pose = mix(pose, tg, k)
      const hw = host?.offsetWidth || CW, s2 = 1 - .06 * p1
      canvas.style.transform = `translate3d(0,${(205 * p1 * hw / CW).toFixed(1)}px,0) scale(${s2.toFixed(4)})`
      /* trụ sạc trượt vào từ bên trái (cảnh sạc), sang cảnh kích thước thì trượt ra lại */
      charger.visible = pc > 0 && pco < 1; charger.position.x = chargerX - 4.2 * (1 - pc) - 4.2 * pco
      /* trạm sạc phía sau: mọc lên cùng trụ, hạ xuống khi camera lên cảnh phố */
      /* user 04/12: giữ nguyên kích thước — bối cảnh chỉ hiện/mờ dần; trụ sau trượt vào/ra bên phải như trụ trước trượt bên trái */
      const sv = sm(cl((y - 40) / 170)) * (1 - sm(cl((y - 420) / 110)))
      station.visible = pc > 0 && pco < 1
      if (station.visible) {
        station.position.x = chargerX + 1.9
        stFade.forEach(m => { m.opacity = sv; m.depthWrite = sv > .98 }); stPadMats.forEach((m, i) => { m.opacity = sv * (i ? .9 : .75) })
        if (ch2) ch2.position.x = 1.6 + 4.2 * (1 - pc) + 4.6 * pco
      }
      /* mặt đường + vạch chạy + vòng sóng: chỉ ở cảnh kích thước; bánh xe lăn theo tốc độ vạch */
      const rv = sm(cl((y - 540) / 110)) * (1 - sm(cl((y - 1250) / 150))) /* user 04/12: cảnh kích thước + sức mạnh */
      road.visible = rv > 0
      setTall(sm(cl((y - 470) / 170)) * (1 - sm(cl((y - 1250) / 150)))) /* nới khung cùng nhịp camera nâng lên */
      /* mép vùng vẽ mờ dần để mặt đường / vòng sóng không bị cắt thành khung chữ nhật */
      /* mép vùng vẽ mờ dần — chuyển liên tục: đầu trang (không mờ) → trạm sạc → đường phố, không nhảy cấp */
      const m1 = pc, m2 = tall, ln = (a: number, b: number, t: number) => a + (b - a) * t, f = (v: number) => v.toFixed(1)
      const va = 0, vt = f(ln(0, 6, m2)), vb = f(ln(ln(0, 22, m1), 34, m2)), vc = f(ln(ln(100, 80, m1), 68, m2)), vd = f(ln(100, 96, m2))
      const ha = f(ln(ln(0, 7, m1), 8, m2)), hb = f(ln(ln(100, 93, m1), 92, m2))
      const mk = m1 + m2 < .001 ? "" : `linear-gradient(to bottom,transparent ${va}%,transparent ${vt}%,#000 ${vb}%,#000 ${vc}%,transparent ${vd}%),linear-gradient(to right,transparent 0,#000 ${ha}%,#000 ${hb}%,transparent 100%)`
      if (canvas.style.maskImage !== mk) { canvas.style.maskImage = mk; canvas.style.setProperty("-webkit-mask-image", mk); canvas.style.setProperty("mask-composite", mk ? "intersect" : ""); canvas.style.setProperty("-webkit-mask-composite", mk ? "source-in" : "") }
      if (rv > 0) {
        const v = 2.6 /* đơn vị cảnh / giây */
        dash.offset.x = (dash.offset.x + dt * v / 1.6) % 1
        roadMats.forEach((m, i) => { m.opacity = rv * (i === 0 ? .8 : 1) })
        const tt = now / 1000, R0 = car.L * .6
        rings.forEach((o, i) => { const ph = ((tt / 2.6) + i / 3) % 1; o.scale.setScalar(R0 * (.35 + .9 * ph)); ringM[i].opacity = rv * .6 * Math.sin(Math.PI * ph) ** 1.2 })
        car.wheels.forEach(w => { w.rotation.z -= v * dt * rv / car!.R * w.userData.s })
        /* thành phố chạy lùi cùng tốc độ vạch; nhà mọc lên khi vào cảnh */
        const grow = sm(cl(rv * 1.25))
        /* góc 3/4: dãy phía camera (+z) hạ xuống để không che xe, chỉ còn dãy phía sau */
        /* dãy phía camera (+z): chỉ mọc khi camera đã lên cao (theo tư thế thật, kể cả độ trễ) — không chắn giữa camera và xe lúc đang nâng; góc 3/4 hạ xuống */
        const near = sm(cl((pose.pitch - .75) / .35)) * (1 - .92 * q2)
        blocks.forEach((o, i) => { const u = o.userData as { x: number; side: number }; u.x -= v * dt; if (u.x < -SPAN / 2) u.x += SPAN; o.position.x = u.x; o.scale.y = Math.max(.001, sm(cl(grow * 1.4 - (i % 7) * .05)) * (u.side > 0 ? near : 1)) })
      }
      /* cảnh sức mạnh: đèn pha bừng sáng */
      const fr = sm(cl((y - 960) / 90)) * (1 - sm(cl((y - 1250) / 150)));
      (M.head as THREE.MeshStandardMaterial).emissiveIntensity = 1.4 + 3.2 * fr
      /* xuống: xe chạy ra bên phải · lên lại: xe chạy từ bên trái tới (luôn tiến về trước) */
      if (p2 >= .999) side = -1; else if (p2 <= 0) side = 1
      const off = side * 9 * p2 * p2; car.group.position.x = off; contact.position.x = off
      const dd = off - lastOff; lastOff = off; if (Math.abs(dd) < 2) car.wheels.forEach(w => { w.rotation.z -= dd / car!.R * w.userData.s })
      canvas.style.opacity = String(1 - fade)
      draw()
    }
    if (mode !== "idle" || paintT < 1) raf = requestAnimationFrame(tick)
    else if (paintT >= 1 && mode === "idle") last = 0
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick) }
  /* kéo ngang để xoay 360° (vùng kéo do trang chi tiết cấp, touch-action: pan-y để vuốt dọc vẫn cuộn trang) */
  const bindDrag = (el: HTMLElement) => {
    const down = (e: PointerEvent) => { if (mode !== "detail" || scrollY > 40) return; drag = true; px = e.clientX; py = e.clientY; vel = 0; try { el.setPointerCapture(e.pointerId) } catch {} }
    const move = (e: PointerEvent) => { if (!drag) return; const dx = e.clientX - px, dy = e.clientY - py; px = e.clientX; py = e.clientY; dragYaw -= dx * .012; vel = -dx * .012; /* user 05/12 "xoay 3D sai hướng": xe theo ngón tay */ dragPitch = Math.max(-.1, Math.min(.35, dragPitch + dy * .004)) }
    const up = () => { drag = false }
    el.addEventListener("pointerdown", down); el.addEventListener("pointermove", move); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up)
    return () => { el.removeEventListener("pointerdown", down); el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up) }
  }

  const placeAbs = (b: Box) => Object.assign(canvas.style, { left: `${b.x}px`, top: `${b.y}px`, width: `${b.w}px`, height: `${b.h}px` })
  return {
    canvas, shot, shotParts, bindDrag,
    /* model GLB của xe đã sẵn sàng (hoặc xe không có GLB / tải lỗi) */
    ready: (id: string) => glbWait.get(id) ?? Promise.resolve(),
    peekParts: (id: string, hex: string) => parts.get(`${id}|${hex}`) ?? null,
    peek: (id: string, hex: string) => shots.get(`${id}|${hex}`) ?? null,
    docked: () => canvas.dataset.mode === "dock" && canvas.isConnected,
    /* nạp xe + màu, đặt tư thế */
    load(id: string, hex: string, p: Pose = S0) { use(id); setPaint(hex); pose = { ...p }; resetDrive(); dragYaw = dragPitch = vel = 0; lastOff = 0; side = 1 },
    setColor(hex: string) { setPaint(hex, true); kick() },
    /* widget "Xe dành cho bạn" (tab Mua sắm, user 05/12): chỉ đổi góc nhìn, giữ màu đang quét */
    setPose(p: Pose) { pose = { ...p } },
    pose: () => ({ ...pose }),
    /* thả nổi canvas trong lớp phủ (toạ độ theo khung .vf) */
    float(overlay: HTMLElement, b: Box) { mode = mode === "detail" ? "idle" : mode; canvas.style.transform = ""; canvas.style.pointerEvents = "none"; canvas.dataset.mode = "float"; overlay.appendChild(canvas); placeAbs(b); draw() },
    fly(from: Box, to: Box, p1: Pose, dur: number, delay = 0) {
      return new Promise<void>(res => { const p0 = { ...pose }; mode = "fly"; fly = { t0: performance.now() + delay * 1000, dur: dur * 1000, from, to, p0, p1, place: placeAbs, done: res }; resetDrive(); kick() })
    },
    /* gắn vào sân khấu trang chi tiết: canvas lấp đầy hộp, chạy theo cuộn */
    dock(h: HTMLElement, sc2: HTMLElement) { host = h; scroller = sc2; canvas.dataset.mode = "dock"; Object.assign(canvas.style, { left: "0", top: "0", width: "100%", height: "100%" }); h.appendChild(canvas); mode = "detail"; last = 0; kick() },
    undock() { side = 1; lastOff = 0; if (mode === "detail") mode = "idle"; drag = false; dragYaw = dragPitch = vel = 0; pose.yaw -= Math.round(pose.yaw / (Math.PI * 2)) * Math.PI * 2; resetDrive(); canvas.style.transform = "" },
    hide() { mode = "idle"; fly = null; canvas.remove() },
    render: draw,
  }
}
