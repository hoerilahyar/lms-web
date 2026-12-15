# LMS-web

Learning Management System web app built with Next.js (App Router), TypeScript and Tailwind CSS.
All data comes from the Go REST API (`lms-api`). Roles: **admin**, **instructor**, **student**, each with its own dashboard and a menu loaded from the API.

## Requirements

- Node.js 20+
- `lms-api` running at `http://localhost:8080/api/v1` with the `GET /menu` endpoint added

## Getting started

```bash
npm install
cp .env.example .env
# put a random value in SESSION_SECRET (at least 32 characters):
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
npm run dev
```

Open http://localhost:3000 and sign in.

## Environment variables

| Name | Description |
| --- | --- |
| `APP_NAME` | Application name shown in the UI |
| `API_URL` | Base URL of the Go API, e.g. `http://localhost:8080/api/v1` |
| `API_TIMEOUT` | Request timeout in milliseconds |
| `SESSION_SECRET` | Key for encrypting the session cookie (32+ characters) |
| `SESSION_COOKIE_NAME` | Cookie name (default `lms_session`) |
| `SESSION_MAX_AGE` | Cookie lifetime in seconds; match the API refresh token TTL (default 604800) |

Never commit `.env`; only `.env.example` is tracked.

## Scripts

`npm run dev`, `npm run build`, `npm run start`, `npm run lint`, `npm run typecheck`

## Structure

```
src/
  app/            Routes: (auth)/login, (app)/{admin,instructor,student}, api/auth/{refresh,expired}
  components/     ui/ (primitives) and layout/ (AppShell, header, sidebar)
  features/       Feature modules (auth, dashboard)
  lib/            api client, auth (session, guard), constants, validators, utils, logger
  services/       Calls to the API (auth, menu, dashboard)
  types/          Shared types
  proxy.ts        Fast cookie check; forwards the current path
```

## Auth flow

- Login calls `POST /auth/login`. Tokens and user are stored in an encrypted httpOnly cookie (AES-256-GCM); the browser never sees them.
- `/` redirects to the dashboard of the user's primary role (admin > instructor > student). Opening another role's pages redirects to your own dashboard.
- On API 401 the server redirects to `/api/auth/refresh`, which rotates the tokens (`POST /auth/refresh`) and returns to the same page. A 30 s cooldown prevents refresh loops; if refresh fails the session is cleared and you go to `/login`.
- Logout calls `POST /auth/logout` to revoke the refresh token, then clears the cookie.

## Dynamic menu

The sidebar is loaded from `GET /menu` (the API filters items by the user's role and permissions). The response is validated with zod; `href` must be an internal path. If the call fails, a fallback menu with a dashboard link is shown. Items with `soon: true` are shown disabled.

## API contract

| Endpoint | Used for |
| --- | --- |
| `POST /auth/login` | Sign in |
| `POST /auth/refresh` | Rotate tokens |
| `POST /auth/logout` | Revoke the refresh token |
| `GET /menu` | Sidebar items |
| `GET /users`, `GET /roles` | Admin dashboard statistics (needs `user.read`, `role.read`) |
| `GET /users/profile` | Instructor/student dashboard |

Responses use the envelope `{ success, message, data }`.

## Adding a feature

1. Add a service in `src/services/` that calls the API through `lib/api`.
2. Add types in `src/types/` and a zod schema in `lib/validators/` if the data is untrusted.
3. Put UI in `src/features/<name>/components/`.
4. Add the page under the role's folder in `src/app/(app)/` and call `callApiAs` in the page (the layout check alone is not enough).
5. Add the menu item in the API's `menus` table.

## Notes

Instructor and student dashboards show only the account profile and permissions until the API has a course module.
