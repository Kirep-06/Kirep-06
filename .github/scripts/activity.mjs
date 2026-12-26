import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

const query = `query {
  user(login: "Kirep-06") {
    contributionsCollection {
      totalCommitContributions
      totalPullRequestContributions
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date weekday contributionCount contributionLevel } }
      }
    }
  }
}`;
const response = JSON.parse(execFileSync('gh', ['api', 'graphql', '-f', 'query=' + query], {
  encoding: 'utf8',
  timeout: 60000,
}));
if (response.errors?.length) throw new Error(response.errors[0].message);
const data = response.data.user.contributionsCollection;
const { weeks, totalContributions } = data.contributionCalendar;
const days = weeks.flatMap(week => week.contributionDays);
const first = days[0].date;
const last = days.at(-1).date;
const counts = [totalContributions, data.totalCommitContributions,
  data.totalPullRequestContributions, days.filter(day => day.contributionCount > 0).length];
const levels = ['NONE', 'FIRST_QUARTILE', 'SECOND_QUARTILE', 'THIRD_QUARTILE', 'FOURTH_QUARTILE'];
const natural = n => Number.isSafeInteger(n) && n >= 0;
if (!counts.every(natural) || days.length < 360 || weeks.length > 54 ||
    days.some(d => !/^\d{4}-\d{2}-\d{2}$/.test(d.date) || !natural(d.contributionCount) ||
      !natural(d.weekday) || d.weekday > 6 || !levels.includes(d.contributionLevel)) ||
    totalContributions !== days.reduce((sum, d) => sum + d.contributionCount, 0)) {
  throw new Error('Incomplete calendar. Keeping previous activity.');
}

const [contributions, commits, prs, active] = counts.map(n => n.toLocaleString('en-US'));
const alt = `GitHub activity from ${first} to ${last} — ${contributions} contributions, ${commits} commits, ${prs} pull requests and ${active} active days`;
const readme = readFileSync('README.md', 'utf8');
const marker = /^!\[GitHub activity[^\]]*\]\(assets\/activity\.svg\)$/gm;
if (readme.match(marker)?.length !== 1) throw new Error('Expected one activity image in README.md');

const text = (x, y, size, value, fill, weight = 500, font = 'Consolas,Menlo,monospace') =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" font-family="${font}" font-weight="${weight}">${value}</text>`;
const rect = (x, y, w, h, color, radius = 0, attrs = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${radius}" fill="${color}" ${attrs}/>`;
const muted = '#b1bfda';
const labels = ['Contributions', 'Commits', 'Pull requests', 'Active days'];
const accents = ['#86e4da', '#abbaff', '#ffb988', '#d1b6ff'];
let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1060 296" width="1060" height="296" role="img">
<title>${alt}</title>
<defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#121a33"/><stop offset="1" stop-color="#1a1b39"/></linearGradient></defs>
${rect(0, 0, 1060, 296, 'url(#bg)', 16)}`;
for (const [i, x] of [30, 298, 548, 811].entries()) {
  svg += text(x, 53, 39, counts[i].toLocaleString('en-US'), accents[i], 700);
  svg += text(x, 83, 22, labels[i], muted, 500, 'Segoe UI,Arial,sans-serif');
  if (i) svg += rect(x - 40, 26, 1, 55, '#36415e');
}

const palette = ['#283352', '#3f598f', '#646fc5', '#67b4d0', '#79efdc'];
const point = (x, y) => [28 + Math.round(x * 988 / (weeks.length - 1)), 111 + y * 19];
const path = [];
const cells = new Map();
let row = 5;
for (const [x, week] of weeks.entries()) {
  const targets = [];
  for (const d of week.contributionDays) {
    const level = levels.indexOf(d.contributionLevel);
    if (d.contributionCount) targets.push(d.weekday);
    cells.set(x + ',' + d.weekday, level);
  }
  // A weekly column may start or end midweek. Never invent future contributions.
  const dest = targets.length
    ? targets.reduce((a, b) => Math.abs(row - a) > Math.abs(row - b) ? a : b)
    : Math.round(3 + 2 * Math.cos(x / 4));
  path.push([x, row]);
  while (row !== dest) {
    row += Math.sign(dest - row);
    path.push([x, row]);
  }
}

const colors = ['#fff4b5', '#ffce86', '#ffb37c', '#ff9c82', '#ee828b', '#d973a1', '#ae6ba8', '#905ead', '#6c549d'];
const steps = path.length + colors.length + 5;
const tick = 0.115;
const duration = (steps * tick).toFixed(3);
const start = 13;
let css = '@keyframes move{';
const eaten = new Map();
for (let i = 0; i <= steps; i++) {
  const [x, y] = point(...path[i % path.length]);
  css += `${(100 * i / steps).toFixed(3)}%{transform:translate(${x}px,${y}px);opacity:${i < path.length || i === steps ? 1 : 0}}\n`;
  if (i < path.length) eaten.set(path[i].join(','), i);
}
css += '}@keyframes eat{0%,6%{opacity:.13}11%,100%{opacity:1}}';
css += '@media(prefers-reduced-motion:reduce){*{animation:none!important}}';
svg += `<style>${css}</style>\n`;
for (const [key, level] of cells) {
  const i = eaten.get(key);
  const delay = i === undefined ? 0 : ((i - start + steps) % steps - steps) * tick;
  const attrs = level && i !== undefined
    ? `style="animation:eat ${duration}s linear ${delay.toFixed(3)}s infinite"` : '';
  svg += rect(...point(...key.split(',').map(Number)), 15, 15, palette[level], 3, attrs) + '\n';
}
for (let n = colors.length - 1; n >= 0; n--) {
  const [x, y] = point(...path[start - n]);
  const delay = ((n - start) * tick).toFixed(3);
  svg += `<g style="transform:translate(${x}px,${y}px);animation:move ${duration}s steps(1,end) ${delay}s infinite">`;
  svg += rect(0, 0, 15, 15, colors[n], n ? 3 : 5);
  if (!n) svg += rect(9, 3, 3, 3, '#15203a', 1) + rect(9, 9, 3, 3, '#15203a', 1);
  svg += '</g>\n';
}
svg += text(28, 275, 19, first + '  —  ' + last, muted) + text(747, 275, 18, 'Less', muted);
palette.forEach((color, i) => { svg += rect(808 + i * 23, 260, 16, 16, color, 3); });
svg += text(936, 275, 18, 'More', muted) + '</svg>\n';
writeFileSync('assets/activity.svg', svg);
writeFileSync('README.md', readme.replace(marker, `![${alt}](assets/activity.svg)`));
console.log(alt);
