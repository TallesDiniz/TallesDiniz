// Build: renders every SVG module into assets/, embeds subsetted Google Fonts
// (GitHub serves README images as <img>, so external fonts never load — they must be inlined),
// then writes preview.html that mimics GitHub's README rendering.
import { writeFile, readFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const STATIC = !!process.env.STATIC; // debug: freeze animations at their end state for screenshots
const ASSETS = path.join(ROOT, STATIC ? 'assets-static' : 'assets');
const CACHE = path.join(ROOT, '.cache');

const MODULES = ['hero', 'headers', 'map', 'quest', 'cards', 'extras', 'redbook', 'streak'];

const FONTS = [
  { match: "'Cinzel Decorative'", family: 'Cinzel+Decorative:wght@700' },
  { match: "'Cinzel'", family: 'Cinzel:wght@400;600' },
  { match: "'Cormorant Garamond'", family: 'Cormorant+Garamond:ital,wght@0,500;0,600;1,500' },
];
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"');

function usedChars(svg) {
  const noStyle = svg.replace(/<style>[\s\S]*?<\/style>/g, '');
  let text = '';
  for (const m of noStyle.matchAll(/>([^<]+)</g)) text += decode(m[1]);
  const set = new Set([...text.replace(/\s+/g, '')]);
  set.add(' ');
  return [...set].sort().join('');
}

async function cached(key, fn) {
  const file = path.join(CACHE, createHash('sha1').update(key).digest('hex'));
  if (existsSync(file)) return readFile(file, 'utf8');
  const val = await fn();
  await writeFile(file, val);
  return val;
}

async function fontFaces(family, chars) {
  const url = `https://fonts.googleapis.com/css2?family=${family}&text=${encodeURIComponent(chars)}&display=block`;
  return cached(url, async () => {
    const css = await (await fetch(url, { headers: { 'User-Agent': UA } })).text();
    if (!css.includes('@font-face')) throw new Error(`No font-face for ${family}: ${css.slice(0, 200)}`);
    const blocks = [...css.matchAll(/@font-face\s*{[\s\S]*?}/g)].map((m) => m[0]);
    const out = [];
    for (const b of blocks) {
      const src = b.match(/url\((.*?)\)/)[1];
      const buf = Buffer.from(await (await fetch(src, { headers: { 'User-Agent': UA } })).arrayBuffer());
      out.push(b.replace(/src:[^;]+;/, `src:url(data:font/woff2;base64,${buf.toString('base64')}) format('woff2');`)
        .replace(/\s*unicode-range:[^;]+;/, '').replace(/\n\s*/g, ''));
    }
    return out.join('\n');
  });
}

async function embedFonts(svg) {
  const chars = usedChars(svg);
  const faces = [];
  for (const f of FONTS) if (svg.includes(f.match)) faces.push(await fontFaces(f.family, chars));
  return svg.replace('/*FONTS*/', faces.join('\n') + (STATIC ? '\n*{animation-duration:1ms!important;animation-delay:0s!important;animation-iteration-count:1!important}' : ''));
}

async function main() {
  await mkdir(ASSETS, { recursive: true });
  await mkdir(CACHE, { recursive: true });
  const report = [];
  for (const m of MODULES) {
    const mod = await import(`./src/${m}.mjs`);
    let res = await mod.default();
    if (typeof res === 'string') res = { [m]: res };
    for (const [name, raw] of Object.entries(res)) {
      const svg = await embedFonts(raw);
      await writeFile(path.join(ASSETS, `${name}.svg`), svg);
      report.push(`${name}.svg  ${(svg.length / 1024).toFixed(1)} KB`);
    }
  }
  console.log(report.join('\n'));

  const tplPath = path.join(ROOT, 'preview.template.html');
  if (existsSync(tplPath)) {
    const md = await readFile(path.join(ROOT, 'README.md'), 'utf8');
    const tpl = await readFile(tplPath, 'utf8');
    const outMd = STATIC ? md.replace(/assets\//g, 'assets-static/') : md;
    await writeFile(path.join(ROOT, STATIC ? 'preview-static.html' : 'preview.html'), tpl.replace('/*README*/""', JSON.stringify(outMd)));
    console.log('preview.html written');
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
