import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { fetchSummary, seedData, trackEvent } from "./api";
const sampleEvents = ["page_view", "signup", "purchase", "click"];
const formatEventType = (value) => value.replaceAll("_", " ");
export default function App() {
    const [summary, setSummary] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [seeding, setSeeding] = useState(false);
    async function loadSummary() {
        setLoading(true);
        setError("");
        try {
            const nextSummary = await fetchSummary();
            setSummary(nextSummary);
        }
        catch (err) {
            setError(err instanceof Error ? err.message : "Unexpected error");
        }
        finally {
            setLoading(false);
        }
    }
    async function handleCreateEvent(type) {
        setError("");
        try {
            await trackEvent(type, { source: "dashboard_button" });
            await loadSummary();
        }
        catch (err) {
            setError(err instanceof Error ? err.message : "Unexpected error");
        }
    }
    async function handleSeedData() {
        setSeeding(true);
        setError("");
        try {
            await seedData();
            await loadSummary();
        }
        catch (err) {
            setError(err instanceof Error ? err.message : "Unexpected error");
        }
        finally {
            setSeeding(false);
        }
    }
    useEffect(() => {
        void loadSummary();
    }, []);
    return (_jsxs("main", { className: "page", children: [_jsxs("header", { className: "hero", children: [_jsx("p", { className: "badge", children: "Portfolio Project" }), _jsx("h1", { children: "Even Analytics" }), _jsx("p", { children: "Event tracking dashboard built with TypeScript, React, Express, and SQLite." }), _jsxs("div", { className: "buttonRow", children: [_jsx("button", { className: "primary", onClick: () => void loadSummary(), disabled: loading, children: loading ? "Refreshing..." : "Refresh dashboard" }), _jsx("button", { className: "secondary", onClick: () => void handleSeedData(), disabled: seeding, children: seeding ? "Generating..." : "Generate sample data" })] })] }), summary ? (_jsxs("section", { className: "statsGrid", children: [_jsxs("article", { className: "statCard", children: [_jsx("p", { children: "Total Events" }), _jsx("h3", { children: summary.total })] }), _jsxs("article", { className: "statCard", children: [_jsx("p", { children: "Today" }), _jsx("h3", { children: summary.todayCount })] }), _jsxs("article", { className: "statCard", children: [_jsx("p", { children: "Top Event" }), _jsx("h3", { children: summary.topEventType ?? "n/a" })] }), _jsxs("article", { className: "statCard", children: [_jsx("p", { children: "Unique Types" }), _jsx("h3", { children: Object.keys(summary.byType).length })] })] })) : null, _jsxs("section", { className: "card", children: [_jsx("h2", { children: "Quick event generator" }), _jsx("div", { className: "buttonRow", children: sampleEvents.map((eventType) => (_jsxs("button", { onClick: () => void handleCreateEvent(eventType), children: ["Send ", formatEventType(eventType)] }, eventType))) })] }), _jsxs("section", { className: "card", children: [_jsx("h2", { children: "Analytics overview" }), error ? _jsx("p", { className: "error", children: error }) : null, !summary && !loading ? _jsx("p", { children: "No data yet." }) : null, summary ? (_jsxs(_Fragment, { children: [_jsxs("div", { className: "grid", children: [_jsxs("article", { children: [_jsx("h3", { children: "By type" }), _jsx("ul", { children: Object.entries(summary.byType).map(([type, count]) => (_jsxs("li", { children: [formatEventType(type), ": ", count] }, type))) })] }), _jsxs("article", { children: [_jsx("h3", { children: "Recent activity trend" }), _jsx("div", { className: "trendList", children: Object.entries(summary.byDay)
                                                    .sort(([a], [b]) => a.localeCompare(b))
                                                    .slice(-7)
                                                    .map(([day, count]) => {
                                                    const max = Math.max(...Object.values(summary.byDay), 1);
                                                    const width = Math.max(10, Math.round((count / max) * 100));
                                                    return (_jsxs("div", { className: "trendItem", children: [_jsx("span", { children: day.slice(5) }), _jsx("div", { className: "trendBarWrap", children: _jsx("div", { className: "trendBar", style: { width: `${width}%` } }) }), _jsx("strong", { children: count })] }, day));
                                                }) })] })] }), _jsxs("article", { className: "tableWrap", children: [_jsx("h3", { children: "Recent events" }), _jsxs("table", { children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Type" }), _jsx("th", { children: "Timestamp" }), _jsx("th", { children: "Metadata" })] }) }), _jsx("tbody", { children: summary.recentEvents.map((event) => (_jsxs("tr", { children: [_jsx("td", { children: formatEventType(event.type) }), _jsx("td", { children: new Date(event.timestamp).toLocaleString() }), _jsx("td", { children: event.metadata ? JSON.stringify(event.metadata) : "-" })] }, event.id))) })] })] })] })) : null] })] }));
}
