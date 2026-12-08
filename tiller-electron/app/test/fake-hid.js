/*
 * A stand-in for the node-hid module that pretends a Tiller puck is plugged
 * in. Loaded instead of node-hid when TILLER_FAKE_HID points at this file,
 * so the whole input pipeline can be exercised without hardware.
 *
 * The harness drives it through global.__fakeTiller.
 */
const { EventEmitter } = require("events");

const state = {
  attached: process.env.TILLER_FAKE_ATTACHED !== "0",
  product: process.env.TILLER_FAKE_PRODUCT || "Tiller-T1.01",
  writes: [],
  handle: null,
};

class HID extends EventEmitter {
  constructor() {
    super();
    if (!state.attached) throw new Error("cannot open device");
    state.handle = this;
  }
  write(bytes) {
    state.writes.push(Array.from(bytes));
    return bytes.length;
  }
  close() {
    if (state.handle === this) state.handle = null;
  }
}

function devices() {
  const others = [{ vendorId: 1452, productId: 834, product: "Apple Internal Keyboard / Trackpad", path: "fake-kb" }];
  if (!state.attached) return others;
  return others.concat([
    { vendorId: 5840, productId: 3552, product: state.product, manufacturer: "Tiller", path: "fake-tiller" },
  ]);
}

function report(touch, turn) {
  if (state.handle) state.handle.emit("data", Buffer.from([touch, turn & 0xff]));
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

global.__fakeTiller = {
  state,
  report,
  async tap() {
    report(1, 0);
    await wait(80);
    report(0, 0);
  },
  async doubleTap() {
    await this.tap();
    await wait(120);
    await this.tap();
  },
  async hold(ms) {
    report(1, 0);
    await wait(ms || 600);
    report(0, 0);
  },
  // Touch, turn by `clicks` (negative = anticlockwise), release.
  async turn(clicks) {
    report(1, 0);
    await wait(260);
    const step = clicks > 0 ? 1 : -1;
    for (let i = 0; i < Math.abs(clicks); i++) {
      report(1, step);
      await wait(15);
    }
    await wait(60);
    report(0, 0);
  },
  unplug() {
    state.attached = false;
    if (state.handle) state.handle.emit("error", new Error("could not read from HID device"));
  },
  plug() {
    state.attached = true;
  },
};

module.exports = { HID, devices };
