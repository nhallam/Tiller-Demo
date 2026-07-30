/*
 * Vendor bundle entry: exposes the npm packages the 2019 electron-renderer
 * bundles require() at runtime. Built with esbuild into a single IIFE that
 * populates window.__VENDOR_MODULES__, which demo/shim.js consults first.
 */
/* eslint-disable global-require */
window.__VENDOR_MODULES__ = {
  "@blueprintjs/core": require("@blueprintjs/core"),
  "@blueprintjs/select": require("@blueprintjs/select"),
  farce: require("farce"),
  found: require("found"),
  "found/lib/Link": require("found/lib/Link"),
  "found/lib/Route": require("found/lib/Route"),
  "found/lib/makeRouteConfig": require("found/lib/makeRouteConfig"),
  "found-relay": require("found-relay"),
  konva: require("konva"),
  lodash: require("lodash"),
  moment: require("moment"),
  "moment-duration-format": require("moment-duration-format"),
  "moment-range": require("moment-range"),
  "mouse-wheel": require("mouse-wheel"),
  "prop-types": require("prop-types"),
  react: require("react"),
  "react-addons-css-transition-group": require("react-addons-css-transition-group"),
  "react-dates/initialize": require("react-dates/initialize"),
  "react-dom": require("react-dom"),
  "react-infinite-calendar": require("react-infinite-calendar"),
  "react-konva": require("react-konva"),
  "react-loadable": require("react-loadable"),
  "react-moment-proptypes": require("react-moment-proptypes"),
  "react-relay": require("react-relay"),
  "react-rnd": require("react-rnd"),
  "react-sortable-tree": require("react-sortable-tree"),
  "react-sortable-tree-theme-file-explorer": require("react-sortable-tree-theme-file-explorer"),
  "react-switch": require("react-switch"),
  "react-textarea-autosize": require("react-textarea-autosize"),
  "relay-runtime": require("relay-runtime"),
};
