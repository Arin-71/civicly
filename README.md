# Civicly

**A civic issue reporting and management demo for residents and municipal teams.**

Civicly brings neighborhood issue reporting and municipal triage into one interface. Residents can submit an issue, add location details and photos, and follow its status. City teams can review reports, prioritize work, route complaints to departments, and record progress.

> **Demo notice:** Civicly currently runs entirely in the browser. It uses sample data and `localStorage`; it has no backend, authentication, or shared database. Changes are saved only in the current browser profile.

## Features

### Citizen portal

- Submit a report through a guided, four-step form.
- Choose from six issue categories: road damage, garbage, water leakage, streetlights, drainage, and public infrastructure.
- Add a description, priority, address, ward, map position, and up to three photos.
- Review complaint statuses, activity timelines, and issue locations.
- Post additional details to an existing report.

### Municipal admin

- Review complaint totals, priority levels, department workload, and dashboard charts.
- Search and filter the complaint list.
- Open complaint details, assign departments, change priority or status, and add internal notes.
- View issues on the neighborhood map and follow their activity history.

### Interface

- Responsive layouts and light/dark themes.
- Seeded complaints for exploring the workflows without submitting a report first.

## Tech stack

- React 18 and TypeScript
- Vite 6
- React Router
- Tailwind CSS
- Recharts
- Lucide React

## Getting started

### Requirements

- Node.js 18 or later
- npm

### Install and run

```bash
git clone https://github.com/Arin-71/civicly.git
cd civicly
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server. |
| `npm run build` | Type-check the project and create a production build in `dist/`. |
| `npm run preview` | Serve the production build locally for a preview. |

## App routes

| Route | Description |
| --- | --- |
| `/` | Civicly landing page |
| `/citizen` | Citizen dashboard |
| `/citizen/report` | Guided issue reporting form |
| `/citizen/complaints` | Complaint tracking |
| `/admin` | Municipal operations dashboard |
| `/admin/complaints` | Complaint management |

The citizen and admin pages are demo views, not separate authenticated accounts.

## Project structure

```text
src/
├── components/   Reusable UI, layout, map, and complaint detail components
├── data/         Complaint types, sample records, and browser-backed app state
├── pages/        Landing, citizen, and admin screens
├── App.tsx       Routes and application providers
└── main.tsx      React entry point
```

## Demo data and persistence

Civicly starts with sample complaints so the dashboards and tracking views have content. New reports and admin updates are stored in the browser's `localStorage`, under the `civicly_complaints_v1` key; the selected theme is stored separately. This data is local to the browser and is not synchronized across devices or users. Clearing site data removes saved changes and restores the initial sample data.

Dashboard figures and charts are illustrative demo content and should not be treated as live operational metrics.

## Current limitations

- No API, database, or cross-user synchronization.
- No login, authorization, or distinction between real citizen and administrator accounts.
- No live geocoding or municipal map integration.
- Uploaded photos and report changes remain in the browser.

To support real municipal operations, connect the app to a secure backend and identity provider, and replace demo data and illustrative metrics with validated service data.

## License

No license has been specified for this repository. Contact the repository owner before redistributing or reusing the project.
