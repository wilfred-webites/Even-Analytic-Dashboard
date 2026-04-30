import { useEffect, useState } from "react";
import type { AnalyticsSummary, EventType } from "../../shared/types";
import { fetchSummary, seedData, trackEvent } from "./api";

const sampleEvents: EventType[] = ["page_view", "signup", "purchase", "click"];
const formatEventType = (value: string) => value.replaceAll("_", " ");

export default function App() {
  const [summary, setSummary] = useState<AnalyticsSummary | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");
  const [seeding, setSeeding] = useState(false);

  async function loadSummary() {
    setLoading(true);
    setError("");
    try {
      const nextSummary = await fetchSummary();
      setSummary(nextSummary);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error");
    } finally {
      setLoading(false);
    }
  }

  async function handleCreateEvent(type: EventType) {
    setError("");
    try {
      await trackEvent(type, { source: "dashboard_button" });
      await loadSummary();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error");
    }
  }

  async function handleSeedData() {
    setSeeding(true);
    setError("");
    try {
      await seedData();
      await loadSummary();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error");
    } finally {
      setSeeding(false);
    }
  }

  useEffect(() => {
    void loadSummary();
  }, []);

  return (
    <main className="page">
      <header className="hero">
        <p className="badge">Portfolio Project</p>
        <h1>Even Analytics</h1>
        <p>Event tracking dashboard built with TypeScript, React, Express, and SQLite.</p>
        <div className="buttonRow">
          <button className="primary" onClick={() => void loadSummary()} disabled={loading}>
            {loading ? "Refreshing..." : "Refresh dashboard"}
          </button>
          <button className="secondary" onClick={() => void handleSeedData()} disabled={seeding}>
            {seeding ? "Generating..." : "Generate sample data"}
          </button>
        </div>
      </header>

      {summary ? (
        <section className="statsGrid">
          <article className="statCard">
            <p>Total Events</p>
            <h3>{summary.total}</h3>
          </article>
          <article className="statCard">
            <p>Today</p>
            <h3>{summary.todayCount}</h3>
          </article>
          <article className="statCard">
            <p>Top Event</p>
            <h3>{summary.topEventType ?? "n/a"}</h3>
          </article>
          <article className="statCard">
            <p>Unique Types</p>
            <h3>{Object.keys(summary.byType).length}</h3>
          </article>
        </section>
      ) : null}

      <section className="card">
        <h2>Quick event generator</h2>
        <div className="buttonRow">
          {sampleEvents.map((eventType) => (
            <button key={eventType} onClick={() => void handleCreateEvent(eventType)}>
              Send {formatEventType(eventType)}
            </button>
          ))}
        </div>
      </section>

      <section className="card">
        <h2>Analytics overview</h2>
        {error ? <p className="error">{error}</p> : null}
        {!summary && !loading ? <p>No data yet.</p> : null}

        {summary ? (
          <>
            <div className="grid">
              <article>
                <h3>By type</h3>
                <ul>
                  {Object.entries(summary.byType).map(([type, count]) => (
                    <li key={type}>
                      {formatEventType(type)}: {count}
                    </li>
                  ))}
                </ul>
              </article>

              <article>
                <h3>Recent activity trend</h3>
                <div className="trendList">
                  {Object.entries(summary.byDay)
                    .sort(([a], [b]) => a.localeCompare(b))
                    .slice(-7)
                    .map(([day, count]) => {
                      const max = Math.max(...Object.values(summary.byDay), 1);
                      const width = Math.max(10, Math.round((count / max) * 100));
                      return (
                        <div key={day} className="trendItem">
                          <span>{day.slice(5)}</span>
                          <div className="trendBarWrap">
                            <div className="trendBar" style={{ width: `${width}%` }} />
                          </div>
                          <strong>{count}</strong>
                        </div>
                      );
                    })}
                </div>
              </article>
            </div>

            <article className="tableWrap">
              <h3>Recent events</h3>
              <table>
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Timestamp</th>
                    <th>Metadata</th>
                  </tr>
                </thead>
                <tbody>
                  {summary.recentEvents.map((event) => (
                    <tr key={event.id}>
                      <td>{formatEventType(event.type)}</td>
                      <td>{new Date(event.timestamp).toLocaleString()}</td>
                      <td>{event.metadata ? JSON.stringify(event.metadata) : "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </article>
          </>
        ) : null}
      </section>
    </main>
  );
}
