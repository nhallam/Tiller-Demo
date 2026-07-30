/*
 * Static server for the browser demo.
 *
 * Serves the compiled app from ../public plus the shim/harness files in
 * this folder (demo/ files win when names collide, so the patched
 * admin.html/hud.html here override the originals in public/).
 *
 *     node demo/serve.js          # http://localhost:8090
 *
 * Run mock-server/server.js alongside it for the GraphQL backend.
 */

const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 8090;
const ROOTS = [__dirname, path.join(__dirname, "..", "public")];

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".map": "application/json",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".svg": "image/svg+xml",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".mp4": "video/mp4",
};

http
  .createServer((req, res) => {
    const urlPath = decodeURIComponent(req.url.split("?")[0]);
    let rel = urlPath === "/" ? "/admin.html" : urlPath;
    rel = rel.replace(/^\/+/, "");

    for (const root of ROOTS) {
      const file = path.join(root, rel);
      if (!file.startsWith(root)) continue; // no traversal
      if (fs.existsSync(file) && fs.statSync(file).isFile()) {
        res.writeHead(200, {
          "Content-Type": MIME[path.extname(file)] || "application/octet-stream",
          "Cache-Control": "no-store",
        });
        fs.createReadStream(file).pipe(res);
        return;
      }
    }
    res.writeHead(404);
    res.end("not found: " + rel);
  })
  .listen(PORT, () => console.log(`demo server on http://localhost:${PORT}`));
