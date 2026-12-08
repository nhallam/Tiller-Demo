/*
 * Build the single-file browser demo: dist/tiller-demo.html
 *
 * Inlines everything the app needs — the electron shim, the in-page mock
 * GraphQL backend, the vendor bundle, the compiled 2019 entry bundles and
 * their async chunks — into one HTML file with a small launcher.
 *
 *     NODE_PATH=vendor/node_modules node build-single.js
 */
const fs = require("fs");
const path = require("path");
const esbuild = require("esbuild");

const DEMO = __dirname;
const PUBLIC = path.join(DEMO, "..", "public");
const OUT_DIR = path.join(DEMO, "dist");

function read(p) {
  return fs.readFileSync(p, "utf8");
}

function minify(source, label) {
  try {
    const r = esbuild.transformSync(source, { minify: true, target: "es2017" });
    console.log(`${label}: ${(source.length / 1e6).toFixed(2)}MB -> ${(r.code.length / 1e6).toFixed(2)}MB`);
    return r.code;
  } catch (e) {
    console.warn(`${label}: minify failed (${e.message ? e.message.split("\n")[0] : e}), using original`);
    return source;
  }
}

// Embed a JS source as a string literal, safe inside a <script> tag.
function asLiteral(source) {
  return JSON.stringify(source).replace(/</g, "\\u003c");
}

const shim = read(path.join(DEMO, "shim.js"));
const reportsExtras = read(path.join(DEMO, "reports-extras.js"));
const hudExtras = read(path.join(DEMO, "hud-extras.js"));
const assets = fs.existsSync(path.join(DEMO, "assets.js")) ? read(path.join(DEMO, "assets.js")) : "";
const mock = minify(read(path.join(DEMO, "mock-browser.js")), "mock");
const vendor = minify(read(path.join(DEMO, "vendor.js")), "vendor");

const chunkNames = fs
  .readdirSync(PUBLIC)
  .filter((f) => /^\d+\.js$/.test(f))
  .sort((a, b) => parseInt(a) - parseInt(b));

const registry = {};
for (const name of chunkNames) {
  registry[name] = minify(read(path.join(PUBLIC, name)), name);
}
registry["admin_entry.js"] = minify(read(path.join(PUBLIC, "admin_entry.js")), "admin_entry");
// On release the list settles on the nearest row. The original took 320ms;
// hud-extras.js already holds the list close to a row, so it can be quicker.
const HUD_SETTLE = { from: "total:320", to: "total:150" };
const hudEntry = read(path.join(PUBLIC, "hud_entry.js"));
if (hudEntry.split(HUD_SETTLE.from).length !== 2) throw new Error("hud_entry.js: expected one settle duration to shorten");
registry["hud_entry.js"] = minify(hudEntry.replace(HUD_SETTLE.from, HUD_SETTLE.to), "hud_entry");

const chunkScript =
  "window.__TILLER_CHUNKS__ = {\n" +
  Object.entries(registry)
    .map(([k, v]) => `  ${JSON.stringify(k)}: ${asLiteral(v)}`)
    .join(",\n") +
  "\n};";

const launcher = `
(function () {
  // The artifact host wraps the page and can drop a top-level <style> tag,
  // so the launcher styles are injected from JS instead.
  var style = document.createElement("style");
  style.textContent = ${"CSS_LITERAL"};
  (document.head || document.documentElement).appendChild(style);

  // Hash routing (#admin / #hud) — survives the artifact viewer's own query
  // parameters. ?screen= still works for local use.
  var params = new URLSearchParams(location.search);
  var screen = (location.hash || "").replace("#", "") || params.get("screen");

  function boot(name) {
    if (name === "hud") {
      document.body.className = "lr-c-hud__body";
      var hud = document.createElement("div");
      hud.id = "hud";
      document.body.appendChild(hud);
      window.require("./hud_entry.js");
    } else {
      document.body.id = "admin-body";
      var admin = document.createElement("div");
      admin.id = "admin";
      document.body.appendChild(admin);
      window.require("./admin_entry.js");
    }
  }

  if (screen === "hud" || screen === "admin") {
    boot(screen);
    return;
  }

  // Launcher chrome.
  document.body.innerHTML =
    '<div class="tl-launch">' +
    '<div class="tl-card-wrap">' +
    '<h1>Tiller</h1>' +
    '<p class="tl-sub">Time tracking that puts focused, deliberate work first.<br>' +
    "Live demo of the original desktop app, running in your browser on sample data.</p>" +
    '<div class="tl-cards">' +
    '<a class="tl-card" id="tl-go-admin" href="#admin"><span class="tl-card-title">Reports</span>' +
    '<span class="tl-card-desc">Day / week / month timelines, billable totals and per-project breakdowns</span></a>' +
    '<a class="tl-card" id="tl-go-hud" href="#hud"><span class="tl-card-title">HUD</span>' +
    '<span class="tl-card-desc">The always-on-top timer switcher, with a live running timer</span></a>' +
    "</div>" +
    '<p class="tl-note">Data resets on reload &middot; nothing leaves this page</p>' +
    "</div></div>";

  // Booting a screen needs a clean page, so navigate by reloading with the
  // chosen hash rather than mutating the already-initialised DOM.
  ["admin", "hud"].forEach(function (name) {
    document.getElementById("tl-go-" + name).addEventListener("click", function (e) {
      e.preventDefault();
      location.hash = name;
      location.reload();
    });
  });
  window.addEventListener("hashchange", function () {
    location.reload();
  });
})();
`;

const css = `
  html, body { margin: 0; padding: 0; min-height: 100%; }
  .tl-launch {
    min-height: 100vh; display: flex; align-items: center; justify-content: center;
    background: #17191c; color: #fff;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
    text-align: center;
  }
  .tl-launch h1 { font-size: 44px; font-weight: 700; letter-spacing: -0.5px; margin: 0 0 12px; }
  .tl-sub { color: #9aa1a9; font-size: 15px; line-height: 1.55; margin: 0 0 36px; }
  .tl-cards { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; }
  .tl-card {
    display: block; width: 240px; padding: 22px 20px; border-radius: 10px;
    background: #22262b; border: 1px solid #2f343a; text-decoration: none; color: inherit;
    transition: transform 0.12s ease, border-color 0.12s ease; text-align: left;
  }
  .tl-card:hover { transform: translateY(-2px); border-color: #137cbd; }
  .tl-card-title { display: block; font-size: 19px; font-weight: 600; margin-bottom: 6px; }
  .tl-card-desc { display: block; color: #9aa1a9; font-size: 13px; line-height: 1.5; }
  .tl-note { color: #5c646d; font-size: 12px; margin-top: 32px; }
`;

const launcherWithCss = launcher.replace("CSS_LITERAL", asLiteral(css));

const html = `<meta charset="utf-8">
<title>Tiller</title>
<body>
<script>${assets}</script>
<script>${shim}</script>
<script>${reportsExtras}</script>
<script>${hudExtras}</script>
<script>${mock}</script>
<script>${vendor}</script>
<script>${chunkScript}</script>
<script>${launcherWithCss}</script>
`;

fs.mkdirSync(OUT_DIR, { recursive: true });
const out = path.join(OUT_DIR, "tiller-demo.html");
fs.writeFileSync(out, html);
console.log(`\n${out}: ${(html.length / 1e6).toFixed(2)}MB`);

// The Electron app (../app) loads the same page and runs the same schema.
const APP = path.join(DEMO, "..", "app");
if (fs.existsSync(APP)) {
  fs.mkdirSync(path.join(APP, "renderer"), { recursive: true });
  fs.mkdirSync(path.join(APP, "assets"), { recursive: true });
  fs.writeFileSync(path.join(APP, "renderer", "tiller.html"), html);
  fs.copyFileSync(path.join(DEMO, "..", "graphql", "schema.graphql"), path.join(APP, "assets", "schema.graphql"));
  console.log("copied page and schema into app/");
}
