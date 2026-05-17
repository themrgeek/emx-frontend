# emx-frontend — EmX Client Application

The EmX client is a React single-page application that delivers secure, role-based access to employee and workspace resources through a decoupled API layer.

---

## EmX Monorepo Architecture

EmX separates the user interface from server logic so each layer can evolve, deploy, and scale independently.

```text
EmX/
├── emx-frontend/   # Client SPA (React, Vite, TypeScript, Tailwind CSS, CSS Modules)
└── emx-backend/    # Server API (Node.js, Express, TypeScript, Supabase integration)
```

| Layer            | Responsibility                                             |
| ---------------- | ---------------------------------------------------------- |
| **emx-frontend** | UI, client-side validation, session token handling         |
| **emx-backend**  | Authentication, authorization, persistence, business logic |

This repository is the **frontend** package. All HTTP calls go through the `services/` layer to the backend base URL configured at build time.

---

## Tech Stack

| Category   | Technology                    |
| ---------- | ----------------------------- |
| Framework  | React 19                      |
| Language   | TypeScript                    |
| Build tool | Vite 8                        |
| Styling    | Tailwind CSS 4, CSS Modules   |
| Linting    | ESLint 10 + typescript-eslint |

---

## Features

- **Authentication UI** — Login and sign-up flows in a unified auth card with tab switching
- **Form validation** — Client-side checks before API submission (required fields, password length, confirm-password match)
- **Token persistence** — JWT stored in `sessionStorage` by default, or `localStorage` when “Keep me authenticated” is selected
- **Responsive layout** — Mobile-first auth screen aligned with project wireframes

---

## Project Structure

```text
emx-frontend/
├── src/
│   ├── components/
│   │   ├── auth/           # Auth card (login / sign-up)
│   │   └── reusables/      # Button, InputField, Tabs
│   ├── hooks/              # useAuthForm, useAuthTabs
│   ├── pages/              # AuthPage (route-level composition)
│   ├── services/           # authService (API calls)
│   ├── utils/              # authValidation, authStorage
│   ├── assets/             # Brand logo and static files
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css           # Global theme tokens
├── wireframes/             # UI reference designs
├── .cursor/rules/          # Project coding standards
└── package.json
```

### Layering conventions

- **Pages** compose components only; they do not call APIs directly.
- **Components** in `reusables/` are presentational; auth-specific logic lives in `hooks/`.
- **Services** own all `fetch` calls to the backend.
- **Utils** hold pure helpers (validation, storage).

Imports use the `@/` alias (configured in `vite.config.ts` and `tsconfig.app.json`).

---

## Getting Started

### Prerequisites

- Node.js 20+
- npm 10+

### Install and run

```bash
npm install
npm run dev
```

The dev server starts at `http://localhost:5173` by default.

### Production build

```bash
npm run build
npm run preview
```

`npm run build` runs TypeScript project references, then Vite production bundling into `dist/`.

---

## Environment Variables

Create a `.env` file in the project root (never commit secrets):

| Variable            | Description                      | Example                 |
| ------------------- | -------------------------------- | ----------------------- |
| `VITE_API_BASE_URL` | Base URL for the EmX backend API | `http://localhost:3000` |

Example `.env`:

```env
VITE_API_BASE_URL=http://localhost:3000
```

---

## API Integration

The frontend expects the backend to expose:

| Method | Endpoint       | Body                                             | Response    |
| ------ | -------------- | ------------------------------------------------ | ----------- |
| `POST` | `/auth/login`  | `{ emailOrUsername, password }`                  | `{ token }` |
| `POST` | `/auth/signup` | `{ emailOrUsername, password, confirmPassword }` | `{ token }` |

Errors may include a JSON body with a `message` field; otherwise a generic fallback message is shown in the UI.

Implementation: `src/services/authService.ts`.

---

## Available Scripts

| Script            | Description                         |
| ----------------- | ----------------------------------- |
| `npm run dev`     | Start Vite dev server with HMR      |
| `npm run build`   | Type-check and build for production |
| `npm run preview` | Serve the production build locally  |
| `npm run lint`    | Run ESLint across the project       |

---

## Design Reference

Auth screen layout and styling are based on `wireframes/screen.png`. Theme tokens (background, accent, surfaces) are defined in `src/index.css`.

---

## Related Documentation

- `.cursor/rules/` — Architecture, API/state, styling, and React/TypeScript conventions used in this codebase.

## Author

- Mr. Kathan C Parekh (Self-taught Software Engineer!)
