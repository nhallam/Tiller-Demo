# Tiller — desktop demo app

The original Tiller time-tracking app, running as a macOS app on sample data,
with the Tiller puck working over USB.

It wraps the same page as the browser demo (`../demo/dist/tiller-demo.html`):
the original 2019 renderer bundles running on a shim. This folder adds what a
browser cannot do — a real main process that manages the windows, owns the
data both windows share, and talks to the hardware.

## Build and run (on the Mac)

Needs Node 18 or newer.

```bash
cd tiller-electron/app
npm install
npm start            # run from source
npm run package      # build dist/Tiller-darwin-<arch>/Tiller.app
```

`npm run package` builds for the Mac it runs on. Drag `Tiller.app` to
Applications, or run it in place. An app built locally opens without a
Gatekeeper warning.

### Optional: the gesture videos

Onboarding's gesture tutorial plays five videos that are not in this
repository (35 MB). Copy them from the original project's `public/` folder
into `app/renderer/` before `npm start` / `npm run package`:

    Tap-New.mp4  DoubleTap-New.mp4  Turn-New.mp4  Hold-New.mp4  EditTimers-New.mp4

Without them those steps show an empty frame; everything else is unaffected.

## Using it

| | |
|---|---|
| Reports / Settings | opens at launch; Dock icon, or **View** menu |
| HUD (timers) | touch the puck, click the menu-bar icon, or **Control-Option-T** |
| Dismiss the HUD | Escape, or click outside it |
| In the HUD | arrow keys move, Enter starts/stops, type to filter |
| Replay onboarding | Settings → Replay Onboarding |

A running timer shows its elapsed time in the menu bar and lights the puck's
LED in the timer's colour. Data is sample data, regenerated around the current
date at each launch; nothing leaves the machine.

## The puck

Plug it in; the app scans every two seconds and connects on its own.
**Device → Device Diagnostics…** (Command-Option-I) shows what is happening:
connection state, every USB HID device the scan sees, raw reports as they
arrive, the gestures recognised, and buttons to test the LED.

The same information is written to `~/Library/Logs/Tiller/device.log`.

If the puck is not available, **Device → Simulate a Connected Puck** stands in
for it, and the Device menu's Tap / Double Tap / Turn items (Command-Option-Enter,
-D, -Up, -Down) send the same gestures the hardware would.

### If it does not connect

Open Device Diagnostics and look at "USB HID devices seen":

- **No row marked "← Tiller"** — the Mac does not see the puck as vendor
  `0x16d0` product `0x0de0`. Try another cable or port (some USB-C adapters
  are charge-only), and check System Information → USB.
- **Row present, state stays "Looking for a Tiller"** — the detail line says
  why it could not be opened. Quit any other app that may hold the device.
- **"Tiller found in bootloader mode"** — unplug and replug.
- **Connected, but nothing under "Raw reports" when touched** — the device is
  open but silent; the log has the exact bytes written at connect.
- **Reports arrive but gestures look wrong** — the two bytes are
  `[touch, signed turn]`; `lib/tiller-device.js` holds the parsing and timing.

### How the driver works

`lib/tiller-device.js` is a port of the original app's `TillerDevice`,
recovered from its compiled main process: same scan loop, same two-byte
parsing, same tap timing (220 ms touch-to-release, 360 ms multi-tap window),
same LED and configuration writes. It uses `node-hid`, which ships prebuilt
macOS binaries, so there is nothing to compile.

## Tests

```bash
npm test                                   # driver, against a simulated puck
npm install --no-save playwright
node test/app.e2e.js                       # whole app, simulated puck
```

## Tuning

- The HUD is a macOS panel, which takes the keyboard without activating the
  app, so summoning it from another app leaves the Reports window where it
  was. `TILLER_HUD_PANEL=0 npm start` makes it a plain window, as the
  original app had.
- `TILLER_VERBOSE=1` logs the renderers' own log messages.

## Layout

    main.js                  windows, tray, menus, relays, device wiring
    preload.js               bridge the page's shim talks to
    lib/tiller-device.js     puck driver
    lib/mock-backend.js      sample data + GraphQL resolvers (shared with the browser build)
    renderer/tiller.html     the page, built by ../demo/build-single.js
    renderer/diagnostics.html
    assets/                  icons, GraphQL schema
    test/                    simulated puck, driver and end-to-end tests
