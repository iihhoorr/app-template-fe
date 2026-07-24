# app-template-fe

Frontend template — React 19, Vite 8, TypeScript 6, better-auth, Prettier, ESLint.

Use this as a starting point for any project that pairs with [`app-template-be`](https://github.com/iihhoorr/app-template-be).

## Stack

| Tool | Version | Purpose |
|---|---|---|
| React | 19 | UI |
| Vite | 8 | Dev server and build |
| TypeScript | 6 | Type safety |
| better-auth | latest | Auth client (session, signIn, signUp, signOut) |
| Prettier | 3 | Code formatting |
| ESLint | 10 | Linting |

## Prerequisites

- Node.js **>= 22** (set in `package.json` `engines`)
- A running instance of `app-template-be` for auth to work

## Local setup

```bash
# 1. Install dependencies
npm install

# 2. Create your local env file
cp .env.example .env   # then fill in VITE_API_URL

# 3. Start the dev server
npm run dev
```

The app will be available at `http://localhost:5173`.

## Environment variables

Create a `.env` file at the root (never commit it — it is gitignored):

| Variable | Required | Description |
|---|---|---|
| `VITE_API_URL` | Yes | Base URL of the backend, e.g. `http://localhost:3000` |

During local development the Vite dev server automatically proxies `/api/auth/*`
to `http://localhost:3000`, so you can also leave `VITE_API_URL` pointing at the
backend directly — both approaches work.

## Auth integration

Auth is wired up in two files:

### `src/lib/auth-client.ts`

Creates the better-auth client. All auth hooks and methods are exported from here:

```ts
import { signIn, signUp, signOut, useSession } from './lib/auth-client';
```

The client always sends `credentials: 'include'` so session cookies are attached
on cross-origin requests (required when FE and BE are deployed on different domains).

### `src/components/AuthForm.tsx`

Ready-made sign-in / sign-up form component. Drop it anywhere:

```tsx
import { AuthForm } from './components/AuthForm';

<AuthForm />
```

To check session state in any component:

```tsx
import { useSession } from './lib/auth-client';

const { data: session, isPending } = useSession();
```

## Available scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Type-check and build for production (`dist/`) |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
| `npm run format` | Format all files with Prettier |
| `npm run format:check` | Check formatting without writing |

## Project structure

```
src/
  assets/           Static assets
  components/
    AuthForm.tsx    Sign-in / sign-up form
    AuthForm.css
  lib/
    auth-client.ts  better-auth client setup
  App.tsx
  App.css
  index.css
  main.tsx
.env.example        Environment variable template
vite.config.ts      Vite config (includes /api/auth proxy)
```

## Deployment to Railway

Railway builds the project as a static Vite site using Caddy to serve `dist/`.

### Steps

1. Create a new Railway **service** from this GitHub repo.
2. Railway auto-detects Vite and uses the build plan below — no config file needed:
   - Install: `npm install` (no lockfile is committed — Railway runs install fresh)
   - Build: `npm run build`
   - Serve: Caddy serves `dist/`
3. Go to **Settings → Networking → Generate Domain** to get a public URL.
4. Add the environment variable in Railway **Variables**:

   | Variable | Value |
   |---|---|
   | `VITE_API_URL` | Your backend's public Railway URL, e.g. `https://app-template-be-production.up.railway.app` |

5. Railway auto-redeploys on every push to `master`.

> **Note:** `VITE_API_URL` is baked into the JS bundle at build time (Vite replaces
> `import.meta.env.VITE_API_URL`). If you change it in Railway Variables, trigger a
> redeploy for the new value to take effect.

### Why no `package-lock.json`?

The lockfile is excluded from git (`.gitignore`) because npm resolves some
optional native dependencies (`@emnapi/*`) differently on macOS vs. Linux.
Committing a macOS lockfile causes `npm ci` to fail on Railway's Linux builders.
Omitting it means Railway always runs `npm install` fresh and resolves the correct
platform-specific packages.
