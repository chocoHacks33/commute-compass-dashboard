# Commute Compass

Commute Compass is a small, dependency-free dashboard for reviewing weekly trips, travel time, transport costs, and distance. It ships with realistic sample data, runs entirely in the browser, and keeps the code approachable for focused improvements.

## Run locally

```bash
npm start
```

Open `http://localhost:4173`. No install step is required.

## Check the project

```bash
npm run check
```

The check command runs the Node test suite and syntax-checks the browser and server modules.

## Project structure

- `index.html` contains the dashboard landmarks and summary shell.
- `app.mjs` renders the sample journeys and totals.
- `lib.mjs` contains pure calculation and formatting helpers.
- `styles.css` defines the responsive dashboard design.
- `server.mjs` provides a minimal local static server.
- `test/dashboard.test.mjs` covers core calculations.

The sample journeys are local and illustrative.
