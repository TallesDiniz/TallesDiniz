import { C, F, svg, baseStyle, frame, stars, leaves, elvenStar, esc, rng } from './lib.mjs';

function fellowship() {
  const W = 1000, H = 350;
  const style = baseStyle(`
.spark{animation:spark 1.6s ease-out infinite}
@keyframes spark{0%{transform:translate(0,0);opacity:1}100%{transform:translate(var(--dx),-22px);opacity:0}}
`, H);
  const cols = [
    { title: 'FORGED IN PRODUCTION', color: C.gold, note: 'proven in systems that run', items: ['Automation', 'Power BI', 'SQL', 'Google Apps Script', 'PowerShell', 'Excel & Google Sheets', 'AI-assisted engineering'] },
    { title: 'CRAFTED FOR THE WEB', color: C.star, note: 'shipped in public projects', items: ['TypeScript', 'JavaScript', 'React', 'Tailwind CSS', 'Firebase', 'HTML & CSS', 'Git & GitHub'] },
    { title: 'STILL IN THE FORGE', color: C.ember, note: 'learning, with code to show', items: ['Python', 'AI agents & LLMs', 'FastAPI', 'Java & Spring Boot', 'Node.js', 'Next.js'] },
  ];
  const cw = 300, gx = 35;
  const body = `${frame(W, H, 'fs')}
${cols.map((c, ci) => {
  const x = 30 + ci * (cw + gx);
  const items = c.items.map((it, i) => `
    <g class="rise" style="animation-delay:${0.3 + ci * 0.25 + i * 0.08}s">
      <g transform="translate(${x + 26},${118 + i * 30})">${elvenStar(5, c.color)}</g>
      <text x="${x + 42}" y="${124 + i * 30}" font-family="${F.body}" font-weight="500" font-size="19" fill="${C.silver}">${esc(it)}</text>
    </g>`).join('');
  return `
  <rect x="${x}" y="30" width="${cw}" height="${H - 60}" rx="10" fill="${c.color}" fill-opacity=".04" stroke="${c.color}" stroke-opacity=".35"/>
  <text x="${x + cw / 2}" y="62" text-anchor="middle" font-family="${F.title}" font-weight="600" font-size="15" letter-spacing="2.5" fill="${c.color}">${c.title}</text>
  <text x="${x + cw / 2}" y="84" text-anchor="middle" font-family="${F.body}" font-style="italic" font-size="15" fill="${C.mist}">${c.note}</text>
  <path d="M${x + 40},96 L${x + cw - 40},96" stroke="${c.color}" stroke-opacity=".4" class="draw"/>
  ${items}`;
}).join('')}
`;
  return svg(W, H, body, { title: 'The Fellowship — tech stack', style });
}

function forge() {
  const W = 1000, H = 190;
  const style = baseStyle(`
.spark{animation:spark 1.4s ease-out infinite;transform-box:fill-box}
@keyframes spark{0%{transform:translate(0,0);opacity:1}100%{transform:translate(var(--dx),-34px);opacity:0}}
.heat{animation:glow 1.8s ease-in-out infinite}
`, H);
  const r = rng(9);
  let sparks = '';
  for (let i = 0; i < 10; i++) {
    const dx = ((r() - 0.5) * 60).toFixed(0);
    sparks += `<circle cx="${(r() - 0.5) * 16}" cy="-30" r="${(1 + r() * 1.4).toFixed(1)}" fill="${i % 2 ? C.emberLight : C.goldLight}" class="spark" style="--dx:${dx}px;animation-delay:-${(r() * 1.4).toFixed(2)}s"/>`;
  }
  const item = (x, title, where, aim, delay) => `
    <g class="rise" style="animation-delay:${delay}s">
      <rect x="${x}" y="30" width="370" height="130" rx="10" fill="${C.ember}" fill-opacity=".05" stroke="${C.ember}" stroke-opacity=".4"/>
      <text x="${x + 22}" y="66" font-family="${F.title}" font-weight="600" font-size="20" fill="${C.goldLight}">${esc(title)}</text>
      <text x="${x + 22}" y="92" font-family="${F.body}" font-weight="600" font-size="17" fill="${C.silver}">${esc(where)}</text>
      <text x="${x + 22}" y="122" font-family="${F.body}" font-style="italic" font-size="16" fill="${C.mist}">${esc(aim[0])}</text>
      <text x="${x + 22}" y="142" font-family="${F.body}" font-style="italic" font-size="16" fill="${C.mist}">${esc(aim[1])}</text>
    </g>`;
  const body = `${frame(W, H, 'fg')}
<g transform="translate(112,112)">
  <ellipse cx="0" cy="-26" rx="40" ry="14" fill="${C.ember}" opacity=".25" class="heat"/>
  <path d="M-48,-22 L40,-22 C40,-10 30,-6 18,-4 L14,10 L26,26 L-26,26 L-14,10 L-18,-4 C-34,-6 -48,-12 -48,-22 Z" fill="${C.bg2}" stroke="${C.mist}" stroke-opacity=".7"/>
  <rect x="-20" y="-28" width="30" height="6" rx="2" fill="${C.ember}" class="heat"/>
  ${sparks}
  <text y="56" text-anchor="middle" font-family="${F.title}" font-size="11" letter-spacing="2" fill="${C.mist}">NOW FORGING</text>
</g>
${item(212, 'AI Agents: Zero to Practice', 'DIO × Bradesco bootcamp', ['Aim: an LLM layer on top of the', 'pipeline that already runs in production.'], 0.3)}
${item(600, 'Power BI', 'Data Science Academy (DSA)', ['Aim: deeper DAX and publishing, on', 'top of a star schema already in use.'], 0.6)}
`;
  return svg(W, H, body, { title: 'In the forge — currently learning', style });
}

function palantir() {
  const W = 1000, H = 170;
  const style = baseStyle(`
.swirl{animation:spin 9s linear infinite;transform-origin:110px 85px}
.swirl2{animation:spin 14s linear infinite reverse;transform-origin:110px 85px}
@keyframes spin{to{transform:rotate(360deg)}}
.orb{animation:glow 3s ease-in-out infinite}
`, H);
  const body = `${frame(W, H, 'pl')}
<defs>
  <radialGradient id="orb" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#3b5d73"/><stop offset=".6" stop-color="#14242e"/><stop offset="1" stop-color="#05090c"/></radialGradient>
  <radialGradient id="orbGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${C.star}" stop-opacity=".35"/><stop offset="1" stop-color="${C.star}" stop-opacity="0"/></radialGradient>
  <clipPath id="orbClip"><circle cx="110" cy="85" r="46"/></clipPath>
</defs>
<circle cx="110" cy="85" r="72" fill="url(#orbGlow)" class="orb"/>
<path d="M78,142 L142,142 L130,126 L90,126 Z" fill="${C.bg2}" stroke="${C.gold}" stroke-opacity=".5"/>
<circle cx="110" cy="85" r="46" fill="url(#orb)" stroke="${C.star}" stroke-opacity=".4"/>
<g clip-path="url(#orbClip)">
  <g class="swirl"><path d="M70,85 C90,55 130,60 140,85 C125,70 100,72 90,95" fill="none" stroke="${C.star}" stroke-opacity=".55" stroke-width="3"/></g>
  <g class="swirl2"><path d="M80,100 C100,120 135,110 145,90" fill="none" stroke="${C.emberLight}" stroke-opacity=".35" stroke-width="2.5"/></g>
</g>
<circle cx="96" cy="68" r="8" fill="#fff" opacity=".18"/>
<text x="200" y="70" font-family="${F.title}" font-weight="600" font-size="23" fill="${C.goldLight}" class="rise">Look into the stone</text>
<text x="200" y="100" font-family="${F.body}" font-size="19" fill="${C.silver}" class="rise" style="animation-delay:.2s">Open to talk about automation, data pipelines and applied AI.</text>
<text x="200" y="126" font-family="${F.body}" font-style="italic" font-size="17" fill="${C.mist}" class="rise" style="animation-delay:.4s">Portuguese (native) · English (technical reading, conversation in progress)</text>
`;
  return svg(W, H, body, { title: 'The Palantír — contact', style });
}

function footer() {
  const W = 1000, H = 190;
  const style = baseStyle('', H);
  const body = `
<defs>
  <linearGradient id="ft" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.bg0}"/><stop offset="1" stop-color="${C.bg1}"/></linearGradient>
  <clipPath id="fc"><rect width="${W}" height="${H}" rx="16"/></clipPath>
</defs>
<g clip-path="url(#fc)">
  <rect width="${W}" height="${H}" fill="url(#ft)"/>
  ${stars({ w: W, h: H, n: 45, seed: 33, maxY: 120 })}
  ${leaves({ w: W, h: H, n: 7, seed: 12 })}
  <path d="M0,190 L0,150 L80,128 L150,146 L240,112 L320,140 L410,120 L500,96 L590,124 L680,108 L760,138 L850,116 L930,136 L1000,124 L1000,190 Z" fill="${C.bg2}" opacity=".9"/>
  <g transform="translate(500,96)"><g class="glow">${elvenStar(9, C.goldLight)}</g></g>
  <text x="500" y="60" text-anchor="middle" font-family="${F.body}" font-style="italic" font-size="27" fill="${C.goldLight}" class="rise">“Not all those who wander are lost.”</text>
  <text x="500" y="168" text-anchor="middle" font-family="${F.title}" font-size="12" letter-spacing="3" fill="${C.mist}" class="fadein" style="animation-delay:.8s">— J.R.R. TOLKIEN · THANKS FOR WALKING BY</text>
</g>
<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="16" fill="none" stroke="${C.gold}" stroke-opacity=".3"/>
`;
  return svg(W, H, body, { title: 'Not all those who wander are lost.', style });
}

export default function extras() {
  return { fellowship: fellowship(), forge: forge(), palantir: palantir(), footer: footer() };
}
