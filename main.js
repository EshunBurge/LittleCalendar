const { app, BrowserWindow, ipcMain, screen, globalShortcut } = require("electron");
const path = require("path");
const fs = require("fs");

const WIDTH = 214;
const HEIGHT = 228;
const HOTKEY = "CommandOrControl+Shift+L";
let win = null;
let settingsWin = null;
let hotkeyOn = false;

// ----- remember where the widget was left -----
const posFile = () => path.join(app.getPath("userData"), "window.json");

function loadPosition() {
  try {
    const p = JSON.parse(fs.readFileSync(posFile(), "utf8"));
    if (typeof p.x !== "number" || typeof p.y !== "number") return {};
    // only reuse it if it is still on a connected screen
    const visible = screen.getAllDisplays().some((d) => {
      const a = d.workArea;
      return p.x >= a.x - 20 && p.y >= a.y - 20 && p.x < a.x + a.width - 40 && p.y < a.y + a.height - 40;
    });
    return visible ? { x: Math.round(p.x), y: Math.round(p.y) } : {};
  } catch (e) {
    return {};
  }
}

let saveTimer = null;
function savePositionSoon() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    if (!win || win.isDestroyed()) return;
    const [x, y] = win.getPosition();
    try { fs.writeFileSync(posFile(), JSON.stringify({ x, y })); } catch (e) {}
  }, 400);
}

const webPreferences = () => ({
  contextIsolation: true,
  nodeIntegration: false,
  preload: path.join(__dirname, "preload.js")
});

function createWindow() {
  win = new BrowserWindow(Object.assign({
    title: "Little Calendar",
    width: WIDTH,
    height: HEIGHT,
    useContentSize: true,
    resizable: false,
    maximizable: false,
    fullscreenable: false,
    frame: false,
    transparent: true,
    hasShadow: false,
    backgroundColor: "#00000000",
    webPreferences: webPreferences()
  }, loadPosition()));

  win.on("move", savePositionSoon);
  win.loadFile("widget.html");
}

function openSettings(welcome) {
  if (settingsWin && !settingsWin.isDestroyed()) {
    settingsWin.show();
    settingsWin.focus();
    return;
  }
  settingsWin = new BrowserWindow({
    title: "Little Calendar settings",
    width: 880,
    height: 700,
    minWidth: 640,
    minHeight: 480,
    backgroundColor: "#FBF6FF",
    autoHideMenuBar: true,
    show: false,
    webPreferences: webPreferences()
  });
  settingsWin.setMenuBarVisibility(false);
  settingsWin.once("ready-to-show", () => settingsWin.show());
  settingsWin.on("closed", () => { settingsWin = null; });
  settingsWin.loadFile("settings.html", { query: welcome ? { welcome: "1" } : {} });
}

function setHotkey(on) {
  if (on === hotkeyOn) return;
  hotkeyOn = on;
  if (on) {
    try {
      globalShortcut.register(HOTKEY, () => {
        if (!win || win.isDestroyed()) return;
        if (win.isVisible()) win.hide(); else win.show();
      });
    } catch (e) {}
  } else {
    globalShortcut.unregister(HOTKEY);
  }
}

// The page asks for a new size when the widget grows or shrinks.
ipcMain.on("resize", (event, width, height) => {
  if (!win || win.isDestroyed() || event.sender !== win.webContents) return;
  const w = Math.round(Number(width));
  const h = Math.round(Number(height));
  if (!w || !h || w < 100 || h < 60 || w > 1000 || h > 1800) return;
  win.setMinimumSize(w, h);
  win.setMaximumSize(w, h);
  win.setContentSize(w, h);
});

ipcMain.on("apply", (event, opts) => {
  if (!win || win.isDestroyed() || !opts) return;
  win.setAlwaysOnTop(!!opts.alwaysOnTop, "floating");
  try { app.setLoginItemSettings({ openAtLogin: !!opts.openAtLogin }); } catch (e) {}
  setHotkey(!!opts.hotkey);
});

ipcMain.on("open-settings", (event, welcome) => openSettings(!!welcome));

ipcMain.on("corner", (event, pos) => {
  if (!win || win.isDestroyed() || !["tl", "tr", "bl", "br"].includes(pos)) return;
  const b = win.getBounds();
  const a = screen.getDisplayMatching(b).workArea;
  const m = 16;
  const x = pos[1] === "l" ? a.x + m : a.x + a.width - b.width - m;
  const y = pos[0] === "t" ? a.y + m : a.y + a.height - b.height - m;
  win.setPosition(Math.round(x), Math.round(y));
});

ipcMain.on("quit", () => app.quit());

// Only one copy at a time; opening it again brings the first one forward.
if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on("second-instance", () => {
    if (win) { win.show(); win.focus(); }
  });
  app.whenReady().then(createWindow);
}

app.on("will-quit", () => globalShortcut.unregisterAll());

app.on("window-all-closed", () => {
  app.quit();
});
