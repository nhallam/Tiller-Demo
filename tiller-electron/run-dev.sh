#!/usr/bin/env bash
#
# Tiller — local dev / screen-recording launcher.
#
# Starts the local mock GraphQL server (stand-in for the dead backend),
# then builds and launches the Electron app in development mode with the
# auth gate bypassed. Press Ctrl-C (or quit the app) to stop everything.
#
#   ./run-dev.sh
#
set -e
cd "$(dirname "$0")"

# Webpack 4 + modern Node need the legacy OpenSSL provider.
# build/watch.js strips this from the env before spawning Electron,
# so Electron 5's older Node is unaffected.
export NODE_OPTIONS=--openssl-legacy-provider

echo "==> Starting mock GraphQL server (http://localhost:8080)…"
node mock-server/server.js &
MOCK_PID=$!

# Make sure the mock server is torn down when this script exits.
cleanup() {
  echo ""
  echo "==> Shutting down mock server (pid $MOCK_PID)…"
  kill "$MOCK_PID" 2>/dev/null || true
}
trap cleanup EXIT INT TERM

sleep 1

echo "==> Copying assets & compiling GraphQL (Relay)…"
yarn copy
yarn relay

echo "==> Building app & launching Electron (development)…"
# Note: skipping 'flow' (type-check only) — not needed to run.
node build/watch.js --env=development
