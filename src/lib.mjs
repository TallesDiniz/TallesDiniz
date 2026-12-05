// Shared palette, fonts and helpers for every SVG.
// Elven palette: deep forest night, gold leaf, mithril silver, starlight.

export const C = {
  bg0: '#06120d',
  bg1: '#0c2018',
  bg2: '#12301f',
  panel: '#0f271c',
  line: '#2b5140',
  lineSoft: '#1d3a2d',
  gold: '#d9b862',
  goldLight: '#f3dfa0',
  goldDeep: '#a8842f',
  silver: '#d4dcd9',
  mist: '#8fae9f',
  leaf: '#7fb069',
  star: '#bcd7e8',
  ember: '#e8743b',
  emberLight: '#ffb36b',
};

export const F = {
  title: "'Cinzel', Georgia, 'Times New Roman', serif",
  deco: "'Cinzel Decorative', 'Cinzel', Georgia, serif",
  body: "'Cormorant Garamond', Georgia, 'Times New Roman', serif",
};

// Deterministic pseudo-random so builds are reproducible.
export function rng(seed = 1) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export const esc = (t) =>
  String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Twinkling star field.
export function stars({ w, h, n = 40, seed = 7, maxY = h }) {
  const r = rng(seed);
  let out = '';
  for (let i = 0; i < n; i++) {
    const x = (r() * w).toFixed(1);
    const y = (r() * maxY).toFixed(1);
    const rad = (0.5 + r() * 1.3).toFixed(2);
    const d = (2 + r() * 4).toFixed(2);
    const delay = (r() * 5).toFixed(2);
    out += `<circle class="tw" cx="${x}" cy="${y}" r="${rad}" style="animation-duration:${d}s;animation-delay:-${delay}s"/>`;
  }
  return `<g fill="${C.star}">${out}</g>`;
}

// Mallorn leaf shape (centered at 0,0, ~16px long).
export const LEAF = 'M0,-9 C5,-5 6,2 0,9 C-6,2 -5,-5 0,-9 Z M0,-7 L0,8';

// Falling golden leaves.
export function leaves({ w, h, n = 8, seed = 3 }) {
  const r = rng(seed);
  let out = '';
  for (let i = 0; i < n; i++) {
    const x = (r() * w).toFixed(0);
    const dur = (9 + r() * 8).toFixed(1);
    const delay = (r() * 12).toFixed(1);
    const s = (0.7 + r() * 0.7).toFixed(2);
    const col = r() > 0.4 ? C.gold : C.leaf;
    out += `<g transform="translate(${x},-20)"><g class="fall" style="animation-duration:${dur}s;animation-delay:-${delay}s">
      <path d="${LEAF}" transform="scale(${s})" fill="${col}" fill-opacity=".75" stroke="${C.bg0}" stroke-width=".6"/></g></g>`;
  }
  return `<g>${out}</g>`;
}

// CSS shared by most SVGs. FONTS placeholder is filled by build.mjs.
export function baseStyle(extra = '', h = 300) {
  return `<style>
/*FONTS*/
.tw{animation:tw 4s ease-in-out infinite}
@keyframes tw{0%,100%{opacity:.15}50%{opacity:1}}
.fall{animation:fall 12s linear infinite}
@keyframes fall{0%{transform:translate(0,0) rotate(0);opacity:0}10%{opacity:1}
50%{transform:translate(-30px,${h * 0.55}px) rotate(200deg)}90%{opacity:.9}
100%{transform:translate(20px,${h + 40}px) rotate(420deg);opacity:0}}
.fadein{opacity:0;animation:fadein 1.2s ease forwards}
@keyframes fadein{to{opacity:1}}
.rise{opacity:0;animation:rise 1s cubic-bezier(.2,.7,.2,1) forwards}
@keyframes rise{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
.glow{animation:glow 3.5s ease-in-out infinite}
@keyframes glow{0%,100%{opacity:.55}50%{opacity:1}}
.draw{stroke-dasharray:1000;stroke-dashoffset:1000;animation:draw 2.4s ease forwards}
@keyframes draw{to{stroke-dashoffset:0}}
${extra}
</style>`;
}

// Elven eight-pointed star (Star of Fëanor-like) centered at 0,0.
export function elvenStar(r = 10, fill = C.gold) {
  const pts = [];
  for (let i = 0; i < 16; i++) {
    const a = (Math.PI / 8) * i - Math.PI / 2;
    const rad = i % 2 === 0 ? r : r * 0.38;
    pts.push(`${(Math.cos(a) * rad).toFixed(2)},${(Math.sin(a) * rad).toFixed(2)}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="${fill}"/>`;
}

// Rounded dark frame with a thin gold double border (works in light & dark GitHub themes).
export function frame(w, h, id = 'f') {
  return `
  <defs>
    <linearGradient id="${id}bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${C.bg1}"/><stop offset="1" stop-color="${C.bg0}"/>
    </linearGradient>
  </defs>
  <rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="14" fill="url(#${id}bg)" stroke="${C.line}" stroke-width="1.5"/>
  <rect x="7" y="7" width="${w - 14}" height="${h - 14}" rx="10" fill="none" stroke="${C.gold}" stroke-opacity=".28" stroke-width="1"/>`;
}

export function svg(w, h, body, { title = '', style = '' } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}">
<title>${esc(title)}</title>
${style}
${body}
</svg>
`;
}
