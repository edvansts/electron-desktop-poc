// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts
import { contextBridge, ipcRenderer } from "electron";
import { version } from "../package.json";

contextBridge.exposeInMainWorld("ReactNativeWebView", {
  postMessage: (data: any) => {
    ipcRenderer.send("from-renderer", data);
  },
});

// contextBridge.exposeInMainWorld("isWebView", true);

// contextBridge.exposeInMainWorld("appData", {
//   version: version,
//   webviewType: "desktop-app",
// });
