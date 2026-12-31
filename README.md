# Presentation Courses

Two independent instructor-led course platforms built with React, TypeScript and Vite. Each course lasts three months and contains one taught session per week (12 sessions total).

## Office & Bureautique
- Windows, Word, Excel, PowerPoint and Access.
- 12 French-language sessions / 84 teaching slides.
- Every session includes professional context, concepts, a commented demonstration, a guided workshop, independent exercises, explained corrections and a concrete deliverable.
- Ten module-specific SVG illustrations across the two platforms.
- Dedicated presentation mode with keyboard navigation, fullscreen, trainer notes and revealable corrections.

```bash
cd office-course
npm install
npm run dev
```

## Data Analyst
- Excel, Google Sheets, SQL, Python and Power BI.
- 12 French-language sessions / 84 teaching slides.
- Exercises are designed around the UCI Online Retail source and selected Moroccan public statistical catalogues; source acquisition instructions and provenance requirements are documented separately. Raw datasets are not bundled in this commit.
- Dedicated presentation mode with keyboard navigation, fullscreen, trainer notes and revealable corrections.

```bash
cd data-analysis-course
npm install
npm run dev
```

## Presentation controls
- `←` / `→`: previous / next slide
- `Space`: next slide
- `N`: show / hide trainer notes
- `Esc`: exit presentation
- Use fullscreen for projector / classroom delivery.

Each platform is self-contained. Instructor progress is saved in local browser storage. No backend or account is required to run the current front-end version.
