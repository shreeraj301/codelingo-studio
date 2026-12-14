# CodeLingo Studio 4.1.0

The desktop and mobile app share one React entry point in src/main.tsx. The 136 activities live in src/curriculum. Each has a permanent ID. Keep IDs stable when revising lessons.

## Run locally

Use Node 22.18 or later and npm. Run `npm ci`, then `npm run dev` and open http://localhost:8080.

- `npm run lint` checks source files.
- `npm run typecheck` checks TypeScript. The app shell, workspace and portions of the engine still use JavaScript and JSX.
- `npm test` checks IDs, grading, migration and backup merging.
- `npm run build` checks types and produces dist for Vercel.
- `npm run preview` serves dist.
- `npm run export` builds dist and inlines the bundle, typefaces and icon in a standalone HTML file.
- `npx playwright install chromium` installs the browser for `npm run test:browser`. Set CHROME_CHANNEL to chrome to use an existing Chrome installation.

## Storage and release

Progress stays in localStorage under codelingo.studio.4. A one-time migration reads recognised completions from codelingo-progress and codelingo-v3-progress. Restoring a backup keeps current drafts and adds missing ones. An active review uses a separate draft. Changing activities exits that review.

Keep the deployment origin stable. A downloaded HTML file and a preview deployment have separate storage. Export progress from Preferences before switching origins.

The production build and offline export use the same source. Do not commit dist or the generated HTML. The deployment test serves local build files with headers from vercel.json and checks CSS loading, migration and import. Run a hosted smoke test before promoting a release.

The Logic lessons handle seat comparisons. Project catalogue runs JavaScript in a dedicated worker using QuickJS. Each scenario gets a fresh context with time and memory limits. The web build loads the editor on demand. The offline export bundles the editor and worker into a single file.
