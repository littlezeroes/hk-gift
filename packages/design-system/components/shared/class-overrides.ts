/** Legacy class interpretation retained for existing TextButton adapters. */
import type * as React from 'react';

const TEXT_SIZE = /^text-(xs|sm|base|md|lg|xl|\d+xl|\[\d|\[length)/;
const TEXT_NOT_COLOR = /^text-(left|right|center|justify|start|end|wrap|nowrap|balance|pretty|ellipsis|clip)$/;
const FONT_WEIGHT = /^font-(thin|extralight|light|normal|medium|semibold|bold|extrabold|black|\[\d)/;
const DISPLAY: Record<string, string> = {
  block: 'block',
  inline: 'inline',
  'inline-block': 'inline-block',
  flex: 'flex',
  'inline-flex': 'inline-flex',
  grid: 'grid',
  hidden: 'none',
};
const POSITION = new Set(['static', 'fixed', 'absolute', 'relative', 'sticky']);
const JUSTIFY: Record<string, string> = {
  start: 'flex-start',
  end: 'flex-end',
  center: 'center',
  between: 'space-between',
  around: 'space-around',
  evenly: 'space-evenly',
  stretch: 'stretch',
};
const ITEMS: Record<string, string> = {
  start: 'flex-start',
  end: 'flex-end',
  center: 'center',
  baseline: 'baseline',
  stretch: 'stretch',
};

/** Legacy TextButton compatibility only; new Button callers use the semantic contract. */
export function dlsClassOverrides(className: string | undefined) {
  const style: Record<string, string | number | undefined> = {};
  let font = false;
  let color = false;
  if (!className) return { style: style as React.CSSProperties, font, color };
  let padAll = false,
    padX = false,
    padY = false;
  for (const raw of className.split(/\s+/)) {
    if (!raw || /^[^[]*:|\]:/.test(raw)) continue; // variant-prefixed utility
    const t = raw.replace(/^!/, '');
    if (/^-?p-/.test(t)) padAll = true;
    else if (/^-?p[xlrse]-/.test(t)) padX = true;
    else if (/^-?p[ytb]-/.test(t)) padY = true;
    else if (/^gap-/.test(t)) style.gap = undefined;
    else if (/^max-w-/.test(t)) style.maxWidth = undefined;
    else if (/^(h|size)-/.test(t)) style.height = undefined;
    else if (/^typo-/.test(t)) {
      font = true;
      Object.assign(style, {
        fontFamily: undefined,
        fontSize: undefined,
        fontWeight: undefined,
        lineHeight: undefined,
        letterSpacing: undefined,
      });
    } else if (TEXT_SIZE.test(t)) {
      font = true;
      style.fontSize = undefined;
      style.lineHeight = undefined;
    } else if (/^text-/.test(t) && !TEXT_NOT_COLOR.test(t)) {
      color = true;
      style.color = undefined;
    } else if (FONT_WEIGHT.test(t)) {
      font = true;
      style.fontWeight = undefined;
    } else if (/^font-/.test(t)) {
      font = true;
      style.fontFamily = undefined;
    } else if (/^leading-/.test(t)) {
      font = true;
      style.lineHeight = undefined;
    } else if (/^tracking-/.test(t)) {
      font = true;
      style.letterSpacing = undefined;
    } else if (t in DISPLAY) style.display = DISPLAY[t];
    else if (POSITION.has(t)) style.position = t;
    else if (/^justify-/.test(t) && JUSTIFY[t.slice(8)]) style.justifyContent = JUSTIFY[t.slice(8)];
    else if (/^items-/.test(t) && ITEMS[t.slice(6)]) style.alignItems = ITEMS[t.slice(6)];
    else if (/^whitespace-/.test(t)) style.whiteSpace = t.slice(11);
  }
  if (padAll || padX || padY) {
    style.padding = undefined;
  }
  return { style: style as React.CSSProperties, font, color };
}
