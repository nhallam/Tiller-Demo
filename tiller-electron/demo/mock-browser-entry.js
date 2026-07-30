/*
 * In-page mock GraphQL backend.
 *
 * Ports mock-server/server.js (seed data + resolvers) into the browser and
 * patches window.fetch so requests to the dev backend URL
 * (http://localhost:8080) are answered locally. This makes the demo a single
 * self-contained page — no servers required.
 */
const { buildSchema, graphql } = require("graphql");
const sdl = require("../graphql/schema.graphql");

const schema = buildSchema(sdl);
const USER_ID = "user-1";

const PALETTE = {
  blue: "#137CBD",
  green: "#0F9960",
  orange: "#D9822B",
  red: "#DB3737",
  violet: "#8F398F",
  teal: "#00B3A4",
};

const TIMER_DEFS = [
  { name: "Acme Corp — Website Redesign", colour: PALETTE.blue, billable: true, budget: 144000, visible: true },
  { name: "Beta Labs — Mobile App", colour: PALETTE.green, billable: true, budget: 108000, visible: true },
  { name: "Client Calls & Meetings", colour: PALETTE.orange, billable: true, budget: 36000, visible: true },
  { name: "Internal — Admin & Email", colour: PALETTE.violet, billable: false, budget: 0, visible: true },
  { name: "Learning & Development", colour: PALETTE.teal, billable: false, budget: 18000, visible: true },
  { name: "Old Retainer (archived)", colour: PALETTE.red, billable: true, budget: 0, visible: false, archived: true },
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

function buildStore() {
  const now = new Date();
  const timers = TIMER_DEFS.map((def, i) => {
    const id = `timer-${i + 1}`;
    const timeslots = [];

    if (!def.archived) {
      for (let dayBack = 13; dayBack >= 0; dayBack--) {
        const day = new Date(now);
        day.setDate(day.getDate() - dayBack);
        const dow = day.getDay();
        if (dayBack !== 0 && (dow === 0 || dow === 6)) continue;
        if ((dayBack + i) % 2 === 0 && dayBack !== 0) continue;

        const sessions = 1 + ((i + dayBack) % 2);
        for (let s = 0; s < sessions; s++) {
          const startHour = 9 + s * 3 + (i % 2);
          const start = new Date(day);
          start.setHours(startHour, (i * 7) % 60, 0, 0);
          const durationMin = 45 + ((i + s + dayBack) % 4) * 25;
          const end = new Date(start.getTime() + durationMin * 60000);

          const isToday = dayBack === 0;
          const leaveRunning = isToday && i === 0 && s === sessions - 1;

          timeslots.push({
            id: `ts-${SLOT_SEQ++}`,
            timerId: id,
            start: iso(start),
            end: leaveRunning ? null : iso(end),
            comment: COMMENTS[(SLOT_SEQ + i) % COMMENTS.length],
            providerId: null,
            providerUserId: null,
            providerEntityId: null,
          });
        }
      }
    }

    return {
      id,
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
      timeslots,
    };
  });

  return { timers };
}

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

/* ---------------------- fetch interception ---------------------- */
const MOCK_ORIGIN = "http://localhost:8080";
const realFetch = window.fetch.bind(window);

window.fetch = function (input, opts) {
  const url = String(input && input.url ? input.url : input);
  if (!url.startsWith(MOCK_ORIGIN)) return realFetch(input, opts);

  const method = ((opts && opts.method) || (input && input.method) || "GET").toUpperCase();

  if (method !== "POST" || !url.includes("/graphql")) {
    // Health check.
    return Promise.resolve(
      new Response(JSON.stringify({ status: "ok", mock: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })
    );
  }

  let body = {};
  try {
    body = JSON.parse((opts && opts.body) || "{}");
  } catch (e) {}

  return graphql(schema, body.query, root, null, body.variables || {}).then(
    (result) =>
      new Response(JSON.stringify(result), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })
  );
};

console.log("[mock] in-page GraphQL backend installed for " + MOCK_ORIGIN);
