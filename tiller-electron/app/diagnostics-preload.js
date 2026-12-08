/* Bridge for the device diagnostics window. */
const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("tillerDiagnostics", {
  onState(callback) {
    ipcRenderer.on("diagnostics:state", (event, state) => callback(state));
  },
  command(name, arg) {
    ipcRenderer.send("diagnostics:command", name, arg);
  },
});
