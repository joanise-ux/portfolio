// Renders the banners to PNG: node render.cjs
//   baner.html    -> baner-linkedin.png (3168 × 792) and baner-linkedin-1584.png
//   baner-en.html -> baner-linkedin-en.png and baner-linkedin-en-1584.png
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  for (const [src, name] of [['baner.html', 'baner-linkedin'], ['baner-en.html', 'baner-linkedin-en']]) {
    for (const [scale, suffix] of [[2, ''], [1, '-1584']]) {
      const p = await b.newPage({ viewport: { width: 1584, height: 396 }, deviceScaleFactor: scale });
      await p.goto('file://' + path.join(__dirname, src), { waitUntil: 'networkidle' });
      await p.evaluate(() => document.fonts.ready);
      await p.locator('#banner').screenshot({ path: path.join(__dirname, name + suffix + '.png') });
      await p.close();
    }
  }
  await b.close();
})();
