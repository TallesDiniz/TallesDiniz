import { C, F, svg, baseStyle, esc, LEAF } from './lib.mjs';

const EMBLEMS = {
  beacon: `
    <path d="M-26,24 L0,4 L26,24 Z" fill="${C.bg2}" stroke="${C.mist}" stroke-opacity=".6"/>
    <path d="M-8,6 L8,6 L5,0 L-5,0 Z" fill="${C.goldDeep}"/>
    <g class="flame"><path d="M0,-26 C9,-14 8,-4 0,0 C-8,-4 -9,-14 0,-26 Z" fill="${C.ember}"/>
    <path d="M0,-16 C4,-10 4,-4 0,-1 C-4,-4 -4,-10 0,-16 Z" fill="${C.emberLight}"/></g>`,
  horseshoe: `
    <path d="M-16,20 L-16,-2 A16,16 0 0,1 16,-2 L16,20" fill="none" stroke="${C.silver}" stroke-width="7" stroke-linecap="round"/>
    <g fill="${C.bg0}"><circle cx="-16" cy="12" r="1.6"/><circle cx="-14" cy="0" r="1.6"/><circle cx="16" cy="12" r="1.6"/><circle cx="14" cy="0" r="1.6"/><circle cx="-8" cy="-12" r="1.6"/><circle cx="8" cy="-12" r="1.6"/></g>`,
  athelas: `
    <path d="M0,24 L0,-2" stroke="${C.leaf}" stroke-width="1.6"/>
    <g transform="translate(0,-8) scale(1.5)"><path d="${LEAF}" fill="${C.leaf}" fill-opacity=".8" stroke="${C.bg0}" stroke-width=".5"/></g>
    <g transform="translate(-10,6) rotate(-55) scale(1.2)"><path d="${LEAF}" fill="${C.leaf}" fill-opacity=".7" stroke="${C.bg0}" stroke-width=".5"/></g>
    <g transform="translate(10,6) rotate(55) scale(1.2)"><path d="${LEAF}" fill="${C.leaf}" fill-opacity=".7" stroke="${C.bg0}" stroke-width=".5"/></g>`,
  coins: `
    <g stroke="${C.goldDeep}" stroke-width="1.2" fill="${C.gold}">
      <ellipse cx="-8" cy="18" rx="15" ry="5"/><ellipse cx="-8" cy="12" rx="15" ry="5"/><ellipse cx="-8" cy="6" rx="15" ry="5"/>
      <ellipse cx="10" cy="18" rx="13" ry="4.5"/><ellipse cx="10" cy="12" rx="13" ry="4.5"/>
    </g>
    <circle cx="4" cy="-12" r="11" fill="${C.goldLight}" stroke="${C.goldDeep}" stroke-width="1.2" class="coin"/>`,
};

const CARDS = [
  {
    id: 'roota', title: 'ROOTA Control', lotr: 'The Beacons of Gondor', tag: 'BUILT WITH AN AI AGENT', emblem: 'beacon',
    desc: ['Bug & feature tracking built for my team,', 'to replace scattered WhatsApp threads with', 'a tracked history and a documented workflow.'],
    stack: ['Firebase Hosting', 'Firestore', 'Supabase Storage'],
  },
  {
    id: 'webcarros', title: 'Web Carros', lotr: 'The Stables of Rohan', tag: 'LIVE DEMO', emblem: 'horseshoe',
    desc: ['Full-stack car marketplace: auth, listings', 'with multi-image upload, seller dashboard', 'and owner-only Firestore security rules.'],
    stack: ['React 19', 'TypeScript', 'Firebase', 'Cloudinary', 'Zod'],
  },
  {
    id: 'farmacia', title: 'Pharmacy API', lotr: 'The Houses of Healing', tag: 'REST API · TESTS', emblem: 'athelas',
    desc: ['Stock & sales backend in a 4-layer OOP', 'architecture: checks stock, expiry date and', 'prescription. Built in a team of two.'],
    stack: ['Python', 'FastAPI', 'Pydantic', 'pytest'],
  },
  {
    id: 'bytebank', title: 'ByteBank', lotr: 'The Treasury of Minas Tirith', tag: 'FULL STACK · LIVE DEMO', emblem: 'coins',
    desc: ['Banking simulation: accounts, deposits and', 'transfers. I built the React frontend, the', 'Spring Boot REST API and the deployment.'],
    stack: ['React', 'TypeScript', 'Spring Boot', 'PostgreSQL'],
  },
];

function card(c) {
  const W = 490, H = 270;
  const style = baseStyle(`
.flame{animation:flick 1.1s ease-in-out infinite;transform-origin:0 0}
@keyframes flick{0%,100%{transform:scale(1,1)}50%{transform:scale(1.08,.9)}}
.coin{animation:bob 2.6s ease-in-out infinite}
@keyframes bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
.halo{animation:glow 3s ease-in-out infinite}
`, H);
  let x = 26;
  const chips = c.stack.map((s) => {
    const w = s.length * 7.6 + 22;
    const g = `<rect x="${x}" y="218" width="${w}" height="26" rx="13" fill="${C.gold}" fill-opacity=".08" stroke="${C.gold}" stroke-opacity=".45"/>
      <text x="${x + w / 2}" y="236" text-anchor="middle" font-family="${F.body}" font-weight="600" font-size="14.5" fill="${C.goldLight}">${esc(s)}</text>`;
    x += w + 8;
    return g;
  }).join('');
  const tagW = c.tag.length * 8.2 + 24;
  const body = `
<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.bg1}"/><stop offset="1" stop-color="${C.bg0}"/></linearGradient>
  <linearGradient id="edge" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="${C.gold}" stop-opacity=".15"/><stop offset=".5" stop-color="${C.goldLight}" stop-opacity=".9"/><stop offset="1" stop-color="${C.gold}" stop-opacity=".15"/>
    <animateTransform attributeName="gradientTransform" type="translate" values="-1 0;1 0;-1 0" dur="7s" repeatCount="indefinite"/>
  </linearGradient>
  <radialGradient id="emb" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${C.gold}" stop-opacity=".25"/><stop offset="1" stop-color="${C.gold}" stop-opacity="0"/></radialGradient>
</defs>
<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="14" fill="url(#bg)" stroke="url(#edge)" stroke-width="1.6"/>
<rect x="26" y="24" width="${tagW}" height="22" rx="11" fill="${C.leaf}" fill-opacity=".12" stroke="${C.leaf}" stroke-opacity=".5"/>
<text x="${26 + tagW / 2}" y="39.5" text-anchor="middle" font-family="${F.title}" font-size="11" letter-spacing="1.6" fill="${C.leaf}">${esc(c.tag)}</text>
<text x="26" y="86" font-family="${F.title}" font-weight="600" font-size="25" fill="${C.goldLight}" class="rise">${esc(c.title)}</text>
<text x="26" y="110" font-family="${F.body}" font-style="italic" font-size="18" fill="${C.gold}" class="rise" style="animation-delay:.2s">${esc(c.lotr)}</text>
<g font-family="${F.body}" font-size="17" fill="${C.silver}" class="fadein" style="animation-delay:.5s">
  ${c.desc.map((l, i) => `<text x="26" y="${142 + i * 22}">${esc(l)}</text>`).join('')}
</g>
<circle cx="430" cy="62" r="44" fill="url(#emb)" class="halo"/>
<circle cx="430" cy="62" r="34" fill="${C.bg0}" stroke="${C.gold}" stroke-opacity=".5"/>
<g transform="translate(430,62)">${EMBLEMS[c.emblem]}</g>
<g class="fadein" style="animation-delay:.9s">${chips}</g>
`;
  return svg(W, H, body, { title: `${c.title} — ${c.lotr}`, style });
}

export default function cards() {
  const out = {};
  for (const c of CARDS) out[`card-${c.id}`] = card(c);
  return out;
}
