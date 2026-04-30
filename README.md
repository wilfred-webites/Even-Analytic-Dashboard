# Even Analytics - Event Tracking Dashboard

A full-stack TypeScript analytics demo for portfolio and job applications.  
It captures events, stores them in SQLite, and visualizes key metrics in a clean dashboard.

## Highlights

- TypeScript end-to-end (`React` + `Express`)
- Persistent event storage with `SQLite`
- KPI cards: total events, top event, unique types, today count
- Event distribution + 7-day trend visualization
- Recent events table with metadata
- One-click sample data generation for demos

## Tech Stack

- Frontend: React, Vite, TypeScript
- Backend: Express, TypeScript
- Database: SQLite (`better-sqlite3`)

## Project Structure

- `client` - React dashboard UI
- `server` - API and SQLite data layer
- `shared` - Shared TypeScript types

## API Endpoints

- `GET /health` - health check
- `POST /track` - track one event
- `GET /analytics/summary` - dashboard metrics payload
- `POST /seed` - insert 40 sample events for quick demos

## Run Locally

```bash
npm install
npm run dev
```

Then open:

- Dashboard: `http://localhost:5173`
- API: `http://localhost:4000`

## Demo Script (60 seconds)

1. Open dashboard
2. Click **Generate sample data**
3. Show KPI cards updating
4. Scroll through trend chart and recent events table
5. Click quick event buttons (for example, `purchase`) to show live updates

## Why This Project

This project demonstrates practical product-minded engineering:

- event ingestion
- analytics aggregation
- persistent storage
- clear data presentation

It is intentionally small enough to review quickly while still showing real full-stack capability.
