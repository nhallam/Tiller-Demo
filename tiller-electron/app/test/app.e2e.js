/*
 * End-to-end test: launches the real Electron app with a simulated puck
 * (test/fake-hid.js) and checks the whole loop — windows, shared data,
 * gestures in, LED bytes out, onboarding replay.
 *
 * Needs Playwright (not a dependency of the app):
 *     npm install --no-save playwright
 *     node test/app.e2e.js [screenshot-dir]
 * On Linux run it under xvfb-run and set TILLER_NO_SANDBOX=1 when root.
 */
const assert = require("assert");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { _electron } = require("playwright");

const APP = path.join(__dirname, "..");
const SHOTS = process.argv[2] || null;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function until(what, fn, timeout) {
  const deadline = Date.now() + (timeout || 10000);
  let last;
  while (Date.now() < deadline) {
    try {
      last = await fn();
      if (last) return last;
    } catch (e) {
      last = e.message;
    }
    await wait(150);
  }
  throw new Error("timed out waiting for " + what + " (last: " + JSON.stringify(last) + ")");
}

const SAVE_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "tiller-e2e-"));

(async () => {
  const args = [APP].concat(process.env.TILLER_NO_SANDBOX ? ["--no-sandbox"] : []);
  const app = await _electron.launch({
    executablePath: require(path.join(APP, "node_modules", "electron")),
    args,
    env: Object.assign({}, process.env, {
      TILLER_FAKE_HID: path.join(__dirname, "fake-hid.js"),
      TILLER_TEST: "1",
      TILLER_TEST_SAVE_DIR: SAVE_DIR,
    }),
  });
  const mainLog = [];
  app.process().stdout.on("data", (d) => mainLog.push(String(d)));
  app.process().stderr.on("data", (d) => mainLog.push(String(d)));

  const shot = async (page, name) => {
    if (SHOTS) await page.screenshot({ path: path.join(SHOTS, name + ".png") });
  };
  const inMain = (fn, arg) => app.evaluate(fn, arg);
  const pageFor = (hash) =>
    until("the " + hash + " window", () => app.windows().find((w) => w.url().endsWith("#" + hash)), 20000);

  try {
    const admin = await pageFor("admin");
    const hud = await pageFor("hud");
    const errors = [];
    [admin, hud].forEach((p) => p.on("pageerror", (e) => errors.push(e.message.split("\n")[0])));

    // --- Reports renders from the main-process backend
    await until("reports to render", () => admin.evaluate(() => document.body.innerText.includes("Billable")));
    await shot(admin, "1-reports");

    // --- Today's timeline opens on working hours, not midnight to midnight
    const visibleHours = await until("the day chart to be framed", () =>
      admin.evaluate(() => {
        const zoom = document.querySelector(".lr-c-app__chart__zoom");
        const outer = document.querySelector(".lr-c-app__chart__container");
        if (!zoom || !outer) return null;
        const z = zoom.getBoundingClientRect();
        const hours = (outer.getBoundingClientRect().width / z.width) * 24;
        return hours < 20 ? hours : null;
      })
    );
    assert.ok(visibleHours > 8, "the day chart still shows a working day");

    // --- Pie shows the same totals as a chart, and Bars brings the timeline back
    await admin.click('.tiller-chart-switch span[data-mode="pie"]');
    await until("a pie with slices", () => admin.evaluate(() => document.querySelectorAll(".tiller-pie .tiller-pie__slice").length >= 1));
    await admin.click('.tiller-chart-switch span[data-mode="bars"]');
    await until("the timeline again", () => admin.evaluate(() => !document.body.classList.contains("tiller-reports-pie")));

    // --- The sample data covers the year, not just the last fortnight
    await admin.click('.lr-c-date-picker__preset:text-is("Year")');
    await until("a year of data", () =>
      admin.evaluate(() => {
        const m = /(\d+)h \d+m Total/.exec(document.body.innerText);
        return m && Number(m[1]) > 200;
      })
    );

    // --- Export saves the timeslots on screen as CSV
    await admin.click(".lr-c-button--export");
    const exported = await until("an exported CSV", () => fs.readdirSync(SAVE_DIR).find((f) => f.endsWith(".csv") && fs.statSync(path.join(SAVE_DIR, f)).size > 0));
    const csv = fs.readFileSync(path.join(SAVE_DIR, exported), "utf8");
    assert.ok(csv.startsWith("Date,Hours,Timer 1"), "CSV has its header");
    assert.ok(csv.split("\n").length > 100, "CSV has the year's timeslots");

    // --- Custom opens the calendar, and it closes again
    await admin.click('.lr-c-date-picker__preset:has-text("Custom")');
    await until("the range calendar", () => admin.evaluate(() => !!document.querySelector('[class*="Cal__"]')));
    await admin.click(".pt-popover-backdrop", { position: { x: 20, y: 300 } });
    await until("the calendar to close", () => admin.evaluate(() => !document.querySelector('[class*="Cal__"]')));
    await admin.click('.lr-c-date-picker__preset--today');

    // --- The puck is found and configured; the HUD stays hidden until touched
    await until("device connected", () => inMain(() => global.__tillerTest.device.state === "connected"));
    const writes = () => inMain(() => global.__fakeTiller.state.writes.map((w) => w.join(",")));
    assert.deepStrictEqual((await writes()).slice(0, 2), ["52,0", "54,240"], "device configured on connect");
    assert.strictEqual(await inMain(() => global.__tillerTest.getWindows().hudWindow.isVisible()), false, "HUD starts hidden");

    // --- A timer is running in the sample data, so the LED lights in its colour
    await until("LED on in the running timer's colour", async () => (await writes()).includes("49,4,7,8"));
    assert.ok((await writes()).includes("48,1"), "LED switched on");

    // --- Touching the puck summons the HUD; turning moves the selection
    const runningIds = () =>
      inMain(() =>
        global.__tillerTest.backend.store.timers.filter((t) => t.timeslots.some((s) => !s.end)).map((t) => t.name)
      );
    assert.deepStrictEqual(await runningIds(), ["Acme Corp — Website Redesign"], "sample data has one running timer");

    await inMain(() => global.__fakeTiller.hold(700));
    await until("HUD visible after touch", () => inMain(() => global.__tillerTest.getWindows().hudWindow.isVisible()));
    await until("HUD lists timers", () => hud.evaluate(() => document.body.innerText.includes("Beta Labs")));
    await wait(900);
    await shot(hud, "2-hud-after-touch");

    // --- Tap stops the running timer (selection starts on it)
    await inMain(() => global.__fakeTiller.tap());
    await until("tap stops the running timer", async () => (await runningIds()).length === 0, 8000);
    await until("LED off once nothing is running", async () => (await writes()).slice(-1)[0] === "48,0");

    // --- Turn to the next timer and tap to start it
    await wait(1200);
    await inMain(() => global.__fakeTiller.hold(700)); // wake the HUD again
    await until("HUD visible again", () => inMain(() => global.__tillerTest.getWindows().hudWindow.isVisible()));
    await wait(700);
    await inMain(() => global.__fakeTiller.turn(30));
    await wait(900);
    // The demo's HUD: no filter bar, a click as the selection changed, and
    // the list settled exactly on a row.
    const hudLook = await hud.evaluate(() => ({
      nav: getComputedStyle(document.querySelector(".lr-c-hud__nav")).display,
      radius: getComputedStyle(document.querySelector(".lr-c-hud")).borderRadius,
      clicks: window.__tillerHudClicks,
      list: document.querySelector(".lr-c-hud__backgroundtimers__list").style.transform,
    }));
    assert.strictEqual(hudLook.nav, "none", "the HUD's filter bar is hidden");
    assert.strictEqual(hudLook.radius, "10px", "the HUD has rounded corners");
    assert.ok(hudLook.clicks >= 1, "turning past a timer clicks");
    assert.strictEqual(hudLook.list, "translateY(-100px)", "the list settled on the next timer");
    await inMain(() => global.__fakeTiller.tap());
    const started = await until("tap starts another timer", async () => {
      const r = await runningIds();
      return r.length === 1 && r[0] !== "Acme Corp — Website Redesign" ? r : null;
    }, 8000);
    await shot(hud, "3-hud-after-turn-and-tap");
    assert.ok((await hud.evaluate(() => window.__tillerHudChimes)) >= 1, "starting a timer chimes");

    // --- Starting a timer dismisses the HUD after a moment
    await until("HUD hidden after a timer starts", () => inMain(() => !global.__tillerTest.getWindows().hudWindow.isVisible()), 4000);

    // --- Both windows read the same data
    const adminSees = await admin.evaluate(async () => {
      const r = await fetch("http://localhost:8080/graphql", {
        method: "POST",
        body: JSON.stringify({ query: "{ viewer { timers(isArchived:false) { name timeslots { end } } } }" }),
      });
      const d = await r.json();
      return d.data.viewer.timers.filter((t) => t.timeslots.some((s) => !s.end)).map((t) => t.name);
    });
    assert.deepStrictEqual(adminSees, started, "the Reports window sees the timer started from the puck");

    // --- Escape dismisses the HUD
    await inMain(() => global.__fakeTiller.hold(700));
    await until("HUD visible for escape", () => inMain(() => global.__tillerTest.getWindows().hudWindow.isVisible()));
    await wait(600);
    await hud.keyboard.press("Escape");
    await until("HUD hidden after Escape", () => inMain(() => !global.__tillerTest.getWindows().hudWindow.isVisible()));

    // --- Settings → Replay Onboarding opens the walkthrough in the HUD
    await admin.click('a[class*="--settings"]');
    await admin.click("text=Replay Onboarding");
    await until("onboarding on screen", () => hud.evaluate(() => document.body.innerText.includes("Welcome to Tiller")));
    assert.strictEqual(await inMain(() => global.__tillerTest.getWindows().hudWindow.isVisible()), true, "HUD shown for onboarding");
    await hud.click("text=/get started/i");
    await hud.click("text=/^next$/i");
    await until("device step passes on the real connect heartbeat", () =>
      hud.evaluate(() => document.body.innerText.includes("Tiller connected!")), 8000);
    await shot(hud, "4-onboarding-connected");

    assert.deepStrictEqual(errors, [], "no page errors");
    console.log("e2e passed — started timer: " + started[0]);
  } catch (e) {
    console.error("FAILED:", e.message);
    console.error(mainLog.join("").split("\n").slice(-25).join("\n"));
    process.exitCode = 1;
  } finally {
    await app.close().catch(() => {});
  }
})();
