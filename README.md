# Mind Student Education

**Learn. Understand. Master.**

A responsive, multi-section educational portal frontend for Mind Student Education. The project includes a public landing page, student portal, learning workspace, assessment interface and academic administration workspace.

## Main areas

| Area | Entry point | Included features |
|---|---|---|
| Public website | `index.html` | Institute introduction, learning platform overview and student login entry |
| Student dashboard | `dashboard.html` | Academic overview, recent activity and portal navigation |
| Learning hub | `learning.html` | Courses, syllabus, classes, recordings, study library, bookmarks, assignments, DPP, question practice, doubts, timetable, attendance, progress, notifications, help and role previews |
| Tests | `tests.html` → `test.html` | Test list, timed assessment, section navigation, question palette, review flags, negative marking and answer explanations |
| Results | `results.html` | Existing results dashboard plus locally saved practice-test history |
| Admin dashboard | `admin.html` | Institute overview and links to management areas |
| Academic management | `admin-academics.html` | Course and batch setup, faculty directory, attendance records, assignment review, question bank, doubt desk and analytics preview |
| Existing admin modules | `students.html`, `admin-notes.html`, `admin-tests.html`, `admin-results.html`, `payments.html`, `admin-updates.html`, `admin-settings.html` | Student records, materials, tests, results, fee records, announcements and settings |

## Frontend behaviour

- Responsive layouts for desktop, tablet and mobile.
- Shared navy, charcoal and yellow visual system.
- Local browser storage for demo records and practice history.
- Student submissions and doubts can be reviewed from the academic management workspace in the same browser.
- Questions added to the admin question bank are available in student quick practice.
- Attendance entries recorded in academic management appear in the student attendance area.
- CSV/JSON exports and sample print actions are frontend demonstrations.

## Important limitations

This repository is currently a frontend prototype. Browser-local storage is not a secure database and does not synchronise between devices or users. The demo must not be used as the authoritative record for student information, fees, attendance or exam results.

The following require a backend and service integrations before production use:

1. Authentication, password reset, role-based permissions and parent/student account linking.
2. Database-backed students, courses, batches, faculty, syllabus and attendance.
3. Secure file uploads, PDF hosting, video hosting and live-class meeting links.
4. Server-side assignment submission, evaluation, doubt notifications and teacher replies.
5. Secure test delivery, server-side scoring, anti-cheating controls and official result publication.
6. Payment gateway integration, verified transactions, receipts and fee reconciliation.
7. Email/SMS/push notifications, audit logs, backups, privacy controls and deployment security.

## Run locally

Because this is a static frontend, open `index.html` in a browser or serve the repository with any static HTTP server. No build step is required.

For example, with Python installed:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Project status

Frontend feature expansion is in progress. Source-level link and feature checks have been performed, but a full browser-based, cross-device and accessibility test pass is still required before production deployment.

## Source structure

The HTML documents remain at the repository root intentionally. They are the site's stable page entry points, so existing navigation URLs and static hosting routes remain unchanged.

- `assets/css/public/` — public landing-page styles.
- `assets/css/auth/` — login and registration styles.
- `assets/css/student/` — student dashboard, learning, notes, tests, results, profile and related styles.
- `assets/css/admin/` — administration workspace and student-management styles.
- `assets/js/core/` — shared site scripts.
- `assets/js/auth/` — login and registration scripts.
- `assets/js/student/` — student portal scripts.
- `assets/js/admin/` — administration scripts.
- `assets/images/` — institute logo and teacher portrait.

Keep HTML page links root-relative (for example, `dashboard.html`). Asset references in the HTML point into the relevant `assets/` subfolders.
