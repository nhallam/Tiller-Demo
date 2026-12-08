/*
 * Browser shim for Tiller's electron-renderer webpack bundles.
 *
 * The 2019 dev build targets electron-renderer, so the bundles expect a
 * CommonJS `require` that can load sibling chunks ("./4.js") and Node /
 * Electron modules ("electron", "events", "fs", ...). This file defines
 * window.require with just enough of each for the UI to boot in a plain
 * browser. Load it BEFORE the entry bundle.
 */
(function () {
  "use strict";

  /* ------------------------- tiny EventEmitter ------------------------- */
  function EventEmitter() {
    this._events = {};
  }
  EventEmitter.prototype.on = function (ev, fn) {
    (this._events[ev] = this._events[ev] || []).push(fn);
    return this;
  };
  EventEmitter.prototype.addListener = EventEmitter.prototype.on;
  EventEmitter.prototype.once = function (ev, fn) {
    const self = this;
    function wrap() {
      self.removeListener(ev, wrap);
      fn.apply(this, arguments);
    }
    wrap._orig = fn;
    return this.on(ev, wrap);
  };
  EventEmitter.prototype.removeListener = function (ev, fn) {
    const list = this._events[ev] || [];
    this._events[ev] = list.filter(function (f) {
      return f !== fn && f._orig !== fn;
    });
    return this;
  };
  EventEmitter.prototype.removeAllListeners = function (ev) {
    if (ev) delete this._events[ev];
    else this._events = {};
    return this;
  };
  EventEmitter.prototype.emit = function (ev) {
    const args = Array.prototype.slice.call(arguments, 1);
    (this._events[ev] || []).slice().forEach(function (fn) {
      try {
        fn.apply(null, args);
      } catch (e) {
        console.error("[shim] listener error on", ev, e);
      }
    });
    return this;
  };
  EventEmitter.prototype.listenerCount = function (ev) {
    return (this._events[ev] || []).length;
  };

  /* ----------------------------- ipcRenderer ---------------------------- */
  // Inside the Electron app (window.tillerNative, see app/preload.js) the
  // original IPC traffic goes to a real main process. A plain browser has no
  // main process, so the few exchanges the UI depends on are looped back here.
  const native = window.tillerNative || null;
  const ipcRenderer = new EventEmitter();

  if (native) {
    native.onMessage(function (channel, args) {
      ipcRenderer.emit.apply(ipcRenderer, [channel, {}].concat(args));
    });
  }

  // Each screen is its own page load in the browser build.
  function switchScreen(name) {
    if (location.hash) {
      location.hash = name;
      location.reload();
    } else {
      location.href = name + ".html";
    }
  }

  const KEY_ACTIONS = { 38: "UP", 40: "DOWN", 13: "ENTER", 27: "ESCAPE" };

  const BROWSER_LOOPBACK = {
    // Main would relay this to the HUD window; here, carry it across the
    // page switch instead (picked up by the load handler below).
    "replay-onboarding": function () {
      localStorage.setItem("tiller-demo:replay-onboarding", "1");
      if (document.getElementById("admin")) switchScreen("hud");
    },
    "show-hud": function () {
      switchScreen("hud");
    },
    "show-reports": function () {
      switchScreen("admin");
    },
    "show-settings": function () {
      switchScreen("admin");
    },
    // Main maps raw key codes to input actions and sends them back.
    "key-press-from-hud-renderer": function (args) {
      ipcRenderer.emit(KEY_ACTIONS[args[0]] || "ANYKEY", {}, "");
    },
    // A browser tab has nowhere to hide the HUD: dismiss it, then return.
    "blur-hud-request-from-hud-renderer": function () {
      ipcRenderer.emit("hud-will-blur", {}, "");
      setTimeout(function () {
        ipcRenderer.emit("hud-did-show-from-tray", {}, "");
      }, 900);
    },
  };

  ipcRenderer.send = function (channel) {
    const args = Array.prototype.slice.call(arguments, 1);
    if (native) {
      native.send(channel, args);
      return;
    }
    console.log("[ipc→main]", channel, args);
    const loopback = BROWSER_LOOPBACK[channel];
    if (loopback) {
      setTimeout(function () {
        loopback(args);
      }, 50);
    }
  };
  // A decodable, never-expiring fake JWT for the demo user (alg "none").
  function b64url(obj) {
    return btoa(JSON.stringify(obj)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  const FAKE_JWT =
    b64url({ alg: "none", typ: "JWT" }) +
    "." +
    b64url({
      sub: "auth0|demo-user",
      email: "nick@gettiller.com",
      name: "Nick",
      nickname: "nick",
      exp: 4102444800,
      iat: Math.floor(Date.now() / 1000),
      aud: "https://localhost:8080",
    }) +
    ".";

  const SYNC_REPLIES = {
    "get-stored-access-token": function () {
      return { accessToken: FAKE_JWT };
    },
    "set-onboarding": function (args) {
      if (native) native.send("set-onboarding", args);
      return { ok: true, value: args[0] };
    },
  };

  ipcRenderer.sendSync = function (channel) {
    const args = Array.prototype.slice.call(arguments, 1);
    console.log("[ipc→main sync]", channel);
    const handler = SYNC_REPLIES[channel];
    return handler ? handler(args) : null;
  };
  ipcRenderer.invoke = function (channel) {
    console.log("[ipc invoke]", channel);
    return Promise.resolve(null);
  };

  /* ------------------------------- remote ------------------------------- */
  const fakeWindow = {
    setSize: function (w, h) {
      console.log("[remote] setSize", w, h);
    },
    getSize: function () {
      return [window.innerWidth, window.innerHeight];
    },
    setPosition: function () {},
    getPosition: function () {
      return [0, 0];
    },
    show: function () {},
    hide: function () {},
    focus: function () {},
    blur: function () {},
    close: function () {},
    isVisible: function () {
      return true;
    },
    isFocused: function () {
      return true;
    },
    setAlwaysOnTop: function () {},
    setIgnoreMouseEvents: function (ignore, options) {
      if (native) native.setIgnoreMouseEvents(ignore, options);
    },
    setResizable: function () {},
    setMovable: function () {},
    setOpacity: function () {},
    openDevTools: function () {},
    webContents: new EventEmitter(),
    on: function () {},
    once: function () {},
    removeListener: function () {},
  };
  const remote = {
    getCurrentWindow: function () {
      return fakeWindow;
    },
    getCurrentWebContents: function () {
      return fakeWindow.webContents;
    },
    app: {
      getVersion: function () {
        return "0.93.3";
      },
      getName: function () {
        return "Tiller";
      },
      getPath: function () {
        return "/tmp";
      },
      quit: function () {},
    },
    screen: {
      getPrimaryDisplay: function () {
        return {
          workAreaSize: { width: window.screen.width, height: window.screen.height },
          workArea: { x: 0, y: 0, width: window.screen.width, height: window.screen.height },
        };
      },
      getCursorScreenPoint: function () {
        return { x: 0, y: 0 };
      },
    },
    shell: {
      openExternal: function (url) {
        if (native) native.openExternal(url);
        else window.open(url, "_blank");
      },
    },
    // Reports → Export asks where to save, then writes the file with fs.
    dialog: {
      showSaveDialog: function (options, callback) {
        if (typeof options === "function") {
          callback = options;
          options = {};
        }
        options = options || {};
        if (native && native.showSaveDialog) {
          native.showSaveDialog(options).then(function (filePath) {
            if (callback) callback(filePath || undefined);
          });
        } else if (callback) {
          // In a browser the file is downloaded under its suggested name.
          callback(options.defaultPath || "export.csv");
        }
      },
      showMessageBox: function () {},
      showErrorBox: function () {},
    },
    process: { platform: "darwin" },
    require: function (name) {
      return requireShim(name);
    },
  };

  const electron = {
    ipcRenderer: ipcRenderer,
    remote: remote,
    shell: remote.shell,
    clipboard: {
      writeText: function (t) {
        if (navigator.clipboard) navigator.clipboard.writeText(t);
      },
    },
    webFrame: { setZoomFactor: function () {}, setVisualZoomLevelLimits: function () {} },
  };
  electron.default = electron;

  /* --------------------------- node built-ins --------------------------- */
  const pathShim = {
    join: function () {
      return Array.prototype.slice
        .call(arguments)
        .filter(Boolean)
        .join("/")
        .replace(/\/+/g, "/");
    },
    resolve: function () {
      return pathShim.join.apply(null, arguments);
    },
    basename: function (p) {
      return String(p).split("/").pop();
    },
    dirname: function (p) {
      const parts = String(p).split("/");
      parts.pop();
      return parts.join("/") || "/";
    },
    extname: function (p) {
      const m = /\.[^./]*$/.exec(String(p));
      return m ? m[0] : "";
    },
    sep: "/",
  };

  const fsShim = {
    existsSync: function () {
      return false;
    },
    readFileSync: function () {
      return "";
    },
    readFile: function (p, opts, cb) {
      (cb || opts)(new Error("fs shim: no file " + p));
    },
    writeFile: function (p, data, opts, cb) {
      const done = cb || opts;
      if (native && native.writeSavedFile) {
        native.writeSavedFile(String(p), String(data)).then(
          function () {
            done();
          },
          function (e) {
            done(e);
          }
        );
        return;
      }
      try {
        const link = document.createElement("a");
        link.href = URL.createObjectURL(new Blob([String(data)], { type: "text/csv" }));
        link.download = pathShim.basename(p);
        document.body.appendChild(link);
        link.click();
        link.remove();
        done();
      } catch (e) {
        done(e);
      }
    },
    mkdirSync: function () {},
    readdirSync: function () {
      return [];
    },
  };

  const osShim = {
    platform: function () {
      return "darwin";
    },
    release: function () {
      return "24.0.0";
    },
    homedir: function () {
      return "/Users/demo";
    },
    hostname: function () {
      return "tiller-demo";
    },
    type: function () {
      return "Darwin";
    },
    arch: function () {
      return "x64";
    },
  };

  /* --------------------- persisted key/value storage --------------------- */
  // electron-json-storage + keytar both become localStorage.
  const jsonStorage = {
    get: function (key, cb) {
      let v = {};
      try {
        v = JSON.parse(localStorage.getItem("tjs:" + key) || "{}");
      } catch (e) {}
      setTimeout(function () {
        cb(null, v);
      }, 0);
    },
    set: function (key, value, cb) {
      localStorage.setItem("tjs:" + key, JSON.stringify(value));
      if (cb)
        setTimeout(function () {
          cb(null);
        }, 0);
    },
    has: function (key, cb) {
      setTimeout(function () {
        cb(null, localStorage.getItem("tjs:" + key) != null);
      }, 0);
    },
    remove: function (key, cb) {
      localStorage.removeItem("tjs:" + key);
      if (cb)
        setTimeout(function () {
          cb(null);
        }, 0);
    },
  };

  const keytar = {
    getPassword: function (service, account) {
      return Promise.resolve(localStorage.getItem("keytar:" + service + ":" + account));
    },
    setPassword: function (service, account, pw) {
      localStorage.setItem("keytar:" + service + ":" + account, pw);
      return Promise.resolve();
    },
    deletePassword: function (service, account) {
      localStorage.removeItem("keytar:" + service + ":" + account);
      return Promise.resolve(true);
    },
  };

  /* ------------------------------ registry ------------------------------ */
  const registry = {
    electron: electron,
    events: (function () {
      const m = { EventEmitter: EventEmitter };
      m.default = m;
      return m;
    })(),
    fs: fsShim,
    path: pathShim,
    os: osShim,
    util: {
      inherits: function (ctor, superCtor) {
        ctor.prototype = Object.create(superCtor.prototype);
        ctor.prototype.constructor = ctor;
      },
      format: function (f) {
        return String(f);
      },
    },
    url: {
      parse: function (u) {
        try {
          const a = new URL(u, "http://x");
          return { protocol: a.protocol, host: a.host, pathname: a.pathname, query: a.search };
        } catch (e) {
          return {};
        }
      },
    },
    crypto: {
      randomBytes: function (n) {
        const b = new Uint8Array(n);
        (window.crypto || {}).getRandomValues && window.crypto.getRandomValues(b);
        b.toString = function (enc) {
          return Array.prototype.map
            .call(b, function (x) {
              return ("0" + x.toString(16)).slice(-2);
            })
            .join("");
        };
        return b;
      },
    },
    "electron-json-storage": jsonStorage,
    keytar: keytar,
    "auto-launch": function AutoLaunch() {
      this.isEnabled = function () {
        return Promise.resolve(false);
      };
      this.enable = function () {
        return Promise.resolve();
      };
      this.disable = function () {
        return Promise.resolve();
      };
    },
    // A phantom Tiller puck, always attached: lets onboarding's "checking
    // for connection" step succeed. It never emits input (gestures come
    // from the keyboard device instead) and swallows LED writes.
    "node-hid": {
      devices: function () {
        return [
          {
            vendorId: 5840,
            productId: 3552,
            product: "Tiller-T1.01",
            manufacturer: "Tiller",
            path: "demo-tiller-device",
            release: 257,
            interface: 0,
          },
        ];
      },
      HID: function () {
        return {
          on: function () {},
          read: function () {},
          readSync: function () {
            return [];
          },
          write: function () {
            return 0;
          },
          pause: function () {},
          resume: function () {},
          close: function () {},
          removeAllListeners: function () {},
          setNonBlocking: function () {},
        };
      },
    },
    forcefocus: {
      focusWindow: function () {},
    },
    "electron-unhandled": function () {},
    "electron-updater": {
      autoUpdater: (function () {
        const au = new EventEmitter();
        au.checkForUpdates = function () {
          return Promise.resolve(null);
        };
        au.quitAndInstall = function () {};
        au.autoDownload = false;
        return au;
      })(),
    },
    "@sentry/electron": {
      init: function () {},
      captureException: function (e) {
        console.error("[sentry]", e);
      },
      captureMessage: function (m) {
        console.log("[sentry]", m);
      },
      withScope: function (fn) {
        fn({ setExtra: function () {}, setTag: function () {} });
      },
    },
    constants: {},
    "fs-jetpack": {
      cwd: function () {
        return registry["fs-jetpack"];
      },
      read: function () {
        return null;
      },
      write: function () {},
      exists: function () {
        return false;
      },
      path: function () {
        return "/";
      },
    },
    mixpanel: {
      init: function () {
        return {
          track: function () {},
          identify: function () {},
          people: { set: function () {} },
          register: function () {},
        };
      },
    },
    "relay-devtools": {
      installRelayDevTools: function () {},
    },
    "request-promise": (function () {
      function rp(opts) {
        const url = typeof opts === "string" ? opts : opts.uri || opts.url;
        return fetch(url, {
          method: (opts && opts.method) || "GET",
          headers: (opts && opts.headers) || {},
          body: opts && opts.body ? JSON.stringify(opts.body) : undefined,
        }).then(function (r) {
          return opts && opts.json ? r.json() : r.text();
        });
      }
      rp.get = function (u) {
        return rp(u);
      };
      rp.post = function (o) {
        o.method = "POST";
        return rp(o);
      };
      return rp;
    })(),
  };

  /* ------------------------------ chunks ------------------------------- */
  const chunkCache = {};
  function loadChunkSync(rel) {
    if (chunkCache[rel]) return chunkCache[rel];
    // Inlined page: chunks pre-registered on __TILLER_CHUNKS__ by the build.
    const inline = window.__TILLER_CHUNKS__ && window.__TILLER_CHUNKS__[rel];
    let source = inline;
    if (source == null) {
      const xhr = new XMLHttpRequest();
      xhr.open("GET", rel, false); // synchronous, matches require semantics
      xhr.send(null);
      if (xhr.status !== 200) throw new Error("chunk fetch failed: " + rel);
      source = xhr.responseText;
    }
    const module = { exports: {} };
    const fn = new Function("module", "exports", "require", source + "\n//# sourceURL=" + rel);
    fn(module, module.exports, requireShim);
    chunkCache[rel] = module.exports;
    return module.exports;
  }

  const warned = {};
  function requireShim(name) {
    const vend = window.__VENDOR_MODULES__ || {};
    if (Object.prototype.hasOwnProperty.call(vend, name)) return vend[name];
    if (registry[name]) return registry[name];
    if (/^\.\.?\//.test(name) || /\.js$/.test(name)) {
      return loadChunkSync(name.replace(/^\.\//, ""));
    }
    if (!warned[name]) {
      warned[name] = true;
      console.warn("[shim] unknown module '" + name + "' — returning stub {}");
    }
    return {};
  }

  window.require = requireShim;
  // Entry bundles are wrapped as plain scripts; give them a module scope.
  window.module = { exports: {} };
  window.exports = window.module.exports;
  window.global = window;
  window.process = window.process || {
    platform: "darwin",
    env: { NODE_ENV: "development" },
    versions: { electron: "5.0.1", chrome: "73" },
    nextTick: function (fn) {
      setTimeout(fn, 0);
    },
    cwd: function () {
      return "/";
    },
    on: function () {},
  };
  window.__dirname = "/";
  window.__filename = "/index.js";
  window.Buffer = window.Buffer || {
    from: function (s) {
      return s;
    },
    isBuffer: function () {
      return false;
    },
  };

  // The router persists its last route (e.g. the admin's /settings) across
  // page loads; another screen booting with a foreign route renders
  // "Not found". Each demo boot starts fresh at "/".
  try {
    sessionStorage.removeItem("@@farce/state");
  } catch (e) {}

  // First-run state for the demo: onboarding done, demo account signed in.
  const prefix = "com.gettiller.electron.development";
  if (!localStorage.getItem("tjs:" + prefix + ".onboarding")) {
    localStorage.setItem("tjs:" + prefix + ".onboarding", JSON.stringify({ onboarding: false }));
    localStorage.setItem("tjs:" + prefix + ".email", JSON.stringify({ email: "nick@gettiller.com" }));
  }

  // Rewrite media that ships inside the page (window.__TILLER_ASSETS__,
  // basename -> data URI) — the app references it by relative URL, which has
  // nowhere to resolve to in the single-file build.
  function rewriteAssetSrc(el) {
    const assets = window.__TILLER_ASSETS__;
    if (!assets || !el.getAttribute) return;
    const src = el.getAttribute("src");
    if (!src || src.indexOf("data:") === 0) return;
    const base = src.split("/").pop().split("?")[0];
    if (assets[base]) el.setAttribute("src", assets[base]);
  }
  new MutationObserver(function (muts) {
    muts.forEach(function (m) {
      if (m.type === "attributes") rewriteAssetSrc(m.target);
      (m.addedNodes || []).forEach(function (n) {
        if (n.nodeType !== 1) return;
        rewriteAssetSrc(n);
        if (n.querySelectorAll) n.querySelectorAll("img,source,video").forEach(rewriteAssetSrc);
      });
    });
  }).observe(document.documentElement, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ["src"],
  });

  // Settings → Integrations was filled in by a third-party service's SDK,
  // which the demo does not load. Say so rather than leave the page blank.
  new MutationObserver(function () {
    const container = document.querySelector(".lr-c-integrations-container");
    if (!container || !container.parentNode || container.parentNode.querySelector(".tiller-demo-note")) return;
    const note = document.createElement("div");
    note.className = "lr-c-app__section tiller-demo-note";
    note.innerHTML =
      '<div class="lr-c-app__section--inner"><ul class="lr-c-list"><li class="lr-c-list__item">' +
      '<div class="lr-c-list__item__row"><div class="lr-c-cell__label">Integrations are switched off in this demo</div></div>' +
      '<div class="lr-c-list__item__row"><div class="lr-c-cell__description">' +
      "The original app connected Tiller to other tools here, through a third-party service this demo does not use." +
      "</div></div></li></ul></div>";
    container.parentNode.appendChild(note);
  }).observe(document.documentElement, { subtree: true, childList: true });

  // Expose for the harness/console: fake a message from the main process.
  window.__TILLER_EMIT__ = function () {
    ipcRenderer.emit.apply(ipcRenderer, arguments);
  };

  // Browser build only (the app's main process does all of this for real):
  // the HUD boots hidden and waits for the tray to summon it — do that here.
  // If settings requested an onboarding replay, restart the walkthrough too.
  window.addEventListener("load", function () {
    if (!native && document.getElementById("hud")) {
      const replay = localStorage.getItem("tiller-demo:replay-onboarding") === "1";
      if (replay) localStorage.removeItem("tiller-demo:replay-onboarding");
      setTimeout(function () {
        ipcRenderer.emit("hud-did-show-from-tray", {}, "true");
      }, 1200);
      if (replay) {
        setTimeout(function () {
          ipcRenderer.emit("replay-onboarding-redraw", {}, "true");
        }, 1700);
      }
      // Electron's main process re-broadcasts the device's connected state
      // every 2s; onboarding's "checking for connection" step waits for it.
      setTimeout(function () {
        setInterval(function () {
          ipcRenderer.emit("CONNECT", {}, "");
        }, 2000);
      }, 1500);
    }
  });

  console.log("[shim] electron-renderer shim installed");
})();
