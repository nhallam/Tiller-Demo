/*
 * In-page GraphQL transport for the demo.
 *
 * Patches window.fetch so requests to the dev backend URL
 * (http://localhost:8080) never touch the network:
 *   - in the Electron app they go to the main process, which owns the one
 *     mock backend all windows share (window.tillerNative, see preload.js);
 *   - in a plain browser they are answered by a backend bundled into the page.
 */
const createBackend = require("../app/lib/mock-backend");
const sdl = require("../graphql/schema.graphql");

const MOCK_ORIGIN = "http://localhost:8080";
const realFetch = window.fetch.bind(window);

let localBackend = null;
function execute(query, variables) {
  const native = window.tillerNative;
  if (native && native.graphql) return native.graphql(query, variables || {});
  if (!localBackend) localBackend = createBackend(sdl);
  return localBackend.execute(query, variables);
}

function json(body) {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

window.fetch = function (input, opts) {
  const url = String(input && input.url ? input.url : input);
  if (!url.startsWith(MOCK_ORIGIN)) return realFetch(input, opts);

  const method = ((opts && opts.method) || (input && input.method) || "GET").toUpperCase();
  if (method !== "POST" || !url.includes("/graphql")) {
    return Promise.resolve(json({ status: "ok", mock: true })); // health check
  }

  let body = {};
  try {
    body = JSON.parse((opts && opts.body) || "{}");
  } catch (e) {}

  return Promise.resolve(execute(body.query, body.variables)).then(json);
};

console.log(
  "[mock] GraphQL backend: " + (window.tillerNative ? "app main process" : "in-page") + " for " + MOCK_ORIGIN
);
