# Content authoring and database workflow

## Product boundary

This is an instructor-led presentation system. The instructor selects one of two independent three-month courses and presents one weekly session to the classroom. There are exactly 12 sessions per course. It is not a self-paced student LMS.

## Authoring principles

- Course language: French.
- Teaching level: beginner to professional.
- Teaching balance: approximately 80% practical work and 20% theory.
- Every session contains a structured explanation, examples, a live demonstration, guided practice, a student exercise and a worked correction.
- Instructor-only notes and solutions must not appear on the projected student-facing slide until the instructor reveals them.
- No fixed presentation timing is stored or enforced.
- Session content is authored independently of React components. The presentation engine renders typed content blocks from the database.
- A slide is a presentation layout, not the canonical storage unit. One section can render as one or more slides depending on content.

## Canonical content hierarchy

Course → Module → Session (1–12) → Lesson section → Content block.

A session may also reference datasets, dataset versions, downloadable resources, exercises, exercise solutions and instructor notes.

## Content block contract

Each content block has a stable type and JSON payload. Initial types:

- rich_text: heading, paragraphs, emphasis and terminology.
- bullet_list / numbered_steps: structured teaching points or procedures.
- table: headers, rows, captions and source note.
- image: asset URI, alt text, caption and source attribution.
- diagram: Mermaid or structured diagram payload.
- code: language, source code, explanation and expected output.
- formula: expression, explanation and example.
- callout: key idea, warning or professional tip.
- video: URL, title, transcript/reference and attribution.
- file_embed: classroom file reference and instructions.
- question: question prompt and discussion guidance.
- expected_output: expected result for a demonstration or exercise.

Every sourced fact, chart, table or dataset-derived result must carry a source reference. Do not hardcode unsourced numbers into slide copy.

## Real-data policy

See the Real datasets catalogue. The core retail dataset is the UCI Online Retail dataset (CC BY 4.0). Morocco-focused lessons use MEF, HCP and World Bank public statistics. Every file version must preserve its source URL, licence, attribution, download date, coverage and checksum where possible.

Do not manufacture transactions or demographic observations. A subset created by filtering genuine source rows is allowed only if it is labelled as a derived teaching extract and the transformation is documented. Never present synthetic data as real.

## Database

The PostgreSQL schema is in database/schema.sql. It stores educational content and provenance metadata. It deliberately does not create student accounts or track student personal data.

## Implementation sequence

1. Review the 12-session curriculum for each course.
2. Register and verify source datasets and licence details.
3. Acquire source files and record checksums/version metadata.
4. Prepare reproducible cleaning/normalisation scripts without overwriting originals.
5. Author complete French lesson content and instructor notes.
6. Add exercises and worked solutions based on the same source data.
7. Seed the PostgreSQL database.
8. Connect the React presentation engine through a read-only content API.
9. Verify that instructor-only blocks are excluded from the projected view unless explicitly revealed.
