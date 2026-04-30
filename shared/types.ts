export type EventType = "page_view" | "signup" | "purchase" | "click";

export interface AnalyticsEvent {
  id: string;
  type: EventType;
  userId?: string;
  timestamp: string;
  metadata?: Record<string, string | number | boolean>;
}

export interface AnalyticsSummary {
  total: number;
  byType: Record<string, number>;
  byDay: Record<string, number>;
  topEventType: EventType | null;
  todayCount: number;
  recentEvents: AnalyticsEvent[];
}
