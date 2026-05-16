# Gymflow — Frontend Test Task

## Overview

Monorepo containing a React web app and a React Native mobile app that share all core business logic — validation schema, form hook, state store, and utilities — through a single TypeScript package.

## Tech Stack

### Shared (`packages/shared`)

| Layer | Technology |
|---|---|
| Validation | Zod 3 |
| Form state | React Hook Form + `@hookform/resolvers` |
| Global state | Zustand 5 + `persist` middleware |
| Date utilities | Luxon |
| ID generation | custom (`Date.now` + `Math.random`) |
| Language | TypeScript (strict) |

### Web (`apps/web`)

| Layer | Technology |
|---|---|
| Framework | React 19 + Vite |
| Routing | React Router v6 |
| Styling | Tailwind CSS v4 |
| Animations | Motion (motion/react) |

### Mobile (`apps/mobile`)

| Layer | Technology |
|---|---|
| Framework | React Native + Expo SDK 54 |
| Navigation | React Navigation native-stack |
| Animations | Reanimated 4 |
| Date picker | `@react-native-community/datetimepicker` |

## Project Structure

```
gymflow-test/
├── apps/
│   ├── web/          # React + Vite + Tailwind web application
│   └── mobile/       # Expo React Native application
├── packages/
│   └── shared/       # Platform-agnostic business logic and types
├── package.json      # Root workspace scripts
├── pnpm-workspace.yaml
├── turbo.json        # Turborepo pipeline configuration
└── tsconfig.base.json
```

## Prerequisites

- Node.js >= 18
- pnpm >= 9
- [Expo Go](https://expo.dev/go) app installed on your physical device (for mobile preview)

## Getting Started

### Install dependencies

```bash
pnpm install
```

### Run web

```bash
pnpm dev:web
```

Open [http://localhost:4000](http://localhost:4000) in your browser.

### Run mobile

```bash
pnpm dev:mobile
```

Scan the QR code with the Expo Go app on your device.

## Available Scripts

| Command | Description |
|---|---|
| `pnpm dev:web` | Start Vite dev server for the web app |
| `pnpm dev:mobile` | Start Expo dev server for the mobile app |
| `pnpm build` | Production build for all packages (via Turborepo) |
| `pnpm typecheck` | Run `tsc --noEmit` across all packages |
| `pnpm lint` | Run ESLint across all packages |
| `pnpm test` | Run Vitest unit tests in `packages/shared` |

## Architecture Decisions

- **Shared package as single source of truth.** The Zod schema, RHF hook, Zustand store, and utility functions live in `packages/shared` and are imported by both apps via the `@gymflow/shared` alias. This eliminates duplication and ensures both platforms validate and store data identically.

- **ISO 8601 strings for dates.** Dates are stored and transported as `YYYY-MM-DD` strings rather than `Date` objects. This is safe to serialize to JSON (no timezone drift from `toISOString()`), trivially comparable as strings, and keeps the Zustand persist payload human-readable.

- **Zustand with `persist` instead of a backend.** For a demo scope, Zustand's `persist` middleware gives full CRUD with zero network dependency. The storage adapter is injected via `createUsersStore(adapter?)`, so the web app uses `localStorage` and the mobile app can substitute `AsyncStorage` without touching the store logic.

- **Platform-agnostic storage adapter.** `packages/shared/src/store/storage.ts` accesses `globalThis.localStorage` via a type-cast so the shared package carries no DOM or React Native imports. Each platform provides its own storage through the `createUsersStore` factory, and the same factory accepts an in-memory `Map`-backed adapter in tests.

- **Expo for mobile.** Expo SDK abstracts the native build toolchain, provides a managed workflow compatible with pnpm workspaces, and ships a pre-configured Metro bundler. The `metro.config.js` explicitly sets `watchFolders` and `nodeModulesPaths` to resolve workspace packages correctly across the monorepo.

- **Turborepo for task orchestration.** `turbo.json` defines `build → ^build` dependency so shared is always compiled before the apps that consume it. `dev` tasks are marked `persistent: true` and `cache: false` to prevent Turbo from interfering with long-running dev servers.

## Out of Scope

- Real backend (persisted Zustand covers the demo requirements)
- Authentication / multi-user support
- E2E or integration tests
