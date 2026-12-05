import { C, F, svg, baseStyle, elvenStar, esc } from './lib.mjs';

// Section headers: title + Tolkien-flavoured subtitle with an ornament that draws itself.
const SECTIONS = [
  ['road', 'The Road So Far', 'It’s a dangerous business, going out your door.'],
  ['map', 'Map of the Journey', 'From the Shire to the fires of the quest ahead.'],
  ['quest', 'The One Quest', 'A system that runs every week — not a demo.'],
  ['quests', 'Quests Completed', 'Journeys already walked, each one a lesson learned.'],
  ['fellowship', 'The Fellowship', 'The tools that walk beside me.'],
  ['forge', 'In the Forge', 'What is being hammered into shape right now.'],
  ['redbook', 'The Red Book of Westmarch', 'A chronicle of every step of the journey.'],
  ['palantir', 'The Palantír', 'Seeing-stones connect distant lands.'],
];

function header([, title, sub]) {
  const W = 1000, H = 104;
  const cx = W / 2;
  // Approximate Cinzel width: ~0.78em per char at 30px, spaces narrower.
  const tw = [...title].reduce((a, ch) => a + (ch === ' ' ? 9 : 21), 0);
  const half = tw / 2 + 26;
  const style = baseStyle(`
.l{stroke-dasharray:400;stroke-dashoffset:400;animation:draw 1.8s ease .2s forwards}
.spin{animation:spin 14s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
`, H);
  const ornament = (dir) => {
    const x0 = cx + dir * half;
    const x1 = dir > 0 ? W - 60 : 60;
    return `
    <path class="l" d="M${x0},46 L${x1},46" stroke="${C.gold}" stroke-opacity=".75" stroke-width="1.3" fill="none"/>
    <path class="l" d="M${x0 + dir * 10},52 L${x1 - dir * 40},52" stroke="${C.gold}" stroke-opacity=".3" stroke-width="1" fill="none"/>
    <g transform="translate(${x1},46)" class="fadein" style="animation-delay:1.6s">
      <rect x="-4" y="-4" width="8" height="8" transform="rotate(45)" fill="${C.gold}"/>
    </g>`;
  };
  const body = `
<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="12" fill="${C.bg0}" stroke="${C.lineSoft}"/>
${ornament(-1)}${ornament(1)}
<g transform="translate(${cx},16)"><g class="spin">${elvenStar(7, C.gold)}</g></g>
<text x="${cx}" y="57" text-anchor="middle" font-family="${F.title}" font-weight="600" font-size="30" letter-spacing="1.5" fill="${C.goldLight}" class="rise">${esc(title)}</text>
<text x="${cx}" y="86" text-anchor="middle" font-family="${F.body}" font-style="italic" font-size="18" fill="${C.mist}" class="fadein" style="animation-delay:.8s">${esc(sub)}</text>
`;
  return svg(W, H, body, { title, style });
}

export default function headers() {
  const out = {};
  for (const s of SECTIONS) out[`header-${s[0]}`] = header(s);
  return out;
}
