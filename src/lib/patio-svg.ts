/**
 * Renders a plan-view drawing of a patio as an SVG string.
 * Shared by the server (static preview) and the browser (live designer).
 * This is a conceptual visualization, not a construction drawing.
 */
export interface PatioDrawing {
  width: number; // depth away from house (ft)
  length: number; // along the house (ft)
  finish: 'broom' | 'stamped';
  pattern?: string;
  color?: string; // hex
  border?: boolean;
  removal?: boolean;
  firePit?: boolean;
  steps?: number | 'custom';
  label?: string;
}

const VB_W = 800;
const VB_H = 640;

function shade(hex: string, amt: number) {
  const n = parseInt(hex.replace('#', ''), 16);
  const r = Math.max(0, Math.min(255, ((n >> 16) & 255) + amt));
  const g = Math.max(0, Math.min(255, ((n >> 8) & 255) + amt));
  const b = Math.max(0, Math.min(255, (n & 255) + amt));
  return `rgb(${r},${g},${b})`;
}

/** Pattern tiles drawn in feet; `s` = pixels per foot. */
function patternDef(id: string, pattern: string, s: number, line: string) {
  const sw = Math.max(0.6, Math.min(1.6, s * 0.06));
  const st = `fill="none" stroke="${line}" stroke-width="${sw}"`;
  switch (pattern) {
    case 'ashlar-slate': {
      const t = 4 * s;
      const r = (x: number, y: number, w: number, h: number) => `<rect x="${x * s}" y="${y * s}" width="${w * s}" height="${h * s}" ${st}/>`;
      return `<pattern id="${id}" width="${t}" height="${t}" patternUnits="userSpaceOnUse">${r(0, 0, 2, 2)}${r(2, 0, 2, 1)}${r(2, 1, 1, 1)}${r(3, 1, 1, 1)}${r(0, 2, 1, 2)}${r(1, 2, 1, 1)}${r(1, 3, 1, 1)}${r(2, 2, 2, 2)}</pattern>`;
    }
    case 'seamless-slate': {
      const t = 6 * s;
      return `<pattern id="${id}" width="${t}" height="${t}" patternUnits="userSpaceOnUse"><path d="M${0.4 * s} ${1.2 * s} l${0.8 * s} ${0.3 * s} l${0.5 * s} -${0.2 * s} M${3 * s} ${4 * s} l${0.9 * s} ${0.5 * s} l${0.6 * s} ${0.4 * s} M${4.2 * s} ${0.8 * s} l${0.5 * s} ${0.6 * s} M${1.2 * s} ${4.6 * s} l${0.7 * s} -${0.3 * s}" ${st} opacity="0.7"/></pattern>`;
    }
    case 'random-stone': {
      const t = 5 * s;
      const p = (pts: number[][]) => `<polygon points="${pts.map(([x, y]) => `${x * s},${y * s}`).join(' ')}" ${st}/>`;
      return `<pattern id="${id}" width="${t}" height="${t}" patternUnits="userSpaceOnUse">${p([[0, 0], [2.2, 0], [2.5, 1.6], [0.9, 2.2], [0, 1.8]])}${p([[2.2, 0], [5, 0], [5, 1.4], [3.6, 2.1], [2.5, 1.6]])}${p([[0, 1.8], [0.9, 2.2], [1.6, 3.6], [0.8, 5], [0, 5]])}${p([[0.9, 2.2], [2.5, 1.6], [3.6, 2.1], [3.3, 3.7], [1.6, 3.6]])}${p([[3.6, 2.1], [5, 1.4], [5, 3.9], [3.3, 3.7]])}${p([[1.6, 3.6], [3.3, 3.7], [5, 3.9], [5, 5], [0.8, 5]])}</pattern>`;
    }
    case 'wood-plank': {
      const w = 12 * s;
      const h = 2 * s;
      return `<pattern id="${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse"><path d="M0 0 H${w} M0 ${s * 0.5} H${w} M0 ${s} H${w} M0 ${s * 1.5} H${w} M${2 * s} 0 v${s * 0.5} M${7 * s} ${s * 0.5} v${s * 0.5} M${4 * s} ${s} v${s * 0.5} M${10 * s} ${s * 1.5} v${s * 0.5}" ${st}/></pattern>`;
    }
    case 'cobblestone': {
      const c = 0.75 * s;
      const t = 1.5 * s;
      return `<pattern id="${id}" width="${t}" height="${t}" patternUnits="userSpaceOnUse"><rect x="${c * 0.08}" y="${c * 0.08}" width="${c * 0.84}" height="${c * 0.84}" rx="${c * 0.2}" ${st}/><rect x="${c * 1.08}" y="${c * 0.08}" width="${c * 0.84}" height="${c * 0.84}" rx="${c * 0.2}" ${st}/><rect x="${c * 0.58}" y="${c * 1.08}" width="${c * 0.84}" height="${c * 0.84}" rx="${c * 0.2}" ${st}/><rect x="${-c * 0.42}" y="${c * 1.08}" width="${c * 0.84}" height="${c * 0.84}" rx="${c * 0.2}" ${st}/><rect x="${c * 1.58}" y="${c * 1.08}" width="${c * 0.84}" height="${c * 0.84}" rx="${c * 0.2}" ${st}/></pattern>`;
    }
    case 'large-stone': {
      const t = 8 * s;
      const p = (pts: number[][]) => `<polygon points="${pts.map(([x, y]) => `${x * s},${y * s}`).join(' ')}" ${st}/>`;
      return `<pattern id="${id}" width="${t}" height="${t}" patternUnits="userSpaceOnUse">${p([[0, 0], [4.5, 0], [4, 3.2], [0, 3.6]])}${p([[4.5, 0], [8, 0], [8, 4.2], [4, 3.2]])}${p([[0, 3.6], [4, 3.2], [3.4, 8], [0, 8]])}${p([[4, 3.2], [8, 4.2], [8, 8], [3.4, 8]])}</pattern>`;
    }
    default: {
      // broom: fine lines perpendicular to the house
      const t = Math.max(3, s * 0.35);
      return `<pattern id="${id}" width="${t}" height="${t}" patternUnits="userSpaceOnUse"><path d="M0 ${t / 2} H${t}" stroke="${line}" stroke-width="0.5" opacity="0.5"/></pattern>`;
    }
  }
}

function esc(s: string) {
  return s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
}

export function renderPatioSvg(d: PatioDrawing, uid = 'p'): string {
  const length = Math.max(1, d.length);
  const width = Math.max(1, d.width);
  const steps = typeof d.steps === 'number' ? Math.max(0, Math.min(5, d.steps)) : d.steps === 'custom' ? 2 : 0;

  const houseH = 64;
  const stepDepth = steps ? steps * 1.0 : 0; // ~12" tread each, in ft
  const padL = 70, padR = 110, padB = 96;
  const availW = VB_W - padL - padR;
  const availH = VB_H - houseH - 24 - padB;
  const s = Math.min(availW / length, availH / (width + stepDepth));
  const pw = length * s;
  const ph = width * s;
  const x0 = padL + (availW - pw) / 2;
  const stepsH = stepDepth * s;
  const y0 = houseH + 24 + stepsH;

  const color = d.color || '#b4b2ad';
  const line = shade(color, -70);
  const pid = `${uid}-pat`;
  const pattern = d.finish === 'stamped' ? d.pattern || 'ashlar-slate' : 'broom';

  const parts: string[] = [];
  parts.push(`<defs>${patternDef(pid, pattern, s, line)}<pattern id="${uid}-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V10" stroke="#9aa5b5" stroke-width="1"/></pattern></defs>`);

  // ground
  parts.push(`<rect width="${VB_W}" height="${VB_H}" fill="#e9ece4"/>`);
  // house
  parts.push(`<rect x="0" y="0" width="${VB_W}" height="${houseH}" fill="#1f242c"/><rect x="0" y="0" width="${VB_W}" height="${houseH}" fill="url(#${uid}-hatch)" opacity="0.35"/>`);
  parts.push(`<text x="24" y="${houseH / 2 + 5}" fill="#c6cedb" font-family="IBM Plex Mono, monospace" font-size="13" letter-spacing="2">HOUSE</text>`);
  const doorW = Math.min(6 * s, 90);
  const doorX = x0 + pw / 2 - doorW / 2;
  parts.push(`<rect x="${doorX}" y="${houseH - 6}" width="${doorW}" height="6" fill="#ff7f45"/><text x="${doorX + doorW / 2}" y="${houseH - 14}" fill="#c6cedb" font-family="IBM Plex Mono, monospace" font-size="11" text-anchor="middle" letter-spacing="1.5">DOOR</text>`);

  // removal outline (marking paint)
  if (d.removal) {
    const o = 10;
    parts.push(`<rect x="${x0 - o}" y="${y0 - o}" width="${pw + o * 2}" height="${ph + o * 2}" fill="none" stroke="#ff7f45" stroke-width="2.5" stroke-dasharray="10 7"/>`);
    parts.push(`<text x="${x0 - o}" y="${y0 + ph + o + 18}" fill="#b3411a" font-family="IBM Plex Mono, monospace" font-size="11" letter-spacing="1.5">REMOVE EXISTING CONCRETE</text>`);
  }

  // steps
  if (steps) {
    const sw = Math.min(pw * 0.5, Math.max(doorW + 2 * s, 5 * s));
    const sx = x0 + pw / 2 - sw / 2;
    const tread = stepsH / steps;
    for (let i = 0; i < steps; i++) {
      parts.push(`<rect x="${sx}" y="${houseH + 24 + i * tread - (i === 0 ? 24 : 0)}" width="${sw}" height="${tread + (i === 0 ? 24 : 0)}" fill="${shade(color, 14 - i * 6)}" stroke="${line}" stroke-width="1"/>`);
    }
    parts.push(`<text x="${sx + sw + 8}" y="${houseH + 24 + stepsH / 2 + 4}" fill="#4d5663" font-family="IBM Plex Mono, monospace" font-size="11" letter-spacing="1">${d.steps === 'custom' ? 'STEPS (CUSTOM)' : `${steps} STEP${steps > 1 ? 'S' : ''}`}</text>`);
  }

  // slab
  parts.push(`<rect x="${x0}" y="${y0}" width="${pw}" height="${ph}" fill="${color}"/>`);
  parts.push(`<rect x="${x0}" y="${y0}" width="${pw}" height="${ph}" fill="url(#${pid})"/>`);

  // control joints for broom finish (~10 ft max spacing)
  if (d.finish === 'broom') {
    const nx = Math.ceil(length / 10);
    const ny = Math.ceil(width / 10);
    for (let i = 1; i < nx; i++) parts.push(`<line x1="${x0 + (pw * i) / nx}" y1="${y0}" x2="${x0 + (pw * i) / nx}" y2="${y0 + ph}" stroke="${line}" stroke-width="1.2" stroke-dasharray="5 4"/>`);
    for (let i = 1; i < ny; i++) parts.push(`<line x1="${x0}" y1="${y0 + (ph * i) / ny}" x2="${x0 + pw}" y2="${y0 + (ph * i) / ny}" stroke="${line}" stroke-width="1.2" stroke-dasharray="5 4"/>`);
  }

  // border band (1 ft)
  if (d.border) {
    const b = Math.max(4, s * 1);
    parts.push(`<path d="M${x0} ${y0} h${pw} v${ph} h${-pw} Z M${x0 + b} ${y0 + b} v${ph - 2 * b} h${pw - 2 * b} v${-(ph - 2 * b)} Z" fill="${shade(color, -38)}" fill-rule="evenodd"/>`);
    parts.push(`<rect x="${x0 + b}" y="${y0 + b}" width="${pw - 2 * b}" height="${ph - 2 * b}" fill="none" stroke="${shade(color, -80)}" stroke-width="1"/>`);
  }

  // fire pit (~4 ft)
  if (d.firePit) {
    const r = Math.min(2 * s, pw * 0.18, ph * 0.22);
    const cx = x0 + pw * 0.7;
    const cy = y0 + ph * 0.6;
    parts.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#6a6b70" stroke="#2b2f36" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="${r * 0.62}" fill="#2b2f36"/><circle cx="${cx}" cy="${cy}" r="${r * 0.3}" fill="#ff7f45" opacity="0.85"/>`);
    parts.push(`<text x="${cx}" y="${cy + r + 16}" fill="#1f242c" font-family="IBM Plex Mono, monospace" font-size="11" text-anchor="middle" letter-spacing="1">FIRE PIT</text>`);
  }

  // outline
  parts.push(`<rect x="${x0}" y="${y0}" width="${pw}" height="${ph}" fill="none" stroke="#0f1b2d" stroke-width="2"/>`);

  // dimension lines
  const dimY = y0 + ph + (d.removal ? 46 : 32);
  const dimX = x0 + pw + 28;
  const tick = (x: number, y: number, vertical: boolean) =>
    vertical ? `<line x1="${x - 7}" y1="${y + 7}" x2="${x + 7}" y2="${y - 7}" stroke="#0f1b2d" stroke-width="1.5"/>` : `<line x1="${x - 7}" y1="${y + 7}" x2="${x + 7}" y2="${y - 7}" stroke="#0f1b2d" stroke-width="1.5"/>`;
  parts.push(`<line x1="${x0}" y1="${dimY}" x2="${x0 + pw}" y2="${dimY}" stroke="#0f1b2d" stroke-width="1"/>${tick(x0, dimY, false)}${tick(x0 + pw, dimY, false)}`);
  parts.push(`<line x1="${x0}" y1="${y0 + ph + 6}" x2="${x0}" y2="${dimY + 8}" stroke="#0f1b2d" stroke-width="0.8"/><line x1="${x0 + pw}" y1="${y0 + ph + 6}" x2="${x0 + pw}" y2="${dimY + 8}" stroke="#0f1b2d" stroke-width="0.8"/>`);
  parts.push(`<rect x="${x0 + pw / 2 - 34}" y="${dimY - 11}" width="68" height="22" fill="#e9ece4"/><text x="${x0 + pw / 2}" y="${dimY + 5}" fill="#0f1b2d" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="500" text-anchor="middle">${length}′-0″</text>`);
  parts.push(`<line x1="${dimX}" y1="${y0}" x2="${dimX}" y2="${y0 + ph}" stroke="#0f1b2d" stroke-width="1"/>${tick(dimX, y0, true)}${tick(dimX, y0 + ph, true)}`);
  parts.push(`<line x1="${x0 + pw + 6}" y1="${y0}" x2="${dimX + 8}" y2="${y0}" stroke="#0f1b2d" stroke-width="0.8"/><line x1="${x0 + pw + 6}" y1="${y0 + ph}" x2="${dimX + 8}" y2="${y0 + ph}" stroke="#0f1b2d" stroke-width="0.8"/>`);
  parts.push(`<text x="${dimX + 12}" y="${y0 + ph / 2 + 5}" fill="#0f1b2d" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="500">${width}′-0″</text>`);

  // title block
  const area = (length * width).toLocaleString('en-US');
  const label = esc(d.label || (d.finish === 'stamped' ? 'STAMPED CONCRETE' : 'BROOM FINISH'));
  parts.push(`<g font-family="IBM Plex Mono, monospace" fill="#0f1b2d"><text x="24" y="${VB_H - 46}" font-size="11" letter-spacing="1.5" fill="#4d5663">PLAN VIEW · NOT TO SCALE FOR CONSTRUCTION</text><text x="24" y="${VB_H - 24}" font-size="15" font-weight="500" letter-spacing="1">${label} — ${area} SQ FT</text></g>`);
  // north arrow
  parts.push(`<g transform="translate(${VB_W - 44} ${VB_H - 50})"><path d="M0 -18 L8 10 L0 4 L-8 10 Z" fill="#0f1b2d"/><text y="28" font-family="IBM Plex Mono, monospace" font-size="11" text-anchor="middle" fill="#0f1b2d">N</text></g>`);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${VB_W} ${VB_H}" role="img" aria-label="Plan view of a ${length} by ${width} foot ${d.finish === 'stamped' ? 'stamped' : 'broom finish'} patio${d.firePit ? ' with fire pit' : ''}${d.border ? ', decorative border' : ''}${steps ? `, ${steps} steps` : ''}">${parts.join('')}</svg>`;
}

/** Small square swatch of a stamp pattern in a given color (option tiles). */
export function renderSwatch(pattern: string, color = '#c4a276', uid = 'sw'): string {
  const s = 9;
  const id = `${uid}-${pattern}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 64" aria-hidden="true" focusable="false"><defs>${patternDef(id, pattern, s, shade(color, -70))}</defs><rect width="96" height="64" fill="${color}"/><rect width="96" height="64" fill="url(#${id})"/></svg>`;
}
