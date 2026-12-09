const { contextBridge, ipcRenderer } = require("electron")

contextBridge.exposeInMainWorld("signal", {
	kill: () => ipcRenderer.send("kill")
})