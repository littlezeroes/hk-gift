/* Validates W3C palette paths for color publishers and tests; writes nothing.
 * Implements ARCHITECTURE §3.2 rules 7–8, including owner and purpose names. */

export const palettePathPattern =
  /^palette\.(bank\.[a-z0-9-]+|[a-z][a-z0-9-]*(\.(0|25|50|75|925|950|975|1000|[1-9]00|[1-9]50))?)$/;

export function validatePalettePath(path) {
  if (!palettePathPattern.test(path)) {
    throw new Error(`Invalid palette path: ${path}`);
  }
}
