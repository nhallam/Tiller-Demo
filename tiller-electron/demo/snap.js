/*
 * Headless check: load a demo page in Chromium, collect console output and
 * failed requests, screenshot the result.
 *
 *     node demo/snap.js [admin|hud] [out.png] [width height] [settleMs]
 */
const { chromium } = require("playwright");

(async () => {
  const page_ = process.argv[2] || "admin";
  const out = process.argv[3] || `/tmp/tiller-${page_}.png`;
  const width = parseInt(process.argv[4] || "1280", 10);
  const height = parseInt(process.argv[5] || "800", 10);
  const settle = parseInt(process.argv[6] || "4000", 10);

  const browser = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });
  const page = await browser.newPage({ viewport: { width, height } });

  const lines = [];
  page.on("console", (m) => lines.push(`[${m.type()}] ${m.text()}`));
  page.on("pageerror", (e) => lines.push(`[pageerror] ${e.message}\n${(e.stack || "").split("\n").slice(0, 6).join("\n")}`));
  page.on("requestfailed", (r) => lines.push(`[reqfail] ${r.url()} ${r.failure() && r.failure().errorText}`));

  await page.goto(`http://localhost:8090/${page_}.html`, { waitUntil: "load", timeout: 30000 }).catch((e) => lines.push("[goto] " + e.message));
  await page.waitForTimeout(settle);
  await page.screenshot({ path: out });

  const html = await page.evaluate(() => {
    const root = document.getElementById("admin") || document.getElementById("hud") || document.body;
    return root ? root.innerHTML.length : -1;
  });
  console.log(`root innerHTML length: ${html}`);
  console.log(lines.slice(0, 60).join("\n"));
  await browser.close();
})();
