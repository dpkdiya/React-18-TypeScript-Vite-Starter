# React 18 + TypeScript + Vite Starter

Production-ready starter including:
- Tailwind CSS
- React Query
- Zustand (swap to Redux Toolkit if preferred)
- Storybook (Vite builder)
- Jest (unit tests)
- Cypress (E2E)
- ESLint + Prettier + Husky
- Axios with interceptors
- Rollup visualizer
- GitHub Actions CI

## 🧰 Tool Stack Documentation

### 1) React 18
Component-based UI library. Concurrent features (`startTransition`, `Suspense`) improve responsiveness. Use `React.lazy` for code-splitting and `useId` for consistent SSR/CSR IDs.

### 2) TypeScript
Static typing for safer refactors and better DX. Keep `strict` on in `tsconfig.json` to avoid tech debt.

### 3) Vite
Ultra-fast dev server leveraging native ES modules (no bundling in dev) + Rollup for production. HMR is near-instant. Add Rollup plugins like `visualizer` for bundle analysis.

### 4) Tailwind CSS
Utility-first CSS. Small final bundles via Purge. Keep a small design token map (spacing/colors) for consistency.

### 5) React Query (@tanstack/react-query)
Server-state management: caching, background revalidation, retries, optimistic updates. Prefer keeping *server state* here; avoid putting it in global stores.

### 6) Zustand (or Redux Toolkit)
Lightweight client-state store for UI state (drawers, filters). For larger teams/complex flows, RTK is a solid alternative.

### 7) Storybook
Isolated component playground + documentation. Great for design system development and visual review in PRs.

### 8) Jest (+ Testing Library)
Unit/integration tests for components and hooks. Keep tests colocated with components for discoverability.

### 9) Cypress
End-to-end tests to validate user flows. Use data-testids for robust selectors; run smoke suite on PRs, full suite nightly.

### 10) ESLint + Prettier + Husky
Automated code quality and formatting. `lint-staged` makes pre-commit fast by checking only changed files.

### 11) Axios with Interceptors
Centralize auth headers and error handling. Example: inject `Authorization` from storage; clear user cache on 401.

### 12) GitHub Actions CI
Runs lint, unit tests, build on PRs. Extend with Cypress and Lighthouse CI for e2e and performance budgets.

## 🚀 Getting Started

```bash
npm install
npm run dev
# Storybook
npm run storybook
# Unit tests
npm run test
# E2E
npm run cy:open
# Build
npm run build
```

## 📁 Structure

```
src/
  app/           # providers, queryClient, router
  components/    # shared UI components
  features/      # domain modules
  services/      # axios + react-query hooks
  store/         # zustand or rtk
  tests/         # jest setup & utils
```

## 🧪 React Query Tips
- Tune `staleTime`/`cacheTime` to reduce refetches.
- `prefetchQuery` for route transitions.
- `useInfiniteQuery` + react-window for long lists.
- Optimistic updates for responsive UX.

## ⚡ Performance
- Route/component code-splitting (`React.lazy` + `Suspense`).
- Memoization (`React.memo`, `useMemo`, `useCallback`).
- Virtualize long lists.
- Analyze bundle: `npm run build` then open `dist/stats.html`.

## 🔒 Security
- Keep tokens in memory or httpOnly cookies; avoid localStorage if possible.
- Validate and sanitize API responses where needed.
- Enforce CSP and other headers at the edge.

## 🛠️ CI Suggestions
- Add job: Cypress e2e.
- Add job: Lighthouse CI (performance budgets).
- Use PR templates to require screenshots/Storybook links.

## 🔄 Swapping Zustand → Redux Toolkit
Install RTK + react-redux, create a `store.ts` with `configureStore`, wrap `<Provider>`, move UI slices as needed.

---

**Enjoy building!** If you hit issues, check Node 18/20 compatibility; this starter pins Vite 5 to avoid Node 21-only APIs.
"# React-18-TypeScript-Vite-Starter" 
