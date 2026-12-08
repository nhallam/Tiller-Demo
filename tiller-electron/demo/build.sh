#!/usr/bin/env bash
#
# Rebuild the demo page from its parts:
#   vendor.js          the npm packages the 2019 bundles require() at runtime
#   mock-browser.js    the in-page GraphQL transport + sample-data backend
#   reports-extras.js  additions to the Reports screen (pie view, working-hours day)
#   hud-extras.js      changes to the HUD (glass selection, detents, click)
#   dist/tiller-demo.html, ../app/renderer/tiller.html   the single-file page
#
#     ./build.sh
#
set -e
cd "$(dirname "$0")"

[ -d vendor/node_modules ] || (cd vendor && npm install --legacy-peer-deps --ignore-scripts)

ESBUILD=vendor/node_modules/.bin/esbuild
export NODE_PATH=vendor/node_modules

(cd vendor && ../$ESBUILD vendor-entry.js --bundle --format=iife --outfile=../vendor.js \
  --define:process.env.NODE_ENV='"development"' --define:global=window \
  --loader:.css=empty --loader:.png=dataurl --loader:.svg=dataurl --log-level=warning)

# Production mode: graphql-js's development-only class checks break when minified.
$ESBUILD mock-browser-entry.js --bundle --format=iife --outfile=mock-browser.js \
  --define:process.env.NODE_ENV='"production"' --loader:.graphql=text --log-level=warning

node build-single.js
