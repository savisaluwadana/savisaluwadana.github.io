// Draws a 1200x630 black-and-white preview card for every inner page.
// Needs Playwright: npm install --prefix tooling/browser --no-save playwright, then
// NODE_PATH is not used by ES modules, so pass its location: PLAYWRIGHT=<path to playwright/index.mjs> node scripts/build-social-cards.mjs
import { readFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT || path.join(root, 'tooling/browser/node_modules/playwright/index.mjs')));
const routes = (await readFile(path.join(root, 'sitemap.txt'), 'utf8')).trim().split('\n').map(url => new URL(url).pathname).filter(route => route !== '/');
const font = (await readFile(path.join(root, 'fonts/inter-latin.woff2'))).toString('base64');
await mkdir(path.join(root, 'docs/cards'), { recursive: true });
const browser = await chromium.launch(process.env.CHANNEL ? { channel: process.env.CHANNEL } : {});
const draw = async () => {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  for (let route; (route = routes.shift());) {
    const html = await readFile(path.join(root, route.slice(1) + (route.endsWith('/') ? 'index.html' : '')), 'utf8');
    const heading = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1].replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '');
    const label = route === '/about/' ? 'Software engineer, Sri Lanka' : route.startsWith('/insights/') ? 'Writing' : /^\/(products|projects)\//.test(route) ? 'Project' : 'Engineering';
    const size = heading.length > 55 ? 76 : heading.length > 28 ? 92 : 124;
    await page.setContent(`<style>@font-face{font-family:Inter;src:url(data:font/woff2;base64,${font});font-weight:400 700}body{margin:0;box-sizing:border-box;width:1200px;height:630px;padding:64px 72px;background:#000;color:#fff;font:400 28px/1.3 Inter;display:flex;flex-direction:column;justify-content:space-between}b{font-weight:600}h1{margin:0;font-size:${size}px;line-height:1;font-weight:600;letter-spacing:-.05em;text-wrap:balance}div{display:flex;justify-content:space-between;color:#b8b8b8}</style><div><b style="color:#fff">Savi Saluwadana</b><span>${label}</span></div><h1>${heading}</h1><div style="border-top:1px solid #555;padding-top:26px"><span>savisaluwadana.github.io</span></div>`);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(root, `docs/cards/${route.replace(/^\/|\/$|\.html$/g, '').replaceAll('/', '-')}.png`) });
  }
  await page.close();
};
await Promise.all([draw(), draw(), draw(), draw()]);
await browser.close();
