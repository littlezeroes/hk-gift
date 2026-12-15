/* Normalises shipped color literals for parity checks; writes nothing.
 * Implements ARCHITECTURE §3.2 and §4.5 value normalisation. */
export function colorKey(value) {
  let normalizedColor = value.trim().toLowerCase();
  if (normalizedColor === 'transparent') {
    normalizedColor = '#00000000';
  }
  if (normalizedColor === 'white') {
    normalizedColor = '#ffffff';
  }
  if (normalizedColor === 'black') {
    normalizedColor = '#000000';
  }
  if (/^#[\da-f]{3,4}$/.test(normalizedColor)) {
    normalizedColor = '#' + [...normalizedColor.slice(1)].map((character) => character + character).join('');
  }
  if (/^#[\da-f]{6}([\da-f]{2})?$/.test(normalizedColor)) {
    const rgb = [1, 3, 5].map((offset) => parseInt(normalizedColor.slice(offset, offset + 2), 16));
    return [...rgb, normalizedColor.length === 9 ? parseInt(normalizedColor.slice(7), 16) / 255 : 1].join(
      ','
    );
  }
  const rgba = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/.exec(
    normalizedColor
  );
  return rgba ? [...rgba.slice(1, 4).map(Number), Number(rgba[4] ?? 1)].join(',') : null;
}
export const literals = (value) =>
  value.match(
    /#[\da-f]{8}\b|#[\da-f]{6}\b|#[\da-f]{4}\b|#[\da-f]{3}\b|rgba?\([^()]+\)|\btransparent\b|\bwhite\b|\bblack\b/gi
  ) ?? [];
