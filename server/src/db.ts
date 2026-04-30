import Database from "better-sqlite3";
import type { AnalyticsEvent, EventType } from "../../shared/types.js";

const db = new Database("analytics.db");

db.exec(`
  CREATE TABLE IF NOT EXISTS events (
    id TEXT PRIMARY KEY,
    type TEXT NOT NULL,
    user_id TEXT,
    timestamp TEXT NOT NULL,
    metadata TEXT
  )
`);

export function insertEvent(event: AnalyticsEvent) {
  const stmt = db.prepare(`
    INSERT INTO events (id, type, user_id, timestamp, metadata)
    VALUES (@id, @type, @userId, @timestamp, @metadata)
  `);

  stmt.run({
    id: event.id,
    type: event.type,
    userId: event.userId ?? null,
    timestamp: event.timestamp,
    metadata: event.metadata ? JSON.stringify(event.metadata) : null
  });
}

export function getAllEvents(): AnalyticsEvent[] {
  const stmt = db.prepare(`
    SELECT id, type, user_id as userId, timestamp, metadata
    FROM events
    ORDER BY datetime(timestamp) ASC
  `);

  const rows = stmt.all() as Array<{
    id: string;
    type: EventType;
    userId: string | null;
    timestamp: string;
    metadata: string | null;
  }>;

  return rows.map((row) => ({
    id: row.id,
    type: row.type,
    userId: row.userId ?? undefined,
    timestamp: row.timestamp,
    metadata: row.metadata
      ? (JSON.parse(row.metadata) as Record<string, string | number | boolean>)
      : undefined
  }));
}

export function getRecentEvents(limit = 8): AnalyticsEvent[] {
  const stmt = db.prepare(`
    SELECT id, type, user_id as userId, timestamp, metadata
    FROM events
    ORDER BY datetime(timestamp) DESC
    LIMIT ?
  `);

  const rows = stmt.all(limit) as Array<{
    id: string;
    type: EventType;
    userId: string | null;
    timestamp: string;
    metadata: string | null;
  }>;

  return rows.map((row) => ({
    id: row.id,
    type: row.type,
    userId: row.userId ?? undefined,
    timestamp: row.timestamp,
    metadata: row.metadata
      ? (JSON.parse(row.metadata) as Record<string, string | number | boolean>)
      : undefined
  }));
}
