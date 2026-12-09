/*
 * Tiller demo — Electron main process.
 *
 * A modern stand-in for the original app's main process (public/main.js),
 * reproducing what it did for the two renderer screens:
 *
 *   - Reports/Settings ("admin") in a normal window;
 *   - the HUD as a transparent, always-on-top overlay covering the screen,
 *     summoned by touching the puck, the menu-bar icon, or a shortcut;
 *   - relays between the two (a change in one refreshes the other);
 *   - the Tiller puck over USB HID: gestures in, LED colour out.
 *
 * The backend is a mock that lives here, so both windows share one set of
 * timers. Nothing leaves the machine.
 */
const { app, BrowserWindow, Menu, Tray, dialog, globalShortcut, ipcMain, nativeTheme, screen, shell } = require("electron");
const fs = require("fs");
const path = require("path");

const createBackend = require("./lib/mock-backend");
const TillerDevice = require("./lib/tiller-device");

const PAGE = path.join(__dirname, "renderer", "tiller.html");
const PRELOAD = path.join(__dirname, "preload.js");
const SUMMON_SHORTCUT = "Control+Alt+T";

// macOS only. A "panel" HUD takes keyboard focus without activating the app,
// so it never drags the Reports window forward with it. The original app used
// a plain window; TILLER_HUD_PANEL=0 brings that back.
const HUD_AS_PANEL = process.env.TILLER_HUD_PANEL !== "0";
// The HUD is frosted glass over the desktop (macOS vibrancy). For that its
// window is the size of the panel rather than the whole screen, because the
// frosting fills the window. TILLER_HUD_GLASS=0 brings back the opaque panel.
const HUD_GLASS = process.platform === "darwin" && process.env.TILLER_HUD_GLASS !== "0";
const HUD_GLASS_MATERIAL = "fullscreen-ui"; // the clearest light material; milkier: "menu", "popover", "under-window"
const HUD_PANEL_SIZE = { width: 566, height: 640 };
// The glass follows the system's light or dark appearance; the HUD is a light design.
if (HUD_GLASS) nativeTheme.themeSource = "light";

app.setName("Tiller");
app.setPath("userData", app.getPath("userData") + " Demo");

if (!app.requestSingleInstanceLock()) app.quit();

// The HUD clicks softly as the puck turns past each timer. Turning the puck
// is not a "user gesture" to Chromium, so sound has to be allowed without one.
app.commandLine.appendSwitch("autoplay-policy", "no-user-gesture-required");

const backend = createBackend(fs.readFileSync(path.join(__dirname, "assets", "schema.graphql"), "utf8"));

let adminWindow = null;
let hudWindow = null;
let diagnosticsWindow = null;
let tray = null;
let onboarding = false; // the HUD is running the onboarding walkthrough
let hudSummonedFromOutside = false; // another app was in front when the HUD appeared
let quitting = false;

/* ------------------------------------------------------------------ *
 * Device
 * ------------------------------------------------------------------ */

let hidLoadError = null;
function loadHid() {
  try {
    if (process.env.TILLER_FAKE_HID) return require(path.resolve(process.env.TILLER_FAKE_HID));
    return require("node-hid");
  } catch (e) {
    hidLoadError = e.message;
    return null;
  }
}

const device = new TillerDevice(loadHid());

// What the diagnostics window shows, and what device.log records.
const diagnostics = {
  hidError: null,
  status: { state: "idle", detail: "" },
  devices: [],
  reports: [],
  actions: [],
  led: "off",
};

let logStream = null;
function log(line) {
  const stamped = new Date().toISOString() + " " + line;
  console.log(stamped);
  if (logStream) logStream.write(stamped + "\n");
}

function remember(list, entry, max) {
  list.push(entry);
  if (list.length > max) list.shift();
}

let diagnosticsDirty = false;
function touchDiagnostics() {
  diagnosticsDirty = true;
}
setInterval(() => {
  if (!diagnosticsDirty || !diagnosticsWindow) return;
  diagnosticsDirty = false;
  diagnosticsWindow.webContents.send("diagnostics:state", diagnostics);
}, 150);

// Whether a timer is running and its colour: drives the LED and tray label.
const timerStatus = {
  running: false,
  colour: "",
  apply() {
    if (this.running) {
      device.setLedOn(this.colour);
      diagnostics.led = this.colour || "on";
    } else {
      device.setLedOff();
      diagnostics.led = "off";
      setTrayLabel("");
    }
    touchDiagnostics();
  },
};

let lastScanSignature = "";
function wireDevice() {
  diagnostics.hidError = hidLoadError;
  if (hidLoadError) log("device: HID library failed to load: " + hidLoadError);

  device.on("status", (status) => {
    diagnostics.status = status;
    log("device: " + status.state + (status.detail ? " — " + status.detail : ""));
    touchDiagnostics();
  });

  device.on("scan", (devices) => {
    diagnostics.devices = devices.map((d) => ({
      vendorId: d.vendorId,
      productId: d.productId,
      product: d.product || "",
      manufacturer: d.manufacturer || "",
      usagePage: d.usagePage,
      usage: d.usage,
      isTiller: d.vendorId === TillerDevice.VENDOR_ID && d.productId === TillerDevice.PRODUCT_ID,
    }));
    const signature = JSON.stringify(diagnostics.devices);
    if (signature !== lastScanSignature) {
      lastScanSignature = signature;
      log("device: HID scan found " + devices.length + " device(s)");
      diagnostics.devices.forEach((d) =>
        log(
          "device:   " +
            (d.isTiller ? "* " : "  ") +
            "vendor=0x" +
            (d.vendorId || 0).toString(16) +
            " product=0x" +
            (d.productId || 0).toString(16) +
            " " +
            JSON.stringify(d.product) +
            " usagePage=" +
            d.usagePage
        )
      );
    }
    touchDiagnostics();
  });

  // The puck reports continuously (about 125 a second) even when idle, so
  // only log a report when it differs from the one before it.
  let reportsLogged = 0;
  let lastReport = "";
  let repeats = 0;
  device.on("report", (bytes) => {
    // Compare [touch, turn] only: the later bytes drift about once a second.
    const key = bytes[0] + "," + bytes[1];
    if (key === lastReport) {
      repeats++;
      return;
    }
    remember(diagnostics.reports, bytes, 14);
    if (reportsLogged++ < 5000) {
      if (repeats) log("device:   (repeated " + repeats + " more times)");
      log("device: report [" + bytes.join(", ") + "]");
    }
    lastReport = key;
    repeats = 0;
    touchDiagnostics();
  });

  device.on("action", (name, value) => {
    const heartbeat = name === "CONNECT" || name === "DISCONNECT";
    if (!heartbeat) {
      remember(diagnostics.actions, { name, value, at: Date.now() }, 24);
      if (name !== "CLOCKWISE" && name !== "ANTICLOCKWISE") log("device: gesture " + name);
      touchDiagnostics();
    }

    // Reaching for the puck again keeps the HUD up.
    if (name === "TOUCH" || name === "CLOCKWISE" || name === "ANTICLOCKWISE") cancelHideAfterStart();

    // As the original: a touch summons the HUD, a (re)connect restores the LED.
    if (name === "TOUCH") showHud("tiller");
    else if (name === "CONNECT") timerStatus.apply();
    sendToHud(name, value);
  });

  device.start();
}

/* ------------------------------------------------------------------ *
 * Windows
 * ------------------------------------------------------------------ */

function webPreferences() {
  return { preload: PRELOAD, contextIsolation: true, nodeIntegration: false, backgroundThrottling: false };
}

function send(win, channel, args) {
  if (win && !win.isDestroyed()) win.webContents.send("tiller:to-renderer", channel, args);
}
function sendToHud(channel, value) {
  send(hudWindow, channel, [value]);
}
function sendToAdmin(channel, value) {
  send(adminWindow, channel, [value]);
}

function createAdminWindow() {
  adminWindow = new BrowserWindow({
    width: 1100,
    height: 780,
    minWidth: 880,
    minHeight: 620,
    titleBarStyle: "hiddenInset",
    backgroundColor: "#ffffff",
    fullscreenable: false,
    show: false,
    title: "Tiller",
    webPreferences: webPreferences(),
  });
  adminWindow.loadFile(PAGE, { hash: "admin" });
  adminWindow.once("ready-to-show", () => adminWindow.show());
  adminWindow.on("closed", () => {
    adminWindow = null;
  });
}

// Reports and Settings are routes inside the admin page; its nav links are
// the only handle on them.
function showAdmin(screenName) {
  const navigate = () => {
    if (!screenName || !adminWindow) return;
    adminWindow.webContents
      .executeJavaScript(
        `(function () {
           var link = document.querySelector('a[class*="--${screenName}"]');
           if (link) link.click();
         })()`
      )
      .catch(() => {});
  };
  if (!adminWindow) {
    createAdminWindow();
    adminWindow.webContents.once("did-finish-load", () => setTimeout(navigate, 1500));
  } else {
    navigate();
  }
  adminWindow.show();
  adminWindow.focus();
}

// Onboarding draws beside the HUD as well, so it keeps the whole screen and
// the original opaque panel.
function hudIsGlass() {
  return HUD_GLASS && !onboarding;
}

function hudBounds() {
  const area = screen.getPrimaryDisplay().workArea;
  if (!hudIsGlass()) return area;
  return {
    x: area.x + Math.round((area.width - HUD_PANEL_SIZE.width) / 2),
    y: area.y + Math.round((area.height - HUD_PANEL_SIZE.height) / 2),
    width: HUD_PANEL_SIZE.width,
    height: HUD_PANEL_SIZE.height,
  };
}

// Sizes the HUD window and switches its frosting to match the current mode,
// and tells the page which look to draw (see demo/hud-extras.js).
function shapeHud() {
  if (!hudWindow || hudWindow.isDestroyed()) return;
  const glass = hudIsGlass();
  hudWindow.setBounds(hudBounds());
  if (!HUD_GLASS) return;
  hudWindow.setVibrancy(glass ? HUD_GLASS_MATERIAL : null);
  // No window shadow: macOS draws it with a dark outline round the glass. The
  // page draws a light rim instead (demo/hud-extras.js).
  hudWindow.setHasShadow(false);
  hudWindow.webContents
    .executeJavaScript(`document.documentElement.classList.toggle("tiller-glass", ${glass})`)
    .catch(() => {});
}

function createHudWindow() {
  hudWindow = new BrowserWindow({
    type: HUD_AS_PANEL && process.platform === "darwin" ? "panel" : undefined,
    show: false,
    frame: false,
    transparent: true,
    backgroundColor: "#00000000",
    hasShadow: false,
    visualEffectState: "active", // stay frosted though the HUD never becomes the active window
    resizable: false,
    fullscreenable: false,
    skipTaskbar: true,
    acceptFirstMouse: true,
    alwaysOnTop: false,
    webPreferences: webPreferences(),
  });
  shapeHud();
  hudWindow.webContents.on("did-finish-load", shapeHud);
  // skipTransformProcessType: otherwise macOS briefly hides the Dock icon.
  hudWindow.setVisibleOnAllWorkspaces(true, { skipTransformProcessType: true });
  hudWindow.loadFile(PAGE, { hash: "hud" });
  hudWindow.on("close", (event) => {
    if (quitting) return;
    event.preventDefault(); // the HUD lives for the whole session
    hudWindow.hide();
  });
  hudWindow.on("closed", () => {
    hudWindow = null;
  });
}

// A dismissal in progress: the HUD has been told it is going and is hidden
// when this fires. Summoning it in the meantime calls the dismissal off.
let blurTimer = null;

function showHud(source, force) {
  if (!hudWindow) createHudWindow();
  const wasLeaving = blurTimer !== null;
  clearTimeout(blurTimer);
  blurTimer = null;
  if (!force && !onboarding && !wasLeaving && hudWindow.isVisible() && hudWindow.isFocused()) return;

  if (!hudWindow.isVisible()) hudSummonedFromOutside = BrowserWindow.getFocusedWindow() === null;

  hudWindow.setAlwaysOnTop(true, "floating", 1);
  shapeHud();
  // Recent macOS will not let a background app take focus unless it insists,
  // and the HUD needs the keyboard for type-to-filter.
  if (process.platform === "darwin" && !HUD_AS_PANEL) app.focus({ steal: true });
  hudWindow.show();
  hudWindow.focus();

  sendToHud("hud-did-show", "");
  if (source === "tray") sendToHud("hud-did-show-from-tray", "");
  if (source === "admin") sendToHud("hud-did-show-from-admin", "");
}

function blurHud() {
  if (!hudWindow) return;
  sendToHud("hud-will-blur", "");
  clearTimeout(blurTimer);
  blurTimer = setTimeout(() => {
    blurTimer = null;
    if (!hudWindow || hudWindow.isDestroyed()) return;
    hudWindow.setAlwaysOnTop(false);
    if (onboarding) {
      if (hudWindow.isFocused()) hudWindow.blur();
      return;
    }
    hudWindow.hide();
    // Hand focus back to whatever app the user was in when they reached for
    // the puck. (Hiding the app is how the original did it too.)
    if (process.platform === "darwin" && !HUD_AS_PANEL && hudSummonedFromOutside) app.hide();
  }, 300);
}

function toggleHud() {
  if (hudWindow && hudWindow.isVisible() && !onboarding) blurHud();
  else showHud("tray");
}

function openDiagnostics() {
  if (diagnosticsWindow) {
    diagnosticsWindow.show();
    diagnosticsWindow.focus();
    return;
  }
  diagnosticsWindow = new BrowserWindow({
    width: 560,
    height: 720,
    title: "Tiller device",
    backgroundColor: "#17191c",
    webPreferences: {
      preload: path.join(__dirname, "diagnostics-preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });
  diagnosticsWindow.loadFile(path.join(__dirname, "renderer", "diagnostics.html"));
  diagnosticsWindow.webContents.once("did-finish-load", touchDiagnostics);
  diagnosticsWindow.on("closed", () => {
    diagnosticsWindow = null;
  });
}

/* ------------------------------------------------------------------ *
 * Renderer messages (the original app's channels)
 * ------------------------------------------------------------------ */

const KEY_ACTIONS = { 38: "UP", 40: "DOWN", 13: "ENTER", 27: "ESCAPE" };

const rendererHandlers = {
  onlog(message) {
    if (process.env.TILLER_VERBOSE) log("renderer: " + message);
  },
  "admin-update"() {
    sendToAdmin("admin-update", "");
  },
  "hud-update"(payload) {
    sendToHud("hud-update", payload);
  },
  "replay-onboarding"(payload) {
    onboarding = !!payload;
    shapeHud();
    showHud("onboarding", true);
    sendToHud("replay-onboarding-redraw", JSON.stringify(payload));
  },
  "set-onboarding"(value) {
    onboarding = !!value;
    shapeHud();
  },
  "timer-started"(colour) {
    timerStatus.running = true;
    timerStatus.colour = colour;
    timerStatus.apply();
  },
  "timer-stopped"() {
    timerStatus.running = false;
  },
  "ready-to-update-timer-store"(json) {
    try {
      const info = typeof json === "string" ? JSON.parse(json) : json;
      timerStatus.running = info.isAnyTimerRunning === "true";
      timerStatus.colour = info.currentTimerColour;
      timerStatus.apply();
    } catch (e) {}
  },
  "tray-update-time-label"(label) {
    setTrayLabel(timerStatus.running ? label : "");
  },
  "show-hud"() {
    showHud("admin");
  },
  "show-reports"() {
    showAdmin("reports");
  },
  "show-settings"() {
    showAdmin("settings");
  },
  "key-press-from-hud-renderer"(keyCode) {
    sendToHud(KEY_ACTIONS[keyCode] || "ANYKEY", "");
  },
  "blur-hud-request-from-hud-renderer"() {
    blurHud();
  },
  "restart-app-force"() {
    app.relaunch();
    app.exit();
  },
  "check-for-updates"() {
    sendToAdmin("autoupdate-event", "You are currently up to date");
  },
  "sign-out"() {
    // No accounts in the demo; start the session over instead.
    app.relaunch();
    app.exit();
  },
};

ipcMain.on("tiller:from-renderer", (event, channel, args) => {
  const handler = rendererHandlers[channel];
  if (handler) handler.apply(null, args);
});

// The HUD has done its job once a timer is started from it, so it steps aside
// after a moment. A start shows up here as a new open timeslot.
const HIDE_HUD_AFTER_START_MS = 500;
let hideAfterStartTimer = null;

function runningTimeslotId() {
  for (const timer of backend.store.timers) {
    const open = timer.timeslots.find((slot) => !slot.end);
    if (open) return open.id;
  }
  return null;
}

function cancelHideAfterStart() {
  clearTimeout(hideAfterStartTimer);
  hideAfterStartTimer = null;
}

function hideHudAfterStart() {
  cancelHideAfterStart();
  hideAfterStartTimer = setTimeout(() => {
    hideAfterStartTimer = null;
    if (hudWindow && hudWindow.isVisible() && !onboarding) blurHud();
  }, HIDE_HUD_AFTER_START_MS);
}

ipcMain.handle("tiller:graphql", async (event, query, variables) => {
  const fromHud = hudWindow && !hudWindow.isDestroyed() && event.sender === hudWindow.webContents;
  const before = fromHud ? runningTimeslotId() : null;
  const result = await backend.execute(query, variables);
  if (fromHud && !onboarding) {
    const after = runningTimeslotId();
    if (after && after !== before) {
      log("hud: timer started (" + before + " -> " + after + "), hiding shortly");
      hudWindow.webContents.executeJavaScript("window.__tillerHudChime && window.__tillerHudChime()").catch(() => {});
      hideHudAfterStart();
    }
  }
  return result;
});

ipcMain.on("tiller:set-ignore-mouse-events", (event, ignore, options) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  if (win) win.setIgnoreMouseEvents(ignore, options);
});

// Reports → Export. The page may only write to the path the user just chose.
let approvedSavePath = null;

ipcMain.handle("tiller:show-save-dialog", async (event, options) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  const name = path.basename((options && options.defaultPath) || "Tiller Export.csv");
  const settings = {
    defaultPath: path.join(app.getPath("downloads"), name),
    filters: Array.isArray(options && options.filters) ? options.filters : [],
  };
  // TILLER_TEST_SAVE_DIR: test/app.e2e.js saves here instead of asking.
  const result = process.env.TILLER_TEST_SAVE_DIR
    ? { canceled: false, filePath: path.join(process.env.TILLER_TEST_SAVE_DIR, name) }
    : await dialog.showSaveDialog(win, settings);
  approvedSavePath = result.canceled || !result.filePath ? null : result.filePath;
  return approvedSavePath;
});

ipcMain.handle("tiller:write-saved-file", async (event, filePath, data) => {
  if (!approvedSavePath || filePath !== approvedSavePath) throw new Error("No save location was chosen");
  approvedSavePath = null;
  await fs.promises.writeFile(filePath, data, "utf8");
  log("app: exported " + filePath);
});

ipcMain.on("tiller:open-external", (event, url) => {
  if (/^https?:\/\//i.test(url)) shell.openExternal(url);
});

ipcMain.on("diagnostics:command", (event, name, arg) => {
  if (name === "simulate") device.simulate(arg.name, arg.value);
  else if (name === "set-simulated") setSimulated(!!arg);
  else if (name === "led") {
    if (arg) device.setLedOn(arg);
    else device.setLedOff();
    diagnostics.led = arg || "off";
    touchDiagnostics();
  } else if (name === "open-log") shell.showItemInFolder(logPath());
});

/* ------------------------------------------------------------------ *
 * Tray and menus
 * ------------------------------------------------------------------ */

function setTrayLabel(label) {
  if (tray && process.platform === "darwin") tray.setTitle(label ? " " + String(label).trim() : "");
}

function setSimulated(on) {
  device.setSimulated(on);
  buildMenus();
}

function gesture(name, value) {
  return () => device.simulate(name, value);
}

function deviceMenu() {
  return [
    { label: "Device Diagnostics…", accelerator: "CmdOrCtrl+Alt+I", click: openDiagnostics },
    { type: "separator" },
    {
      label: "Simulate a Connected Puck",
      type: "checkbox",
      checked: device.simulated,
      click: (item) => setSimulated(item.checked),
    },
    { label: "Tap", accelerator: "CmdOrCtrl+Alt+Enter", click: gesture("TAP") },
    { label: "Double Tap", accelerator: "CmdOrCtrl+Alt+D", click: gesture("DOUBLETAP") },
    { label: "Turn Clockwise", accelerator: "CmdOrCtrl+Alt+Down", click: gesture("CLOCKWISE", 4) },
    { label: "Turn Anticlockwise", accelerator: "CmdOrCtrl+Alt+Up", click: gesture("ANTICLOCKWISE", 4) },
  ];
}

function buildMenus() {
  const screens = [
    // No accelerator here: SUMMON_SHORTCUT is registered globally instead.
    { label: "Timers", click: () => showHud("tray") },
    { label: "Reports", accelerator: "CmdOrCtrl+1", click: () => showAdmin("reports") },
    { label: "Settings", accelerator: "CmdOrCtrl+,", click: () => showAdmin("settings") },
  ];

  Menu.setApplicationMenu(
    Menu.buildFromTemplate([
      {
        label: "Tiller",
        submenu: [
          { role: "about" },
          { type: "separator" },
          { role: "hide" },
          { role: "hideOthers" },
          { role: "unhide" },
          { type: "separator" },
          { role: "quit" },
        ],
      },
      { role: "editMenu" },
      {
        label: "View",
        submenu: screens.concat([
          { type: "separator" },
          { role: "reload" },
          { role: "toggleDevTools" },
        ]),
      },
      { label: "Device", submenu: deviceMenu() },
      { role: "windowMenu" },
    ])
  );

  if (tray) {
    tray.setContextMenu(null);
    tray.removeAllListeners("right-click");
    tray.on("right-click", () =>
      tray.popUpContextMenu(
        Menu.buildFromTemplate(
          screens
            .map((item) => ({ label: item.label, click: item.click }))
            .concat([
              { type: "separator" },
              { label: "Tiller " + app.getVersion(), enabled: false },
              { label: "Device", submenu: deviceMenu().map((item) => Object.assign({}, item, { accelerator: undefined })) },
              { type: "separator" },
              {
                label: "Restart",
                click: () => {
                  app.relaunch();
                  app.exit();
                },
              },
              { label: "Quit", click: () => app.quit() },
            ])
        )
      )
    );
  }
}

function createTray() {
  tray = new Tray(path.join(__dirname, "assets", "TrayIconTemplate.png"));
  tray.setToolTip("Tiller");
  tray.on("click", toggleHud);
}

function logPath() {
  return path.join(app.getPath("logs"), "device.log");
}

/* ------------------------------------------------------------------ *
 * Lifecycle
 * ------------------------------------------------------------------ */

app.on("second-instance", () => showAdmin());
app.on("activate", () => {
  if (app.isReady()) showAdmin();
});
app.on("window-all-closed", () => {
  // Stay in the menu bar, like the original.
});
app.on("before-quit", () => {
  quitting = true;
  device.setLedOff();
  device.stop();
});
app.on("will-quit", () => globalShortcut.unregisterAll());

app.whenReady().then(() => {
  try {
    fs.mkdirSync(path.dirname(logPath()), { recursive: true });
    logStream = fs.createWriteStream(logPath(), { flags: "a" });
  } catch (e) {}
  log("app: Tiller demo " + app.getVersion() + " starting on " + process.platform + " " + process.arch);

  createTray();
  buildMenus();
  createHudWindow();
  createAdminWindow();
  wireDevice();

  // Handles for test/app.e2e.js.
  if (process.env.TILLER_TEST) {
    global.__tillerTest = { backend, device, timerStatus, diagnostics, getWindows: () => ({ adminWindow, hudWindow }) };
  }

  if (!globalShortcut.register(SUMMON_SHORTCUT, toggleHud)) {
    log("app: could not register " + SUMMON_SHORTCUT + " (in use by another app)");
  }
  screen.on("display-metrics-changed", shapeHud);
});
