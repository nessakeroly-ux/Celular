# Celular

A mobile-first contacts app ("Celular" = mobile phone in Portuguese), built with
**Vite + React + TypeScript**. It renders inside a phone frame and lets you add,
search, favorite, call (simulated), and delete contacts. Data is persisted to
`localStorage`, so contacts survive page reloads.

## Tech stack

- [Vite](https://vite.dev/) 8
- [React](https://react.dev/) 19 + TypeScript
- [oxlint](https://oxc.rs/docs/guide/usage/linter) for linting

## Requirements

- Node.js 22+ and npm 10+

## Getting started

```bash
npm ci        # install dependencies from the lockfile
npm run dev   # start the dev server at http://localhost:5173
```

## Scripts

| Command         | Description                                   |
| --------------- | --------------------------------------------- |
| `npm run dev`   | Start the Vite dev server on port `5173`.     |
| `npm run build` | Type-check (`tsc -b`) and build to `dist/`.   |
| `npm run preview` | Preview the production build on port `4173`. |
| `npm run lint`  | Lint the codebase with oxlint.                |

## Cloud Agent environment

`.cursor/environment.json` configures the Cursor Cloud Agent environment:

- `install`: `npm ci`
- `terminals`: runs `npm run dev` (the Vite dev server) on boot
- `ports`: exposes `5173`
