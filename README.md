# LMS-web

Learning Management System web app built with Next.js (App Router), TypeScript, and Tailwind CSS.
All data comes from a REST API. Roles: **admin**, **instructor**, and **student**, each with its own dashboard.

## Requirements
- Node.js 20.9 or later

## Getting Started
```bash
npm install
npm run api    # terminal 1: mock API on http://localhost:8080
npm run dev    # terminal 2: http://localhost:3000
```

`npm run dev` creates `.env` automatically (with a random `SESSION_SECRET`) if it does not exist.
For `build`/`start`, run `npm run setup` once or provide the variables yourself.

Demo accounts (mock API only), password `password`:

| Email | Role | Lands on |
|---|---|---|
| `admin@lms.test` | admin | `/admin` |
| `instructor@lms.test` | instructor | `/instructor` |
| `student@lms.test` | student | `/student` |

## How It Works
- `/login` is shared. After signing in, each role is redirected to its own dashboard.
- Opening another role's pages redirects you back to your own dashboard.
- The session (API token + user) is encrypted in an httpOnly cookie. The browser never sees the token.
- If the API rejects the token (401), the session is cleared and you are sent to `/login`.

## Project Structure
```
mock-api/            Mock API for local development
scripts/             setup-env.mjs (creates .env)
src/
├── app/
│   ├── (auth)/login/        Sign-in page
│   ├── (app)/               Authenticated area (header + sidebar layout)
│   │   ├── admin/           Admin dashboard
│   │   ├── instructor/      Instructor dashboard
│   │   └── student/         Student dashboard
│   └── api/auth/expired/    Clears an expired session
├── components/
│   ├── layout/              AppShell, Brand, header/, sidebar/
│   └── ui/                  Button, Input, Card, Badge, StatCard, ...
├── features/                Feature-specific UI and server actions
│   ├── auth/                actions.ts, components/
│   └── dashboard/           components/ (one dashboard per role)
├── lib/
│   ├── api/                 HTTP client
│   ├── auth/                session.ts, guard.ts
│   ├── config/              env validation
│   ├── constants/           routes, roles, navigation
│   ├── errors/  logger/  middleware/  utils/  validators/
├── services/                One file per API resource
├── types/                   Shared TypeScript types
└── proxy.ts                 Redirects visitors without a session to /login
```

Data flow: `page.tsx` → `services/*` → `lib/api` → backend.

## Adding a Feature (example: courses for instructors)
1. Types in `src/types/course.ts`
2. Endpoints in `src/services/course.service.ts`
3. UI and actions in `src/features/courses/`
4. Page at `src/app/(app)/instructor/courses/page.tsx`, calling `callApiAs("instructor", ...)`
5. In `src/lib/constants/navigation.ts`, remove `soon: true` from the matching menu item

## Environment Variables
| Name | Description | Default |
|---|---|---|
| `APP_NAME` | Application name shown in the UI | `LMS` |
| `API_URL` | Backend API base URL | required |
| `API_TIMEOUT` | Request timeout in ms | `30000` |
| `SESSION_SECRET` | Session encryption key, min. 32 characters | required |
| `SESSION_COOKIE_NAME` | Session cookie name | `lms_session` |
| `SESSION_MAX_AGE` | Session lifetime in seconds | `86400` |

## API Contract
All responses use this format:
```json
{ "success": true, "message": "OK", "data": {} }
```

| Method | Path | Auth | `data` |
|---|---|---|---|
| POST | `/auth/login` `{ email, password }` | - | `{ token, user: { id, name, email, role } }` |
| POST | `/auth/logout` | Bearer | `null` |
| GET | `/admin/dashboard` | Bearer (admin) | `{ stats, recentUsers: [{ id, name, email, role, createdAt }] }` |
| GET | `/instructor/dashboard` | Bearer (instructor) | `{ stats, courses: [{ id, title, students, lessons }] }` |
| GET | `/student/dashboard` | Bearer (student) | `{ stats, courses: [{ id, title, instructor, progress }] }` |

`stats` is `[{ label, value, unit? }]`. `role` is `admin`, `instructor`, or `student`.
Return `401` for a missing/invalid token and `403` for the wrong role. The types live in `src/types/`.

## Scripts
| Command | Description |
|---|---|
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build / run |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |
| `npm run api` | Mock API |
| `npm run setup` | Create `.env` |

## Security Notes
- The mock API is for development only. Never commit `.env`.
- The backend must verify the token and role on every request. The checks in this app only control what is shown.
