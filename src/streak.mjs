import { readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { C, F, svg, baseStyle, frame, elvenStar, esc } from './lib.mjs';

// Contribution streak card in the same elven palette as the rest of the profile.
const USER = 'TallesDiniz';
const CACHE = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '.cache', 'streak-data.json');
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function fmtDate(iso) {
  if (!iso) return '—';
  const [y, m, d] = iso.split('-').map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

function fmtRange(s, e) {
  if (!s || !e) return '—';
  const [sy, sm, sd] = s.split('-').map(Number);
  const [ey, em, ed] = e.split('-').map(Number);
  if (sy === ey && sm === em && sd === ed) return `${MONTHS[sm - 1]} ${sd}, ${sy}`;
  if (sy === ey) return `${MONTHS[sm - 1]} ${sd} – ${MONTHS[em - 1]} ${ed}, ${ey}`;
  return `${MONTHS[sm - 1]} ${sd}, ${sy} – ${MONTHS[em - 1]} ${ed}, ${ey}`;
}

async function load() {
  if (!process.env.REFRESH && existsSync(CACHE)) return JSON.parse(await readFile(CACHE, 'utf8'));
  const r = await fetch(`https://streak-stats.demolab.com/?user=${USER}&type=json`, {
    headers: { 'User-Agent': 'streak-svg' },
  });
  if (!r.ok) throw new Error(`streak-stats ${r.status}`);
  const j = await r.json();
  const data = {
    fetched: new Date().toISOString().slice(0, 10),
    total: j.totalContributions,
    first: j.firstContribution,
    current: j.currentStreak,
    longest: j.longestStreak,
  };
  await writeFile(CACHE, JSON.stringify(data, null, 2));
  return data;
}

export default async function streak() {
  const d = await load();
  const W = 1000, H = 220;
  const cx = W / 2, cy = 102;
  const style = baseStyle(`
.ringDraw{stroke-dasharray:290;stroke-dashoffset:290;animation:ringDraw 1.8s cubic-bezier(.2,.7,.2,1) .2s forwards}
@keyframes ringDraw{to{stroke-dashoffset:0}}
.flame{animation:flick 1.2s ease-in-out infinite;transform-origin:${cx}px ${cy - 44}px}
@keyframes flick{0%,100%{transform:scale(1,1)}50%{transform:scale(1.1,.9)}}
`, H);

  const body = `${frame(W, H, 'st')}
<defs>
  <radialGradient id="stGlow" cx="${cx}" cy="${cy}" r="90" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="${C.ember}" stop-opacity=".24"/><stop offset="1" stop-color="${C.ember}" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="stRing" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="${C.goldLight}"/><stop offset=".5" stop-color="${C.gold}"/><stop offset="1" stop-color="${C.ember}"/>
  </linearGradient>
</defs>

<!-- Dividers -->
<path d="M333,38 L333,${H - 38}" stroke="${C.gold}" stroke-opacity=".22"/>
<path d="M667,38 L667,${H - 38}" stroke="${C.gold}" stroke-opacity=".22"/>

<!-- Left: Total Contributions -->
<g class="rise" style="animation-delay:.2s">
  <g transform="translate(174,48)">${elvenStar(5, C.gold)}</g>
  <text x="174" y="114" text-anchor="middle" font-family="${F.deco}" font-weight="700" font-size="44" fill="${C.goldLight}">${esc(d.total)}</text>
  <text x="174" y="146" text-anchor="middle" font-family="${F.title}" font-weight="600" font-size="13.5" letter-spacing="2.2" fill="${C.silver}">TOTAL CONTRIBUTIONS</text>
  <text x="174" y="172" text-anchor="middle" font-family="${F.body}" font-style="italic" font-size="16" fill="${C.mist}">${esc(fmtDate(d.first))} – Present</text>
</g>

<!-- Center: Current Streak -->
<circle cx="${cx}" cy="${cy}" r="88" fill="url(#stGlow)" class="glow"/>
<circle cx="${cx}" cy="${cy}" r="46" fill="${C.bg0}" stroke="${C.lineSoft}" stroke-width="5"/>
<circle cx="${cx}" cy="${cy}" r="46" fill="none" stroke="url(#stRing)" stroke-width="5" stroke-linecap="round" transform="rotate(-90 ${cx} ${cy})" class="ringDraw"/>
<!-- Flame crown -->
<circle cx="${cx}" cy="${cy - 46}" r="14" fill="${C.bg0}"/>
<g class="flame">
  <path d="M${cx},${cy - 60} C${cx + 8},${cy - 50} ${cx + 7},${cy - 40} ${cx},${cy - 37} C${cx - 7},${cy - 40} ${cx - 8},${cy - 50} ${cx},${cy - 60} Z" fill="${C.ember}"/>
  <path d="M${cx},${cy - 52} C${cx + 4},${cy - 46} ${cx + 3.5},${cy - 41} ${cx},${cy - 39} C${cx - 3.5},${cy - 41} ${cx - 4},${cy - 46} ${cx},${cy - 52} Z" fill="${C.emberLight}"/>
</g>
<g class="rise" style="animation-delay:.4s">
  <text x="${cx}" y="${cy + 14}" text-anchor="middle" font-family="${F.deco}" font-weight="700" font-size="40" fill="${C.goldLight}">${esc(d.current.length)}</text>
  <text x="${cx}" y="174" text-anchor="middle" font-family="${F.title}" font-weight="600" font-size="14" letter-spacing="2.4" fill="${C.gold}">CURRENT STREAK</text>
  <text x="${cx}" y="196" text-anchor="middle" font-family="${F.body}" font-style="italic" font-size="15.5" fill="${C.mist}">${esc(fmtRange(d.current.start, d.current.end))}</text>
</g>

<!-- Right: Longest Streak -->
<g class="rise" style="animation-delay:.6s">
  <g transform="translate(826,48)">${elvenStar(5, C.star)}</g>
  <text x="826" y="114" text-anchor="middle" font-family="${F.deco}" font-weight="700" font-size="44" fill="${C.goldLight}">${esc(d.longest.length)}</text>
  <text x="826" y="146" text-anchor="middle" font-family="${F.title}" font-weight="600" font-size="13.5" letter-spacing="2.2" fill="${C.silver}">LONGEST STREAK</text>
  <text x="826" y="172" text-anchor="middle" font-family="${F.body}" font-style="italic" font-size="16" fill="${C.mist}">${esc(fmtRange(d.longest.start, d.longest.end))}</text>
</g>
`;
  return { streak: svg(W, H, body, { title: 'Contribution streak', style }) };
}
