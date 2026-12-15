/** Guilloché rosette from Pattern Lab · "Ấn tinh hoa" (mode 07), frozen at t=0 with the lab defaults (density 66 · size 52 · spread 44). */
const COUNT = 22, WAVES = 12, CX = 330, CY = 150, RADIUS = 150, AMPLITUDE = 40, STEPS = 720;
const paths = Array.from({ length: COUNT }, (_, i) => {
  const v = i / COUNT;
  let d = "";
  for (let j = 0; j <= STEPS; j++) {
    const theta = j / STEPS * Math.PI * 2;
    const r = RADIUS + Math.sin(theta * WAVES + v * Math.PI * 2) * AMPLITUDE;
    d += `${j ? "L" : "M"}${(CX + Math.cos(theta) * r).toFixed(1)},${(CY + Math.sin(theta) * r).toFixed(1)}`;
  }
  return { d: d + "Z", opacity: .35 + Math.sin(v * Math.PI) * .55 };
});
export function GuillochePattern() {
  return <svg className="gold-foil-pattern gold-guilloche" viewBox="0 0 480 370" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth=".8">{paths.map((p, i) => <path key={i} d={p.d} opacity={p.opacity} />)}</g></svg>;
}
