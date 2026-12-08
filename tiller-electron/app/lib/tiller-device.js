/*
 * Tiller puck driver.
 *
 * A port of the original app's TillerDevice (recovered from the compiled
 * main.js): the same scan loop, the same byte parsing and tap timing, and
 * the same LED/config writes, so it should behave on real hardware exactly
 * as the 2019 app did.
 *
 * The device is a USB HID peripheral (vendor 0x16D0, product 0x0DE0). Each
 * input report carries two bytes: [touch state, signed turn delta].
 *
 * Events:
 *   "action" (name, value)  TOUCH RELEASE TAP DOUBLETAP TRIPLETAP
 *                           CLOCKWISE ANTICLOCKWISE CONNECT DISCONNECT
 *   "status" ({ state, detail })   scanning | connected | error | simulated
 *   "scan"   (devices)             every HID device seen by a scan
 *   "report" (bytes)               each raw input report
 */
const { EventEmitter } = require("events");

const VENDOR_ID = 5840;
const PRODUCT_ID = 3552;
const BOOTLOADER_PRODUCT = "Tiller-T1.01B";

const SCAN_INTERVAL_MS = 2000;
const CONNECT_HEARTBEAT_MS = 2000;
const TAP_RELEASE_WINDOW_MS = 220; // touch→release faster than this is a tap
const MULTI_TAP_WINDOW_MS = 360; // taps closer than this count together
const TURN_CANCELS_TAP_AT = 25; // cumulative turn that turns a touch into a twist

// Output report commands.
const CMD_LED_POWER = 48;
const CMD_LED_COLOUR = 49;
const CMD_RGB_TEST = 52;
const CMD_TOUCH_THRESHOLD = 54;

function hexToRgb(hex) {
  if (hex === "" || hex === null || hex === "null" || hex === undefined) return [154, 154, 154];
  return String(hex)
    .replace(/^#?([a-f\d])([a-f\d])([a-f\d])$/i, (m, r, g, b) => "#" + r + r + g + g + b + b)
    .substring(1)
    .match(/.{2}/g)
    .map((x) => parseInt(x, 16));
}

class TillerDevice extends EventEmitter {
  constructor(HID, options) {
    super();
    this.HID = HID;
    this.platform = (options && options.platform) || process.platform;
    this.hid = null;
    this.scanTimer = null;
    this.heartbeatTimer = null;
    this.touchByte = 0;
    this.numberOfTaps = 0;
    this.touchReleaseTimer = null;
    this.multiTapTimer = null;
    this.cumulativeTurnCount = 0;
    this.isLedOn = false;
    this.simulated = false;
    this.state = "idle";
  }

  /* ------------------------------ lifecycle ------------------------------ */

  start() {
    if (!this.HID) {
      this.setStatus("error", "HID library unavailable");
      return;
    }
    this.startScanning();
  }

  stop() {
    clearInterval(this.scanTimer);
    clearInterval(this.heartbeatTimer);
    clearTimeout(this.touchReleaseTimer);
    clearTimeout(this.multiTapTimer);
    this.closeHid();
  }

  setStatus(state, detail) {
    this.state = state;
    this.emit("status", { state, detail: detail || "" });
  }

  isConnected() {
    return this.state === "connected" || this.state === "simulated";
  }

  startScanning() {
    clearInterval(this.scanTimer);
    this.setStatus("scanning", "Looking for a Tiller…");
    const tick = () => {
      if (this.simulated) return;
      this.emitAction("DISCONNECT");
      clearInterval(this.heartbeatTimer);

      let devices;
      try {
        devices = this.HID.devices();
      } catch (e) {
        this.setStatus("error", "HID scan failed: " + e.message);
        return;
      }
      this.emit("scan", devices);

      const ours = devices.filter((d) => d.vendorId === VENDOR_ID && d.productId === PRODUCT_ID);
      const runtime = ours.filter((d) => d.product !== BOOTLOADER_PRODUCT);
      if (runtime.length) {
        clearInterval(this.scanTimer);
        this.open(runtime);
      } else if (ours.length) {
        this.setStatus("scanning", "Tiller found in bootloader mode — unplug and replug it");
      }
    };
    this.scanTimer = setInterval(tick, SCAN_INTERVAL_MS);
    tick();
  }

  open(candidates) {
    this.closeHid();
    const attempts = [() => new this.HID.HID(VENDOR_ID, PRODUCT_ID)].concat(
      candidates.filter((d) => d.path).map((d) => () => new this.HID.HID(d.path))
    );

    let lastError = null;
    for (const attempt of attempts) {
      try {
        this.hid = attempt();
        break;
      } catch (e) {
        lastError = e;
      }
    }
    if (!this.hid) {
      this.setStatus("scanning", "Found a Tiller but could not open it: " + (lastError && lastError.message));
      this.startScanningAfterFailure();
      return;
    }

    // Configure before announcing: listeners react to CONNECT by writing the
    // LED state, and the original always sent these two commands first.
    this.preventRgbTest();
    this.setTouchThreshold();

    this.setStatus("connected", candidates[0].product || "Tiller");
    this.emitAction("CONNECT");
    this.heartbeatTimer = setInterval(() => this.emitAction("CONNECT"), CONNECT_HEARTBEAT_MS);

    this.hid.on("data", (data) => {
      this.emit("report", Array.from(data).slice(0, 8));
      this.parseTouchAndRelease(data[0], data[1]);
      this.parseTurn(data[1]);
    });
    this.hid.on("error", (e) => {
      this.setStatus("scanning", "Device error (unplugged?): " + (e && e.message));
      this.closeHid();
      clearInterval(this.heartbeatTimer);
      this.startScanning();
    });
  }

  startScanningAfterFailure() {
    clearInterval(this.scanTimer);
    this.scanTimer = setInterval(() => this.startScanning(), SCAN_INTERVAL_MS);
  }

  closeHid() {
    if (!this.hid) return;
    try {
      this.hid.removeAllListeners && this.hid.removeAllListeners();
      this.hid.close();
    } catch (e) {}
    this.hid = null;
    this.isLedOn = false;
  }

  emitAction(name, value) {
    this.emit("action", name, value);
  }

  /* ----------------------------- input parsing ---------------------------- */

  parseTurn(raw) {
    const delta = raw > 127 ? raw - 256 : raw;
    if (delta === 0 || delta === undefined) return;

    this.emitAction(delta > 0 ? "CLOCKWISE" : "ANTICLOCKWISE", Math.abs(delta));
    this.cumulativeTurnCount += delta;
    if (Math.abs(this.cumulativeTurnCount) >= TURN_CANCELS_TAP_AT) {
      clearTimeout(this.touchReleaseTimer);
      this.touchReleaseTimer = null;
      this.cumulativeTurnCount = 0;
    }
  }

  // Touch state only counts in reports that carry no turn.
  parseTouchAndRelease(touch, turn) {
    if (turn || touch === this.touchByte) return;

    const action = touch === 1 ? "TOUCH" : "RELEASE";
    if (action === "RELEASE") this.cumulativeTurnCount = 0;
    this.emitAction(action);
    this.trackTap(action);
    this.touchByte = touch;
  }

  trackTap(action) {
    const pending = this.touchReleaseTimer !== null;
    clearTimeout(this.touchReleaseTimer);
    this.touchReleaseTimer = null;

    if (action === "TOUCH") {
      this.touchReleaseTimer = setTimeout(() => {
        this.touchReleaseTimer = null; // held too long: not a tap
      }, TAP_RELEASE_WINDOW_MS);
    } else if (pending) {
      this.numberOfTaps++;
      this.settleTaps();
    }
  }

  settleTaps() {
    clearTimeout(this.multiTapTimer);
    this.multiTapTimer = setTimeout(() => {
      this.multiTapTimer = null;
      const taps = this.numberOfTaps;
      this.numberOfTaps = 0;
      if (taps === 1) this.emitAction("TAP");
      else if (taps === 2) this.emitAction("DOUBLETAP");
      else if (taps === 3) this.emitAction("TRIPLETAP");
    }, MULTI_TAP_WINDOW_MS);
  }

  /* -------------------------------- output -------------------------------- */

  write(bytes) {
    if (!this.hid) return false;
    try {
      // Windows needs a leading report id; macOS takes the command directly.
      this.hid.write(this.platform === "win32" ? [0].concat(bytes) : bytes);
      return true;
    } catch (e) {
      this.emit("status", { state: this.state, detail: "Write failed: " + e.message });
      return false;
    }
  }

  setLedOn(colour) {
    const rgb = hexToRgb(colour);
    this.isLedOn = true;
    this.write([CMD_LED_COLOUR, Math.round(rgb[0] / 20), Math.round(rgb[1] / 20), Math.round(rgb[2] / 30)]);
    this.write([CMD_LED_POWER, 1]);
  }

  setLedOff() {
    this.isLedOn = false;
    this.write([CMD_LED_POWER, 0]);
  }

  preventRgbTest() {
    this.write([CMD_RGB_TEST, 0]);
  }

  setTouchThreshold() {
    this.write([CMD_TOUCH_THRESHOLD, 240]);
  }

  /* ------------------------------ simulation ------------------------------ */

  // Stand in for the hardware: report as connected and stop scanning.
  setSimulated(on) {
    this.simulated = on;
    clearInterval(this.heartbeatTimer);
    if (on) {
      clearInterval(this.scanTimer);
      this.closeHid();
      this.setStatus("simulated", "Simulated puck");
      this.emitAction("CONNECT");
      this.heartbeatTimer = setInterval(() => this.emitAction("CONNECT"), CONNECT_HEARTBEAT_MS);
    } else if (this.HID) {
      this.startScanning();
    } else {
      this.emitAction("DISCONNECT");
      this.setStatus("error", "HID library unavailable");
    }
  }

  // Inject a gesture as though the puck produced it.
  simulate(name, value) {
    if (name === "TAP" || name === "DOUBLETAP" || name === "TRIPLETAP") {
      this.emitAction("TOUCH");
      this.emitAction("RELEASE");
    }
    this.emitAction(name, value);
  }
}

TillerDevice.VENDOR_ID = VENDOR_ID;
TillerDevice.PRODUCT_ID = PRODUCT_ID;
TillerDevice.hexToRgb = hexToRgb;

module.exports = TillerDevice;
