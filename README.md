# CodeLingo Studio 4.3.1

CodeLingo is a browser-based coding workspace. The curriculum has 400 activities, including 180 core lessons across Foundations, JavaScript and React & TypeScript. Home resumes the current activity. Curriculum groups related lessons and debugging exercises. Studio shows the active section beside the editor.

## Local development

Use Node 22.18 or newer. Run `npm ci`, then `npm run dev` and open http://localhost:8080.

- `npm run lint` checks application code.
- `npm test` checks IDs, grading and progress migration.
- `npm run build` runs the TypeScript check and produces the web build in `dist`.
- `npm run preview` serves the web build locally.
- `npm run export` creates the self-contained HTML file for offline use.

## Browser checks

Install Chromium with `npx playwright install chromium` or set `CHROME_CHANNEL` to `chrome` to use an installed copy of Chrome.

1. Run `npm run test:browser`. It builds both versions, runs the interaction tests and serves the production files locally with the headers from `vercel.json`.
2. Run `npm run test:review` against the freshly exported HTML. It checks activity geometry, grading, keyboard paths, mobile layouts and saved work.
3. Use `npm run screenshots` to capture the desktop and mobile review views. Screenshots and built files are excluded from Git.

## Storage

Keep activity IDs in `src/curriculum` stable. Each scratch file type has its own ID, separate from the 400 curriculum items. Starting over saves changed scratch work under My projects. Progress and drafts use the local storage key `codelingo.studio.4`. Navigation preferences use `studio43`. Project version history uses IndexedDB.

Use Preferences to export a progress backup before moving to another browser, origin or downloaded file. Import keeps existing drafts. Version history stays in the original browser.

## Runtime and deployment

The React entry point is `src/main.tsx`. The web and offline builds share the same source. The project catalogue uses a QuickJS worker. The JavaScript and React lab uses a sandboxed preview frame and a separate TypeScript worker. The compiled runner and compressed compiler in `public` were recovered from the earlier standalone build. They ship as runtime assets. Their original build sources are not included.

Deploy `dist` at the site root. Keep the separate response header rule for `/runner.html`. Verify a React preview and a TypeScript submission on the deployed origin before promoting a release.
