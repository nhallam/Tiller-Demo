/*
 * Tiller — local mock GraphQL server (for screen recordings / offline dev).
 *
 * The real backend (api.gettiller.com) is gone, so this stands in for it.
 * It answers the exact queries the Electron app sends (viewer -> timers ->
 * timeslots) with realistic seeded data, supports the mutations the UI fires
 * when you start/stop/edit timers, and answers the GET / health check.
 *
 * Auth is ignored entirely — any Bearer token is accepted.
 *
 * Run from the repo root so it can resolve the bundled `graphql` package:
 *     node mock-server/server.js
 * Listens on http://localhost:8080  (matches config/development.json).
 */

const http = require("http");
const path = require("path");
const fs = require("fs");
const { buildSchema, graphql } = require(path.join(
  __dirname,
  "..",
  "node_modules",
  "graphql"
));

const PORT = 8080;
const USER_ID = "user-1";

const sdl = fs.readFileSync(
  path.join(__dirname, "..", "graphql", "schema.graphql"),
  "utf8"
);
const schema = buildSchema(sdl);

/* ------------------------------------------------------------------ *
 * Seed data
 * ------------------------------------------------------------------ */

const PALETTE = {
  blue: "#137CBD",
  green: "#0F9960",
  orange: "#D9822B",
  red: "#DB3737",
  violet: "#8F398F",
  teal: "#00B3A4",
};

// Project / timer definitions. timeBudgetTotal is in seconds.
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

// Build a fresh in-memory store each launch, anchored to "now".
function buildStore() {
  const now = new Date();
  const timers = TIMER_DEFS.map((def, i) => {
    const id = `timer-${i + 1}`;
    const timeslots = [];

    if (!def.archived) {
      // Seed ~14 days of work, weekdays only, 1–3 sessions a day.
      for (let dayBack = 13; dayBack >= 0; dayBack--) {
        const day = new Date(now);
        day.setDate(day.getDate() - dayBack);
        const dow = day.getDay();
        if (dayBack !== 0 && (dow === 0 || dow === 6)) continue; // skip past weekends, always seed today
        // Not every project gets touched every day.
        if ((dayBack + i) % 2 === 0 && dayBack !== 0) continue;

        const sessions = 1 + ((i + dayBack) % 2);
        for (let s = 0; s < sessions; s++) {
          const startHour = 9 + s * 3 + (i % 2);
          const start = new Date(day);
          start.setHours(startHour, (i * 7) % 60, 0, 0);
          const durationMin = 45 + ((i + s + dayBack) % 4) * 25;
          const end = new Date(start.getTime() + durationMin * 60000);

          // Leave today's most recent session for the running project open
          // (no end) so the HUD shows a live, running timer.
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

/* ------------------------------------------------------------------ *
 * Helpers
 * ------------------------------------------------------------------ */

function inRange(slot, start, end) {
  if (!start && !end) return true;
  const s = new Date(slot.start).getTime();
  const e = slot.end ? new Date(slot.end).getTime() : Date.now();
  const lo = start ? new Date(start).getTime() : -Infinity;
  const hi = end ? new Date(end).getTime() : Infinity;
  return s <= hi && e >= lo; // overlap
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

/* ------------------------------------------------------------------ *
 * Root resolvers (queries + mutations)
 * ------------------------------------------------------------------ */

const root = {
  viewer: () => ({
    id: USER_ID,
    timers: (args) =>
      store.timers
        .filter((t) =>
          typeof args.isArchived === "boolean"
            ? t.isArchived === args.isArchived
            : true
        )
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
      ["parentTimerId", "name", "isVisibleInHud", "isArchived", "isBillable", "timeBudgetTotal", "sortIndex", "colour"].forEach(
        (k) => {
          if (input[k] !== undefined && input[k] !== null) timer[k] = input[k];
        }
      );
    }
    return { updatedTimer: timer, clientMutationId: input.clientMutationId };
  },

  bulkUpdateTimers: ({ input }) => {
    const updated = (input.timersToUpdate || []).map((u) => {
      const timer = findTimer(u.id);
      if (timer) {
        ["parentTimerId", "name", "isVisibleInHud", "isArchived", "isBillable", "timeBudgetTotal", "sortIndex", "colour"].forEach(
          (k) => {
            if (u[k] !== undefined && u[k] !== null) timer[k] = u[k];
          }
        );
      }
      return timer;
    }).filter(Boolean);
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
      bundleInstanceId:
        (input.integryBundle && input.integryBundle.bundleInstanceId) || null,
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

/* ------------------------------------------------------------------ *
 * HTTP server
 * ------------------------------------------------------------------ */

const server = http.createServer((req, res) => {
  // CORS / preflight (harmless for Electron, helpful if poked from a browser)
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }

  // Health check (the app polls GET / every 30s; failures show "Network Unavailable")
  if (req.method === "GET") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ status: "ok", mock: true }));
  }

  if (req.method === "POST") {
    let body = "";
    req.on("data", (c) => (body += c));
    req.on("end", async () => {
      try {
        const { query, variables, operationName } = JSON.parse(body || "{}");
        const result = await graphql(
          schema,
          query,
          root,
          null,
          variables || {},
          operationName
        );
        if (result.errors) {
          console.warn("GraphQL errors:", JSON.stringify(result.errors, null, 2));
        } else {
          const op = (operationName || (query || "").slice(0, 60)).trim();
          console.log("OK:", op.replace(/\s+/g, " "));
        }
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(result));
      } catch (err) {
        console.error("Request error:", err);
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ errors: [{ message: String(err) }] }));
      }
    });
    return;
  }

  res.writeHead(405);
  res.end();
});

server.listen(PORT, () => {
  const total = store.timers.reduce((n, t) => n + t.timeslots.length, 0);
  console.log(`\nTiller mock server running at http://localhost:${PORT}`);
  console.log(`Seeded ${store.timers.length} timers and ${total} timeslots.`);
  console.log("Health check: GET /   GraphQL: POST /graphql\n");
});
