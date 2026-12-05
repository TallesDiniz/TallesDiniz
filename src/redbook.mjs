import { readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { C, F, svg, baseStyle, frame, elvenStar, esc } from './lib.mjs';

// The Red Book: self-generated GitHub stats (the public github-readme-stats instance is unreliable).
// Public REST data only. With GITHUB_TOKEN (e.g. in a GitHub Action) it also reads last-year contributions.
const USER = 'TallesDiniz';
const CACHE = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '.cache', 'github-data.json');
const IGNORE_LANGS = new Set(['Batchfile', 'Procfile', 'Dockerfile', 'Shell']);

async function gh(url) {
  const headers = { 'User-Agent': 'redbook-svg', Accept: 'application/vnd.github+json' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const r = await fetch(url, { headers });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.json();
}

async function contributions() {
  if (!process.env.GITHUB_TOKEN) return null;
  const q = `query{user(login:"${USER}"){contributionsCollection{contributionCalendar{totalContributions}}}}`;
  const r = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.GITHUB_TOKEN}`, 'User-Agent': 'redbook-svg' },
    body: JSON.stringify({ query: q }),
  });
  const j = await r.json();
  return j?.data?.user?.contributionsCollection?.contributionCalendar?.totalContributions ?? null;
}

async function load() {
  if (!process.env.REFRESH && existsSync(CACHE)) return JSON.parse(await readFile(CACHE, 'utf8'));
  const user = await gh(`https://api.github.com/users/${USER}`);
  const repos = (await gh(`https://api.github.com/users/${USER}/repos?per_page=100&type=owner`)).filter((r) => !r.fork && r.name !== USER);
  const langs = {};
  for (const r of repos) {
    const l = await gh(r.languages_url);
    for (const [k, v] of Object.entries(l)) if (!IGNORE_LANGS.has(k)) langs[k] = (langs[k] || 0) + v;
  }
  const data = {
    fetched: new Date().toISOString().slice(0, 10),
    repos: repos.length,
    stars: repos.reduce((a, r) => a + r.stargazers_count, 0),
    since: user.created_at.slice(0, 4),
    langs,
    contributions: await contributions(),
  };
  await writeFile(CACHE, JSON.stringify(data, null, 2));
  return data;
}

export default async function redbook() {
  const d = await load();
  const W = 1000, H = 316;
  const total = Object.values(d.langs).reduce((a, b) => a + b, 0);
  const top = Object.entries(d.langs).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const colors = [C.gold, C.leaf, C.star, C.ember, C.silver, C.mist];
  const style = baseStyle(`
.bar{transform-box:fill-box;transform-origin:left;transform:scaleX(0);animation:grow 1.6s cubic-bezier(.2,.7,.2,1) forwards}
@keyframes grow{to{transform:scaleX(1)}}
`, H);

  const stats = [
    [String(d.repos), 'public quests (repositories)'],
    [String(Object.keys(d.langs).length), 'languages walked'],
    [d.since, 'on the road since'],
    d.contributions != null ? [String(d.contributions), 'contributions in the last year'] : [String(d.stars), 'stars gathered'],
  ];
  const left = stats.map(([n, l], i) => `
    <g class="rise" style="animation-delay:${0.2 + i * 0.2}s">
      <g transform="translate(52,${82 + i * 50})">${elvenStar(6, C.gold)}</g>
      <text x="70" y="${90 + i * 50}" font-family="${F.deco}" font-weight="700" font-size="26" fill="${C.goldLight}">${esc(n)}</text>
      <text x="${70 + n.length * 19 + 12}" y="${89 + i * 50}" font-family="${F.body}" font-style="italic" font-size="18" fill="${C.silver}">${esc(l)}</text>
    </g>`).join('');

  const maxW = 280;
  const right = top.map(([name, v], i) => {
    const pct = (v / total) * 100;
    const w = Math.max(4, (v / top[0][1]) * maxW);
    const y = 72 + i * 36;
    return `
    <text x="500" y="${y + 13}" font-family="${F.title}" font-weight="600" font-size="14" letter-spacing="1" fill="${C.silver}">${esc(name)}</text>
    <rect x="610" y="${y}" width="${maxW}" height="16" rx="8" fill="${C.lineSoft}"/>
    <rect x="610" y="${y}" width="${w.toFixed(1)}" height="16" rx="8" fill="${colors[i]}" class="bar" style="animation-delay:${0.4 + i * 0.15}s"/>
    <text x="${W - 40}" y="${y + 13}" text-anchor="end" font-family="${F.body}" font-weight="600" font-size="15" fill="${C.mist}">${pct.toFixed(1)}%</text>`;
  }).join('');

  const body = `${frame(W, H, 'rb')}
<text x="40" y="50" font-family="${F.title}" font-size="13" letter-spacing="3" fill="${C.mist}">CHRONICLE</text>
${left}
<path d="M470,40 L470,${H - 40}" stroke="${C.gold}" stroke-opacity=".25"/>
<text x="500" y="50" font-family="${F.title}" font-size="13" letter-spacing="3" fill="${C.mist}">TONGUES SPOKEN · BY CODE VOLUME</text>
${right}
<text x="${W - 40}" y="${H - 18}" text-anchor="end" font-family="${F.body}" font-style="italic" font-size="13" fill="${C.mist}" fill-opacity=".7">public repositories · updated ${d.fetched}</text>
`;
  return { redbook: svg(W, H, body, { title: 'The Red Book — GitHub stats', style }) };
}
