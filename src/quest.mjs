import { C, F, svg, baseStyle, frame, esc } from './lib.mjs';

export default function quest() {
  const W = 1000, H = 560;
  const style = baseStyle(`
.pkt{animation:pkt 6s linear infinite}
@keyframes pkt{from{transform:translateX(0)}to{transform:translateX(880px)}}
.live{animation:glow 1.6s ease-in-out infinite}
.arrow{animation:nudge 1.8s ease-in-out infinite}
@keyframes nudge{0%,100%{transform:translateX(0)}50%{transform:translateX(8px)}}
`, H);

  const nodes = [
    ['E-MAIL INBOX', 'CSV export arrives'],
    ['APPS SCRIPT', 'scheduled · saves CSV'],
    ['GOOGLE SHEETS', 'CSV + 6 source tabs'],
    ['POWERSHELL', 'validate · build'],
    ['STAR SCHEMA', '8 tables · Excel'],
    ['POWER BI', '4 report pages'],
  ];
  const nw = 134, gap = (920 - nw * 6) / 5;
  const pipeline = nodes.map(([t, s], i) => {
    const x = 40 + i * (nw + gap);
    return `<g class="rise" style="animation-delay:${0.6 + i * 0.25}s">
      <rect x="${x}" y="262" width="${nw}" height="62" rx="8" fill="${C.bg0}" stroke="${C.gold}" stroke-opacity=".6"/>
      <text x="${x + nw / 2}" y="288" text-anchor="middle" font-family="${F.title}" font-weight="600" font-size="13" letter-spacing="1" fill="${C.goldLight}">${esc(t)}</text>
      <text x="${x + nw / 2}" y="310" text-anchor="middle" font-family="${F.body}" font-style="italic" font-size="15" fill="${C.mist}">${esc(s)}</text>
    </g>`;
  }).join('');
  const packets = [0, 1.5, 3, 4.5].map((d) =>
    `<circle cx="60" cy="293" r="3.5" fill="${C.goldLight}" class="pkt" style="animation-delay:-${d}s"/>`).join('');

  const stats = [
    ['495', 'devices classified', 'automatically, every run'],
    ['44', 'critical cases surfaced', '30+ days without reporting'],
    ['50', 'data-quality gaps exposed', 'devices with no company'],
    ['20', 'rolling backups', 'with atomic writes'],
  ].map(([n, a, b], i) => {
    const x = 40 + i * 230;
    return `<g class="rise" style="animation-delay:${2.2 + i * 0.3}s">
      <text x="${x + 115}" y="388" text-anchor="middle" font-family="${F.deco}" font-weight="700" font-size="40" fill="${C.gold}">${n}</text>
      <text x="${x + 115}" y="412" text-anchor="middle" font-family="${F.body}" font-weight="500" font-size="17" fill="${C.silver}">${esc(a)}</text>
      <text x="${x + 115}" y="431" text-anchor="middle" font-family="${F.body}" font-style="italic" font-size="15" fill="${C.mist}">${esc(b)}</text>
    </g>`;
  }).join('');

  const chips = ['Validate before write', '3 dedupe locks', 'Atomic writes', 'One status rule', 'Format preservation', '1,400-line docs'];
  const cw = 145, cg = (920 - cw * 6) / 5;
  const chipRow = chips.map((c, i) => {
    const x = 40 + i * (cw + cg);
    return `<g class="fadein" style="animation-delay:${3.4 + i * 0.15}s">
      <rect x="${x}" y="458" width="${cw}" height="30" rx="15" fill="${C.leaf}" fill-opacity=".1" stroke="${C.leaf}" stroke-opacity=".6"/>
      <text x="${x + cw / 2}" y="478" text-anchor="middle" font-family="${F.body}" font-weight="500" font-size="15" fill="${C.silver}">${esc(c)}</text>
    </g>`;
  }).join('');

  const body = `
${frame(W, H, 'q')}
<!-- tag -->
<circle cx="48" cy="42" r="5" fill="${C.leaf}" class="live"/>
<text x="62" y="47" font-family="${F.title}" font-size="12.5" letter-spacing="2.5" fill="${C.mist}">IN PRODUCTION · GRUPO JCA · CASE STUDY · CODE IS PRIVATE</text>

<text x="40" y="88" font-family="${F.title}" font-weight="600" font-size="27" fill="${C.goldLight}" class="rise">Operational report automation</text>
<text x="40" y="114" font-family="${F.body}" font-style="italic" font-size="19" fill="${C.silver}" class="rise" style="animation-delay:.2s">The company’s device report, end to end: MDM export → database → Power BI dashboard</text>

<!-- before / after -->
<g class="rise" style="animation-delay:.4s">
  <rect x="40" y="138" width="400" height="96" rx="10" fill="${C.ember}" fill-opacity=".07" stroke="${C.ember}" stroke-opacity=".5"/>
  <text x="60" y="164" font-family="${F.title}" font-size="13" letter-spacing="3" fill="${C.emberLight}">BEFORE</text>
  <text x="60" y="194" font-family="${F.title}" font-weight="600" font-size="21" fill="${C.silver}">6 manual steps · 30–40 min / week</text>
  <text x="60" y="219" font-family="${F.body}" font-style="italic" font-size="16" fill="${C.mist}">export, download, paste, check formulas, export, publish</text>
</g>
<g class="arrow">
  <path d="M462,186 L528,186" stroke="${C.gold}" stroke-width="2"/>
  <path d="M520,178 L532,186 L520,194" fill="none" stroke="${C.gold}" stroke-width="2"/>
</g>
<g class="rise" style="animation-delay:.7s">
  <rect x="560" y="138" width="400" height="96" rx="10" fill="${C.leaf}" fill-opacity=".08" stroke="${C.leaf}" stroke-opacity=".6"/>
  <text x="580" y="164" font-family="${F.title}" font-size="13" letter-spacing="3" fill="${C.leaf}">AFTER</text>
  <text x="580" y="194" font-family="${F.title}" font-weight="600" font-size="21" fill="${C.silver}">2 actions</text>
  <text x="580" y="219" font-family="${F.body}" font-style="italic" font-size="16" fill="${C.mist}">export at the source → “Refresh &amp; Publish”</text>
</g>

<!-- pipeline -->
<path d="M60,293 L940,293" stroke="${C.gold}" stroke-opacity=".35" stroke-width="1.5" stroke-dasharray="4 4"/>
${packets}
${pipeline}

${stats}
${chipRow}

<text x="${W / 2}" y="526" text-anchor="middle" font-family="${F.body}" font-style="italic" font-size="16" fill="${C.mist}" class="fadein" style="animation-delay:4.4s">Kept manual on purpose: the source system has no API and Power BI Service has no gateway. Knowing what not to automate is part of the job.</text>
`;
  return svg(W, H, body, { title: 'The One Quest: operational report automation in production', style });
}
