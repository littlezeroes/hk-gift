/* Reads W3C color objects and resolves mode references for publishers and checks.
 * Writes nothing; implements ARCHITECTURE §3.1 and §4.5 shared source logic. */
import { createResolver } from './source.mjs';
export { collect } from './source.mjs';
function applyAlpha(value, token, mode) {
  const alpha = token.$extensions?.vp?.alpha?.[mode];
  if (alpha === undefined) {
    return value;
  }
  return (
    value.slice(0, 7) +
    Math.round(alpha * 255)
      .toString(16)
      .padStart(2, '0')
  );
}
export function resolveColor(tokens, path, mode, seen = []) {
  return createResolver(tokens, (value) => value, applyAlpha)(path, mode, seen);
}
