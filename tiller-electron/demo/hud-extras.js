/*
 * Changes to the HUD for the demo, made from outside the compiled 2019 bundle.
 *
 *   1. Rounded corners, and no filter field or icons along the top.
 *   2. The selection is a glass lens: a rounded box set in from the edges and
 *      fixed in the centre. The list stays readable as it passes behind it,
 *      and whatever is inside it is drawn dark and sharp.
 *   3. Detents. The list holds on each row and moves quickly between rows as
 *      the puck turns, with a soft click each time the selection changes.
 *      (The settle on release is shortened in build-single.js.)
 *   4. A soft two-note chime when a timer is started from the HUD. The main
 *      process knows when that happens and calls window.__tillerHudChime.
 */
(function () {
  const screenName = (location.hash || "").replace("#", "") || new URLSearchParams(location.search).get("screen");
  if (screenName !== "hud") return;

  const CORNER_PX = 10;
  const LENS_INSET_PX = 8; // gap between the lens and the HUD's edges
  const LENS_CORNER_PX = 12;
  const LENS_MAGNIFY = 1; // above 1 enlarges the selected row, but doubles its text against the list behind
  const TITLE_SHIFT_PX = 12; // how far timer names move left of their original margin
  const LENS_FROST_PX = 1.5; // how much the lens blurs the list behind it; keep low so rows stay readable through it
  const RECORDING_COLOUR = "#FF2E00"; // the running dot is always this, whatever the project's colour
  const ROW_PX = 100; // height of a timer row; the lens is one row tall
  const DETENT_STRENGTH = 2; // 1 = no detents; higher holds each row harder
  const CLICK_VOLUME = 0.12; // 0 turns the click off
  const CHIME_VOLUME = 0.07; // 0 turns the chime off
  const CHIME_NOTES = [880, 1318.5]; // A5 then E6: a soft rising "bing"

  const lensBox = `left: ${LENS_INSET_PX}px; right: ${LENS_INSET_PX}px; height: ${ROW_PX}px; border-radius: ${LENS_CORNER_PX}px;`;
  const resting = ".lr-c-hud:not(.lr-c-hud--timer-detail-open)";
  // Soft light from the top left on the opaque panel.
  const panel = `radial-gradient(90% 60% at 0% 0%, #ffffff, rgba(255, 255, 255, 0) 70%),
      linear-gradient(165deg, #f9f9fb 0%, #eceef2 100%)`;
  // The main process puts this class on the page when the HUD's window is
  // frosted glass over the desktop (see shapeHud in app/main.js). The panel
  // is then only a light tint, so the frosting shows through.
  const glass = "html.tiller-glass";
  const glassPanel = "linear-gradient(165deg, rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0.08) 100%)";

  const css = `
    .lr-c-hud { border-radius: ${CORNER_PX}px !important; }
    .lr-c-hud__nav { display: none !important; }
    .lr-c-hud .lr-c-hud__backgroundtimers { background: ${panel}; }

    ${glass}, ${glass} body { background: transparent !important; }
    ${glass} .lr-c-hud { background-color: transparent !important; box-shadow: none !important; }
    ${glass} .lr-c-hud .lr-c-hud__backgroundtimers { background: ${glassPanel}; color: rgba(24, 24, 24, 0.6); }
    /* A light rim in place of a window outline. */
    ${glass} .lr-c-hud::after {
      content: ""; position: absolute; inset: 0; z-index: 100000; pointer-events: none; border-radius: inherit;
      box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.45);
    }
    /* Nothing slides or fades the panel itself: the window is exactly its size. */
    ${glass} .lr-c-hud__position { transform: translate(-50%, -50%) !important; }

    /* The original swapped its centre box for a per-row highlight whenever
       the mouse pointer was over the HUD, and showed a dot on the row under
       the pointer, which reads as a second running timer. The HUD is driven
       by the puck here, so the pointer changes nothing. */
    /* (!important: the app adds its own stylesheet after this one, so an
       equally specific rule here would lose to it.) */
    .lr-c-hud__position:hover .lr-c-hud__foregroundtimers.lr-c-hud__foregroundtimers--collapsed { opacity: 1 !important; visibility: visible !important; }
    ${resting} .lr-c-hud__timers__list__item:hover,
    ${resting} .lr-c-hud__timers__list__item:active { background-color: transparent; color: inherit; }
    /* ...including on the selected row, whose sharp copy must stay dark. */
    ${resting} .lr-c-hud__foregroundtimers .lr-c-hud__timers__list__item:hover,
    ${resting} .lr-c-hud__foregroundtimers .lr-c-hud__timers__list__item:active { color: #181818; }
    ${resting} .lr-c-hud__timers__list__item:hover .lr-c-hud__timer_indicator:not(.lr-is-timing) { opacity: 0; }

    /* The running dot is a recording light, not a project colour. */
    .lr-c-hud .lr-c-hud__timer_indicator.lr-is-timing { border-color: ${RECORDING_COLOUR} !important; }
    .lr-c-hud .lr-c-hud__timer_indicator_button.lr-is-timing .lr-c-hud__timer_indicator_pulse { background: ${RECORDING_COLOUR} !important; }

    /* Titles sit closer to the lens's left edge, to balance the dot on the right. */
    .lr-c-hud__timers__list__item__label__container,
    .lr-c-hud__timers__list__item__parent-row { position: relative; left: -${TITLE_SHIFT_PX}px; }

    /* The lens is clear glass over the grey list: rows stay readable as they
       pass behind it, only slightly softened... */
    ${resting} .lr-c-hud__backgroundtimers::after {
      content: ""; position: absolute; top: 270px; ${lensBox} pointer-events: none;
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.6), rgba(255, 255, 255, 0.28));
      -webkit-backdrop-filter: blur(${LENS_FROST_PX}px) saturate(1.6); backdrop-filter: blur(${LENS_FROST_PX}px) saturate(1.6);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.95), inset 0 0 0 1px rgba(255, 255, 255, 0.55),
        0 0 0 1px rgba(20, 24, 40, 0.04), 0 1px 2px rgba(20, 24, 40, 0.05), 0 12px 30px rgba(20, 24, 40, 0.1);
    }
    /* Over the frosted window the lens is white, or it reads as grey. */
    ${glass} .lr-c-hud:not(.lr-c-hud--timer-detail-open) .lr-c-hud__backgroundtimers::after {
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.92), rgba(255, 255, 255, 0.82));
    }
    /* ...and the dark copy of the list is drawn sharp on top, inside it. */
    .lr-c-hud__foregroundtimers--collapsed { background: transparent !important; }
    .lr-c-hud__foregroundtimers__contents--collapsed {
      clip-path: inset(0 ${LENS_INSET_PX}px calc(100% - ${ROW_PX}px) ${LENS_INSET_PX}px round ${LENS_CORNER_PX}px);
    }
    .lr-c-hud .lr-c-hud__foregroundtimers--collapsed .lr-c-hud__touch-indicator { display: none; }
    .lr-c-hud__foregroundtimers--collapsed .lr-c-hud__timers__list__item > .lr-u-verticalcenter {
      transform: translateY(-50%) scale(${LENS_MAGNIFY}); transform-origin: 50% 50%;
    }
  `;
  const style = document.createElement("style");
  style.textContent = css;
  (document.head || document.documentElement).appendChild(style);

  // --- Detents ---------------------------------------------------------
  // The app writes the list's scroll position as translateY on both copies
  // of the list. It keeps the real position itself and never reads it back,
  // so what is drawn can be reshaped here: slow near a row's centre, fast
  // across the gap between rows.
  function detent(position) {
    const row = Math.round(position / ROW_PX);
    const offset = (position - row * ROW_PX) / (ROW_PX / 2); // -1..1
    return row * ROW_PX + Math.sign(offset) * Math.pow(Math.abs(offset), DETENT_STRENGTH) * (ROW_PX / 2);
  }

  const LISTS = ["lr-c-hud__backgroundtimers__list", "lr-c-hud__foregroundtimers__list"];
  let lastPosition = null;

  const observer = new MutationObserver((records) => {
    const seen = new Set();
    records.forEach((record) => {
      const list = record.target;
      if (seen.has(list) || !list.classList || !LISTS.some((name) => list.classList.contains(name))) return;
      seen.add(list);
      const match = /translateY\((-?[\d.]+)px\)/.exec(list.style.transform);
      if (!match) return;
      const position = parseFloat(match[1]);
      if (list.classList.contains(LISTS[0])) {
        // A change of row during a turn clicks; a jump (the list opening on
        // the running timer) does not.
        if (lastPosition !== null && Math.abs(position - lastPosition) < ROW_PX * 0.4 && Math.round(position / ROW_PX) !== Math.round(lastPosition / ROW_PX)) click();
        lastPosition = position;
      }
      const shown = detent(position);
      if (Math.abs(shown - position) > 0.01) list.style.transform = `translateY(${shown.toFixed(2)}px)`;
    });
    observer.takeRecords(); // drop the records of our own writes
  });
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["style"], subtree: true });

  // --- Sounds ---------------------------------------------------------
  let audio = null;
  let tick = null;
  let lastClick = 0;
  window.__tillerHudClicks = 0;
  window.__tillerHudChimes = 0;

  function output() {
    if (!audio) {
      audio = new (window.AudioContext || window.webkitAudioContext)();
      // 14ms of noise that dies away fast: a tick rather than a beep.
      const length = Math.floor(audio.sampleRate * 0.014);
      tick = audio.createBuffer(1, length, audio.sampleRate);
      const samples = tick.getChannelData(0);
      for (let i = 0; i < length; i++) samples[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 4);
    }
    if (audio.state === "suspended") audio.resume();
    return audio;
  }

  function click() {
    const now = performance.now();
    if (now - lastClick < 30) return;
    lastClick = now;
    window.__tillerHudClicks++;
    if (!CLICK_VOLUME || document.hidden) return;
    try {
      const out = output();
      const source = out.createBufferSource();
      source.buffer = tick;
      const filter = out.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 2400;
      filter.Q.value = 1.2;
      const gain = out.createGain();
      gain.gain.value = CLICK_VOLUME;
      source.connect(filter).connect(gain).connect(out.destination);
      source.start();
    } catch (e) {}
  }

  // Two pure notes a fifth apart, the second a moment after the first, each
  // fading out over about a third of a second.
  window.__tillerHudChime = function () {
    window.__tillerHudChimes++;
    if (!CHIME_VOLUME) return;
    try {
      const out = output();
      CHIME_NOTES.forEach((frequency, i) => {
        const start = out.currentTime + 0.02 + i * 0.09;
        const note = out.createOscillator();
        note.type = "sine";
        note.frequency.value = frequency;
        const gain = out.createGain();
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(CHIME_VOLUME, start + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.36);
        note.connect(gain).connect(out.destination);
        note.start(start);
        note.stop(start + 0.4);
      });
    } catch (e) {}
  };
})();
