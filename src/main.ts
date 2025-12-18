import { app, BrowserWindow, ipcMain, Menu } from "electron";
import path from "node:path";
import started from "electron-squirrel-startup";

// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (started) {
  app.quit();
}

const menu = Menu.buildFromTemplate([
  {
    label: app.name,
    submenu: [
      { role: "about" },
      {
        role: "toggleDevTools",
        enabled: true,
      },
      { role: "quit" },
    ],
  },
  {
    label: "Som",
    submenu: [
      {
        label: "Ativar Sons",
        type: "checkbox",
        checked: true,
        click: (menuItem) => {
          const allWindows = BrowserWindow.getAllWindows();
          allWindows.forEach((window) => {
            window.webContents.setAudioMuted(!menuItem.checked);
          });
        },
      },
    ],
  },
]);

Menu.setApplicationMenu(menu);

const PANEL_URI = "https://www.electronjs.org";

const createWindow = () => {
  // Create the browser window.
  const win = new BrowserWindow({
    width: 1440,
    height: 920,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      autoplayPolicy: "no-user-gesture-required",
      backgroundThrottling: false,
    },
    titleBarStyle: "default",
    // expose window controls in Windows/Linux
    ...(process.platform !== "darwin" ? { titleBarOverlay: true } : {}),
  });

  win.loadURL(PANEL_URI, {
    userAgent: `ElectronDesktopApp/1.0.0 ${win.webContents.getUserAgent()}`,
  });

  if (process.platform === "darwin") {
    app.dock.setIcon("src/assets/app-icon.png");
    app.dock.setBadge("3");
  }
};

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.on("ready", () => {
  ipcMain.on("from-renderer", (event, ...data) => {
    // console.log("Received data from renderer:", ...data);
  });

  createWindow();
});

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

app.on("activate", () => {
  // On OS X it's common to re-create a window in the app when the
  // dock icon is clicked and there are no other windows open.
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
