/*
 * Bridge between the Tiller page and the main process.
 *
 * The page runs the original renderer bundles on top of demo/shim.js, which
 * fakes Electron's ipcRenderer. When this bridge is present the shim routes
 * that traffic here instead of looping it back, so main can do what the
 * original main process did: manage windows, own the data, drive the puck.
 */
const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("tillerNative", {
  // Renderer → main, on the original app's channel names.
  send(channel, args) {
    ipcRenderer.send("tiller:from-renderer", String(channel), Array.isArray(args) ? args : []);
  },
  // Main → renderer. The callback receives (channel, args).
  onMessage(callback) {
    ipcRenderer.on("tiller:to-renderer", (event, channel, args) => callback(channel, args || []));
  },
  graphql(query, variables) {
    return ipcRenderer.invoke("tiller:graphql", String(query), variables || {});
  },
  setIgnoreMouseEvents(ignore, options) {
    ipcRenderer.send("tiller:set-ignore-mouse-events", !!ignore, options || {});
  },
  // Reports → Export: ask where to save, then write to the place chosen.
  showSaveDialog(options) {
    const o = options || {};
    return ipcRenderer.invoke("tiller:show-save-dialog", { defaultPath: String(o.defaultPath || ""), filters: o.filters });
  },
  writeSavedFile(filePath, data) {
    return ipcRenderer.invoke("tiller:write-saved-file", String(filePath), String(data));
  },
  openExternal(url) {
    ipcRenderer.send("tiller:open-external", String(url));
  },
});
