// Rebuilds the icons and one sharing image per language: npm run images [-- path to Edge or Chrome]
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { dictionaries } from '../src/i18n/index.ts';

const browser = process.argv[2] ?? 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const logo = readFileSync('public/logo.svg');
await sharp(logo, { density: 400 }).resize(180).flatten({ background: '#1c1c1f' }).png().toFile('public/apple-touch-icon.png');
await sharp(logo, { density: 600 }).resize(512).png().toFile('public/icon-512.png');

const font = (f) => readFileSync(`node_modules/@fontsource-variable/alexandria/files/alexandria-${f}-wght-normal.woff2`).toString('base64');
const faces = [['arabic', 'U+0600-06FF,U+200C,U+FB50-FDFF,U+FE70-FEFC'], ['latin', 'U+0000-00FF,U+2018-201D']]
  .map(([f, range]) => `@font-face{font-family:A;src:url(data:font/woff2;base64,${font(f)});font-weight:100 900;unicode-range:${range}}`).join('');
const arcs = '<path d="M54,30 A24,24 0 0 1 78,54 A16,16 0 0 1 46,54 A8,8 0 0 1 54,46"/><path d="M54,78 A24,24 0 0 1 30,54 A16,16 0 0 1 62,54 A8,8 0 0 1 54,62"/>';

for (const t of Object.values(dictionaries)) {
  const rtl = t.dir === 'rtl';
  const [logoSide, textSide] = rtl ? ['left', 'right'] : ['right', 'left'];
  const big = rtl || t.code === 'zh';
  const html = `<!doctype html><html lang="${t.lang}"><meta charset="utf-8"><style>${faces}
body{margin:0;width:1200px;height:630px;overflow:hidden;position:relative;background:#f97316;color:#1f0e02;font-family:A,'Microsoft YaHei',sans-serif}
svg{position:absolute;fill:none;stroke-linecap:round;stroke-linejoin:round}
div{position:absolute;${textSide}:80px;top:0;height:630px;width:750px;display:flex;flex-direction:column;justify-content:center;gap:28px;direction:${t.dir}}
h1{margin:0;font-size:${big ? 76 : 58}px;line-height:1.35;font-weight:800}
p{margin:0;font-size:${big ? 30 : 27}px;line-height:1.5;font-weight:550;color:#3b1400;text-wrap:balance}
</style><svg viewBox="24 24 60 60" style="width:1000px;${logoSide}:-330px;top:-185px;stroke:#ff9142;stroke-width:5">${arcs}</svg>
<svg viewBox="0 0 108 108" style="width:230px;${logoSide}:80px;top:200px;stroke:#f97316;stroke-width:6"><rect width="108" height="108" rx="24" fill="#1c1c1f" stroke="none"/>${arcs}</svg>
<div><h1>${t.hero.title.join('<br>')}</h1><p>${t.meta.og}</p></div></html>`;
  const dir = mkdtempSync(join(tmpdir(), 'vortiq-og-'));
  writeFileSync(join(dir, 'og.html'), html);
  const shot = join(dir, 'og.png');
  execFileSync(browser, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--user-data-dir=${join(dir, 'profile')}`, '--window-size=1200,630', '--virtual-time-budget=2000', `--screenshot=${shot}`, pathToFileURL(join(dir, 'og.html')).href], { timeout: 60_000, stdio: 'ignore' });
  // On Windows the launcher can return before the browser has written the file.
  let image;
  for (let i = 0; !image && i < 120; i++) {
    if (existsSync(shot)) image = await sharp(readFileSync(shot)).resize(1200, 630).png({ palette: true, quality: 90 }).toBuffer().catch(() => undefined);
    if (!image) await wait(250);
  }
  if (!image) throw new Error(`No screenshot for ${t.code}`);
  writeFileSync(`public/og-${t.code}.png`, image);
  console.log(`og-${t.code}.png`);
}
