import cors from "cors";
import express from "express";
import { randomUUID } from "node:crypto";
import type { AnalyticsEvent, AnalyticsSummary, EventType } from "../../shared/types.js";
import { getAllEvents, getRecentEvents, insertEvent } from "./db.js";

const app = express();
const port = 4000;

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.post("/track", (req, res) => {
  const { type, userId, metadata } = req.body as {
    type?: EventType;
    userId?: string;
    metadata?: Record<string, string | number | boolean>;
  };

  if (!type) {
    return res.status(400).json({ error: "Event type is required" });
  }

  const event: AnalyticsEvent = {
    id: randomUUID(),
    type,
    userId,
    timestamp: new Date().toISOString(),
    metadata
  };

  insertEvent(event);
  return res.status(201).json({ ok: true, eventId: event.id });
});

app.get("/analytics/summary", (_req, res) => {
  const events = getAllEvents();
  const byType = events.reduce<Record<string, number>>((acc, event) => {
    acc[event.type] = (acc[event.type] ?? 0) + 1;
    return acc;
  }, {});

  const byDay = events.reduce<Record<string, number>>((acc, event) => {
    const day = event.timestamp.slice(0, 10);
    acc[day] = (acc[day] ?? 0) + 1;
    return acc;
  }, {});

  const topEventType = (Object.entries(byType).sort((a, b) => b[1] - a[1])[0]?.[0] ?? null) as
    | EventType
    | null;
  const todayKey = new Date().toISOString().slice(0, 10);
  const todayCount = byDay[todayKey] ?? 0;

  const summary: AnalyticsSummary = {
    total: events.length,
    byType,
    byDay,
    topEventType,
    todayCount,
    recentEvents: getRecentEvents(8)
  };

  res.json(summary);
});

app.post("/seed", (_req, res) => {
  const types: EventType[] = ["page_view", "signup", "purchase", "click"];
  const now = Date.now();
  const dayMs = 24 * 60 * 60 * 1000;

  for (let i = 0; i < 40; i += 1) {
    const offsetMs = Math.floor(Math.random() * dayMs * 6);
    const timestamp = new Date(now - offsetMs).toISOString();
    const type = types[Math.floor(Math.random() * types.length)];

    insertEvent({
      id: randomUUID(),
      type,
      timestamp,
      metadata: {
        source: "seed_data",
        amount: type === "purchase" ? Number((Math.random() * 200 + 10).toFixed(2)) : 0
      }
    });
  }

  res.status(201).json({ ok: true, inserted: 40 });
});

app.listen(port, () => {
  console.log(`Analytics API running on http://localhost:${port}`);
});
