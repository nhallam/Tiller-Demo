/*
 * Build assets/icon.icns from assets/icon.svg.
 *
 * Renders the SVG at each size with Chromium (Playwright) and packs the PNGs
 * into an ICNS container by hand, so it works on any platform.
 *
 *     npm install --no-save playwright && node assets/make-icns.js
 */
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

// ICNS entry types whose payload is a PNG of the given pixel size.
const ENTRIES = [
  ["icp4", 16], ["icp5", 32], ["icp6", 64], ["ic07", 128], ["ic08", 256],
  ["ic09", 512], ["ic10", 1024], ["ic11", 32], ["ic12", 64], ["ic13", 256], ["ic14", 512],
];

(async () => {
  const svg = fs.readFileSync(path.join(__dirname, "icon.svg"), "utf8");
  const browser = await chromium.launch(
    process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}
  );
  const pngs = {};
  for (const size of [...new Set(ENTRIES.map((e) => e[1]))]) {
    const page = await browser.newPage({ viewport: { width: size, height: size } });
    await page.setContent(
      `<body style="margin:0;background:transparent">${svg.replace("<svg ", `<svg width="${size}" height="${size}" `)}</body>`
    );
    pngs[size] = await page.screenshot({ omitBackground: true });
    await page.close();
  }
  await browser.close();

  const chunks = ENTRIES.map(([type, size]) => {
    const header = Buffer.alloc(8);
    header.write(type, 0, "ascii");
    header.writeUInt32BE(pngs[size].length + 8, 4);
    return Buffer.concat([header, pngs[size]]);
  });
  const body = Buffer.concat(chunks);
  const head = Buffer.alloc(8);
  head.write("icns", 0, "ascii");
  head.writeUInt32BE(body.length + 8, 4);

  fs.writeFileSync(path.join(__dirname, "icon.icns"), Buffer.concat([head, body]));
  fs.writeFileSync(path.join(__dirname, "icon.png"), pngs[512]);
  console.log("wrote icon.icns (" + (body.length + 8) + " bytes) and icon.png");
})();
