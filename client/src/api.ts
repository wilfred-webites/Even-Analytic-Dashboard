import type { AnalyticsSummary, EventType } from "../../shared/types";

const API_BASE_URL = "http://localhost:4000";

export async function trackEvent(type: EventType, metadata?: Record<string, unknown>) {
  const response = await fetch(`${API_BASE_URL}/track`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ type, metadata })
  });

  if (!response.ok) {
    throw new Error("Failed to send event");
  }
}

export async function fetchSummary(): Promise<AnalyticsSummary> {
  const response = await fetch(`${API_BASE_URL}/analytics/summary`);

  if (!response.ok) {
    throw new Error("Failed to fetch analytics summary");
  }

  return response.json() as Promise<AnalyticsSummary>;
}

export async function seedData() {
  const response = await fetch(`${API_BASE_URL}/seed`, {
    method: "POST"
  });

  if (!response.ok) {
    throw new Error("Failed to generate sample data");
  }
}
