# EquiX

EquiX is a premium interactive mathematics learning platform built with Next.js. It blends a student learning experience, role-based dashboards, practice labs, and assessment flows into one app.

## What’s Inside

- Student dashboard with progress, streaks, and quick actions
- Course catalog and guided learning paths
- Interactive lesson pages for core courses
- Practice labs for hands-on math/STEM exploration
- Assessment/challenge route powered by a bundled assessment app
- Role-based auth flows for students, contributors, and administrators
- Separate contributor, faculty, and admin dashboard experiences
- MongoDB-backed session and application data

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion
- MongoDB
- Zustand
- Recharts
- Three.js
- KaTeX

## Main Routes

### Public / Auth

- `/` — landing page
- `/login`
- `/login/[role]`
- `/signup`
- `/signup/[role]`
- `/forgot-password`
- `/forgot-password/[role]`

### Student Experience

- `/dashboard` — student home
- `/courses` — course catalog
- `/courses/[slug]` — course detail
- `/courses/[slug]/lessons/[lesson]` — lesson pages
- `/learn` — learning path
- `/practice` — practice lab hub
- `/practice/equation-playground`
- `/practice/graph-explorer`
- `/practice/coordinate-challenge`
- `/practice/geometry-builder`
- `/practice/parameter-visualizer`
- `/practice/number-line-explorer`
- `/practice/step-by-step-solver`
- `/practice/data-statistics-lab`
- `/practice/probability-simulator`
- `/assessments` — assessment bundle route
- `/challenges` — challenge route loading the same assessment bundle
- `/achievements`
- `/profile`
- `/settings`

### Contributor / Faculty / Admin

- `/contributor`
- `/contributor/dashboard`
- `/contributor/courses`
- `/contributor/datasets`
- `/contributor/students`
- `/contributor/analytics`
- `/contributor/leaderboard`
- `/contributor/reports`
- `/contributor/profile`
- `/contributor/settings`
- `/faculty`
- `/faculty/dashboard`
- `/faculty/courses`
- `/faculty/datasets`
- `/faculty/students`
- `/faculty/analytics`
- `/faculty/leaderboard`
- `/faculty/reports`
- `/faculty/profile`
- `/faculty/settings`
- `/admin`
- `/admin/[section]`

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

Run linting:

```bash
npm run lint
```

## Environment Variables

Create a `.env.local` file in the project root.

Required variables:

```bash
MONGODB_URI=your_mongodb_connection_string
MONGODB_DB=your_database_name
```

Example:

```bash
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>/<database>?appName=<app>
MONGODB_DB=equix
```

## Assessment Bundle

The assessment/challenge experience is built as a separate Vite app and mounted inside the main Next.js app.

Source:

- `Assessment/Assessment`

Mounted static output:

- `public/assessment-app`

Rebuild the bundle after changing assessment code:

```bash
cd Assessment/Assessment
npm install
npm run build -- --base=/assessment-app/
```

Then copy the generated `dist` files back into `public/assessment-app/`.

## Shared Progress

Student XP and streak values are shared between the dashboard and the assessment bundle through browser storage. When an assessment is completed, the app awards XP once and both views stay in sync.

## Authentication Notes

- Logout and sign-out actions route to `/login/student`
- Role-aware login and signup pages are used for student, contributor, and administrator flows
- The app stores session data through the auth session API in `/api/auth/session`

## Data Notes

- MongoDB is used for app data and session-related flows
- Course content, learning paths, and assessment metadata are wired through the app structure and bundled modules

## Project Layout

```text
src/
  app/               Next.js routes and layouts
  components/        Shared UI and reusable components
  features/          Student, contributor, faculty, admin, and practice features
  lib/               Utilities, auth session helpers, MongoDB helpers
  providers/         Global providers
Assessment/Assessment/
  src/               Standalone assessment app source
public/assessment-app/
  index.html         Bundled assessment entry
```

## Notes for Contributors

- Keep the EquiX white-and-blue light theme consistent across student-facing pages.
- Preserve the separate assessment bundle workflow when editing challenge pages.
- Avoid committing `.env.local`, build artifacts, or other local-only outputs.

