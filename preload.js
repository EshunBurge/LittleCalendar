const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  resize: (width, height) => ipcRenderer.send("resize", width, height),
  apply: (opts) => ipcRenderer.send("apply", opts),
  openSettings: (welcome) => ipcRenderer.send("open-settings", !!welcome),
  corner: (pos) => ipcRenderer.send("corner", pos),
  quit: () => ipcRenderer.send("quit")
});
