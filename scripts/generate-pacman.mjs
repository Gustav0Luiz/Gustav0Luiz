import { createHash } from 'node:crypto';
import { mkdtemp, readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

// Same renderer as abozanona/pacman-contribution-graph, pinned and integrity checked.
// Using the library directly avoids the action wrapper's analytics/leaderboard calls.
const revision = '70945878b1118303b37b88060fc7145e1a57d7b1';
const expectedHash = 'd7cbb83853ea4ffd73adb862fcfd5f62370beb8592f8dfb3abf750c38b0ff004';
const url = `https://raw.githubusercontent.com/abozanona/pacman-contribution-graph/${revision}/dist/pacman-contribution-graph.min.js`;
const root = new URL('../', import.meta.url);
const temporary = await mkdtemp(join(tmpdir(), 'profile-pacman-'));
const bootstrap = process.argv.includes('--bootstrap');

try {
  let library;
  if (bootstrap) {
    // Optional offline bootstrap from a public calendar captured from GitHub.
    if (!process.env.PACMAN_LIBRARY || !process.env.PACMAN_CALENDAR) {
      throw new Error('Bootstrap requires PACMAN_LIBRARY and PACMAN_CALENDAR.');
    }
    library = await readFile(process.env.PACMAN_LIBRARY);
  } else {
    if (!process.env.GITHUB_TOKEN) throw new Error('GITHUB_TOKEN is required; use the GitHub Actions workflow.');
    const response = await fetch(url, { signal: AbortSignal.timeout(60000) });
    if (!response.ok) throw new Error(`Renderer download failed: ${response.status}`);
    library = Buffer.from(await response.arrayBuffer());
  }
  if (createHash('sha256').update(library).digest('hex') !== expectedHash) {
    throw new Error('Renderer integrity check failed.');
  }
  const modulePath = join(temporary, 'renderer.mjs');
  await writeFile(modulePath, library);
  const { PacmanRenderer } = await import(pathToFileURL(modulePath).href);

  if (bootstrap) {
    const days = JSON.parse(await readFile(process.env.PACMAN_CALENDAR, 'utf8'));
    if (days.length < 365 || days.some(day => !Number.isInteger(day.count) || day.count < 0 || !Number.isInteger(day.level) || day.level < 0 || day.level > 4)) {
      throw new Error('Invalid public calendar.');
    }
    const levels = ['NONE', 'FIRST_QUARTILE', 'SECOND_QUARTILE', 'THIRD_QUARTILE', 'FOURTH_QUARTILE'];
    // Feed the unchanged renderer the actual public calendar in its GraphQL shape.
    globalThis.fetch = async request => {
      if (request !== 'https://api.github.com/graphql') throw new Error('Unexpected bootstrap network request.');
      return new Response(JSON.stringify({ data: { user: { contributionsCollection: { contributionCalendar: {
        weeks: [{ contributionDays: days.map(day => ({ date: day.date, contributionCount: day.count, color: '', contributionLevel: levels[day.level] })) }]
      } } } } }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    };
  }

  await mkdir(new URL('profile/', root), { recursive: true });
  for (const [theme, filename] of [['github', 'pacman-light.svg'], ['github-dark', 'pacman-dark.svg']]) {
    let svg = '';
    const renderer = new PacmanRenderer({
      platform: 'github',
      username: process.env.GITHUB_REPOSITORY_OWNER || 'Gustav0Luiz',
      gameTheme: theme,
      playerStyle: 'opportunistic',
      githubSettings: { accessToken: bootstrap ? 'offline-public-calendar' : process.env.GITHUB_TOKEN },
      svgCallback: value => { svg = value; },
      gameOverCallback: () => {},
      pointsIncreasedCallback: () => {},
    });
    await renderer.start();
    if (!svg.includes('<svg') || !svg.includes('id="pacman"') || !svg.includes('<animate')) {
      throw new Error(`Incomplete Pac-Man SVG for ${theme}.`);
    }
    await writeFile(new URL(`profile/${filename}`, root), svg.replace(/[ \t]+$/gm, '').trim() + '\n');
    console.log(`Generated profile/${filename}`);
  }
} finally {
  await rm(temporary, { recursive: true, force: true });
}
