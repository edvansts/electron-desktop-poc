import { app, BrowserWindow, Menu } from "electron";

export const APP_MENU = Menu.buildFromTemplate([
  {
    label: app.name,
    submenu: [
      { role: "about" },
      {
        role: "toggleDevTools",
        enabled: process.env.NODE_ENV === "development",
      },
      { role: "reload" },
      { role: "quit" },
    ],
  },
  {
    label: "Editar",
    role: "editMenu",
    submenu: [
      { label: "Desfazer", role: "undo" },
      { label: "Refazer", role: "redo" },
      { type: "separator" },
      { label: "Recortar", role: "cut" },
      { label: "Copiar", role: "copy" },
      { label: "Colar", role: "paste" },
      {
        label: "Selecionar Tudo",

        role: "selectAll",
      },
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
