import { C, F, svg, baseStyle, rng, elvenStar, esc } from './lib.mjs';

export default function map() {
  const W = 1000, H = 580;
  const P = {
    shire: [120, 420],
    bree: [300, 330],
    rivendell: [500, 168],
    minas: [650, 420],
    doom: [862, 292],
  };
  const route = `M120,420 C180,385 235,350 300,330 C410,296 520,470 650,420 C745,384 795,306 862,292`;

  const style = baseStyle(`
.route{stroke-dasharray:100;stroke-dashoffset:100;animation:route 6.5s cubic-bezier(.45,.05,.4,1) .3s forwards}
@keyframes route{to{stroke-dashoffset:0}}
.flow{stroke-dasharray:6 10;animation:flow 3s linear infinite}
@keyframes flow{to{stroke-dashoffset:-32}}
.compass{animation:spin 60s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.ember{animation:ember 2.2s ease-in-out infinite}
@keyframes ember{0%,100%{opacity:.55}50%{opacity:1}}
.smoke{animation:smoke 6s ease-out infinite}
@keyframes smoke{0%{transform:translate(0,0) scale(.6);opacity:0}20%{opacity:.45}100%{transform:translate(18px,-60px) scale(1.8);opacity:0}}
`, H);

  // --- terrain helpers ---
  const r = rng(21);
  const mountain = (x, y, s = 1, fill = '#183a2c', snow = C.silver) =>
    `<g transform="translate(${x},${y}) scale(${s})">
      <path d="M-16,0 L0,-26 L16,0 Z" fill="${fill}" stroke="${C.mist}" stroke-opacity=".55" stroke-width=".9"/>
      <path d="M-5,-18 L0,-26 L5,-18 L2,-16 L0,-19 L-2,-16 Z" fill="${snow}" fill-opacity=".7"/>
    </g>`;
  const tree = (x, y, s = 1) =>
    `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-12 C6,-8 7,-1 0,2 C-7,-1 -6,-8 0,-12Z" fill="${C.leaf}" fill-opacity=".55" stroke="${C.leaf}" stroke-opacity=".8" stroke-width=".6"/><path d="M0,2 L0,6" stroke="${C.mist}" stroke-width="1"/></g>`;
  const forest = (cx, cy, n, spread) => {
    let o = '';
    for (let i = 0; i < n; i++) o += tree(cx + (r() - 0.5) * spread * 2, cy + (r() - 0.5) * spread, 0.8 + r() * 0.5);
    return o;
  };
  let misty = '';
  for (let i = 0; i < 9; i++) misty += mountain(405 + (i % 2) * 18 + (r() - 0.5) * 10, 205 + i * 22, 0.9 + r() * 0.4);
  let mordor = '';
  for (let i = 0; i < 9; i++) {
    const a = Math.PI * (0.9 + (i / 8) * 1.25);
    mordor += mountain(862 + Math.cos(a) * 95, 312 + Math.sin(a) * 55 + 30, 0.75 + r() * 0.3, '#2a1d17', '#6b4a3a');
  }

  const marker = (key, delay, color = C.gold) => {
    const [x, y] = P[key];
    return `<g class="fadein" style="animation-delay:${delay}s">
      <circle cx="${x}" cy="${y}" r="6" fill="none" stroke="${color}" stroke-width="1.5">
        <animate attributeName="r" values="6;20" dur="2.4s" begin="${delay}s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values=".9;0" dur="2.4s" begin="${delay}s" repeatCount="indefinite"/>
      </circle>
      <circle cx="${x}" cy="${y}" r="7" fill="${C.bg0}" stroke="${color}" stroke-width="2"/>
      <circle cx="${x}" cy="${y}" r="3" fill="${color}"/>
    </g>`;
  };

  const label = (x, y, w, place, org, line, delay, color = C.gold) => `
    <g class="rise" style="animation-delay:${delay}s">
      <rect x="${x}" y="${y}" width="${w}" height="74" rx="8" fill="${C.bg0}" fill-opacity=".88" stroke="${color}" stroke-opacity=".55"/>
      <text x="${x + 14}" y="${y + 24}" font-family="${F.title}" font-weight="600" font-size="16" letter-spacing="1.5" fill="${color === C.gold ? C.goldLight : C.emberLight}">${esc(place)}</text>
      <text x="${x + 14}" y="${y + 45}" font-family="${F.body}" font-weight="500" font-size="16" fill="${C.silver}">${esc(org)}</text>
      <text x="${x + 14}" y="${y + 64}" font-family="${F.body}" font-style="italic" font-size="15" fill="${C.mist}">${esc(line)}</text>
    </g>`;

  const connector = (x1, y1, x2, y2, delay, color = C.gold) =>
    `<path d="M${x1},${y1} L${x2},${y2}" stroke="${color}" stroke-opacity=".5" stroke-width="1" stroke-dasharray="2 3" class="fadein" style="animation-delay:${delay}s"/>`;

  // Compass rose
  const compass = `<g transform="translate(940,512)">
    <circle r="34" fill="none" stroke="${C.gold}" stroke-opacity=".35"/>
    <circle r="27" fill="none" stroke="${C.gold}" stroke-opacity=".2" stroke-dasharray="2 4"/>
    <g class="compass">${elvenStar(26, C.gold)}<circle r="3" fill="${C.bg0}"/></g>
    <text y="-40" text-anchor="middle" font-family="${F.title}" font-size="11" fill="${C.goldLight}">N</text>
  </g>`;

  const body = `
<defs>
  <radialGradient id="vign" cx="50%" cy="50%" r="70%">
    <stop offset=".55" stop-color="${C.bg1}"/><stop offset="1" stop-color="${C.bg0}"/>
  </radialGradient>
  <radialGradient id="doomGlow" cx="${P.doom[0]}" cy="${P.doom[1]}" r="110" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="${C.ember}" stop-opacity=".45"/><stop offset="1" stop-color="${C.ember}" stop-opacity="0"/>
  </radialGradient>
  <filter id="blur"><feGaussianBlur stdDeviation="2.5"/></filter>
  <mask id="reveal" maskUnits="userSpaceOnUse">
    <path d="${route}" pathLength="100" class="route" stroke="#fff" stroke-width="14" fill="none"/>
  </mask>
  <path id="routePath" d="${route}"/>
  <pattern id="paper" width="6" height="6" patternUnits="userSpaceOnUse">
    <circle cx="1" cy="1" r=".5" fill="${C.mist}" fill-opacity=".06"/>
  </pattern>
</defs>

<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="16" fill="url(#vign)" stroke="${C.line}" stroke-width="1.5"/>
<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="16" fill="url(#paper)"/>
<rect x="10" y="10" width="${W - 20}" height="${H - 20}" rx="10" fill="none" stroke="${C.gold}" stroke-opacity=".35"/>
<rect x="16" y="16" width="${W - 32}" height="${H - 32}" rx="7" fill="none" stroke="${C.gold}" stroke-opacity=".15"/>

<!-- Sea to the west -->
<path d="M16,120 C40,180 30,260 52,320 C70,380 40,450 60,564 L16,564 Z" fill="${C.star}" fill-opacity=".07"/>
<g stroke="${C.star}" stroke-opacity=".35" fill="none" stroke-width="1">
  <path class="flow" d="M24,200 q6,-4 12,0 t12,0"/><path class="flow" d="M28,300 q6,-4 12,0 t12,0"/><path class="flow" d="M22,430 q6,-4 12,0 t12,0"/>
</g>
<text x="32" y="385" font-family="${F.body}" font-style="italic" font-size="14" fill="${C.star}" fill-opacity=".55" transform="rotate(-84 32 385)">The Sundering Sea</text>

<!-- River -->
<path d="M590,40 C620,120 560,200 610,270 C660,340 600,420 690,480 C740,515 720,550 740,566" fill="none" stroke="${C.star}" stroke-opacity=".18" stroke-width="5"/>
<path class="flow" d="M590,40 C620,120 560,200 610,270 C660,340 600,420 690,480 C740,515 720,550 740,566" fill="none" stroke="${C.star}" stroke-opacity=".55" stroke-width="1.4"/>

<!-- Terrain -->
${misty}
<text x="388" y="420" font-family="${F.body}" font-style="italic" font-size="14" fill="${C.mist}" transform="rotate(-82 388 420)">Misty Mountains</text>
${forest(420, 515, 12, 45)}${forest(540, 290, 9, 28)}${forest(205, 420, 6, 18)}${forest(110, 330, 7, 22)}

<!-- Mordor -->
<circle cx="${P.doom[0]}" cy="${P.doom[1]}" r="110" fill="url(#doomGlow)" class="ember"/>
${mordor}
<g transform="translate(${P.doom[0]},${P.doom[1] + 4})">
  <path d="M-34,26 L-8,-22 L8,-22 L34,26 Z" fill="#2a1d17" stroke="${C.ember}" stroke-opacity=".7"/>
  <ellipse cx="0" cy="-22" rx="8" ry="3" fill="${C.emberLight}" class="ember"/>
  <circle cx="0" cy="-30" r="7" fill="${C.mist}" class="smoke"/>
  <circle cx="0" cy="-30" r="7" fill="${C.mist}" class="smoke" style="animation-delay:-3s"/>
</g>

<!-- Cartouche -->
<g transform="translate(46,50)">
  <text font-family="${F.title}" font-weight="600" font-size="22" letter-spacing="3" fill="${C.goldLight}">THE ROAD GOES EVER ON</text>
  <text y="24" font-family="${F.body}" font-style="italic" font-size="16" fill="${C.mist}">sales floor → print shop → production pipelines → applied AI</text>
  <path d="M0,36 L320,36" stroke="${C.gold}" stroke-opacity=".45"/>
</g>

<!-- Side road to Rivendell (study) -->
<path d="M${P.bree[0]},${P.bree[1]} C360,250 420,190 ${P.rivendell[0]},${P.rivendell[1]}" fill="none" stroke="${C.star}" stroke-opacity=".5" stroke-width="1.4" stroke-dasharray="2 5" class="fadein" style="animation-delay:2.4s"/>

<!-- Main route -->
<path d="${route}" fill="none" stroke="${C.gold}" stroke-opacity=".18" stroke-width="6"/>
<path d="${route}" fill="none" stroke="${C.gold}" stroke-width="2.6" stroke-dasharray="9 7" stroke-linecap="round" mask="url(#reveal)"/>

<!-- Walker (the fellowship) -->
<g opacity="0">
  <set attributeName="opacity" to="1" begin="6.8s" fill="freeze"/>
  <circle r="9" fill="${C.goldLight}" opacity=".35" filter="url(#blur)"/>
  <circle r="3.5" fill="#fff6d6"/>
  <animateMotion dur="11s" begin="6.8s" repeatCount="indefinite" rotate="auto"><mpath href="#routePath"/></animateMotion>
</g>

<!-- Markers -->
${marker('shire', 0.3)}
${marker('bree', 2.0)}
<g>${marker('rivendell', 2.9).replace(new RegExp(C.gold, 'g'), C.star)}</g>
${marker('minas', 4.6)}
${marker('doom', 6.6, C.ember)}

<!-- Labels -->
${connector(120, 420, 120, 456, 0.6)}
${label(40, 456, 262, 'THE SHIRE', 'KNN Idiomas · 2024', 'Sales: +90% visits, led the team', 0.6)}
${connector(300, 330, 300, 300, 2.2)}
${label(150, 222, 300, 'BREE', 'ECODECOR · 2025 – 2026', 'Ran 5 plotters · automated CorelDRAW (VBA)', 2.2)}
${label(520, 104, 300, 'RIVENDELL', 'Fatec Mogi das Cruzes · 2024 – 2028', 'Systems Analysis & Development', 3.1, C.gold).replace(/stroke="#d9b862"/, `stroke="${C.star}"`)}
${connector(650, 420, 650, 452, 4.8)}
${label(520, 452, 330, 'MINAS TIRITH', 'Grupo JCA · 2026 – today', 'Data pipeline in production · Power BI', 4.8)}

${label(694, 186, 284, 'MOUNT DOOM', 'The quest ahead', 'AI agents inside real pipelines', 6.8, C.ember)}

${compass}
`;
  return svg(W, H, body, { title: 'Map of the journey: KNN Idiomas → ECODECOR → Grupo JCA → applied AI', style });
}
