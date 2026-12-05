import { C, F, svg, baseStyle, stars, leaves, elvenStar } from './lib.mjs';

export const name = 'hero';

export default function hero() {
  const W = 1000, H = 320;
  const inscription = 'AUTOMATION · DATA · APPLIED AI · ONE COMMIT AT A TIME · ';
  const style = baseStyle(`
.ringspin{animation:spin 48s linear infinite;transform-origin:180px 160px}
@keyframes spin{to{transform:rotate(360deg)}}
.ringglow{animation:glow 4s ease-in-out infinite}
.evenstar{animation:pulse 5s ease-in-out infinite;transform-origin:880px 70px}
@keyframes pulse{0%,100%{transform:scale(.9);opacity:.7}50%{transform:scale(1.08);opacity:1}}
.n1{animation-delay:.2s}.n2{animation-delay:.9s}.n3{animation-delay:1.5s}.n4{animation-delay:2s}
`, H);

  const body = `
<defs>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="${C.bg0}"/><stop offset=".7" stop-color="${C.bg1}"/><stop offset="1" stop-color="${C.bg2}"/>
  </linearGradient>
  <radialGradient id="halo" cx="880" cy="70" r="260" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="${C.star}" stop-opacity=".22"/><stop offset="1" stop-color="${C.star}" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="ringHalo" cx="180" cy="160" r="150" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="${C.emberLight}" stop-opacity=".28"/><stop offset="1" stop-color="${C.ember}" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="ringGold" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="${C.goldLight}"/><stop offset=".45" stop-color="${C.gold}"/><stop offset="1" stop-color="${C.goldDeep}"/>
  </linearGradient>
  <linearGradient id="shimmer" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="${C.goldDeep}"/>
    <stop offset=".4" stop-color="${C.gold}"/>
    <stop offset=".5" stop-color="#fff6d6"/>
    <stop offset=".6" stop-color="${C.gold}"/>
    <stop offset="1" stop-color="${C.goldDeep}"/>
    <animateTransform attributeName="gradientTransform" type="translate" values="-1 0;1 0" dur="5s" repeatCount="indefinite"/>
  </linearGradient>
  <filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>
  <path id="ringPath" d="M180,160 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0"/>
  <clipPath id="clip"><rect width="${W}" height="${H}" rx="16"/></clipPath>
</defs>

<g clip-path="url(#clip)">
  <rect width="${W}" height="${H}" fill="url(#sky)"/>
  <rect width="${W}" height="${H}" fill="url(#halo)"/>
  ${stars({ w: W, h: H, n: 70, seed: 11, maxY: 230 })}

  <!-- Evenstar -->
  <g class="evenstar">
    <circle cx="880" cy="70" r="18" fill="${C.star}" opacity=".25" filter="url(#soft)"/>
    <g transform="translate(880,70)">${elvenStar(16, '#eef6fb')}</g>
  </g>

  <!-- Mountains -->
  <path d="M0,320 L0,262 L70,226 L120,250 L190,200 L250,240 L320,214 L400,252 L470,222 L560,258 L640,206 L700,232 L760,196 L840,240 L920,218 L1000,246 L1000,320 Z" fill="#0a1c15"/>
  <path d="M0,320 L0,286 L90,262 L170,282 L260,256 L350,284 L450,266 L540,290 L650,262 L740,286 L830,266 L920,288 L1000,272 L1000,320 Z" fill="${C.bg0}"/>

  ${leaves({ w: W, h: H, n: 10, seed: 5 })}

  <!-- The Ring -->
  <circle cx="180" cy="160" r="150" fill="url(#ringHalo)" class="ringglow"/>
  <circle cx="180" cy="160" r="60" fill="none" stroke="url(#ringGold)" stroke-width="16"/>
  <circle cx="180" cy="160" r="60" fill="none" stroke="#fff3c4" stroke-opacity=".35" stroke-width="2" transform="translate(-3,-3)"/>
  <g class="ringspin">
    <text font-family="${F.title}" font-size="11.5" letter-spacing="1.6" fill="${C.emberLight}" class="ringglow">
      <textPath href="#ringPath">${inscription}</textPath>
    </text>
  </g>

  <!-- Name -->
  <g font-family="${F.title}">
    <text x="340" y="132" font-family="${F.deco}" font-size="62" font-weight="700" fill="url(#shimmer)" class="rise n1">Talles Diniz</text>
    <path d="M342,152 L820,152" stroke="${C.gold}" stroke-opacity=".7" stroke-width="1.4" class="draw" style="animation-delay:.6s"/>
    <g transform="translate(830,152)" class="fadein n3">${elvenStar(7)}</g>
    <text x="342" y="188" font-family="${F.body}" font-style="italic" font-size="25" fill="${C.silver}" class="rise n2">Automation, data &amp; applied AI — built to run in production</text>
    <text x="342" y="222" font-size="12.5" letter-spacing="1.8" fill="${C.mist}" class="rise n3">DIGITAL PRODUCTS INTERN @ GRUPO JCA · SYSTEMS ANALYSIS @ FATEC</text>
  </g>
</g>
<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="16" fill="none" stroke="${C.gold}" stroke-opacity=".35"/>
`;
  return svg(W, H, body, { title: 'Talles Diniz — Automation, data & applied AI', style });
}
