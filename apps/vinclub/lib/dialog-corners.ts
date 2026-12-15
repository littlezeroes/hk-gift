// Synced from Native DLS: radius.card and componentTokens.squircle.cornerSmoothing.
export const DIALOG_CARD_RADIUS = 16;
/*
 Figma corner smoothing ("iOS squircle") as an SVG path — the algorithm of figma-squircle (MIT).
 RN borderRadius draws circular corners only; Figma's Uploader uses cornerSmoothing 0.6.
 The path starts at the top edge, (w − p, 0), and runs clockwise.
*/
// RA-03: the one corner-smoothing value; components import it, never redefine it.
export const FIGMA_SMOOTHING = 0.6; // figma: cornerSmoothing 0.6 (iOS squircle) on Label 63:1636, TextField 3667:2679, Uploader 5153:24173, Dialog 63:1547 …

const rad = (d: number) => (d * Math.PI) / 180;

export function squirclePath(w: number, h: number, radius: number, smoothing: number): string {
  const budget = Math.min(w, h) / 2;
  const s = Math.min(smoothing, budget / radius - 1);
  const p = Math.min((1 + smoothing) * radius, budget);
  const arcMeasure = 90 * (1 - s);
  const arc = Math.sin(rad(arcMeasure / 2)) * radius * Math.SQRT2;
  const alpha = (90 - arcMeasure) / 2;
  const p34 = radius * Math.tan(rad(alpha / 2));
  const beta = 45 * s;
  const c = p34 * Math.cos(rad(beta));
  const d = c * Math.tan(rad(beta));
  const b = (p - arc - c - d) / 3;
  const a = 2 * b;
  const r = radius;
  const f = (n: number) => +n.toFixed(4);
  return [
    `M${f(w - p)} 0`,
    `c${f(a)} 0 ${f(a + b)} 0 ${f(a + b + c)} ${f(d)}`, `a${r} ${r} 0 0 1 ${f(arc)} ${f(arc)}`, `c${f(d)} ${f(c)} ${f(d)} ${f(b + c)} ${f(d)} ${f(a + b + c)}`,
    `L${w} ${f(h - p)}`,
    `c0 ${f(a)} 0 ${f(a + b)} ${f(-d)} ${f(a + b + c)}`, `a${r} ${r} 0 0 1 ${f(-arc)} ${f(arc)}`, `c${f(-c)} ${f(d)} ${f(-(b + c))} ${f(d)} ${f(-(a + b + c))} ${f(d)}`,
    `L${f(p)} ${h}`,
    `c${f(-a)} 0 ${f(-(a + b))} 0 ${f(-(a + b + c))} ${f(-d)}`, `a${r} ${r} 0 0 1 ${f(-arc)} ${f(-arc)}`, `c${f(-d)} ${f(-c)} ${f(-d)} ${f(-(b + c))} ${f(-d)} ${f(-(a + b + c))}`,
    `L0 ${f(p)}`,
    `c0 ${f(-a)} 0 ${f(-(a + b))} ${f(d)} ${f(-(a + b + c))}`, `a${r} ${r} 0 0 1 ${f(arc)} ${f(-arc)}`, `c${f(c)} ${f(-d)} ${f(b + c)} ${f(-d)} ${f(a + b + c)} ${f(-d)}`,
    'Z',
  ].join(' ');
}
