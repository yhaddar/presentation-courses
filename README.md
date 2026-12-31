# Presentation Courses — Workspace

Two separate instructor-led training platforms, managed from one repository and one root command.

## Course folders
- `office-course/` — Windows, Word, Excel, PowerPoint and Access (12 weekly sessions).
- `data-analysis-course/` — Excel, Google Sheets, SQL, Python and Power BI (12 weekly sessions).
- `database/` — PostgreSQL schema and seed data (prepared; not connected to the front-end runtime yet).
- `data/` — dataset acquisition notes. Raw data files are not committed.
- `docs/` — content model and real-data source catalogue.
- `scripts/` — workspace launch/build scripts and dataset acquisition helper.

## First-time setup (run from repository root)
```bash
npm install --prefix office-course
npm install --prefix data-analysis-course
```

## Run both platforms together
```bash
npm run dev:all
```
- Office & Bureautique: http://localhost:5173
- Data Analyst: http://localhost:5174

Stop both with `Ctrl+C`.

## Run one platform
```bash
npm run dev:office
npm run dev:data
```

## Build and verify both
```bash
npm run build:all
```

Or use `npm run build:office` / `npm run build:data`. No root-level `npm install` is needed; each app retains its own dependencies and lockfile. Generated dependencies, Vite caches and build outputs are ignored by Git.

## Presentation controls
- `←` / `→`: previous / next slide
- `Space`: next slide
- `N`: show / hide instructor notes
- `Esc`: exit presentation
- Use fullscreen when projecting in class.

Both apps currently run independently as front-end projects. PostgreSQL schema and seed scripts are prepared, but database deployment/integration remains a separate step.
