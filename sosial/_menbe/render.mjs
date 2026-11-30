// Sosial şəbəkə vizuallarını PNG-yə çevirir: `node sosial/_menbe/render.mjs` (repo kökündən və ya istənilən yerdən).
// Playwright (Chromium) tələb edir. Hər HTML-dəki `.kadr` elementi öz id-si ilə ayrıca PNG olur.
import {createRequire} from 'node:module';
const {chromium} = createRequire(import.meta.url)('playwright'); // qlobal quraşdırılmış Playwright da tapılsın
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const isler = [
  ['profil.html', '../profil', 1080],
  ['highlight.html', '../highlight', 1080],
  ['karusel.html', '../karusel', 1080],
];
const browser = await chromium.launch();
const page = await browser.newPage({viewport: {width: 1200, height: 2000}, deviceScaleFactor: 1});
for (const [html, cixis] of isler) {
  await page.goto(pathToFileURL(path.join(dir, html)).href);
  await page.evaluate(() => document.fonts.ready);
  for (const el of await page.$$('.kadr')) {
    const id = await el.getAttribute('id');
    const fayl = path.join(dir, cixis, `${id}.png`);
    await el.screenshot({path: fayl});
    console.log(path.relative(path.join(dir, '..'), fayl));
  }
}
await browser.close();
