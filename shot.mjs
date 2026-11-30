// Render broadsheet.html to entry.png (1024x1024) with Puppeteer's bundled Chrome.
// Run: node shot.mjs [png|jpg]  (default png)
import puppeteer from 'puppeteer';
import { writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = dirname(fileURLToPath(import.meta.url));
const mode = process.argv[2] || 'png';

const browser = await puppeteer.launch({
  headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage', '--force-device-scale-factor=1'],
});
const page = await browser.newPage();
await page.setViewport({ width: 1024, height: 1024, deviceScaleFactor: 1 });
page.on('pageerror', (e) => console.error('page error:', String(e).slice(0, 300)));
await page.goto('file://' + join(dir, 'broadsheet.html'), { waitUntil: 'domcontentloaded' });
await page.waitForFunction(() => document.fonts.ready.then(() => window.__mapReady === true), { timeout: 15000 });
await new Promise((r) => setTimeout(r, 400));

let buf;
if (mode === 'jpg') {
  let q = 90;
  for (;;) {
    buf = await page.screenshot({ type: 'jpeg', quality: q, clip: { x: 0, y: 0, width: 1024, height: 1024 } });
    if (buf.length <= 1048576 || q <= 50) break;
    q -= 8;
  }
  console.log(`jpg quality=${q}`);
} else {
  buf = await page.screenshot({ type: 'png', clip: { x: 0, y: 0, width: 1024, height: 1024 } });
}
writeFileSync(join(dir, 'entry.png'), buf);
console.log(`entry.png: ${buf.length} bytes (${(buf.length / 1024).toFixed(1)} KiB)`);
await browser.close();
