/*
 * Mock GraphQL backend shared by both builds of the demo.
 *
 * Ports mock-server/server.js (seed data + resolvers): the browser build
 * bundles this into the page, and the Electron app runs it in the main
 * process so every window sees the same timers.
 *
 *     const backend = createBackend(schemaSdl);
 *     backend.execute(query, variables) -> Promise<{ data, errors }>
 */
const { buildSchema, graphql } = require("graphql");

const USER_ID = "user-1";

const PALETTE = {
  yellow: "#F4C145",
  orange: "#E8632B",
  pink: "#EB336E",
  violet: "#7F3BDE",
  blue: "#4F86F7",
  grey: "#9AA0A6", // archived projects only
};

const TIMER_DEFS = [
  { name: "Acme Corp — Website Redesign", colour: PALETTE.blue, billable: true, budget: 144000, visible: true },
  { name: "Beta Labs — Mobile App", colour: PALETTE.pink, billable: true, budget: 108000, visible: true },
  { name: "Client Calls & Meetings", colour: PALETTE.orange, billable: true, budget: 36000, visible: true },
  { name: "Internal — Admin & Email", colour: PALETTE.violet, billable: false, budget: 0, visible: true },
  { name: "Learning & Development", colour: PALETTE.yellow, billable: false, budget: 18000, visible: true },
  { name: "Old Retainer (archived)", colour: PALETTE.grey, billable: true, budget: 0, visible: false, archived: true },
];

const COMMENTS = [
  "Drafting components",
  "Design review",
  "Bug triage",
  "Pairing session",
  "Standup + planning",
  "Client feedback",
  "Refactoring",
  "Writing tests",
  "Docs & notes",
  "Email & Slack",
];

function iso(d) {
  return new Date(d).toISOString();
}

let SLOT_SEQ = 1;

// How a working day is shared out between the timers, in TIMER_DEFS order.
const TIMER_WEIGHTS = [34, 24, 14, 16, 12];

// Small deterministic generator, so a given day looks the same at every launch.
function seeded(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pickTimer(rand, previous) {
  for (let attempt = 0; attempt < 4; attempt++) {
    let roll = rand() * 100;
    let index = 0;
    while (index < TIMER_WEIGHTS.length - 1 && roll >= TIMER_WEIGHTS[index]) {
      roll -= TIMER_WEIGHTS[index];
      index++;
    }
    if (index !== previous) return index;
  }
  return (previous + 1) % TIMER_WEIGHTS.length;
}

// The blocks of work for one day: [{ timer, start, end }], oldest first.
function workBlocks(day) {
  const rand = seeded(day.getFullYear() * 10000 + (day.getMonth() + 1) * 100 + day.getDate());
  const weekday = day.getDay();
  const weekend = weekday === 0 || weekday === 6;
  if (weekend && rand() > 0.08) return [];
  if (!weekend && rand() < 0.04) return []; // a day off now and then

  const at = (minutes) => {
    const d = new Date(day);
    d.setHours(0, Math.round(minutes), 0, 0);
    return d;
  };
  const blocks = [];
  let clock = (weekend ? 10 * 60 : 8 * 60 + 30) + Math.floor(rand() * 60);
  const finish = weekend ? clock + 90 + rand() * 90 : 17 * 60 + Math.floor(rand() * 75);
  let hadLunch = weekend;
  let previous = -1;

  while (clock < finish - 20) {
    if (!hadLunch && clock >= 12 * 60 + 10) {
      clock += 35 + Math.floor(rand() * 35);
      hadLunch = true;
    }
    const timer = pickTimer(rand, previous);
    previous = timer;
    // Calls and admin come in shorter stretches than project work.
    const length = timer === 2 || timer === 3 ? 20 + Math.floor(rand() * 50) : 45 + Math.floor(rand() * 90);
    const end = Math.min(clock + length, finish);
    blocks.push({ timer, start: at(clock), end: at(end) });
    clock = end + 4 + Math.floor(rand() * 16);
  }
  return blocks;
}

function buildStore() {
  const now = new Date();
  const timers = TIMER_DEFS.map((def, i) => ({
    id: `timer-${i + 1}`,
    auth0UserId: USER_ID,
    parentTimerId: null,
    name: def.name,
    isVisibleInHud: def.visible !== false,
    isArchived: !!def.archived,
    isBillable: !!def.billable,
    isTrackable: true,
    timeBudgetTotal: def.budget || 0,
    sortIndex: i,
    colour: def.colour,
    providerId: null,
    providerUserId: null,
    providerEntityId: null,
    providerEntityType: null,
    providerLogoUrl: null,
    timeslots: [],
  }));

  const addSlot = (timerIndex, start, end) => {
    const id = `ts-${SLOT_SEQ++}`;
    timers[timerIndex].timeslots.push({
      id,
      timerId: timers[timerIndex].id,
      start: iso(start),
      end: end ? iso(end) : null,
      comment: COMMENTS[(SLOT_SEQ + timerIndex) % COMMENTS.length],
      providerId: null,
      providerUserId: null,
      providerEntityId: null,
    });
  };

  // Everything from the start of this year (and at least the last eight
  // weeks, for a launch in January) up to a little while ago.
  const first = new Date(now.getFullYear(), 0, 1);
  const eightWeeksAgo = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 56);
  const day = first < eightWeeksAgo ? first : eightWeeksAgo;
  const runningSince = new Date(now.getTime() - 35 * 60000);
  const cutoff = new Date(runningSince.getTime() - 10 * 60000);

  for (; day <= now; day.setDate(day.getDate() + 1)) {
    workBlocks(day).forEach((block) => {
      // Today's work stops shortly before the running timer began.
      if (block.start < cutoff) addSlot(block.timer, block.start, block.end < cutoff ? block.end : cutoff);
    });
  }

  // One timer is running, as if work on it began a little while ago.
  addSlot(0, runningSince, null);

  return { timers };
}


function createBackend(sdl) {
  const schema = buildSchema(sdl);
  const store = buildStore();

  function inRange(slot, start, end) {
    if (!start && !end) return true;
    const s = new Date(slot.start).getTime();
    const e = slot.end ? new Date(slot.end).getTime() : Date.now();
    const lo = start ? new Date(start).getTime() : -Infinity;
    const hi = end ? new Date(end).getTime() : Infinity;
    return s <= hi && e >= lo;
  }

  function timerView(timer, start, end) {
    return Object.assign({}, timer, {
      timeslots: timer.timeslots.filter((sl) => inRange(sl, start, end)),
    });
  }

  function findTimer(id) {
    return store.timers.find((t) => t.id === id);
  }

  function nextId(prefix) {
    return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1e6)}`;
  }

  const MUTABLE_TIMER_FIELDS = [
    "parentTimerId",
    "name",
    "isVisibleInHud",
    "isArchived",
    "isBillable",
    "timeBudgetTotal",
    "sortIndex",
    "colour",
  ];

  const root = {
    viewer: () => ({
      id: USER_ID,
      timers: (args) =>
        store.timers
          .filter((t) => (typeof args.isArchived === "boolean" ? t.isArchived === args.isArchived : true))
          .map((t) => timerView(t, args.start, args.end)),
      integryUser: {
        id: "integry-1",
        appSdkUrl: null,
        appKey: null,
        userId: USER_ID,
        hash: null,
        bundleId: null,
        bundleInstanceId: null,
      },
    }),

    createTimer: ({ input }) => {
      const timer = {
        id: nextId("timer"),
        auth0UserId: USER_ID,
        parentTimerId: input.parentTimerId || null,
        name: input.name || "New timer",
        isVisibleInHud: input.isVisibleInHud !== false,
        isArchived: !!input.isArchived,
        isBillable: !!input.isBillable,
        isTrackable: true,
        timeBudgetTotal: input.timeBudgetTotal || 0,
        sortIndex: input.sortIndex != null ? input.sortIndex : store.timers.length,
        colour: input.colour || PALETTE.blue,
        providerId: null,
        providerUserId: null,
        providerEntityId: null,
        providerEntityType: null,
        providerLogoUrl: null,
        timeslots: [],
      };
      store.timers.push(timer);
      return { createdTimer: timer, clientMutationId: input.clientMutationId };
    },

    updateTimer: ({ input }) => {
      const timer = findTimer(input.id);
      if (timer) {
        MUTABLE_TIMER_FIELDS.forEach((k) => {
          if (input[k] !== undefined && input[k] !== null) timer[k] = input[k];
        });
      }
      return { updatedTimer: timer, clientMutationId: input.clientMutationId };
    },

    bulkUpdateTimers: ({ input }) => {
      const updated = (input.timersToUpdate || [])
        .map((u) => {
          const timer = findTimer(u.id);
          if (timer) {
            MUTABLE_TIMER_FIELDS.forEach((k) => {
              if (u[k] !== undefined && u[k] !== null) timer[k] = u[k];
            });
          }
          return timer;
        })
        .filter(Boolean);
      return { updatedTimers: updated, clientMutationId: input.clientMutationId };
    },

    createTimeslot: ({ input }) => {
      const slot = {
        id: nextId("ts"),
        timerId: input.timerId,
        start: input.start,
        end: input.end || null,
        comment: input.comment || null,
        providerId: null,
        providerUserId: null,
        providerEntityId: null,
      };
      const timer = findTimer(input.timerId);
      // Only one timer runs at a time. The client relies on the server for
      // this: starting a timer sends createTimeslot alone and expects whatever
      // was running to be closed at that moment.
      if (timer && !slot.end) {
        store.timers.forEach((t) =>
          t.timeslots.forEach((open) => {
            if (!open.end) open.end = open.start > slot.start ? open.start : slot.start;
          })
        );
      }
      if (timer) timer.timeslots.push(slot);
      return { createdTimeslot: slot, clientMutationId: input.clientMutationId };
    },

    updateTimeslot: ({ input }) => {
      const timer = findTimer(input.timerId);
      let slot = null;
      if (timer) {
        slot = timer.timeslots.find((s) => s.id === input.id);
        if (slot) {
          if (input.start !== undefined) slot.start = input.start;
          if (input.end !== undefined) slot.end = input.end;
          if (input.comment !== undefined) slot.comment = input.comment;
        }
      }
      return { updatedTimeslot: slot, clientMutationId: input.clientMutationId };
    },

    deleteTimeslot: ({ input }) => {
      let removed = 0;
      store.timers.forEach((t) => {
        const before = t.timeslots.length;
        t.timeslots = t.timeslots.filter((s) => s.id !== input.id);
        removed += before - t.timeslots.length;
      });
      return {
        deletedTimeslot: { id: input.id, numDeletedTimeslots: removed },
        clientMutationId: input.clientMutationId,
      };
    },

    upsertIntegryBundle: ({ input }) => ({
      upserted: {
        id: (input.integryBundle && input.integryBundle.id) || "integry-bundle-1",
        bundleInstanceId: (input.integryBundle && input.integryBundle.bundleInstanceId) || null,
      },
      clientMutationId: input.clientMutationId,
    }),

    unsyncIntegration: ({ input }) => ({
      clientMutationId: input.clientMutationId,
      unsyncedIntegration: {
        providerId: input.providerId || null,
        numUnsyncedTimers: 0,
        numUnsyncedTimeslots: 0,
      },
    }),
  };

  return {
    store,
    execute(query, variables) {
      return graphql(schema, query, root, null, variables || {});
    },
  };
}

module.exports = createBackend;
