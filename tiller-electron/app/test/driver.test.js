/*
 * Driver unit test: feed raw reports through the fake HID and check the
 * gestures that come out, plus the bytes written for LED/config.
 *
 *     node test/driver.test.js
 */
const assert = require("assert");
const fakeHid = require("./fake-hid");
const TillerDevice = require("../lib/tiller-device");

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const fake = global.__fakeTiller;

(async () => {
  const device = new TillerDevice(fakeHid, { platform: "darwin" });
  const actions = [];
  const statuses = [];
  device.on("action", (name, value) => {
    if (name !== "CONNECT" && name !== "DISCONNECT") actions.push(value === undefined ? name : name + ":" + value);
  });
  device.on("status", (s) => statuses.push(s.state));
  device.start();

  assert.strictEqual(device.state, "connected", "connects on first scan");
  assert.deepStrictEqual(fake.state.writes, [[52, 0], [54, 240]], "sends RGB-test-off and touch threshold on open");

  await fake.tap();
  await wait(500);
  assert.deepStrictEqual(actions.splice(0), ["TOUCH", "RELEASE", "TAP"], "single tap");

  await fake.doubleTap();
  await wait(500);
  assert.deepStrictEqual(actions.splice(0), ["TOUCH", "RELEASE", "TOUCH", "RELEASE", "DOUBLETAP"], "double tap");

  await fake.hold(400);
  await wait(500);
  assert.deepStrictEqual(actions.splice(0), ["TOUCH", "RELEASE"], "a long hold is not a tap");

  await fake.turn(3);
  await wait(500);
  assert.deepStrictEqual(
    actions.splice(0),
    ["TOUCH", "CLOCKWISE:1", "CLOCKWISE:1", "CLOCKWISE:1", "RELEASE"],
    "clockwise turn while touching"
  );

  fake.report(0, 254); // -2 as a signed byte
  assert.deepStrictEqual(actions.splice(0), ["ANTICLOCKWISE:2"], "signed turn delta");

  fake.state.writes.length = 0;
  device.setLedOn("#137CBD");
  device.setLedOff();
  assert.deepStrictEqual(
    fake.state.writes,
    [[49, Math.round(0x13 / 20), Math.round(0x7c / 20), Math.round(0xbd / 30)], [48, 1], [48, 0]],
    "LED colour, on, off"
  );

  fake.unplug();
  assert.strictEqual(device.state, "scanning", "falls back to scanning when the device errors");
  fake.plug();
  await wait(2200);
  assert.strictEqual(device.state, "connected", "reconnects on a later scan");

  device.stop();
  console.log("driver tests passed");
  process.exit(0);
})().catch((e) => {
  console.error("FAILED:", e.message);
  process.exit(1);
});
