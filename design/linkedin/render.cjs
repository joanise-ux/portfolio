// Renders baner.html to PNG: node render.cjs  ->  baner-linkedin.png (3168 × 792) and baner-linkedin-1584.png
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  for (const [scale, out] of [[2, 'baner-linkedin.png'], [1, 'baner-linkedin-1584.png']]) {
    const p = await b.newPage({ viewport: { width: 1584, height: 396 }, deviceScaleFactor: scale });
    await p.goto('file://' + path.join(__dirname, 'baner.html'), { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    await p.locator('#banner').screenshot({ path: path.join(__dirname, out) });
    await p.close();
  }
  await b.close();
})();
