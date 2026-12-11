# LMS-web

Learning Management System web app built with Next.js (App Router), TypeScript, and Tailwind CSS.
Data is fetched from a REST API. Roles: **instructor** and **student**.

Current scope: login, logout, and a role-based dashboard.

## Requirements
- Node.js 20.9 or later

## Getting Started
```bash
npm install
cp .env.example .env   # skip if .env already exists
npm run dev            # terminal 2: http://localhost:3000
```

Demo accounts, password `password`:
- `instructor@lms.test`
- `student@lms.test`

## Environment Variables
| Name | Description | Default |
|---|---|---|
| `APP_NAME` | Application name shown in the UI | `LMS` |
| `API_URL` | Backend API base URL | required |
| `API_TIMEOUT` | Request timeout in ms | `30000` |
| `SESSION_SECRET` | Session encryption key, min. 32 characters | required |
| `SESSION_COOKIE_NAME` | Session cookie name | `lms_session` |
| `SESSION_MAX_AGE` | Session lifetime in seconds | `86400` |

Generate a secret:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Project Structure
```
src/
├── app/        Routes: /login and / (dashboard)
├── components/ Shared UI and layout components
├── features/   Feature UI and server actions (auth, dashboard)
├── lib/        API client, session, config, and utilities
├── services/   API endpoint calls
├── types/      Shared TypeScript types
└── proxy.ts    Redirects unauthenticated users to /login
```

## API Contract
All responses use this format:
```json
{ "success": true, "message": "OK", "data": {} }
```

| Method | Path | Request | `data` |
|---|---|---|---|
| POST | `/auth/login` | `{ email, password }` | `{ token, user: { id, name, email, role } }` |
| GET | `/dashboard` | Bearer token | `{ stats: [{ label, value, unit? }], courses: [{ id, title, metric }] }` |

- `role` is `instructor` or `student`.
- `metric` is the student count (instructor) or progress percentage (student).

## Scripts
| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm start` | Run the production build |
| `npm run lint` | Run ESLint |

## Security Notes
- Never commit `.env`.
- The backend must verify the token and role on every request.