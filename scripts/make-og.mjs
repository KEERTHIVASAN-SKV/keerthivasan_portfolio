// Renders scripts/og/og.html to public/og.jpg (1200 x 630) with a local Chrome or Edge.
// Run: node scripts/make-og.mjs   (set CHROME_PATH if the browser is somewhere else)
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const candidates = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
];
const browser = candidates.find((path) => path && existsSync(path));
if (!browser) {
  console.error('No Chrome or Edge found. Set CHROME_PATH to the browser executable.');
  process.exit(1);
}

const template = new URL('./og/og.html', import.meta.url);
const output = fileURLToPath(new URL('../public/og.jpg', import.meta.url));
const work = mkdtempSync(join(tmpdir(), 'og-'));
const shot = join(work, 'og.png');

try {
  execFileSync(browser, [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    '--allow-file-access-from-files',
    '--virtual-time-budget=4000',
    '--window-size=1200,630',
    `--screenshot=${shot}`,
    template.href,
  ]);
  const info = await sharp(shot)
    .resize(1200, 630, { fit: 'cover', position: 'top' })
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(output);
  console.log(`Wrote public/og.jpg (${info.width}x${info.height}, ${Math.round(info.size / 1024)} kB)`);
} finally {
  rmSync(work, { recursive: true, force: true });
}
